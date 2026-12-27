---
title: Build and publish an app
description: Add a site or backend to My Apps, define its entry point, preview changes, manage data and permissions, and submit it for marketplace review.
keywords: [app development, My Apps, Git, Railpack, application.json, preview, marketplace]
---

# Build and publish an app

To let users open your project in My Apps, choose a starting point below. You can try an existing web project directly from Git. For local processes, managed app data, or collaboration with an agent, prepare a complete release in the development workspace.

| What you have | Where to start | What to check |
| --- | --- | --- |
| A site that builds to HTML, CSS, and JS | [Install from Git](#git) and deliver static files | The home page, images, and scripts load. Refreshing a nested route still works |
| A long-running HTTP service | Implement [port handling and startup verification](./12-app-runtime.md), then build a single container from Git | The page can reach its backend even when the host port changes |
| A local program or a project you want an agent to help build | [Preview in the development workspace](#workspace) | Preview and installed data stay separate. The installed app works after the preview closes |
| An exported DesireCore release | Choose **Install application** in My Apps and import the ZIP | Verify the source, version, current device, and installation result |

This guide covers apps with one embedded web entry point. To call agents from an external backend, see [Node.js SDK and team deployment](../../07-api/15-node-sdk.md). For platform extensions and MCP connections, see [Apps, Plugins, and Services](./09-app-service-catalog.md).

## Install from Git for personal use {#git}

1. **Prepare a reproducible build.** Commit dependency lockfiles and build configuration. Exclude secrets, personal data, and test databases. For a static site, put `index.html` at the root of the build output and include all referenced assets. For a custom proxy or backend, use a service as shown in the [Node.js example](./12-app-runtime.md#node).
2. **Check the build environment.** The machine running the DesireCore service needs a local Docker engine running Linux containers and Buildx. Git installation uses Railpack to detect and build your project. Even static sites need Docker at build time. Personal Git installation does not support Compose files at the repository root.
3. **Choose Install application in My Apps.** Check that you are connected to the right instance. Select **Git repository**, enter a trusted HTTPS repository URL, and choose **Build candidate**. The build runs code from the repository. Keep access tokens out of the URL. Review the app name, version, commit, and digest before choosing **Install this version**.
4. **Open the app from the list and try a real operation.** For example, add a test record and reopen the app. If installation succeeded but startup failed, check the [troubleshooting table](./12-app-runtime.md#diagnose). To upgrade an existing installation, update that instance instead of importing it again.

If you already have a release, choose **Local ZIP**, then **Check package**. The ZIP must be at most 64 MiB and contain `app-release.json` at its root. This path supports static sites and single-image web services. A GitHub source ZIP lacks the release manifest and integrity information. A ZIP also cannot transfer an image identified only by an ID in a local Docker engine to another device.

### Define a stable name and entry point {#definition}

Git projects can omit `application.json`. To control the ID, name, version, and entry point yourself, add this file at the repository root. Here is an example for an order board.

```json
{
  "id": "order-board",
  "name": "Order Board",
  "version": "1.0.0",
  "entrypoints": [
    { "id": "main", "name": "Open", "kind": "embedded-web", "serviceRef": "order-board:web" }
  ],
  "placementPolicy": {
    "showInMyApps": true,
    "allowNavPin": true,
    "allowAgentBinding": true
  }
}
```

For ordinary web apps, both personal and marketplace Git builds require one `embedded-web` entry point. Marketplace IDs must be 1–80 lowercase letters, digits, or hyphens, starting with a letter or digit. Keep the app and entry point IDs stable and increment `version` for each release. Use a logical service reference for `serviceRef` and omit runtime URLs and ports.

Personal and marketplace builds generate different default IDs. Even with the same explicit ID, check the source and target installation before updating.

## Preview and publish in the development workspace {#workspace}

1. In Apps, select **Create application**, describe your goal, choose an agent, and click **Delegate development**. Try “Build an order board with filtering and editable status. Show three sample orders in preview. Start the installed app with an empty list and retain edits across restarts.”
2. Get the absolute path to `app-draft.json` in an authorized working directory from the development chat. In **Application development**, select the agent that built the app, enter the path in **Development reference file**, and choose **Read development material**, then **Verify candidate release**.
3. Try the main workflow in **Development preview**. Use **Snapshot** to test the fixed files. If **Live preview** is available, use it to debug changes, then verify the fixed files again before publishing.
4. Confirm the version, material digest, platform, and target. Choose **Publish to My Apps** or **Update this installation**. Reopen the app from the list and check data and permissions. Preview data, grants, and the development server stay separate from the installed app.

Each file serves a different purpose. `app-draft.json` points the workspace to development files. `application.json` describes the app and entry point. `app-release.json` records the files, integrity information, runtime, and capabilities for a specific release. Regenerate the package after a change. Editing an exported ZIP directly breaks integrity checks.

## Save data and work with agents {#data}

Declare managed data in `dataContract` and page permissions in `bridgeCapabilities` at the top level of `app-release.json`. Putting these fields in `application.json` fails validation. Neither personal nor marketplace Git builds add them automatically. Use the development workspace above to prepare and verify a complete release when you need them.

- **Backend storage.** Write business files to the installation’s `APP_DATA_DIR`. For a local process, register the data directory first and report an error if it is missing. The usual container mount is `/data`. Without a data contract, writable space may be temporary. Keep the only copy of important data out of the release directory, the container’s writable layer, and browser caches.
- **Page connection.** Check for `window.desirecoreApp` in the embedded page and read `capabilities` from `await window.desirecoreApp.call('connect')`. Enable only operations that the app declared, the host supports, and the user granted. Keep basic features usable in a standalone browser, when connection fails, or when users decline access. Never ship instance tokens to the frontend.
- **User approval.** Installing, pinning, or linking an agent grants no page permissions by itself. Save edits, choose the necessary options under **Application permissions**, then **Save and reload**. For example, `prepareWork` requires the `requestWork` capability. The user must also confirm the handoff to the agent before submission.
- **Concurrent edits.** Declare the data key and obtain the page permissions for each operation. When calling `saveData`, pass `expectedAbsent: true` for a new key or `expectedETag` from your last read for an update. On conflict, read again and compare changes. On timeout, check the original write with `window.desirecoreApp.call('lookupDataMutation', { key, mutationId })`. Keep the draft if the outcome is unknown.

## Submit to the marketplace from Git {#marketplace}

Publishing to My Apps is for personal use. When you are ready for other people to install the app, submit it separately for marketplace review.

1. Prepare a public GitHub repository. Set a semantic version such as `1.0.0` in `application.json` or `package.json`. Check that the default branch contains the intended commit.
2. Include `LICENSE`, `LICENSE.md`, `LICENSE.txt`, or `COPYING` at the repository root. Git publication supports `MIT`, `Apache-2.0`, `BSD-2-Clause`, `BSD-3-Clause`, `ISC`, `0BSD`, and `Unlicense`. If `package.json` has a `license` field, make sure it matches the license file.
3. In Settings, connect a GitHub account with write access to the DesireCore publishing repository. Access to your source repository alone is insufficient. Go to **Application development → Publish from Git**, enter the repository URL, and select **Build and submit for review**. The build pins the current default-branch commit. Later pushes need a new submission.
4. Use **Check progress** to inspect **Build logs** and **Marketplace review**. A successful build still needs marketplace approval. After publication, install from the marketplace in a clean environment, check the version, and complete the main workflow.

## Check before updating or rolling back {#recovery}

- In a separate test installation, try a fresh install, a stop and restart, [a port conflict](./12-app-runtime.md#test) for a service, denied permissions, an upgrade from the previous version, and reading existing data.
- Before updating, back up the data, test restoration, and check whether old code can read the new format. If a personal publication has an unknown outcome, choose **Check original submission** first.
- If the earlier files are available and compatible with current data, open **Versions and recovery → Roll code back to this version**. This restores code only. Migrate or restore database schemas and contents separately, after checking the backup time and which changes could be lost.
