---
title: 会话历史与消息
description: 查询自己的会话历史、逐 Run 消息、搜索结果与对话话题，正确处理分页、委派检查视图和截断。
slug: /api/session-history-and-messages
sidebar_position: 8
keywords: [API, 会话历史, 消息, 搜索, 话题, 分页, Run]
---

# 会话历史与消息

部署所有者可以用这些接口读取自己 standalone 实例中的会话历史。先按[连接实例与认证](./01-connection-and-auth.md)取得真实实例地址和所有者令牌；所有请求均携带 `X-Agent-Service-Token`，不需要 Socket.IO 连接。

## 读取范围与标识 {#history-scope}

会话列表、合并历史、搜索和精确 Run 历史按服务端解析的用户归属读取。精确 Run 读取在返回正文前检查该归属；不存在、不属于该用户或已经清除的 Run 均按 `404` 处理。知道 Run ID 不等于有读取权限，也不能通过请求参数自报 `userId` 来选择其他用户。

两个话题接口读取所连接实例当前本机用户资料所属的智能体对话记忆。它们适用于实例所有者，不能作为共享服务的多租户隔离接口。资料缺失时返回 `401`；请实例管理员检查当前用户资料。

| 标识 | 从哪里取得 | 在本页中的用途 |
|---|---|---|
| Agent ID | [智能体列表](./04-conversations-and-runs.md#list-agents)的 `id` | `agentId` 筛选与话题路径 |
| Run ID | 会话列表项的 `runId`，或已知的授权 Run 记录 | `/api/sessions/:runId` 及其消息路径 |
| 运行时会话 ID | 查询接管事件或可用的运行时会话引用 | 用于续聊；不能直接替代这里的 Run ID |
| 话题 ID | 对话总览的 `activeMatters[].id` 或 `recentMatters[].id` | `/matters/:id/full`；不能据此计算 Run ID |

本页的读取结果供显示和检索。历史快照中的配置、消息或工具记录不会授予执行权限，也不是可以原样重放给模型供应商的协议存档。当前请求是否完成，仍按[对话与运行记录](./04-conversations-and-runs.md)的请求身份和终态规则判断。

## 列出会话历史 {#list-sessions}

### `GET /api/sessions`

| 查询参数 | 含义 |
|---|---|
| `agentId` | 可选，按一个 Agent 筛选；省略时查询当前用户的普通会话列表 |
| `includeArchived` | 只有字符串 `true` 才包含已归档会话；默认不包含 |
| `limit` | 默认 `20`；请传正的十进制整数 |
| `offset` | 默认 `0`；请传非负十进制整数 |

列表按 `updatedAt` 从新到旧排序。归档与运行状态是不同的属性；归档项可带 `archivedAt`。列表保留可打开的历史分支，某个分支可能包含前代已有的消息，不能把各分支直接拼接成去重后的完整对话。

此列表不枚举委派子 Run、手动独立会话及调度、Webhook、旧 Mention 等专用时间线。这里的 Mention 指历史记录的归类；正式版 v10.0.228 已退役执行式 Mention 提交字段，历史记录仍可读不代表可以按旧字段发起新的执行。接口没有 `includeDelegated` 或 `includeManual` 开关。后台来信可能带 `background: true`，不能仅因为一项排在首位就把它选作下一轮续聊目标。

```bash
curl --silent --show-error --get \
  --header "X-Agent-Service-Token: ${AGENT_SERVICE_TOKEN}" \
  --data-urlencode "agentId=${AGENT_ID}" \
  --data-urlencode 'limit=20' --data-urlencode 'offset=0' \
  "${BASE_URL}/api/sessions"
```

```json
{
  "sessions": [
    {
      "runId": "run-example",
      "agentId": "your-agent-id",
      "status": "idle",
      "messageCount": 1,
      "createdAt": "2026-10-15T08:00:00Z",
      "updatedAt": "2026-10-15T08:00:00Z",
      "preview": "Please review the release notes"
    }
  ],
  "total": 1,
  "hasMore": false
}
```

列表项还可能包含 `forkedFrom`、`conversationId`、`title`、`titleSource`、`origin`、`background`、`archivedAt`。`status` 的历史显示值为 `idle`、`completed`、`failed` 或 `handed_off`，不能用它代替实时执行状态或某次请求的成功凭证。

`hasMore: true` 时用 `offset + limit` 读取下一页。这里及逐 Run 消息接口没有声明固定页大小上限；建议使用小页。两者会兼容解析整数参数，请始终发送上述整数形式，不依赖非法值的转换结果。

## 读取一个会话快照 {#get-session}

### `GET /api/sessions/:runId`

`runId` 使用字母、数字、连字符或下划线。成功返回会话快照本身，不包在 `data` 或 `session` 中。快照包含整个持久消息数组，长会话优先使用下一节的分页接口。

```bash
curl --silent --show-error \
  --header "X-Agent-Service-Token: ${AGENT_SERVICE_TOKEN}" \
  "${BASE_URL}/api/sessions/${RUN_ID}"
```

```json
{
  "runId": "run-example",
  "agentId": "your-agent-id",
  "userId": "your-instance-user-id",
  "engine": "desirecore-engine",
  "messages": [
    {
      "id": "d8d53a7a-478e-4d96-970e-657dece814f7",
      "role": "user",
      "content": "Please review the release notes",
      "timestamp": 1792051200000
    }
  ],
  "options": {},
  "status": "idle",
  "createdAt": "2026-10-15T08:00:00Z",
  "updatedAt": "2026-10-15T08:00:00Z"
}
```

快照还可能带 `conversationId`、`forkedFrom`、团队或工作目录信息，以及可用的 `runtimeSession` 引用。`pendingAssistant` 若出现，是尚未定稿的输出检查点，独立于 `messages`；不要把它追加成已保存消息。该响应会移除运行时私有回放字段，图片引用可能还原成 data URL，响应体因此可能较大。

委派子 Run 在这个快照接口返回 `403 delegated_run_requires_inspect_view`。即使增加 `view` 参数也不会把它变成委派检查接口；请使用下面的逐 Run 消息检查视图。

## 分页读取逐 Run 消息 {#session-messages}

### `GET /api/sessions/:runId/messages`

| 查询参数 | 含义 |
|---|---|
| `offset` | 默认 `0`，源记录的行位置，不是字节偏移 |
| `limit` | 默认 `100`，本次要读取的源记录窗口大小；建议使用正整数 |
| `view` | 普通会话可省略；委派子 Run 必须显式使用 `inspect-run` |

```bash
curl --silent --show-error --get \
  --header "X-Agent-Service-Token: ${AGENT_SERVICE_TOKEN}" \
  --data-urlencode 'offset=0' --data-urlencode 'limit=100' \
  "${BASE_URL}/api/sessions/${RUN_ID}/messages"
```

```json
{
  "messages": [
    {
      "id": "d8d53a7a-478e-4d96-970e-657dece814f7",
      "role": "user",
      "content": "Please review the release notes",
      "timestamp": 1792051200000,
      "lineIndex": 0,
      "offset": 0
    }
  ],
  "total": 1
}
```

该接口没有 `hasMore`。下一页从**当前请求的 `offset + limit`** 开始，达到本次响应的 `total` 时停止。`total` 按源记录行数计数；空白、损坏记录可能被跳过，工具记录也可能经过显示去重，所以 `messages.length` 可能小于窗口大小，甚至整页为空。不能用返回长度推进或据此提前结束。

消息中的 `lineIndex` 是 Run 内行号，`offset` 是字节位置，二者仅供导航；稳定消息身份优先使用 `id`。`content` 可为字符串或内容块数组，不应当作始终是纯文本。图片、媒体和外置工具结果可能保留引用或预览；本接口不保证返回附件或工具输出的完整二进制/正文。附件读取见[附件与媒体](./09-attachments-and-media.md#download-attachment)。

### 委派检查视图

对一个已知且有权读取的委派 Run，使用相同地址并增加 `view=inspect-run`。这不会放宽用户归属检查，也不会让该 Run 出现在普通会话列表中。

仍在执行且有未落盘输出时，响应可能额外带 `live`：

```json
{
  "messages": [],
  "total": 0,
  "live": {
    "turnId": "turn-example",
    "text": "Working on the delegated task",
    "toolCalls": [],
    "timestamp": 1792051200000
  }
}
```

`live` 是可替换的临时显示快照，可能回退，也可能在终态或最终消息落盘后消失；它不计入 `total`，不能当作持久消息、回执或成功结论。只包含普通输出文本和有限工具状态；不要据此恢复工具输入或执行。`text` 最多 16,384 字符，`toolCalls` 最多 128 项。

## 读取合并历史 {#merged-history}

### `GET /api/sessions/messages/all`

需要展示一个智能体或一个对话的连续可见时间线时，使用此接口。它先按可信用户归属筛选，再选择 fork 家族的可见分支、合并来源消息并做公开投影，最后分页。它与逐 Run 消息的源行分页不同；`all` 也不表示所有执行分支或完整备份。

| 查询参数 | 含义 |
|---|---|
| `agentId` | 必填，目标智能体 ID |
| `conversationId` | 可选，精确限定该智能体下有权读取的对话谱系，例如已有的 `__manual:…` 会话 ID；不授予其他对话的读取权限 |
| `preferredRunId` | 可选，选择可见历史分支窗口；不是只返回该 Run，也不是访问凭据 |
| `order` | `desc`（默认，新到旧）或 `asc`；其他值按 `desc` 处理 |
| `limit` | 默认 `100`，范围 `0`–`1000`；`0` 仅返回空 `items`、总数与版本，且 `hasMore: false`，不表示取全部 |
| `offset` | 默认 `0`，完整合并视图中的条目位置；非负安全整数 |
| `expectedRevision` | 后续页携带首屏的 `historyRevision`，格式为 `h1:` 加 64 位小写十六进制字符 |

`limit` 与 `offset` 请使用规范十进制整数。服务兼容解析整数前缀，不应依赖混杂字符串或小数的转换结果。安全整数最大为 `9007199254740991`。

不传 `conversationId` 时，手动模式仍开启的智能体不合并独立手动会话；关闭手动模式后，已有手动会话会合并回默认时间线。传入 `conversationId` 时只读取该对话。已清除、已归档、委派子 Run、调度与 Webhook 专用执行时间线不会纳入；旧 Mention 的独立执行时间线也不混入，但已存在的可见 Conversation 来源消息可以出现。这些记录不代表新的非执行 Agent 引用已派发任务，也不授予访问其他 Run 或继续执行的权限。无可见历史时返回空页，不表示智能体不存在，也不会泄露他人的记录。

```bash
curl --silent --show-error --get \
  --header "X-Agent-Service-Token: ${AGENT_SERVICE_TOKEN}" \
  --data-urlencode "agentId=${AGENT_ID}" \
  --data-urlencode 'order=asc' --data-urlencode 'limit=100' \
  --data-urlencode 'offset=0' \
  "${BASE_URL}/api/sessions/messages/all"
```

```json
{
  "items": [
    {
      "runId": "run-example",
      "messageIndex": 0,
      "offset": 0,
      "sessionTime": "2026-10-15T08:00:00Z",
      "message": {
        "id": "d8d53a7a-478e-4d96-970e-657dece814f7",
        "role": "user",
        "content": "Please review the release notes",
        "timestamp": 1792051200000
      }
    }
  ],
  "total": 1,
  "hasMore": false,
  "historyRevision": "h1:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
}
```

`items` 每项封装 `runId`、`messageIndex`、`sessionTime` 与公开 `message`，持久化 Run 消息还可带字节 `offset`。这些项内位置不是下一页参数；下一页仍使用**请求的 `offset + limit`**，根据 `hasMore` 决定是否继续。`total` 计合并后的公开条目，不是各 Run 源行数之和。

**Mention 来源项**可能带 `message.mentionSourceOnly: true`，其外层 `runId` 为 `__mention_source:…`，没有真正的 Run 归属，也可能没有字节 `offset`。保留消息的 Mention 引用供显示；不要把合成 ID 传给 Run、续聊或恢复接口，不要把来源项补入模型回放。关联消息优先使用 `message.id`，不要跨所有 Run 仅按文字去重。

### 保持同一公开视图版本

1. 从 `offset=0` 开始，保存首屏 `historyRevision`。
2. 后续页保持相同的 `agentId`、`conversationId`、`preferredRunId`、`order` 和页大小，携带 `expectedRevision`。
3. 在所有页读完之前，暂存该轮结果。收到 `409 history_revision_changed` 时丢弃整轮已暂存页，从 `offset=0` 重新读取并取得新版本；不要拼接新旧页。
4. 只重试读取。不要因历史变化、敏感结果占位或读取错误重新提交对话、重跑工具或发起恢复。

```bash
# HISTORY_REVISION 为首屏响应的完整 historyRevision；其他筛选与首屏一致。
curl --silent --show-error --get \
  --header "X-Agent-Service-Token: ${AGENT_SERVICE_TOKEN}" \
  --data-urlencode "agentId=${AGENT_ID}" \
  --data-urlencode 'order=asc' --data-urlencode 'limit=100' \
  --data-urlencode 'offset=100' \
  --data-urlencode "expectedRevision=${HISTORY_REVISION}" \
  "${BASE_URL}/api/sessions/messages/all"
```

正文编辑、删除、分支或公开投影变化都可能使版本失效。`historyRevision` 是当前完整公开视图的摘要，不是持久游标、事务快照或增量日志。以后再次读取仍需重新确认版本。每页可能读取并排序完整可见历史，大历史应使用有限页数，避免无界并发读取。

## 搜索一个 Agent 的消息 {#search-messages}

### `GET /api/sessions/messages/search`

| 查询参数 | 含义 |
|---|---|
| `agentId` | 必填，目标 Agent ID |
| `q` | 可选，大小写不敏感的文本子串；省略时仅按内容类型筛选 |
| `type` | `all`、`image`、`file` 或 `tool`；省略或其他值按 `all` 处理 |
| `limit` | 默认 `50`；非负安全整数。`0` 表示从 `offset` 起返回全部剩余命中，此时 `hasMore` 为 `false`；大历史建议始终分页 |
| `offset` | 默认 `0`；非负安全整数，且与 `limit` 之和也必须是安全整数 |
| `preferredRunId` | 可选，选择默认会话的历史分支窗口；不是访问凭据，也不是“只查这一个 Run” |
| `previewChars` | 可选，整数 `1`–`8000`；先匹配原文，再裁剪展示预览。省略时保留完整提取文本 |

安全整数最大值为 `9007199254740991`。搜索按消息时间戳从新到旧返回文本命中；内容块中的普通文本会参与匹配，不是附件正文或工具结果的通用全文索引。`image` 标记沿消息的媒体/图片字段判断，不能据此断言所有附件均为图片。

搜索包含该用户的手动独立会话，默认不包含归档会话或委派子 Run。默认会话的 fork 家族会选择可见分支，避免重复命中；`preferredRunId` 限定相应历史窗口，但不排除独立的手动会话。无有效匹配分支时不会借此取得其他 Run 的权限。

```bash
curl --silent --show-error --get \
  --header "X-Agent-Service-Token: ${AGENT_SERVICE_TOKEN}" \
  --data-urlencode "agentId=${AGENT_ID}" --data-urlencode 'q=release' \
  --data-urlencode 'limit=50' --data-urlencode 'offset=0' \
  --data-urlencode 'previewChars=240' \
  "${BASE_URL}/api/sessions/messages/search"
```

```json
{
  "items": [
    {
      "runId": "run-example",
      "messageIndex": 0,
      "offset": 0,
      "messageId": "d8d53a7a-478e-4d96-970e-657dece814f7",
      "role": "user",
      "text": "Please review the release notes",
      "timestamp": 1792051200000,
      "hasImages": false,
      "hasFiles": false,
      "hasToolUse": false
    }
  ],
  "total": 1,
  "hasMore": false
}
```

命中还可能带 `toolNames` 和 `conversationId`。用 `runId` 与 `messageId` 关联消息；`messageIndex` 是源行号，命中里的 `offset` 是字节位置，不能直接当作下一页查询参数。搜索本身按请求的 `offset + limit` 翻页，并读取 `hasMore`。

## 读取对话话题总览 {#conversation-overview}

### `GET /api/conversation/:agentId/overview`

无查询参数或分页。返回活跃话题、最多 10 个近期话题，以及总话题数和已归档话题数；它是对话记忆总览，不能替代会话列表或全部原始消息。

```json
{
  "agentId": "your-agent-id",
  "activeMatters": [{ "id": "mat_example", "title": "Release review", "type": "task" }],
  "recentMatters": [],
  "totalMatters": 1,
  "totalArchived": 0
}
```

活跃项包含 `id`、`title`、`type`；近期项还可能带 `completedAt` 和 `summary`。没有对话记忆时可返回空数组和零计数；这不表示该 Agent 没有任何历史消息，也不证明 Agent ID 存在。

## 读取话题的原始消息 {#matter-messages}

### `GET /api/conversation/:agentId/matters/:id/full`

用总览返回的话题 ID 读取；无分页参数。来源可为活跃、近期或归档话题。成功返回 `{ "matterId": "…", "messages": [...] }`，数组是话题来源的公开条目，不能假定每项都与逐 Run 消息完全同形。

**每次最多读取 120 条来源消息**；超过时额外返回 `"truncated": true`。公开投影还可能省略内部条目，返回长度不代表来源总数。接口没有提高上限或继续翻页的参数；需要逐 Run 完整历史时，使用有权读取的真实 Run ID 和消息分页接口。

```json
{
  "matterId": "mat_example",
  "messages": [{ "role": "user", "content": "Please review the release notes", "timestamp": 1792051200000 }],
  "truncated": true
}
```


## 归档话题列表 {#archived-topics}

### `GET /api/manual-topics/archived`

跨当前用户的本机 Agent 读取已归档的手动话题，不返回消息正文或本机路径。使用实例所有者令牌，不接受调用方自报用户；该接口没有 Agent 筛选条件。

| 查询参数 | 规则 |
|---|---|
| `limit` | 默认 `50`，安全整数 `1..200` |
| `offset` | 默认 `0`，安全非负整数 |

服务按 `Number` 转换后校验安全整数；推荐十进制整数。零 limit、负 offset、非整数或无法转换的值返回 `400 {"error":"Invalid pagination"}`。

```json
{
  "items":[{"agentId":"agent-example","conversationId":"__manual:example","title":null,"archivedAt":"2026-10-29T00:00:00.000Z"}],
  "total":1,"hasMore":false
}
```

每项含 `agentId`、`conversationId`、可空 `title` 和 `archivedAt`；可选 `projectId`、`projectName`。标题优先用户命名，其次使用该话题近期已有标题的 Run；项目名称缺失时不抹掉项目 ID。按归档时间倒序，同时间按 Agent／话题 ID 排序。

每次请求重新读取当前可见数据，导入中、损坏或不可读的部分来源可能被省略；`total` 不代表无损备份数量。`hasMore` 为真时用原 `offset + limit` 续读。此接口没有 revision，期间归档／恢复会改变列表；需要一致显示时从首屏刷新。它不恢复话题或启动对话。

```bash
node history.mjs archived-topics --limit 50 --all-pages
```

示例不自动恢复，并在观察到 total 变化时停止分页。无可信用户时返回 `401`。

## 会话恢复引用 {#session-runtime-reference}

### `GET /api/sessions/:runId/runtime-state`

读取有权查看的 Run 所属持久会话身份及版本，响应使用 `Cache-Control: private, no-store`。这与[Run 实时状态](./04-conversations-and-runs.md#get-run-runtime-state)是不同接口，不返回 `running/idle` 等实时结局，也不执行模型或重发旧输入。

```json
{"runId":"run-example","teamId":null,"runtimeSession":null}
```

`teamId: null` 明确为个人作用域；旧实例省略该字段时归属未知，不能自动补成个人。`runtimeSession` 可为 `null`，表示此时没有可原位恢复的状态，例如已归档、清理或委派记录；它不表示会话已成功完成。有引用时形如：

```json
{
  "runId":"run-example","teamId":null,
  "runtimeSession":{"sessionId":"saved-session","revision":1,"scopeEpoch":0,"scopeSequence":3}
}
```

引用还可含 `boundModel`。这些字段描述恢复身份与版本，不构成执行授权，不保证后续提交仍可接纳；继续输入仍按[接纳与对账](./04-conversations-and-runs.md#request-reconciliation)处理。

不存在或不属于当前用户时返回 `404`。在已核实归属后发生本地恢复错误，会返回 `500`、`code: "SESSION_RESTORE_FAILED"` 及安全的 `error`／可选 `hint`，不能把它降级为 `runtimeSession: null`。保留诊断编号，请管理员检查历史存储；不要删除历史、换 Run 或自动重放旧输入。

```bash
node history.mjs runtime-reference run-example
```

## 工具结果与读取稳定性 {#history-result-privacy}

这些接口返回供显示和检索使用的消息视图。某些工具结果含凭据、界面内容等敏感信息，读取历史、会话快照或话题消息时，正文会改为占位提示。协议记录缺少可核验的工具调用身份、或身份信息矛盾时，也可能不返回结果正文。

对允许在历史读取接口中显示的普通工具结果，`toolUse` 项可额外带 `modelOutput`／`modelOutputRefs`，表示为模型准备的结构化结果文本或引用；它们与界面摘要 `summary` 不保证相同。按实际字段读取，缺席时不自行补取正文。

历史投影不是实际发送给模型的原始请求或完整协议存档。看到图片缩略图、文本摘要、图片引用或 `modelOutput`，不能据此确认模型实际收到图像像素或完整正文。需要核查实际传输时，按授权另查看对应调用的可用审计证据，区分仅组装与实际提交，保留明确的脱敏、截断或未知状态；提交证据也不证明模型已经理解或使用内容。

- `toolUse[].summary` 或内容块中的工具结果可能被替换；执行中或中断的工具摘要也可能缺席。不要依赖占位文字的固定措辞。
- 对被隐藏的结果，`modelOutput`、`modelOutputRefs`、`summaryRef`、`summaryIncomplete`、`externalizedPreview` 等正文引用或预览标记可能被移除。缺少引用不表示工具没有执行，也不表示可以自行拼接文件名取得正文。
- 判断工具结局时保留并读取实际的 `status`、`isError` 等状态字段。失败结果的占位仍表示失败；摘要中出现 `completed` 也不能证明本轮请求或整项业务成功。
- 需要敏感结果时，由有权访问的用户通过原工具或应用，优先只读查看已有结果；读取仍受该资源的授权范围约束。如果无法取得原结果，先说明缺失，不把重新执行有副作用的操作当作只读恢复。不要因为占位提示自动重跑工具、重复提交对话或代替用户批准操作。

同一条历史记录在不同读取时间可能因脱敏规则、显示去重或正在发生的写入得到不同的显示内容。消息 ID 和源行窗口用于定位，不保证正文始终逐字相同；这些读取接口也不代替完整备份或模型协议回放。上面的分页规则和请求终态判断仍分别适用。

## 可运行的读取示例 {#history-example}

**[下载 history.mjs](pathname:///api-examples/history.mjs)**。需要 Node.js 22 或之后版本，不需要安装 npm 依赖。

```bash
export DESIRECORE_URL='https://your-instance.example'
export DESIRECORE_TOKEN='your-existing-owner-token'
export DESIRECORE_AGENT_ID='your-agent-id'

node history.mjs list --limit 20 --all-pages
node history.mjs session run-example
node history.mjs messages run-example --limit 100 --all-pages
node history.mjs messages delegated-run-id --inspect-run
node history.mjs all --order asc --limit 100 --all-pages
node history.mjs all --conversation-id '__manual:existing-conversation' --limit 0
node history.mjs search --query 'release' --preview-chars 240 --all-pages
node history.mjs overview
node history.mjs matter mat_example
```

示例先验证实例握手，再发起 GET；不会提交查询、续聊或撤销运行。默认每个命令只读一页，`--all-pages` 每次尝试最多读取 20 页，可用 `--max-pages` 调整。输出为逐行 JSON，包含历史正文，请按私密数据保存。

`list` 用 `--include-archived` 包含归档；`search` 另支持 `--type`、`--preferred-run-id` 和 `--preview-chars`。`messages` 的检查视图仅通过显式 `--inspect-run` 开启。`all` 支持 `--conversation-id`、`--order` 和 `--preferred-run-id`；后续单页用 `--offset` 与 `--expected-revision` 配对读取。

退出码 `0` 表示请求的读取成功，`1` 表示配置或 HTTP 请求失败，`2` 表示翻页达到设定上限、观测到总数变化或持续版本冲突而停止，或话题响应被截断。后续读取位置见停止记录中的 `nextOffset`；`all` 同时保留 `historyRevision`。版本冲突停止记录给出 `restartOffset: 0`，不能从旧位置继续。

`all --all-pages` 暂存当前尝试，版本冲突时丢弃后从首屏重读，默认最多重启一次（`--max-restarts` 可调整），每次仍受 `--max-pages` 限制。成功后输出同一版本的页；达到页数上限时输出带版本的部分窗口并以 `2` 退出。`all --limit 0` 只读取一次元信息。

其余分页接口没有跨页一致性版本。执行中追加、编辑或清理历史，都可能让多次读取出现重复或遗漏。示例发现 `total` 变化会停止，但不能检测总数不变的内容改写；不要把一次分页扫描当成固定时点的审计快照。

## 常见错误 {#history-errors}

| HTTP / 错误 | 处理方式 |
|---|---|
| `400 agentId is required` | 合并历史或搜索时提供真实 Agent ID |
| `400 invalid_history_page` | 合并历史的 `limit` 使用 `0`–`1000`，检查非负安全整数 `offset` 和完整 `expectedRevision` 格式 |
| `409 history_revision_changed` | 丢弃该轮所有页，从首屏重新读取；不要重跑执行 |
| `400 Invalid history page parameters` | 搜索的 `limit`、`offset` 使用非负安全整数，并检查 `previewChars` 范围 |
| `400 Invalid runId` | 使用会话列表返回的 Run ID，不传路径或运行时 session ID |
| `401` | 检查实例令牌；若为 `User not authenticated` 或 `User not found`，请管理员检查当前实例用户资料 |
| `403 delegated_run_requires_inspect_view` | 对已授权的委派 Run 使用 `/messages?view=inspect-run`，不调用完整快照接口 |
| `404 Session not found` 或带 Run ID 的同类错误 | 记录不存在、已清除、不可读或归属不符；不要换身份或猜其他 ID 重试 |
| `404 Matter messages not found: …` | 话题或可读取的来源消息不存在；从当前总览重新选择；空的归档来源也可能无法返回消息 |

认证、服务尚未就绪、来源限制及代理返回 HTML 的处理，见[错误与排查](./03-errors-and-troubleshooting.md)。
