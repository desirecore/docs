---
title: App ports and startup troubleshooting
description: Understand host and container ports, implement startup verification in Node.js, and test port changes, identity responses, and same-origin requests.
keywords: [app development, port conflict, PORT, Docker, Railpack, Node.js, EADDRINUSE, app-identity]
---

# App ports and startup troubleshooting

**Local processes should read `PORT`. A container can use a fixed internal port if it matches the image declaration.** For a static site, DesireCore serves the files for you. Go straight to [Build and publish an app](./11-app-development.md).

## What happens if you hardcode a port? {#ports}

Suppose the app last used port `3000` on your computer. Another program takes that port while the app is stopped. On the next start, DesireCore confirms the previous instance has stopped and finds a free port, say `49152`.

| App configuration | How DesireCore starts it | Result |
| --- | --- | --- |
| A local process reads `PORT` | Passes `PORT=49152` | The app listens on `127.0.0.1:49152` and opens after verification |
| A local process calls `listen(3000)` or overrides the environment with `--port 3000` | Passes `PORT=49152` and keeps the original command | The app still tries `3000`. It may report `EADDRINUSE` or fail verification |
| The image declares `8080/tcp` and the program always listens on `0.0.0.0:8080` inside the container | Maps `127.0.0.1:49152 → container:8080` and keeps `PORT=8080` inside | Only the host port changes. The program can keep using `8080` |
| The image declares `8080/tcp` but the program listens on `3000` or only on loopback inside the container | Forwards traffic to container port `8080` | The service is unreachable. Fix the listener or the image configuration |

DesireCore remembers the new host port for this installation only after it verifies the running app. It tries that port first next time. Previews get their own ports and leave the installed app’s record unchanged. If the previous instance’s status is unclear, check whether it is still running. Another program can also take the selected port after approval. Check the app’s status before trying again.

**Use one source for the port.** Check startup scripts, framework flags, and `.env` files for overrides of the injected `PORT`. Avoid automatically incrementing the port or stopping another program. For requests to your own backend, use `fetch('/api/message')` so the page follows the app’s current origin. A fixed `http://localhost:3000` could reach a different program.

## Implement the identity endpoint {#identity}

Once the port accepts connections, DesireCore checks that the app it just started is answering. Standard single-image installations and Railpack services use `GET /.app-identity`. For a local process, implement the path registered for that process. The example uses `/.app-identity`.

- Serve the home page at `GET /` and the identity endpoint on the same server. Match the identity route before any login redirects or single-page app fallback.
- When ready, respond directly with HTTP `200` and `Content-Type: application/json`. Keep the body at or below 8,192 bytes. Return all four injected values below as unchanged strings, including `runtimeGeneration`.
- If a value is missing, report that the service is unavailable. Keep `proof` out of caches, logs, and storage. Never return the whole environment to the browser. DesireCore checks this endpoint itself, so the page can skip it.

## Runnable Node.js example {#node}

Save this code as `server.mjs`. It uses only built-in Node.js modules. The home page requests a message from the same origin and displays `Hello from the app`.

```js
import { createServer } from 'node:http'

const env = process.env
const port = Number(env.PORT)
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('Set PORT to an integer from 1 to 65535')
}
const host = process.argv.includes('--container') ? '0.0.0.0' : '127.0.0.1'
const identity = {
  proof: env.DESIRECORE_APP_RUNTIME_PROOF,
  releaseDigest: env.DESIRECORE_APP_RELEASE_DIGEST,
  scopeId: env.DESIRECORE_APP_SCOPE_ID,
  runtimeGeneration: env.DESIRECORE_APP_RUNTIME_GENERATION
}

createServer((req, res) => {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method === 'GET' && req.url === '/.app-identity') {
    res.setHeader('Content-Type', 'application/json')
    if (!Object.values(identity).every(Boolean)) {
      res.writeHead(503).end('{}')
      return
    }
    res.end(JSON.stringify(identity))
    return
  }
  if (req.method === 'GET' && req.url === '/api/message') {
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ message: 'Hello from the app' }))
    return
  }
  if (req.method === 'GET' && req.url === '/') {
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.end(`<!doctype html><title>Hello</title>
      <p id="result">Loading…</p>
      <script>
        const result = document.getElementById('result')
        fetch('/api/message')
          .then(r => r.json())
          .then(data => { result.textContent = data.message })
          .catch(() => { result.textContent = 'Request failed' })
      </script>`)
    return
  }
  res.writeHead(404).end()
}).listen(port, host)
```

### Try it locally {#local}

With Node.js 22, create a file named `demo.env` in the same directory. These are dummy values for local testing. Exclude the file from the release and keep it out of your startup script.

```text
PORT=43127
DESIRECORE_APP_RUNTIME_PROOF=demo-only
DESIRECORE_APP_RELEASE_DIGEST=demo-release
DESIRECORE_APP_SCOPE_ID=demo-scope
DESIRECORE_APP_RUNTIME_GENERATION=1
```

Run `node --env-file=demo.env server.mjs`. Visit `http://127.0.0.1:43127/` to check the page, then open `http://127.0.0.1:43127/.app-identity`. Look for all four demo values, including the string `"1"` for `runtimeGeneration`. Stop the server and repeat with a different free port. For an installed local process, use `node server.mjs` and let DesireCore supply the environment.

### Build a container from Git {#docker}

Put `server.mjs` and this `package.json` at the repository root and follow the [personal Git installation steps](./11-app-development.md#git). The example uses `--container` to listen on `0.0.0.0` inside the container. Use the command above when testing directly on your machine.

```json
{
  "name": "hello-app",
  "version": "1.0.0",
  "scripts": { "start": "node server.mjs --container" }
}
```

The Railpack service build declares `8080/tcp`. The startup command still needs to honor `PORT`. If you supply your own image for standard direct installation, pin it by digest, expose a single TCP port such as `EXPOSE 8080/tcp`, and start the server with the image’s default command. DesireCore publishes the host port on the loopback interface.

By default, standard images receive a read-only mount at `/app`. This can hide files already in the image. Put your executable elsewhere or set `delivery.materialMountPath` to `/opt/desirecore-release` in the release manifest. Railpack uses the latter path. A host port change can require a replacement container, so put files you need to keep in the [app data directory](./11-app-development.md#data).

## Test port changes on an installed app {#test}

1. Install and open the sample app on a test device. Ask the agent to identify the target installation and check it with `AppAuthoring` using `runtime_read`. When the status is `available`, note the host port in `binding.url`. The browser address may point to a proxy.
2. Ask the agent to stop this test installation with `runtime_stop` and confirm the service has exited. Closing the page can leave the service running. **On the machine running the DesireCore service**, occupy the previous port with a temporary server of your own. For example, if the app used `43127`, run this command in another terminal.

   ```bash
   node -e "require('node:http').createServer((req,res)=>res.end('occupied')).listen(43127,'127.0.0.1')"
   ```

3. Ask the agent to start the same installation with `runtime_start`. Review any approval prompt, then use `runtime_read` to confirm the host port changed. Reopen the app from the list. Its page should still show `Hello from the app` while the old port returns `occupied`.
4. Press `Ctrl+C` in the temporary server’s terminal. Stop and start the app again. It should try the last verified port first if that port is still free.

## Troubleshoot by symptom {#diagnose}

| Symptom | What to check |
| --- | --- |
| Works locally but reports a port conflict in DesireCore | Check the effective startup command, `.env` overrides, and framework port retries. The actual listener should match `PORT` |
| The container runs but the app will not open | Verify the single TCP port, listener address, and whether the read-only mount hides the startup file |
| The home page works but startup verification fails | Check for redirects, HTML, missing fields, and a numeric generation. Log only the status and names of missing fields |
| The page loads but an API request fails | Inspect the request URL and remove fixed hosts and ports. Check allowed methods and paths. Keep away from the reserved `/_desirecore/` prefix |
| Data seems missing after an update or container replacement | Check the installation, data declaration, and actual write location. Preserve existing data and check backups before migrating or restoring |
