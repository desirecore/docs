---
title: 集成与 API
description: 连接实例、执行对话、配置 Agent Webhook，并接入模型代理和工作流服务。
slug: /api
sidebar_position: 0
keywords: [API, 集成, Webhook, Agent Service, 接入, 认证]
---

# 集成与 API

你可以让自己的业务系统调用 DesireCore，也可以让 DesireCore 连接你的业务系统。例如，让工单系统调用已部署的智能体团队，或让外部事件触发管理员配置的工作流。先确认要调用谁、从哪个服务接入，再取得对应地址和凭据。

## 选择接入方式

| 你想做什么 | 所需条件 | 阅读指南 |
|---|---|---|
| 让用户在“我的应用”里打开自己的网页或服务 | 静态网页或带 HTTP 服务的应用项目 | [开发与发布应用](../02-user-guide/09-capabilities/11-app-development.md) · [端口与启动排错](../02-user-guide/09-capabilities/12-app-runtime.md) |
| 在业务后台提交独立文本、原生对话或运行 UI 导出的智能体团队 | Node.js 22+、应用授权；原生对话和团队需要客户专用 standalone 实例及对应授权 | [Node.js SDK 与团队部署](./15-node-sdk.md) |
| 用自己的程序连接实例 | 管理员提供 HTTPS 地址和实例访问令牌 | [连接与认证](./01-connection-and-auth.md) |
| 由部署所有者直接提交对话并观察结果（HTTP / Socket.IO） | 实例所有者访问权限、Agent ID；运行示例需要 Node.js 22+ | [对话与 Run](./04-conversations-and-runs.md) |
| 读取历史、分页消息与搜索 | 实例所有者访问权限、已知 Agent 或 Run | [会话历史与消息](./08-session-history-and-messages.md) |
| 上传附件、提交文件引用或访问媒体 | 实例所有者访问权限；媒体播放使用短期签名链接 | [附件与媒体](./09-attachments-and-media.md) |
| 从外部事件触发智能体 | 已启用事件和 Agent 级 Webhook secret；所有者配置需服务支持 `webhookManagement` | [Agent Webhook](./02-agent-webhook.md) |
| 通过本机代理调用模型协议 | 正在运行的本机代理和绑定供应商的安全 token；本机代理入口不代表在本机推理 | [模型代理](./05-model-proxy.md) |
| 触发现有工作流 | 独立 Workflow Service 地址、服务令牌和管理员提供的定义 | [工作流集成](./06-workflow-integration.md) |
| 将 HTTP 合同导入工具 | 选择对应服务的规范文件 | [OpenAPI 下载](./07-openapi.md) |
| 让 DesireCore 调用你的业务服务 | 通过 MCP、工具或技能连接 | [MCP 服务器连接](../02-user-guide/09-capabilities/03-mcp-integration.md)与[集成能力概览](../02-user-guide/09-capabilities/06-integrations-overview.md) |
| 排查上游网络、观察近期工具调用和已记录用量 | 实例所有者访问权限 | [实例诊断与用量](./10-observability.md) |
| 读取任务板、任务详情及活动 | 实例所有者访问权限、任务板能力 | [TaskBoard 读取](./11-taskboards.md) |
| 列出对象或从已配置存储下载 | 实例所有者访问权限、对象存储能力和已配置连接 | [S3 对象读取](./12-object-storage.md) |
| 读取临时 Worker 记录 | 父 Run 所属用户权限 | [临时子智能体记录](./13-subagent-records.md) |
| 恢复团队归档或绑定精确工作流定义 | 部署者管理令牌、已配置的相关服务 | [实例管理](./14-instance-management.md) |

## 凭据与结果

SDK 业务应用使用 `X-DesireCore-App-Token`，只获得所授予的操作和目标范围。Agent Service 所有者接口使用 `X-Agent-Service-Token`，仅交给受信的部署所有者程序，不用它代替应用令牌。外部智能体 Webhook 使用 `Authorization: Bearer <Webhook secret>`；Workflow Service 使用独立服务地址及 `X-Workflow-Service-Token`。模型代理使用绑定供应商的安全 token；模型供应商 API Key 不能代替实例访问令牌。

握手的 `200` 证明该次请求已通过认证，仍需核对实际实例身份、能力和所需授权。下面几种成功接收的含义不同，都不是业务交付证明：

- **SDK 应用**：按原请求查询 `admission`（接纳）、`execution`（执行）和 `result`（结果）；只有 `admission: committed`、`execution: completed` 且 `result.status: available` 时才展示对应正文。
- **所有者直接对话**：HTTP 提交返回 `202` 表示接纳（也可能是原提交的重复响应），按原请求对账及 Socket.IO 事件观察，再核对执行回执和结果。
- **智能体 Webhook**：HTTP `200` 中的 `accepted: true` 表示收到触发；不证明本轮已经完成。
- **工作流 Webhook**：HTTP `200` 中的 `status: "started"` 表示已安排异步运行；用返回的 Run ID 观察 SSE 和历史。终态事件和实际交付仍需分别核对。

## 兼容性与稳定性 {#api-compatibility}

接入前验证握手与所需能力，并按具体端点处理状态码、字段和异步结果。连接成功不代表所有功能都可用；不同服务和接入方式的地址、凭据及协议不能互换。

- 请求严格按对应 Schema 发送；不要把某个端点的额外字段或响应外壳套用到其它端点。
- 响应允许扩展时，可以忽略未使用的新增可选字段；仍要校验实例身份、必要字段和已知状态。遇到未知状态或缺席字段时保留未知，不自动补成 `idle` 或成功。
- OpenAPI 的 `info.version` 标识接口描述文件的修订，不是所有服务的统一兼容承诺，也不是客户端生效版本。具体支持条件见相应指南与实例返回值。
- 历史读取是显示视图，可能含脱敏占位并省略正文引用；详见[历史结果的读取边界](./08-session-history-and-messages.md#history-result-privacy)。网络超时、断线和结果未知时，所有者直接对话按[接纳对账](./04-conversations-and-runs.md#request-reconciliation)处理；SDK、智能体 Webhook 和工作流按各自指南恢复或查询，不直接创建新的执行。

## 开始接入

1. 向管理员取得实际服务地址与对应凭据。远程调用使用经过证书验证的 HTTPS 地址。
2. 完成连接验证或所选指南中的最小示例。
3. 检查实际响应与结果交付。遇到失败时参见[错误与排查](./03-errors-and-troubleshooting.md)。

:::tip 文档地址与实例地址
`https://docs.desirecore.com/api` 是文档页面。调用接口时，使用你自己的实例地址，例如 `https://agent.example.com`。
:::
