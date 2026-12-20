# 公开 API 文档维护

`docs/07-api/` 维护公开接入指南，英文镜像位于 `i18n/en/docusaurus-plugin-content-docs/current/07-api/`。本目录维护经过筛选的端点来源、公开范围与验证记录，不进入 Docusaurus 文档路由。

## 公开范围

16 组中英文页面覆盖接入认证、Node.js 应用 SDK、Agent Webhook 管理与触发、只读 Agent/Run/回执、HTTP + Socket.IO 对话、会话历史与消息、附件与媒体、实例诊断与用量、TaskBoard 与 S3 读取、临时子智能体记录、实例管理与工作流绑定、模型代理、工作流与 OpenAPI 下载。64 个 HTTP 操作分成四个自包含的 OpenAPI 3.1 文件。应用 SDK 与原生 Agent Service 使用同一个 standalone HTTPS 入口，各自维护独立的凭据与操作范围。对话事件和恢复规则见指南与可运行 Node.js 示例。

Webhook 所有者管理依赖握手 `capabilities.webhookManagement: true`，由可信入口选择实际工具并生成文件范围快照；旧服务仅支持已有事件。该支持条件没有被改写成未经核对的客户端发行号。现有 Write/Bash 与审批模型保留，不把配置文件宣称为不可修改的安全边界。

默认 Caddy 未代理 `/health`、Workflow 路径或本机 Compat Proxy；附件和历史使用 `/api/*`，签名媒体读取使用单独代理的 `/media/*`。三种服务的地址、认证和权限分别维护。Workflow Service 公开管理员预置定义的触发与观察；Agent Service 另提供已有精确定义的 TaskBoard 绑定。绑定不签发直接执行所需 grant。

独立示例包在 [examples/agent-client](./examples/agent-client/README.md)。9 个维护脚本（client/history/attachments/observe/taskboards/s3/workers/admin/sdk-team）分别对应 `static/api-examples/` 中的下载；仅 client 的下载名为 `agent-client.mjs`，其它保持原名。每一对必须逐字一致，`api:check` 核验全部镜像。依赖和锁文件在示例目录维护，不改变站点依赖。

## Node.js 应用 SDK 契约

应用入口指南是 [Node.js SDK](../docs/07-api/15-node-sdk.md)。[SDK v1 下载文件](../static/openapi/sdk-v1.json)依据 `@desirecore/sdk@0.0.0-preview.5` 的 `openapi/v1.json`，覆盖能力发现、入口列表、团队部署、提交、查询与取消六个操作。所有操作都使用 `X-DesireCore-App-Token`。规范的 `info.version` 是接口描述修订，独立于 npm 包版本。

更新时从核对过的发行包读取原始 JSON，保留所有操作、Schema 和说明，仅在顶层追加 `x-service` 和 `x-source`。在端点目录同步六个操作的来源、包版本、部署约束和权限，并将原始文件的 SHA-256 记录在 `capabilities.verification.sdkOpenApiSha256`。原始文件采用 UTF-8、两空格缩进、LF 和一个末尾换行。`pnpm api:check` 移除上述两个发布字段后复核摘要，也核对认证方案、双语下载与示例镜像。运行时的模型、文件、委派和恢复行为需另在隔离实例上验证。不要将实例凭据、实际部署包或请求记录提交到文档仓库。

## 受信预览的查询契约

Agent Service OpenAPI 1.4.1 只重新校准首轮、续问和准入查询三个操作的 HTTP 接纳与查询组件。对应代码版本见各操作的 `x-source` 和端点目录，其他操作保留各自原有来源。规范版本不代表服务发行版本。旧服务可以省略查询结果的 `userMessageId`、`execution`、`executionRef`、`executionReason`。

在 DesireCore 主仓运行 `npx tsx scripts/build/query-lookup-contract.ts --check --site <公开站根目录>`，将服务 Schema、已评审的公开快照和下载文件逐项对拍。更新时改用 `--write`，审阅组件差异后，将输出的 SHA-256 记入端点目录查询操作的 `verification.previewSchemasSha256`。本站 `pnpm api:check` 离线检查对应摘要、操作引用和示例镜像。主仓的 `public-query-lookup.resource.test.ts` 使用实际 HTTP 路由、隔离登记表与回执，单独验证新旧响应和错误形状。

## 修改步骤

1. 固定核对的代码 SHA，核查实际 listener、路由、中间件、请求 Schema、响应和异步行为。
2. 在 `endpoint-catalog.json` 更新相应操作；同一服务中的方法与路径、全局 `operationId` 不重复。来源使用仓库相对路径，不填写本机绝对路径。
3. 修改对应中英文页面，保持字段、错误、版本约束和支持范围一致。一个能力由同一编辑负责人维护两种语言。
4. 使用隔离测试数据验证实际请求和关键失败。区分 Schema 检查、mock query 的路由测试、真实 listener 测试和真实模型运行。
5. 执行离线文档检查与双语构建，核对导航、代码复制、语言切换和窄屏阅读。
6. 根据 Git 发布流程发布；自动部署成功后再检查生产 URL。当前 sitemap 检查器访问生产地址，不能替代部署前的本地检查。

```bash
pnpm api:check
pnpm typecheck
pnpm build
pnpm api:check -- --build
```

`api:check` 检查清单、两种语言的显式 slug、JSON 示例、版本提示框及 OpenAPI 范围、引用、鉴权和下载链接；`--build` 额外读取本地 HTML 和 sitemap。它不读取私有源仓库、不访问生产 URL，也不证明翻译语义或接口运行已验收。

## 搜索索引维护

网站自动部署与 Algolia 索引更新是两个独立步骤。现有 DocSearch crawler 已在管理端发布 v5，调度为 `every 1 day`（每日一次）；部署成功不能证明新增页面已经收录。当前使用应用 `68TB6NUYVW`、索引 `DesireCore Docs` 和 crawler `26591011-cca2-4aaa-9c75-75f1f0b3fad5`；下次执行时间以管理端显示为准。

[去密钥配置参考](./algolia-crawler.config.js) 保存 v5 的路径、选择器、调度与索引设置，供审阅和后续维护。既有 Algolia 管理端保留认证，本仓不保存密钥；部署文档不自动应用此配置。`Crawler` 由 Algolia 配置运行环境提供，本地只需用 `node --check api/algolia-crawler.config.js` 检查语法，不把它作为站点脚本执行。

v5 只对 `/more/changelog/v10.0.180` 和 `/en/more/changelog/v10.0.180` 做定向分块：在爬虫内存中的 DOM 将每 10 条 `li` 合成一个临时 `p`，并关闭这两页的内容聚合。两页各 781 条原始列表均完整保留，网站正文不变；URL Tester 的 DocSearch helper 各产生 89 条记录，英文 Agent Webhook 对照页仍产生 110 条记录。其它页面保持原有提取方式。

2026-10-15 管理端账单显示当前使用免费的 DocSearch plan；[现行 DocSearch 条款](https://www.algolia.com/policies/docsearch-plan-specific-terms) 包含每月 5,000,000 个抓取资源额度。按上次全站 738 个 URL、每天完整抓取一次和 31 天估算，`738 × 31 = 22,878`，约占该额度的 `0.46%`。额外手动运行和站点增长另计；该估算不代替实际用量与套餐核对。

发布新增或调整后的 API 页面后，按以下步骤验收：

1. 先确认生产页面、canonical、robots、双语 sitemap 与正文正常。API 页应有可直接读取的 `.theme-doc-markdown`、标题及 `docsearch:language`、`docsearch:version`、`docsearch:docusaurus_tag` 元数据。
2. 在现有 crawler 的 URL Tester 中分别检查中英文页面的记录提取，再手动触发该 crawler 抓取。保留已保存配置和现有每日周期，不将编辑器草稿发布或新建密钥作为常规重抓步骤。
3. 等待该次抓取结束，记录时间、成功/忽略/失败 URL 数与索引记录数；检查失败原因，不能只看记录总数增长。先保留路径规则、选择器、调度等变量，只有抓取证据指向具体配置问题时再处理该项。
4. 按站点实际过滤条件查询：中文 `language:zh-Hans`、英文 `language:en`，并使用 `docusaurus_tag:default OR docs-default-current`。逐项检查 清单内全部双语 API 页面标题、代表性端点和两种语言的旧页面对照，确认返回目标 URL、`current` 版本和正确 tag；结果排名不要求固定第一。
5. 在网站搜索框分别查找“智能体 Webhook”和“Agent Webhook”，打开目标页面，再更新 [每日调度与分块验收记录](./search-daily-verification.json)。公开记录只保留必要的时间、配置、查询与结果证据，不保存密钥、账号身份、请求头或本机绝对路径。

首次收录时的 [v4 搜索验收记录](./search-verification.json) 保留当时的月度调度快照：2026-10-15 手动抓取使索引从 19,324 条增至 21,572 条，22 项查询及双语浏览器检查通过，但两篇 `v10.0.180` 更新日志因记录过大而失败。该历史记录不随 v5 改写；每日调度、定向分块和后续真实抓取结果单独记录，URL Tester 通过不等于整站抓取已全部通过。

## 清单字段

`pages` 列出本批公开页面的 `id`、源码 `file` 和稳定 `slug`。`endpoints` 使用以下字段：

| 字段 | 用途 |
|---|---|
| `operationId`、`service`、`method`、`path`、`doc` | 操作身份、所属服务、实际路径和正文来源 |
| `deploymentModes`、`authentication`、`permissions` | 支持范围、认证和额外权限条件 |
| `resultDelivery` | 实际响应与结果交付方式 |
| `source`、`schemaRefs` | 固定来源 SHA、路由/认证文件和已有 Schema |
| `effectiveVersion`、`versionEvidence` | 确需版本约束时记录依据；无约束时为 `null`，不得推断首次可用版本 |
| `securitySchemes` | 该操作的实际认证方案，与规范逐项一致 |
| `verification` | 验证记录和未覆盖范围 |
| `spec` | 对应服务的公开 OpenAPI 文件；未收录项才为 `null` |

遵循根 `AGENTS.md` 与 `README.md` 的生效版本和用户写作规范。已有明确版本不得改成默认值；协议修订、服务版本字段和客户端功能生效版本分别保留含义。

## 端点页面模板

一个能力的中英文页面按相同顺序组织，删除不适用的章节：

1. 用途、目标读者与当前支持范围。
2. 调用前准备：地址、凭据、配置和权限的实际获取方式。
3. 方法、路径、请求头、参数表与合法 JSON 示例。
4. 一次完整请求示例，以及实际响应和成功判定。
5. 异步结果的观察方法与尚未提供的能力。
6. 现行重试、去重、超时及恢复合同。
7. 实际错误表：状态、字段/机器码、触发条件与调用方动作。
8. 用户可操作的排查步骤和相关指南。

不要从模板补造响应壳、凭据签发、幂等或结果回调。来源、代码基线和验证记录写入本目录，用户正文只保留能帮助配置、调用和排查的技术细节。

## 当前验证记录

参见 [核查与验证](./verification.md)、[发布与验收摘要](./publication.json)、[生产逐项报告](./production-verification.json)、[首次搜索验收记录](./search-verification.json)及[每日调度与分块验收记录](./search-daily-verification.json)。后续更改认证、路由、配置入口或结果交付时，只重新核对受影响合同和相关示例，不将本批测试结果传播为其它功能的运行保证。

## Run、历史消息与附件媒体扩展

本批固定核对源码 `7fe016c76ab98e0643ab4f2710c3733f757ef4fb`、内部文档 `b17e6a7a2d3dc4d969ea422ee37825ae39eb6177`，记录见 [本批验证](./history-attachments-verification.md)。公共规范中 Agent Service 为 27 个操作，Compat Proxy 3 个、Workflow Service 5 个。后两份规范保留原来源基线。

RunMeta 接受 `handed_off`，但现行 runtime-state HTTP 入口仍对该状态返回 `404`。共享 Schema 的五值枚举不能直接当作该路由的实际响应合同。历史消息的分页窗口与返回消息条数不同，示例按请求窗口推进；媒体读取使用短期签名，附件下载使用实例身份。

`publication.json`、生产和搜索验收 JSON 保留已经发布批次的事实；本批提交 PR 不代表这些新页面已经部署或收录。

## 2026-10-22 稳定性复核

最新核对源码为 `a101a40c14cc9d478c7f9a23d8a125ac2404509b`，内部文档指针为 `34178859da7a70cfab0b4726b85d9a37f22608a7`。本次维持35个公开HTTP操作，补齐敏感工具结果占位、引用移除、状态保留与客户端兼容处理说明，Agent Service规范描述修订为1.1.1；不把描述版本写成服务兼容性保证。详见[本次复核与验证](./stability-verification-2026-10-22.md)。

RunMeta五态与runtime-state HTTP四态/转交404的差异仍存在，公开文件继续按实际路由呈现。历史读取并非无损备份，不能从占位文字自动恢复执行。此前发布与搜索验收的记录保持各自历史基线，不将本次源码核对当作新生产或安装包验收。


## 2026-10-25 观察与聚合历史扩展

本批新增输入配置、网络状态、聚合历史、近期工具调用和用量汇总5操作，Agent Service32、Compat3、Workflow5。新增双语实例诊断与用量页，扩展history all读取器及observe.mjs；observe维护文件与static下载逐字一致，校验器覆盖该镜像。源码ID与字段投影修复、旧索引过渡和本批定向验证见[本批记录](./observation-verification-2026-10-25.md)。

Worker两项未加入公开清单：独立隔离夹具确认其早期进度/旧结果重投影与entry游标说明仍需修复。该专项结果不扩写为跨用户泄漏或真实数据事故；见验证记录的范围说明。此前生产/搜索验收保留原始批次，不代表本批已部署。


## 2026-10-25 TaskBoard 与 S3 读取扩展

本批固定源码 `ba6a550aeb397c377f6c3c6e620863d06d526628`、内部文档 `9fbe5f4668d223553b38ebd4e7a2a49450000a9b`，增加 TaskBoard 7 项及 S3 3 项读取操作。当前公开范围为 Agent Service 42、Compat Proxy 3、Workflow Service 5，共50操作、13组双语页面。Agent Service描述修订为1.3.0；其它两规范的来源和修订保持原事实。

TaskBoard 整板activity只提供handoff证据；单任务activity使用固定throughRevision的事件前缀，同时每页关联owner摘要仍为当前投影。S3连接摘要不验证凭据；link/binary错误和响应分别建模，public链接无expires_in、末页通常省略续读令牌。相关文档及可运行示例见TaskBoard与对象存储页；两个POST查询不会创建任务板或发起执行。

`taskboards.mjs`、`s3.mjs`及static镜像由api:check逐字核对，示例包不增加站点依赖。隔离源码fixture维护在示例test目录，必须复制到注明的源码位置后使用该仓的Vitest执行；它们不属于站点TypeScript编译。详细验证及未覆盖范围见[本批记录](./taskboard-s3-verification-2026-10-25.md)。

Worker投影修复单独提交源码PR，本批没有将Worker两项加入公开清单或规范。此前发布与搜索验收保留其历史基线，不代表本批已部署或收录。


## 2026-10-29 Worker、归档与管理扩展

固定源码 `724d8fe87c2e01a7495c3e22f1910e1b4486caa9`、内部文档 `3122dd869b37fc65dbcb3c5b0e356d2571c83b48`。新增8操作：Worker列表/记录、归档手动话题、会话恢复引用、算力准备重试、团队归档列表/恢复和精确Workflow定义绑定。该批次公开58操作（Agent Service50、Compat3、Workflow5），15组双语页面，Agent Service规范修订为1.4.0。其它两规范保留历史来源。

Worker公开以已合入的隐私重投影修复及本次重新验证为依据；相关功能真实生效版本为 `v10.0.189+`。TaskBoard数据版本3与默认策略V5分别说明，旧板不自动升级策略；敏感历史结果同时移除modelOutput/modelOutputRefs。管理示例必须显式选择写入，无自动恢复或写重试。内嵌团队归档来源门与Workflow鉴权owner判据分别验证。

[本批验证记录](./update-verification-2026-10-29.md)区分真实路由/存储、合成owner端口、Schema及本机HTTP示例测试。提交PR不表示已部署或已被站内搜索收录；既有发布与搜索文件保留各自历史事实。
