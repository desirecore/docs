---
title: Node.js SDK 与团队部署
description: 从 DesireCore 导出已调试的智能体团队，在客户专用实例加载，使用 Node.js 和 TypeScript 发起多轮对话、查询结果和取消请求。
slug: /api/node-sdk
sidebar_position: 15
keywords: [Node.js, TypeScript, SDK, 团队部署, 多轮对话, 委派]
---

# Node.js SDK 与团队部署

你可以在 DesireCore 中调试智能体团队，再让客户的后台服务调用同一套团队配置。例如，工单系统可以请主管读取共享目录中的报价单、委派复核员检查，并在审批通过后写回文件。客户无需在代码中重写团队规则、角色或委派流程。

## 选择接入方式 {#choose}

在受信后端使用 Node.js 22 或更高版本。以下示例针对闭源公开预览 SDK，许可证标识为 `UNLICENSED`。实际版本及能否安装以 npm 当前官方返回为准。预览版的包版本、HTTP 契约版本和客户端版本分别编号。

安装前先核对 npm 的版本标签与可用性。`@preview` 跟随预览发布，`@latest` 是默认标签，省略标签通常也会安装 `latest`。标签可能变动。以下示例固定为正式 v10.0.228 对应的 SDK `0.0.0-preview.5` 和 v1 契约 `1.0.0-preview.3`，不表示 npm 当前的最新版本。复现本例请固定安装以下版本并保留锁文件。

```bash
npm view @desirecore/sdk dist-tags
npm install --save-exact @desirecore/sdk@0.0.0-preview.5
```

| 接入方式 | 授权及调用 |
| --- | --- |
| 独立文本请求 | 普通应用授权。在 `@desirecore/sdk/v1` 调用 `requests.prepare({ agentId, input })`，每次独立处理，不执行工具。 |
| 单个智能体的原生对话 | 客户专用实例的显式原生授权。传入 `agentId`、`conversationRef` 和 `input`，使用该智能体的记忆、工具、文件和委派能力。 |
| 导出团队的原生对话 | 客户专用实例的团队授权。先加载部署包，每轮携带团队、主管和话题标识。 |

这三种接入都使用应用令牌和 standalone Agent Service 的主 HTTPS 地址，例如 `https://agent.example.com`。不要附加 `/api`。桌面内嵌服务和明文伴生端口不提供应用接口。`@desirecore/sdk` 根入口供部署所有者使用[实例凭据](./01-connection-and-auth.md)。业务后台只使用 `@desirecore/sdk/v1`，不要向它交付所有者令牌。

## 在 UI 导出团队 {#export}

1. 为主管和每名成员选择固定模型，配置技能与工作目录，核准团队名册和共享规则。在团队对话中试运行一次实际任务。
2. 打开团队的导出窗口，勾选 **导出 SDK 团队部署包**。请检查全局技能、成员私有记忆、团队共享文件、成员工作区与已登记外部目录，移除不应交付的业务资料或密钥。保存 ZIP，安全传给客户。普通备份不能用于此接口。
3. 客户收到的是导出时的运行配置和工作文件。开发者的对话历史、实例凭据与本机审批记录不会随包迁移。首次调用会开启新的业务话题。

当前要求成员只属于这一个团队，无父团队、额外用户级指令或用户全局工作目录。动态选路、已启用的外部 MCP 服务或 Webhook、本机凭据绑定、市场技能合集等依赖当前无法完整迁移。若导出或加载被拒绝，请处理提示中的依赖后重新测试和导出。部署包最大 64 MiB，展开最多 256 MiB、1 万个文件，导出时会预留压缩开销。

## 由实例所有者授权 {#grant}

每个客户使用空白的专用 standalone 实例、独立系统账户或容器，并配置等价的模型端点、工具、数据和权限。实例仅保留一份 SDK 授权。主管可以委派给成员，因此需审查所有成员的能力及包内可执行内容。话题标识不能隔离不同客户。

在提供 `sdk:grants` 命令的部署环境中，将 `DESIRECORE_HOME` 指向目标实例的绝对数据目录。核对包内清单后，由所有者签发授权。以下示例的团队为 `support`，主管为 `lead`。

```bash
npm run --silent sdk:grants -- issue --app helpdesk --agents lead \
  --operations submit,read,cancel --dedicated-native-conversation \
  --team support --approve-team-archive ./support.zip \
  --provider-map source_id=customer_id
```

- 替换示例 ID 和路径。配置 ID 不同时须明确映射，多个映射用英文逗号分隔。两端 ID 相同可省略 `--provider-map`。目标供应商类型和模型必须匹配且已启用。
- 授权绑定团队、唯一主管和原包 SHA-256，同时核准包内名册和规则。不要修改或重新压缩 ZIP。新包须重新审阅授权，不能覆盖同名资源。工具审批仍按客户实例的实际策略进行。
- 仅将签发结果中的应用令牌交给受信后端。通过密钥管理工具设置 `DESIRECORE_APP_TOKEN`，将 `DESIRECORE_URL` 设为 HTTPS 地址。私有 CA 可在启动 Node.js 前配置 `NODE_EXTRA_CA_CERTS`。
- 在能访问实例主端口的环境等待 `GET /health` 返回 `fullReady: true`，确保初始技能安装完成。默认反向代理可能未开放该探针。只看到 `status: ok` 时，团队加载和新提交仍可能返回 `SDK_TEAM_STARTING`。

## 运行一张工单 {#example}

下载 [sdk-team.mjs](pathname:///api-examples/sdk-team.mjs)，放入刚才安装 SDK 的目录。将业务问题写入 UTF-8 文件 `question.txt`，例如“请让复核员检查共享目录中的报价单，告诉我是否需要修改”。文件工具读取实例上的文件。示例通过标准输入传入问题文本，报价单需已在部署包或目标工作目录中。

```bash
node sdk-team.mjs load ./support.zip
node sdk-team.mjs send ./event-1.json ticket_42 < question.txt
node sdk-team.mjs status ./event-1.json
```

`load` 返回 `teamId`、主管 `agentId`、其余 `memberIds` 及 `sha256`。重复加载同一原包会核对部署状态，保留运行后的记忆与工作文件；加载成功不等于已经实际执行工单，后续派发仍需满足当前授权与运行依赖。示例在提交前独占创建状态文件，保留去掉输入正文的原始引用。请使用受保护的持久目录，已有文件不会被覆盖或再次提交。

- 状态为 `awaiting_approval` 时，由有权限的人在 DesireCore 完成审批。超时或重启后，使用原文件执行 `status`。等待超时只停止本地等待。
- 本轮结束后，用 `node sdk-team.mjs send ./event-2.json ticket_42 < followup.txt` 继续。复用话题，每轮单独保存状态。其他工单请换话题。
- 要取消本轮，先停止自己队列中尚未发出的提交，再用 `node sdk-team.mjs cancel ./event-1.json` 并查询状态。取消结果可能为 `requested`（已请求）、`already_terminal`（已结束）或 `unconfirmed`（未确认）。这些不是原轮的具体终态；仍需查询本轮结果，已完成的操作不会回滚。

## 在 TypeScript 中接入 {#typescript}

```ts
import { readFile } from 'node:fs/promises'
import { createSdkClient, type SdkRequest } from '@desirecore/sdk/v1'

export async function openTeam(baseUrl: string, token: string, zipPath: string) {
  const client = await createSdkClient({ baseUrl, token })
  const { agentId, teamId } = await client.teams.load(await readFile(zipPath))
  const { requests } = client
  return {
    prepare(conversationRef: string, input: string) {
      return requests.prepare({ teamId, agentId, conversationRef, input })
    },
    async sendSaved(request: SdkRequest) {
      await requests.submit(request)
      return requests.wait(request, { timeoutMs: 60_000, maxReplays: 0 })
    },
    status: requests.get,
    cancel: requests.cancel,
  }
}
```

通过 `const team = await openTeam(baseUrl, token, './support.zip')` 加载团队，再用 `team.prepare('ticket_42', input)` 准备请求。每个业务事件在数据库中按唯一键原子保存请求，仅首次插入成功后调用 `team.sendSaved(request)`。重复事件先用所保存的完整请求核对输入正文、智能体、团队及话题。任一项变化都先核实是不是新的业务意图，不要覆盖旧记录或把旧结果归到新任务。对于内容相同的重复事件、响应丢失或进程重启，取出原引用并调用 `team.status(request)`。必须保留原准备时间；只读查询和取消可以使用仅去掉 `input` 的副本，但该副本不能再次提交。对话引用使用 1–96 个英文字母、数字、下划线或短横线。

上例 `maxReplays: 0` 禁用了等待期间的自动重放。提交或等待异常时先按原引用查询；等待超时并没有发出取消命令。只读查询和取消旧请求仍需当前对应权限，但不要求团队的运行依赖仍然可用；遇到成员、技能或模型不可用时，先对账，再恢复新派发，不要直接重载或重发来判断旧轮是否完成。

只有 `admission === 'committed'`、`execution === 'completed'` 且 `result.status === 'available'` 时，才展示 `result.text`。结果未知或过期时，请保留原记录，由实例所有者核对。不要换 ID 重发可能已经执行过的业务动作。

## 升级和回退 {#upgrade}

先核对正在使用的入口和协议。当前 npm 默认安装也可能得到预览版。下表列出预览版已验证的范围，稳定版支持期限与弃用日期尚未公布。

| 应用客户端 | 包内 v1 契约 | 可用范围 |
| --- | --- | --- |
| `0.0.0-preview.3` | `1.0.0-preview.1` | 独立文本请求和原请求对账 |
| `0.0.0-preview.5` | `1.0.0-preview.3` | 兼容独立文本。原生对话、文件、工具、委派和团队加载还需要配套服务、授权和目标环境 |

1. 保存现有的 `package.json`、锁文件和未决请求记录。对每个业务意图保留完整引用，包括原实例、协议、授权主体、请求 ID、准备时间以及已有的话题和团队标识。凭据单独保管。
2. 在隔离实例固定安装目标版本。用应用凭据核对 `client.capabilities`、`await client.agents()` 和所需权限，确认原请求可查。原生对话需要 `nativeConversation`，团队还需核对 `team` 中的标识和摘要。能力缺失或认证失败时停下排查，切勿改用实例所有者令牌。
3. 如果对账失败、出现重复副作用或授权范围变化，暂停新提交。恢复旧包清单和锁文件，再执行 `npm ci`。回到 preview.3 时只让它处理独立文本。保留 preview.5 和兼容服务处理已有原生对话和团队请求。单独回退客户端不会回退服务端数据。
4. 用原入口和完整引用查询旧单。根入口的存量请求继续沿原协议对账。响应丢失或结果未知时，先用服务端回执核对副作用，避免生成新 ID 重发。若旧服务读不出新授权，恢复能读取原数据的服务和配置，勿删除授权字段。

## 排查接入问题 {#errors}

| 现象 | 如何处理 |
| --- | --- |
| `UNSUPPORTED_CAPABILITY`、`SDK_FORBIDDEN` | 核对应用授权的操作与目标、`client.capabilities.nativeConversation` 和 `client.capabilities.team`。旧授权需要重新签发。 |
| `SDK_TEAM_INVALID`、`SDK_TEAM_MISMATCH` | 确认使用已核准的部署包原件，核对主管、团队、授权摘要和请求引用。 |
| `SDK_TEAM_CONFLICT` | 目标存在同名资源或正在导入。等待当前操作结束，核对已有部署，必要时改用空白实例。 |
| `SDK_TEAM_NOT_READY` | 检查模型、成员、规则核准、技能与目录配置。重新加载不能恢复已撤销的审批。 |
| `REQUEST_BODY_MISMATCH`、`TARGET_MISMATCH` | 检查原请求、实例、应用主体与话题。不要改投其他团队或单独的智能体。 |

SDK 与 UI 复用原生团队运行流程。要复现调试结果，请对照两端的有效权限、模型版本、外部数据与工作文件初态。真实模型采样会影响措辞和工具选择。直接接入 HTTP 时，请参阅 [SDK v1 OpenAPI](pathname:///openapi/sdk-v1.json)。
