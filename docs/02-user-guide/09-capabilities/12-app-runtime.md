---
title: 应用端口与启动排错
description: 分清本地进程端口和容器端口，用 Node.js 实现启动核验，测试换端口、身份响应和同源请求。
keywords: [应用开发, 端口冲突, PORT, Docker, Railpack, Node.js, EADDRINUSE, app-identity]
---

# 应用端口与启动排错

**本地程序要读取 `PORT`。Docker 容器内的端口可以固定，前提是和镜像声明一致。** 如果你只交付静态网页，平台负责提供网页服务，可以直接看[开发与发布应用](./11-app-development.md)。

## 固定端口会怎样 {#ports}

**先确认你使用的版本。** 已发布的 v10.0.232 首次标准单镜像直装时选择空闲的本机端口；本地进程纳管时登记其端口。已有正式安装实例启动或重启时，本地进程与 Docker 仍沿用原来登记的宿主机端口，预览则独立分配。如果旧端口被占用，不会因此自动换端口并记住新值。先核对目标实例是否已停止、端口是否被其他程序占用；只释放你自己为测试启动的临时服务，其他程序请保持原状，必要时联系设备管理员。再按原安装配置启动并检查实际结果。

以下对照表说明已合入开发分支的自动避让端口功能（#9849）。已发布的 v10.0.232 尚不支持这项重启行为。请先核验你安装的版本是否支持该功能。假设应用上次使用了 `3000`，停止后该端口被另一个程序占用；在支持此行为的版本中，平台确认旧实例已停止后，可以在审批前选择空闲端口，例如 `49152`。端口号仅作示例。

| 应用的写法 | 平台怎么启动 | 结果 |
| --- | --- | --- |
| 本地进程读取 `PORT` | 传入 `PORT=49152` | 应用监听 `127.0.0.1:49152`，通过核验后打开 |
| 本地进程写死 `listen(3000)`，或启动参数 `--port 3000` 覆盖环境变量 | 仍传入 `PORT=49152`，保留原启动命令 | 程序仍抢占 `3000`，可能报 `EADDRINUSE` 或无法通过核验 |
| 镜像声明 `8080/tcp`，程序固定监听容器内 `0.0.0.0:8080` | 映射 `127.0.0.1:49152 → 容器:8080`，容器内仍是 `PORT=8080` | 只更换宿主机端口，程序可以继续用 `8080` |
| 镜像声明 `8080/tcp`，程序监听 `3000` 或只绑容器内 `127.0.0.1` | 仍转发到容器的 `8080` | 转发无法到达服务，要改程序或镜像配置 |

在支持自动避让端口的版本中，平台只在确认启动的是本次应用后，才为这个安装实例记住新端口，下次优先尝试它。预览独立分配端口，不修改正式记录。无论哪个版本，旧实例状态不明时，先确认它是否还在运行。若审批后端口又被抢占，本次启动可能失败；先核对状态和实际失败原因，再按授权决定是否重新启动。

**开发时只让一个地方决定端口。** 检查启动脚本、框架参数和 `.env` 是否覆盖了平台传入的 `PORT`。不要自行尝试下一个端口，也不要结束占用原端口的其他程序。前端用 `fetch('/api/message')` 访问同一个应用的接口，避免写死 `http://localhost:3000`。

## 提供启动核验接口 {#identity}

端口能连通时，平台还要确认响应来自这次启动的应用。标准单镜像直装和 Railpack 服务使用 `GET /.app-identity`。本地进程使用登记的身份路径，下面的示例也选用 `/.app-identity`。

- 在同一服务上提供首页 `GET /` 和身份接口。让身份路由先于登录跳转和单页应用的 HTML 回退规则处理。
- 身份接口就绪后直接返回 HTTP `200` 和 `Content-Type: application/json`，不重定向。响应体不超过 8192 字节。下例四个字段都要原样返回本次注入的字符串，包括 `runtimeGeneration`。
- 缺值时返回未就绪状态。不要缓存、记录或持久化 `proof`，不要把整个环境变量对象返回给浏览器。这个接口由平台检查，业务页面无需请求它。

## 可运行的 Node.js 示例 {#node}

把下面的代码保存为 `server.mjs`，只用 Node.js 内置模块。打开首页后，页面会请求同源接口并显示 `Hello from the app`。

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

### 本地试跑 {#local}

使用 Node.js 22，在同一目录创建 `demo.env`。以下是模拟值，只供本机测试。不要把文件打进发布包，也不要在启动脚本中加载它。

```text
PORT=43127
DESIRECORE_APP_RUNTIME_PROOF=demo-only
DESIRECORE_APP_RELEASE_DIGEST=demo-release
DESIRECORE_APP_SCOPE_ID=demo-scope
DESIRECORE_APP_RUNTIME_GENERATION=1
```

运行 `node --env-file=demo.env server.mjs`。打开 `http://127.0.0.1:43127/` 检查页面，再访问 `http://127.0.0.1:43127/.app-identity`。应看到四个模拟字段，其中 `runtimeGeneration` 为字符串 `"1"`。停止后换一个空闲端口再试。正式本地进程使用 `node server.mjs`，由平台传入环境变量。

### 通过 Git 构建容器 {#docker}

把 `server.mjs` 和下面的 `package.json` 放在仓库根目录，按[个人 Git 安装步骤](./11-app-development.md#git)构建。示例中的 `--container` 让程序在容器内监听 `0.0.0.0`，本机直接试跑请用上面的命令。

```json
{
  "name": "hello-app",
  "version": "1.0.0",
  "scripts": { "start": "node server.mjs --container" }
}
```

Railpack 服务构建会声明 `8080/tcp`，启动命令仍需读取 `PORT`。如果自己提供标准直装镜像，请固定镜像摘要，只声明一个 TCP 端口，例如 `EXPOSE 8080/tcp`，并让镜像默认命令启动服务。容器的宿主机端口由平台发布到本机回环地址。

标准镜像默认把只读发布材料挂到 `/app`，可能遮住镜像原有文件。可把程序放在其他目录，或在发布清单里用 `delivery.materialMountPath` 指定 `/opt/desirecore-release`。Railpack 使用后一个路径。在支持自动避让端口的版本中，更换宿主端口时平台可能在核实旧容器已停止后创建替代容器。把需要保留的文件写入[应用数据目录](./11-app-development.md#data)，不要把容器重建当作数据迁移或备份。

## 验证正式应用能换端口 {#test}

**仅在确认安装版本支持自动避让端口功能后，执行下面的正式安装换端口练习。** 已发布的 v10.0.232 可按上面的本地试跑步骤换端口验证代码，也可检查正式实例原登记端口的冲突，但不应期待正式实例自动换端口或保存新值。以下操作仅用于你自己的隔离测试实例，不在正在提供服务的实例上操作。

1. 在测试设备上安装并打开示例应用。请智能体通过 `AppManage` 的 `list` 或 `get` 核对准确的 `installationId`（不是应用 ID），再用 `AppAuthoring` 的 `runtime_read` 查看该正式实例。没有固定发布合同的实例不适用此练习，查询本身不授予启动或停止权限。返回 `available` 且有 `binding.url` 时，记下其中的宿主机端口。页面地址可能指向代理。
2. 请智能体按原授权用 `runtime_stop` 停止该测试实例，确认服务已退出；拒绝或状态不明时不要继续占用端口。只关闭页面可能让服务继续运行。**在运行 DesireCore 服务的设备上**，用自己的临时服务占用刚才的端口。例如上次是 `43127` 时，在另一个终端运行下面的命令。

   ```bash
   node -e "require('node:http').createServer((req,res)=>res.end('occupied')).listen(43127,'127.0.0.1')"
   ```

3. 请智能体按授权用 `runtime_start` 启动同一实例。如出现审批，核对启动信息。批准后也要查看实际结果；再用 `runtime_read` 确认宿主机端口变了，若失败或状态不明则停止练习并排查。从应用列表打开，确认页面仍显示 `Hello from the app`，原端口仍返回 `occupied`。
4. 在临时服务的终端按 `Ctrl+C` 释放端口。再停止并启动应用。如果上次核验通过的新端口仍空闲，应优先复用它。

## 按现象排查 {#diagnose}

| 现象 | 先检查什么 |
| --- | --- |
| 本地试跑正常，平台启动报端口占用 | 检查版本是否支持正式实例自动换端口；核对实际启动命令、`.env` 和框架的自动换端口逻辑，确认最终监听端口等于 `PORT` |
| 容器在运行，平台打不开 | 核对唯一 TCP 端口、容器内监听地址、启动文件有没有被只读挂载遮住 |
| 首页能打开，但启动核验失败 | 检查身份路径是否被重定向、返回 HTML、缺字段或把代次转成数字。只记录状态码和缺失字段名 |
| 页面能打开，接口请求失败 | 查看浏览器实际请求地址，去掉固定主机和端口。检查宿主允许的请求方法和路径，避开平台保留的 `/_desirecore/` |
| 更新或换容器后找不到数据 | 核对目标安装实例、数据声明和实际写入目录。保留原数据并检查备份，再决定是否迁移或恢复 |
