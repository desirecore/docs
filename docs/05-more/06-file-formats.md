---
title: 文件格式说明
description: AgentFS 中各文件的格式规范和结构说明
keywords: [文件格式, AgentFS, agent.json, instructions.md, SKILL.md, 记忆, 准则]
---

# 文件格式说明

:::info 生效版本
`v10.0.179+`（长期指令 `instructions.md`）。
:::

AgentFS 把智能体的身份、行为、记忆、技能和运行策略保存为普通文件。你可以通过界面编辑，也可以在了解字段含义后直接修改文件。

## 读取与导出格式矩阵

| 格式 | 读取支持 | 导出支持 | 说明 |
|------|----------|----------|------|
| Markdown (`.md`) | 是 | 是 | 聊天、文档和 Skill 的主要文本格式 |
| PDF (`.pdf`) | 是 | 是 | 支持文本提取、按页视觉读取、长 PDF 分段读取 |
| Word (`.docx`) | 是 | 是 | Office 类技能可读写，SuperDoc 可导出 |
| Excel / CSV | 是 | 视技能而定 | 数据分析和表格处理常用 |
| PowerPoint | 是 | 视技能而定 | 演示文稿技能可处理 |
| 图片 | 是 | 是 | 支持视觉理解、对话嵌入、图像生成 |
| draw.io (`.drawio`) | 是 | 是 | 图表可在本地 draw.io 编辑器中打开 |
| ZIP | 是 | 是 | Agent、Team、Skill 导入导出 |

PDF 读取会根据文件大小和内容选择策略：文字页优先文本提取，扫描页或图表页可渲染为图片交给视觉模型；大文件会按范围读取，避免一次性加载过多内容。

**检查 JSON / YAML 文件结构**：如果智能体可以使用 `StructuredFileValidate`，可以让它按你提供的 JSON Schema 检查已经取得读取权限的一份 JSON 或 YAML 文件，例如“只校验 `sample.yaml` 是否符合 `sample.schema.json`，不要修改文件”。这里使用受限的本地 Draft-07 校验（`bounded-local-draft7-v1`），文档不超过 512 KiB，Schema 不超过 64 KiB，两个文件都须在读取授权范围内；Schema 必须是单独的严格 JSON 文件，仅支持 `#/` 开头的本地 JSON Pointer 引用，不下载网络引用，不自动补默认值、调整类型或拼接多个文件。这不是服务器或外部应用实际加载配置的测试。

v10.0.235 修正了这类结构校验的 YAML 版本和数字精度处理。假设示例 YAML 有 `flag: yes` 和 `qty: 012`：显式声明 `%YAML 1.1` 时，前者是布尔值 `true`、后者是八进制数 10；声明 `%YAML 1.2` 或没有声明时，在本校验器中分别是文字 `yes` 和数字 12。如果本来需要文字，应加引号（如 `"yes"` 或 `"012"`），并按 Schema 中要求的类型检查。此校验器不接受多文档、重复键、锚点、别名、合并键或显式标签；可能导致数字精度丢失的输入也会拒绝，不会悄悄按近似数值校验。

实际校验完毕后看返回的 `valid`：`true` 表示原文件按这份 Schema 的受支持规则检查通过，`false` / `SCHEMA_MISMATCH` 表示校验执行了但不匹配，和工具无法完成校验是不同结果。如果文档或 Schema 不是正确 UTF-8，v10.0.235 会分别报告 `STRUCTURED_VALIDATION_DOCUMENT_UTF8` 或 `STRUCTURED_VALIDATION_SCHEMA_UTF8`；先确认并修复对应文件编码，再尝试校验。存在不匹配位置时可查看返回的 `pointer`；用文档和 Schema 的 SHA-256 摘要核对是否是你要检查的当前版本，文件内容变更后需要重新校验。结构符合不等于业务数据正确、配置已经生效或真实任务运行成功。

## agent.json -- 智能体身份配置

每个智能体根目录下都有 `agent.json`，用于定义智能体身份、默认模型、权限和运行时注入策略。下文示例按正式版 v10.0.228 的 schema 说明结构，并非推荐配置。请通过界面管理当前运行实例，不要复制凭据或假设某个模型可用。

```json
{
  "$schema": "https://desirecore.net/schemas/agentfs/v1/agent-config.json",
  "name": "法律顾问",
  "version": "1.2.0",
  "description": "专业合同审查与法律咨询",
  "avatar": {
    "char": "法",
    "color": "blue"
  },
  "llm": {
    "routingMode": "smart",
    "smart": {
      "profile": {"tier": "balanced"}
    },
    "maxRetryDelayMs": 32000
  },
  "env": {
    "enabled": true,
    "includeWeekday": true,
    "includeLocalTime": true,
    "includeSessionStart": true
  },
  "heartbeat": {
    "enabled": false
  },
  "tool_permissions": {
    "denied": ["PowerShell"]
  },
  "mcp_servers": {},
  "accepts_handoff": true,
  "accepts_messages": true,
  "max_concurrent_sessions": 3
}
```

### 常用字段

| 字段 | 类型 | 说明 |
|------|------|------|
| `name` | string | 智能体显示名称，必填 |
| `version` | string | 智能体内容版本号，使用 semver |
| `description` | string | 一句话描述，显示在详情页和市场 |
| `avatar` | object | 头像字符和颜色 |
| `llm` | object | 当前智能体默认模型配置 |
| `env` | object | systemPrompt 中的日期、时间和会话起点注入配置 |
| `heartbeat` | object | 心跳能力开关；检查内容写在 `heartbeat/HEARTBEAT.md` |
| `tool_permissions` | object | `allowed` 缺省或空数组不增加白名单限制；`["none"]` 禁用所有工具，`denied` 进一步收窄范围 |
| `mcp_servers` | object | 智能体专属 MCP Server 配置 |
| `webhooks` | object | 外部 Webhook 触发配置 |
| `agents` | object | 子代理定义 |
| `capabilities` | string[] | 能力标签 |
| `trigger_patterns` | string[] | 简单触发词匹配 |
| `repository` | object | 远程仓库、分支和发布连接配置 |

### `mcp_servers` 外部能力配置

键是服务器 ID，值是一台服务器的配置。MCP 工具名使用 `{服务器ID}__{工具名}`。

| 字段 | 说明 |
|------|------|
| `transport` | `stdio`、`streamable-http` 或兼容旧服务的 `sse` |
| `enabled` | 是否启用连接；缺省时非严格模式开启、严格模式关闭 |
| `command`、`args`、`env` | stdio 启动程序、参数数组和环境变量 |
| `cwd` | stdio 的显式工作目录，缺省沿用 Agent Service 进程工作目录，而不是智能体或会话工作目录 |
| `url`、`headers` | HTTP 或 SSE 的端点与请求头 |
| `oauth` | 远程服务器的 OAuth 客户端覆盖配置 |
| `version_negotiation` | stdio 与 Streamable HTTP 使用 `auto`、`legacy` 或 `modern`，缺省 `auto` |
| `sampling` | 显式 Sampling 授权及额度，缺省禁用 |
| `server_instructions` | `include`（缺省）或 `ignore`；仅本轮工具池有该服务器的工具、资源或 Prompt 时适用 |
| `skills` | `include`（缺省）或 `ignore`；不因此禁用服务器工具、资源或 Prompt |
| `elicitation` | 默认允许表单与 URL 模式；无交互能力的后台运行会取消交互请求 |

:::info 生效版本
`v10.0.202+`（`version_negotiation` 的双时代行为与轮级 Sampling 额度）。
:::

```json
{
  "requiredClientVersion": "10.0.202",
  "mcp_servers": {
    "docs": {
      "transport": "streamable-http",
      "url": "https://mcp.example.com/mcp",
      "enabled": false,
      "version_negotiation": "auto"
    }
  }
}
```

若发布的智能体使用非默认协议策略，将 `requiredClientVersion` 至少设为 `10.0.202`。SSE 配置不接受 `version_negotiation`。

`sampling` 需要同时提供 `enabled: true`、`max_tokens`（1–32768）和 `max_requests_per_query`（1–32）。额度按发起请求与服务器计算，每条嵌入采样分别计数，失败、拒绝和取消也计入，重连保留本轮已用额度。

这是部分配置结构示例，端点仅为示意且连接已关闭。`env` 或 `headers` 中的密钥使用 `{{secrets.<key>}}` 引用，不写明文。Sampling 可能触发模型推理并产生费用。发布依赖 `server_instructions`、`skills` 策略的包时，`requiredClientVersion` 至少为 `10.0.204`。服务器说明标记来源，单服务最多 4,000 字符、总量最多 12,000 字符；出现在提示词组装结果中不等于实际发送。

### `llm` 模型配置

`llm` 是智能体级默认模型配置。旧的 `runtime` 模型字段只作为兼容输入，保存和新建配置时应使用 `llm`。

| 字段 | 说明 |
|------|------|
| `routingMode` | `smart` 自动选择或 `fixed` 固定模型 |
| `smart.profile.tier` | 自动模式必需：`flagship`、`balanced` 或 `lightweight` |
| `smart.providerPolicy` | 可选的供应商顺序与允许的供应商 ID；显式白名单限制选择范围 |
| `provider` | 供应商协议标识，例如 `anthropic`、`openai`、`deepseek` |
| `providerId` | 供应商实例唯一 ID，用于同协议多供应商或同名模型场景下精确绑定 API Key |
| `model` | 所选供应商实例实际可用的模型 ID |
| `reasoning` | 推理偏好：`auto`、`off` 或至 `max` 的支持档位 |
| `thinkingBudgets` | `minimal`、`low`、`medium`、`high`、`xhigh` 的可选预算覆盖；不填写沿用缺省值 |
| `maxRetryDelayMs` | API 调用失败时的最大重试延迟 |

### `env` 环境注入

`env` 控制智能体是否在 systemPrompt 中获得当前日期、本地时间、时区和会话起始时间。跨日继续会话时，系统会自动追加提醒，避免智能体误以为仍是旧日期。

| 字段 | 默认值 | 说明 |
|------|--------|------|
| `enabled` | `true` | 是否启用环境信息注入和跨日检测 |
| `includeWeekday` | `true` | 日期中是否包含星期 |
| `includeLocalTime` | `true` | 是否包含本地时间和时区 |
| `includeSessionStart` | `true` | 是否包含会话起始时间 |
| `template` | 无 | 自定义 env 模板，支持 `{date}`、`{weekday}`、`{localTime}`、`{tz}`、`{sessionStart}` |

### `heartbeat` 心跳开关

`heartbeat.enabled` 是智能体级心跳开关。心跳的检查清单写在 `heartbeat/HEARTBEAT.md`，用户级频率、安静时段、Snooze 和冷却时间等偏好由心跳设置保存。

| 字段 | 默认值 | 说明 |
|------|--------|------|
| `enabled` | `false` | 是否允许该智能体运行心跳巡检 |

## persona.md -- 人格档案

`persona.md` 定义智能体如何表达、如何组织回答、偏好什么沟通方式。它应该是可执行规范，而不是营销文案。

```markdown
## 我希望你怎么回答
- 先给结论，再给理由；少客套。
- 有歧义时先问关键问题；不影响推进时标注假设继续。

## 我不想看到什么
- 模板腔或过度共情
- 没有结论的泛泛分析

## 不确定时
- 说明不确定点，并给验证路径；必要时升级给人。
```

`persona.md` 保存角色、表达风格和沟通方式。安全边界与确认规则放在 `principles.md`，稳定职责与交付要求放在 `instructions.md`，避免同一条要求在多个文件重复维护。上例为普通 Markdown 兼容写法；未检测到分层时使用全文并提示警告。如需分层，按 `## L0`、`## L1`、`## L2` 标题配置。

## principles.md -- 行为准则

`principles.md` 定义必须遵守的规则、安全红线和升级路径。

```markdown
## 必须做
- 涉及金额操作前必须确认
- 修改文件前说明将改动的范围
- 任务完成后生成回执

## 绝不做
- 不发送未经确认的对外消息
- 不删除用户文件，除非用户明确要求并确认

## 升级路径
- 遇到法律风险判断不确定时，升级给用户
- 金额超过 10,000 元的操作必须升级
```

`绝不做` 和安全红线通常应保持简洁明确。这类约束会影响智能体的长期行为，不应该写成模糊建议。此无分层示例与 `persona.md` 使用同样的全文兼容行为；正文不授予工具权限，也不改变运行审批。

## instructions.md -- Agent 专属长期指令

`instructions.md` 是智能体根目录下的可选文件，保存长期职责、默认工作策略和交付标准。例如，同一个法律顾问在每次审阅中都要交付哪些内容：

```markdown
# 合同审阅职责

审阅合同前，先明确交易目的、合同版本和重点条款。

交付包含风险摘要、逐条意见、建议修改和待用户决定的问题。
每项意见附原文位置；缺少依据时说明不确定点，不编造条款或事实。
```

### 内容放在哪里

| 内容 | 归属 |
|------|------|
| 角色定位、语气和表达风格 | `persona.md` |
| 行为边界、禁区和优先级 | `principles.md` |
| 这个 Agent 的长期职责、默认工作策略和交付标准 | `instructions.md` |
| 详细操作步骤、较长 SOP、模板和参考资料 | `skills/*/SKILL.md` 及其 `references/` |
| 用户偏好、团队约定和项目规则 | 相应作用范围的 `prompt.md`、`rules.md` 或 `AGENTS.md`；不要复制到可共享的 Agent 本体 |

### 文件与更新约定

- 使用普通 UTF-8 Markdown，不要求 frontmatter，也不解析 frontmatter 或 L0/L1/L2。即使写了 `## L2`，其中内容仍属于要完整读取的正文。
- 当该来源被当前运行上下文允许加载时，非空正文全文进入独立提示词片段，不自动摘要或截断。全文装不进上下文预算时，会明确失败；应精简长期指令，把详细方法移到技能。
- 保存后的内容在新的输入、显式继续或恢复被接纳时重新读取；同一执行轮次的工具循环、重试和备用模型沿用已接纳的快照，避免半途替换要求。
- 普通心跳也读取长期指令全文；使用 `lightContext=true` 的轻量心跳跳过它。
- `ManageAgent` 的 `instructions` 参数是字符串：省略表示保留已有文件，传入字符串表示整份替换，空字符串表示清空。创建时省略不会要求生成该文件；正文不能含 NUL 字符。

这份文件是动态系统提示词的一个来源，不保存或替换完整 `systemPrompt`。编辑它不会授予工具权限、改变文件访问范围或绕过审批。编辑入口见[文件资源管理器](../02-user-guide/06-agents/06-agent-files.md)和[提示词中心](../02-user-guide/06-agents/12-prompt-center.md)。

## SKILL.md -- 技能定义

每个技能包至少包含一个 `SKILL.md`。根级 `name` 是技能标识，`description` 为描述，`version` 可选；`metadata` 用于元数据，不能代替必需的根级字段。下例仅示意格式，不构成法律建议或必选流程。

```markdown
---
name: contract-review
description: 审查合同条款、识别风险并输出修改建议
version: "1.0.0"
metadata:
  author: 示例作者
allowed-tools: [Read, Write, Edit]
user-invocable: true
risk_level: medium
---

# 合同审查

## 何时使用
当用户要求审查合同、分析条款风险或生成修改建议时使用。

## 执行步骤
1. 文件解析（确定性步骤）：读取合同文件，解析文档结构，识别章节和条款编号。
2. 条款分析（灵活步骤）：逐条分析付款、违约、知识产权、保密和争议解决条款。
3. 风险标注（灵活步骤）：按高/中/低风险分组，并说明判断依据。
4. 报告生成（确定性步骤）：按固定模板输出风险汇总、逐条意见和修改建议。
5. 用户确认（人闸门）：如需对外发送、改写原文件、执行命令或提交正式意见，先请求确认。

## 参考资料
- `references/` 目录下的法律模板和案例
```

技能正文可以用自然语言标注确定性步骤、灵活步骤和人闸门。工作流 DSL 中的 `human_gate` 节点会正式阻断等待用户响应；普通技能里的类似标注用于指导智能体和审计人员理解流程边界。

### SKILL.md 常用字段

| 字段 | 说明 |
|------|------|
| `name` | 根级技能标识；显示名称可通过 `metadata.i18n` 本地化 |
| `description` | 必需的根级描述，影响自动匹配 |
| `version` | 可选技能版本（`major.minor.patch`） |
| `metadata.author` | 作者 |
| `tags` | 标签列表，用于搜索和市场展示 |
| `requires.tools` | 技能依赖的工具列表 |
| `requires.optional_tools` | 可选工具列表 |
| `requires.connections` | 依赖的外部连接或账号 |
| `risk_level` | 风险等级：`low`、`medium`、`high` |
| `status` | 技能状态：`enabled` 或 `disabled` |
| `allowed-tools` | 限制技能可用工具，不单独授予权限 |
| `provider` | 偏好的供应商标识 |
| `model` | 请求覆盖模型，仍取决于实际可用性和授权 |
| `user-invocable` | 是否允许用户直接调用 |
| `disable-model-invocation` | 缺省 `true`（按需加载）；`false` 可进入自动全文提示词注入。显式调用是另一回事；也兼容 `disable_model_invocation` |
| `context` | 执行上下文模式，例如 `default` 或 `fork` |
| `agent` | `context=fork` 时的子 Agent 角色说明 |
| `argument-hint` | 命令补全或显式调用时的参数提示 |
| `market` | 市场展示信息，如分类、维护者和最低客户端版本 |
| `json_output` | `enabled: true` 启用 JSON 输出修复；`shape` 选择 `object` 或 `array`，不代表业务语义验证 |

## schedules/*.json -- 定时任务定义

每个定时任务保存为 `schedules/<schedule_id>.json`。它描述触发规则、执行动作、状态和生命周期控制。以下为暂停且关闭的示例，请通过当前运行实例的界面建立并授权实际任务。

```json
{
  "id": "daily-briefing",
  "display_name": "每日早报",
  "enabled": false,
  "status": "paused",
  "schedule": {
    "kind": "cron",
    "cron": "0 8 * * 1-5",
    "timezone": "Asia/Shanghai",
    "missed_fire_policy": "fire_once",
    "no_overlap": true
  },
  "action": {
    "type": "query",
    "prompt": "汇总今天的日程、待办和需要关注的邮件。"
  },
  "tags": ["report"]
}
```

| 字段 | 说明 |
|------|------|
| `id` | 智能体内唯一的调度 ID |
| `display_name` | 在自动化面板显示的名称 |
| `enabled` | 是否启用 |
| `status` | `pending`、`active`、`paused`、`completed`、`failed` 或 `cancelled` |
| `schedule.kind` | 触发类型，常用 `at`、`delay`、`interval`、`cron` |
| `schedule.at` / `delay` / `interval` / `cron` | 对应触发类型的时间参数 |
| `schedule.timezone` | IANA 时区，常用于 `at` 和 `cron` |
| `schedule.starts_at` / `expires_at` | 生效和过期时间 |
| `schedule.max_fires` | 最大触发次数 |
| `schedule.missed_fire_policy` | 错过触发时的处理策略：`skip`、`fire_once`、`fire_all` |
| `schedule.no_overlap` | 上一次执行未结束时是否跳过本次触发 |
| `action.type` | 通常为 `query`，表示到点后向智能体发送 Prompt；schema 也保留 `heartbeat` 兼容类型，心跳巡检推荐通过心跳配置入口管理 |
| `action.prompt` | 到点执行的指令 |
| `retry` | 可选重试配置 |
| `failureAlert` | 可选连续失败告警配置 |

常规界面和 `CreateSchedule` 工具主要创建 `at`、`delay`、`interval`、`cron` 四类任务。底层调度定义也包含 iCalendar 的 `rrule`；不要仅依据 schema 推断所有触发规则都能正常计算。`script` 动作可直接执行已注册的运行时脚本而不调用模型，并非任意 Shell 命令。

## memory/_policy.json -- 记忆策略

`memory/_policy.json` 控制对话记忆的自动压缩和保留策略。

```json
{
  "compression": {
    "enabled": true,
    "max_recent_matters": 20,
    "strategy": "summarize"
  },
  "retention": {
    "pinned": "forever",
    "topics": "forever",
    "timeline": {
      "recent": "90d",
      "archive_after": "180d"
    }
  }
}
```

| 字段 | 说明 |
|------|------|
| `compression.enabled` | 是否自动压缩 recent 话题；手动压缩不受此开关影响 |
| `compression.max_recent_matters` | recent 区最多保留的话题数量，超过后归档最旧话题 |
| `compression.strategy` | 压缩策略，当前为 `summarize` |
| `retention.pinned` | 置顶记忆保留策略 |
| `retention.topics` | 话题摘要保留策略 |
| `retention.timeline` | 时间线 recent/archive 保留窗口 |

旧字段 `threshold_days` 会被兼容读取为 `max_recent_matters`，新文件应使用 `max_recent_matters`。

## 记忆文件

记忆记录使用相应作用域 `memory/` 目录下的 Markdown 和类型化 frontmatter。下例为虚构偏好，并非实际用户资料或法律标准。旧记忆可能没有 frontmatter；此 schema 校验用于观测提示，不拒绝或丢弃旧内容。作用域由实际文件路径判定。

```markdown
---
type: preference
importance: 0.8
created_at: "2026-01-15T10:30:00Z"
source: user_explicit
confidence: 1
---

# 用户偏好：合同审查

用户偏好先看付款条件和违约责任，再看保密、知识产权和争议解决。
违约金超过合同金额 30% 时需要标红。
保密期限低于 2 年时需要特别提醒。
报告格式偏好：先总结，后细节。
```

| frontmatter 字段 | 说明 |
|-----------------|------|
| `type` | 必需类型：`fact`、`preference`、`decision`、`commitment`、`milestone` 或 `lesson` |
| `importance` | 0 到 1 的数值重要性 |
| `created_at` | ISO 创建时间 |
| `source` | `user_explicit`、`agent_inferred` 或 `auto_deposit` |
| `confidence` | 0 到 1 的数值置信度 |

## 回执文件

运行时将回执写入 `runs/<run_id>/receipts/receipts.jsonl`，每行一个 JSON 对象；工具调用明细另存于 `tool-invocations.jsonl`。下面是仅供阅读而换行排版的虚构回执。

```json
{
  "receipt_id": "example-receipt",
  "run_id": "example-run",
  "goal": "回答已给条款的问题",
  "input": "该条款约定的付款期限是什么？",
  "output": "示例：30日。",
  "tool_calls": [],
  "outcome": {
    "status": "success",
    "auto_completed": true
  },
  "started_at": "2026-01-15T14:30:22Z",
  "completed_at": "2026-01-15T14:30:23Z",
  "duration_ms": 1000
}
```

回执记录目标、输入、输出、工具调用、结果和起止时间。`outcome.status` 取值为 `success`、`partial` 或 `failed`；仅成功状态不能证明外部效果。耗时、用量等字段也可能出现。回执是系统生成的审计材料，不是手写配置。

## 目录结构约定

| 目录/文件 | 管理方式 | 说明 |
|----------|---------|------|
| `agents/<id>/` | 仓库成功初始化后由 Git 管理 | 智能体本体，经授权可共享、可发布 |
| `users/<id>/` | 当前运行实例的用户私有范围 | 用户画像、偏好和关系记忆 |
| `runs/` | 持久化运行记录 | 会话、执行回执和审计数据 |
| `cache/` | 部分派生缓存可重建；部分本地记录需保留 | 包括索引、市场和缓存；不能将临时对话或算力审计记录一概视为可重建 |
| `logs/` | 本地日志 | 应用和服务日志 |
