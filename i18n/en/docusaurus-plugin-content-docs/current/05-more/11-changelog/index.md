---
title: "Changelog"
description: "DesireCore version changelog"
keywords: [changelog, version history, release notes]
---

# Changelog

This page records important changes in each version of DesireCore.

## Version Index

<!-- Summary guideline: List every verifiable English feature label without truncation; include accurate fix and improvement counts. For releases without new features, use selected complete descriptions. -->

| Version | Date | Summary |
|---------|------|---------|
| [v10.0.240](./v10.0.240) | 2027-01-01 | Work Overview, Project Teams, Compute Selection, Test Excerpts, Video Models; 14 fixes, 7 improvements |
| [v10.0.239](./v10.0.239) | 2026-12-29 | Fixes: Fixed review handling in automatic approvals when affirmative votes do not exceed half, and distinguished user responses from authorization to execute., Fixed issues with resuming update package downloads across sources and handing them off for installation, and added re-verification before installation., Fixed verification of asynchronous reports from delegated tasks and recovery of parameters for resuming them., Fixed an issue where current content in the official marketplace was not retained after losing the network connection. The offline cache is for viewing only., Corrected error messages when model access is denied or the gateway returns an unexpected page, avoiding display of the response body., Fixed tool failure counts being displayed prematurely during conversation execution., Fixed an issue where newly changed chat drafts could be mistakenly cleared during draft migration., Fixed an issue where, after a delegated installation of a pinned release version, records did not reflect each item’s actual verification time. |
| [v10.0.238](./v10.0.238) | 2026-12-29 | Fixes: Fixed an issue where migrating chat drafts could accidentally delete new drafts in other windows, and prevented delayed sync events from displaying outdated drafts., Fixed an issue that prevented image attachments and thumbnails in message bodies from being previewed correctly in the history., Fixed media handling in chat exports: images now display correctly, and audio and video are represented by attachment descriptions., Fixed an issue where quick reply drafts were lost after switching email folders., Fixed an issue where email signatures did not use the current account information, and added a prompt to verify when the outcome of archiving a sent copy is uncertain., Fixed an issue where internal addressing information appeared when quoting incoming emails. Replies still reach the original sender and follow the approval process., Fixed identity and time attribution in incoming email reviews to avoid confusing different senders' questions and answers with subsequent notifications., Restored the keyboard shortcut for exiting immersive mode and fixed keyboard focus after closing the browser environment panel in the narrow sidebar. |
| [v10.0.237](./v10.0.237) | 2026-12-28 | Dynamic model pricing, Cross-graph evidence verification; 2 fixes, 2 improvements |
| [v10.0.236](./v10.0.236) | 2026-12-28 | Decision Workbench, Diagram Editing and Simulation, Conversation Follow-up and Resumption, Knowledge and Evidence Linking, Task Collaboration Overview, Agent Improvement Preview, Skill Update Preview; 6 fixes, 6 improvements |
| [v10.0.235](./v10.0.235) | 2026-12-28 | Session working directory, Team agent communication, Image editing, App launcher, Audit details, Session card navigation; 9 fixes; 7 improvements |
| [v10.0.234](./v10.0.234) | 2026-12-27 | Conversation filters and inbox, Cross-device reminder links; 9 fixes; 4 improvements |
| [v10.0.233](./v10.0.233) | 2026-12-27 | Session and task control, To-do management, Decision follow-up, Send voice dictation, App port recovery; 12 fixes; 7 improvements |
| [v10.0.232](./v10.0.232) | 2026-12-26 | File reminders, Link decisions to tasks; 8 fixes; 5 improvements |
| [v10.0.231](./v10.0.231) | 2026-12-26 | Mind Maps, Decision Maps, Legacy Decision Tree Conversion, Tasks and Projects, View Original Task Responses, Input Field Dictation, Messages from Paired Contacts, Account Model Catalog; 10 fixes; 10 improvements |
| [v10.0.227](./v10.0.227) | 2026-12-24 | Update all in the marketplace, Image previews during tool execution; 3 fixes, 5 improvements |
| [v10.0.226](./v10.0.226) | 2026-12-23 | Goal progress display, Independent speech recognition settings, On-demand plugin resources, Agent tools from plugins; 4 fixes; 5 improvements |
| [v10.0.225](./v10.0.225) | 2026-12-23 | Local and real-time speech, Working-memory consolidation and recall, Background run inspection, Task board decisions and rework, Conversation worktrees and project environments, Installed marketplace items, Built-in browser collaboration, Agent and team management, Decision models and MCP tools, Cross-account A2A integration; 9 fixes; 6 improvements |
| [v10.0.224](./v10.0.224) | 2026-12-21 | Local speech recognition and synthesis, Working-memory consolidation and temporal recall, Unified background run inspection, Conversation worktrees and two-way handoff, Agent avatars and instance names, Decision model support, Automatic MCP tool loading; 8 fixes; 5 improvements |
| [v10.0.223](./v10.0.223) | 2026-12-17 | External A2A onboarding, existing agent registration, optional native real-time voice and SIP, Beta media generation profiles |
| [v10.0.222](./v10.0.222) | 2026-12-15 | 打包时核对安装包内的发行版投影 / Verify the packaged edition projection (#9102)、聊天 Markdown ... |
| [v10.0.221](./v10.0.221) | 2026-12-10 | BrowserAct 少用动作的参数结构按需读取 (#8189)、省略 Excel 编辑器时从 Renderer 剔除 GridPath / Strip ... |
| [v10.0.220](./v10.0.220) | 2026-12-07 | 外部浏览器 Playwright 运行时可由发行版省略 (#7826)、publish from Git with Railpack / 从 Git 仓库... |
| [v10.0.219](./v10.0.219) | 2026-12-04 | 交付有界长历史分支与稳定版候选 (#7282)、支持编辑智能体开场白，留空沿用默认问候 (#6416)、从单条业务规则创建决策树 / Author a d... |
| [v10.0.218](./v10.0.218) | 2026-12-03 | 汇总实际随包许可并核对交付内容 / Inventory and verify bundled licenses (#6997)、准备双平台市场发布包 (#... |
| [v10.0.217](./v10.0.217) | 2026-11-30 | 记录并上报快照分段耗时 / Report checkpoint snapshot timings (#6529)、桌面账号与空间设置 / Refine d... |
| [v10.0.214](./v10.0.214) | 2026-11-28 | 区分浏览器动作与验证并支持聊天打开交付页 (#6459)，修复 2 项问题 |
| [v10.0.211](./v10.0.211) | 2026-11-23 | 1 fix: Improved the release notes generation and publishing process (#6349) |
| [v10.0.210](./v10.0.210) | 2026-11-23 | Editable presentations and native PowerPoint export (#6345), Fill minClientVersion 10.0.204 for five MCP fields and localize the timeout inputs with range checks (#6341); 2 fixes |
| [v10.0.209](./v10.0.209) | 2026-11-20 | 按现有审批记录本机 MCP 启动信任 (#6323)、支持 Codex 会话速度选择与继承 / Add per-conversation Codex sp... |
| [v10.0.208](./v10.0.208) | 2026-11-18 | 支持准备式配对凭据与持久化失败恢复 (#6264)，修复 1 项问题 |
| [v10.0.205](./v10.0.205) | 2026-11-17 | 自我认知列出已接入的 MCP 服务端，ToolCatalog 可按服务端 ID 检索 / List connected MCP servers in se... |
| [v10.0.204](./v10.0.204) | 2026-11-16 | 市场卸载改为归档 / Archive agents uninstalled from Market (#6243)、增加模型快速模式配置与请求传递 (#6... |
| [v10.0.203](./v10.0.203) | 2026-11-08 | 团队成员接入统一 Agent 更新链路 (#5814)，修复 29 项问题，改进 5 项 |
| [v10.0.202](./v10.0.202) | 2026-11-07 | 补齐外部执行事实与原视频作业查询 (#5851)、完成轮级 Sampling 与 MRTR 语义 (#5730)、完成列表 TTL 与订阅恢复 / Com... |
| [v10.0.201](./v10.0.201) | 2026-11-06 | 工具调用审计写入接受判定所用的 Schema 摘要，收尾 PR5 核对遗留 / Record the acceptance schema digest i... |
| [v10.0.200](./v10.0.200) | 2026-11-05 | Linux 前台命令独立分组与 POSIX 孤儿脚本回收（ADR-334）/ Per-command systemd scopes on Linux an... |
| [v10.0.199](./v10.0.199) | 2026-11-04 | Bundle FFmpeg 7.1.5-dc1 (ADR-287) (#5646), Manual signing workflow for the FFmpeg toolkit (#5629); 17 fixes |
| [v10.0.198](./v10.0.198) | 2026-11-03 | Built-in plugins and open-source notices, MiniMax speech synthesis adapter, Official marketplace inline app definitions; 13 fixes; 5 improvements |
| [v10.0.196](./v10.0.196) | 2026-11-02 | Local audio/video transcription, Mobile file editing and review, Read-only mobile browser resource viewing, Large optimization model file and artifact references, Marketplace MCP service updates, Agent archival server-side transactions; 18 fixes; 4 improvements |
| [v10.0.195](./v10.0.195) | 2026-10-29 | 1 fix: Fixed an issue where sub-sessions that had been granted delegation permission were still prompted during tool discovery that further delegation was prohibited. The discovery description now matches actual permissions. |
| [v10.0.192](./v10.0.192) | 2026-10-28 | Task board workspace integration, Self-reported task step progress, Structured acceptance criteria, Task execution end notification, Workflow human steps incorporated into Delegation Overview, Task boards can launch governed workflows, Team archiving and restoration, ManageTeam archiving capability, Cross-agent archived topic list, Delegation and background run outcome write-back, Automatic wake-up after responsibility changes, Team import overwrite confirmation, Improved human input experience for decision trees, Radio buttons for boolean questions, Distribution-specific app icons, Clarification for approval “Release all”, App work proposal budget, App development draft source session; 40 fixes; 6 improvements |
| [v10.0.191](./v10.0.191) | 2026-10-27 | 2 fixes: Backup & Transfer; Security Hardening |
| [v10.0.190](./v10.0.190) | 2026-10-26 | System browser launch and offline automation, Progress sync for regular chat tasks, Confirmation for deleting credential files; 10 fixes; 2 improvements |
| [v10.0.189](./v10.0.189) | 2026-10-26 | Proactive Markdown review, Delegated card background outcome, Dispatch run popup approval; 13 fixes; 6 improvements |
| [v10.0.188](./v10.0.188) | 2026-10-25 | 10 fixes (selected highlights): Fixed an issue where a document review still incorrectly reported “not saved” after submission, and after recovering from a failure the editor displayed stale content, which could cause accepted changes to be rolled back.; 2 improvements: Improved the semantic descriptions of task plans and action context to prevent the agent from misinterpreting parent plan references as restrictions on subtask plans, and clarified the visibility scope of plan admission information in action states.; Upgraded Markdown rendering, YAML parsing, and icon component libraries to improve document rendering stability and compatibility. |
| [v10.0.187](./v10.0.187) | 2026-10-25 | Cross-device email access and reliable sending, Workspace incremental upgrade, Image reading integrity verification; 9 fixes; 2 improvements |
| [v10.0.183](./v10.0.183) | 2026-10-15 | Built-in General Assistant, Browser automation and controlled launch, Webhook management, Task board discovery, Intranet deployment login; 18 fixes; 4 improvements |
| [v10.0.181](./v10.0.181) | 2026-10-13 | Agent development workbench and My Apps publishing, Intranet repository distribution and offline seeds, Compact tool call prompts and single-layer reasoning records, Paginated reading for tool descriptions and context pinning; 26 fixes; 4 improvements |
| [v10.0.180](./v10.0.180) | 2026-10-12 | Theme-aware launch page, file access choices, mobile chat handoff, versioned history attachments |
| [v10.0.177](./v10.0.177) | 2026-09-27 | Workspace-level instance tabs, Team leads in a single team default to team scope, Native search declaration for cloud models; 10 fixes; 4 improvements |
| [v10.0.176](./v10.0.176) | 2026-09-25 | User self-service invoicing; 5 fixes; 1 improvement |
| [v10.0.175](./v10.0.175) | 2026-09-23 | Agent Autonomous Application Installation and Maintenance, Team Task Board Creation; 2 fixes; 1 improvement |
| [v10.0.174](./v10.0.174) | 2026-09-23 | 1 fix: Fixed an issue where macOS installation packages failed validation or could not be generated properly during cross-building due to architecture mismatches in packaged dependencies, ensuring users on different Mac architectures can obtain and install the app normally. |
| [v10.0.173](./v10.0.173) | 2026-09-22 | Unified Marketplace card detail experience, Improved built-in app presentation; 4 fixes; 2 improvements |
| [v10.0.172](./v10.0.172) | 2026-09-21 | Quick new session from project; 6 fixes; 1 improvement |
| [v10.0.171](./v10.0.171) | 2026-09-20 | Session persistence recovery; 6 fixes; 3 improvements |
| [v10.0.170](./v10.0.170) | 2026-09-19 | Skill-first application installation and verification-based state tracking, Marketplace delivery of DesireCore Control, Digital employee category and team display; 1 fix; 1 improvement |
| [v10.0.169](./v10.0.169) | 2026-09-19 | Account lifecycle management, DesireCore Control; 7 fixes; 3 improvements |
| [v10.0.168](./v10.0.168) | 2026-09-17 | 4 fixes (selected highlights): Fixed an issue where several features, including decision workspaces, decision trees, canvases, workflow startup, and resending, were unavailable or reported errors under common layouts such as overly permissive data directory permissions, external ownership, or symlinked data roots. These features now tighten permissions where possible and continue running.; 2 improvements: The complete parameter contracts of declared tools are now fully presented to agents, including conditionally required fields, parameter rules, and valid values, reducing repeated trial and error when calling tools such as delegation, sending messages, and decision trees; error messages also now indicate disabled fields, valid values, and the correct parameter names.; The task board now automatically records the run and turn sources associated with task creation, updates, claims, and submissions, making it easier to trace tasks and execution context. |
| [v10.0.167](./v10.0.167) | 2026-09-17 | 4 fixes (selected highlights): Fixed an issue where, after migrating data from Windows or an external drive, overly permissive directory permissions or symbolic links could cause the app to get stuck on the “Temporarily unable to enter DesireCore” recovery page and fail to start.; 2 improvements: Significantly improved startup speed: approximately 230 ms faster from launch to interactive, and approximately 220 ms faster to fully ready. Some components are now loaded on demand during startup.; When startup fails, the main log records a sanitized failure detail (including stage, error code, reason, and call stack) to help troubleshoot and report startup issues. |
| [v10.0.166](./v10.0.166) | 2026-09-16 | Local HTML Preview, Precise Resource Viewer, Task Approval Link Management, Workflow Definition Viewing, Decision Tree Reference Panel; 14 fixes; 5 improvements |
| [v10.0.165](./v10.0.165) | 2026-09-16 | 5 fixes (selected highlights): Fixed an issue where IMAP folders named “Junk Mail” in Simplified or Traditional Chinese were incorrectly categorized as “Deleted”; historical emails have been automatically migrated to the “Junk Mail” category.; 2 improvements: During browser automation login, when CAPTCHA, slider verification, or SMS verification codes are encountered, automatic filling stops and waits for the user to handle them instead of attempting to bypass them.; Credentials imported from 1Password now record their source item, making audit logs traceable and meeting two-way reconciliation requirements. |
| [v10.0.164](./v10.0.164) | 2026-09-16 | Multi-distribution instance management, Data directory ownership protection, Precise OAuth and Outlook callback delivery, Cross-instance task board deep link handoff, Multi-distribution side-by-side installation and upgrade isolation, Claude subscription tool recovery; 9 fixes; 5 improvements |
| [v10.0.163](./v10.0.163) | 2026-09-15 | 1Password credential source integration, Explicit browser user takeover and conversation resume, Claude subscription UI context, Multi-instance registry v2; 14 fixes; 5 improvements |
| [v10.0.162](./v10.0.162) | 2026-09-14 | 1Password credential source; 3 fixes; 1 improvement |
| [v10.0.161](./v10.0.161) | 2026-09-14 | Added “Creation Time” sorting to manual sessions, Added support for the DeepSeek V4.1 Flash model; 3 fixes; 1 improvement |
| [v10.0.160](./v10.0.160) | 2026-09-13 | Account System and Credential Authorization, Agent-Driven Application Association and Independent Uninstall, Pre-Delegation File Summary Validation, Trusted Script Snapshot Input/Output, Real-Time Progress for Running Delegations, Core Agent Missing Alert; 9 fixes; 2 improvements |
| [v10.0.159](./v10.0.159) | 2026-09-13 | Structural combination validation; 2 fixes |
| [v10.0.158](./v10.0.158) | 2026-09-13 | Structured file validation, JSON batch input for file summaries, Team shared working directory setting, New “MiMo model balance detection” agent in Marketplace; 7 fixes; 2 improvements |
| [v10.0.157](./v10.0.157) | 2026-09-12 | Unified update rules for marketplace agents, Reset to upstream, Automatic upgrade for existing installs and expanded periodic detection; 6 fixes; 2 improvements |
| [v10.0.156](./v10.0.156) | 2026-09-11 | WeChat auto-renewal and purchase page redesign, Scheduled task completion criteria, Batch string verification, Decision tree and workbench closed loop, Marketplace navigation integration, Agent configuration form redesign; 10 fixes; 3 improvements |
| [v10.0.155](./v10.0.155) | 2026-09-10 | 7 fixes (selected highlights): Fixed an issue where messages containing invalid timestamps in session history prevented the entire session from continuing to send messages. These sessions can now be used normally.; 2 improvements: Optimized how long session history restoration is loaded, making restoration faster and reducing memory usage.; Reduced the number of application modules loaded, improving application startup and UI transition responsiveness. |
| [v10.0.154](./v10.0.154) | 2026-09-10 | 4 fixes (selected highlights): Fixed an issue where the embedded browser could become permanently unavailable after occasional internal event loss and could only be recovered by restarting the app. It now recovers automatically and continues executing browser automation tasks.; 2 improvements: Browser operation command failures now record explicit failure events, making later diagnosis and troubleshooting easier.; Improved internal browser event handling so invalid events no longer clear other ready events, reducing interruptions to browser capabilities. |
| [v10.0.153](./v10.0.153) | 2026-09-10 | 1 fix: Fixed the issue where the Windows version could not properly provide installation packages due to build environment problems, and where update package verification failed due to transient CDN errors, ensuring that versions on all platforms can be downloaded and updated normally.; 1 improvement: Updated the built-in macOS assistant component HostAgent to 0.3.1, improving system integration stability and compatibility. |
| [v10.0.152](./v10.0.152) | 2026-09-10 | 1 fix: Fixed build failures on macOS and Windows caused by native dependency version updates and scripting environment issues, ensuring that users can download and upgrade to this version normally. |
| [v10.0.151](./v10.0.151) | 2026-09-09 | On-demand tool disclosure and same-turn discovery activation; 5 fixes; 3 improvements |
| [v10.0.150](./v10.0.150) | 2026-09-08 | Immersive voice and digital human interaction, Document collaboration and review enhancements, Marketplace team usage guides; 11 fixes; 6 improvements |
| [v10.0.149](./v10.0.149) | 2026-09-07 | 5 fixes (selected highlights): Fixed an issue where, when an agent already had a real session, greeting initialization would still create a separate greeting session and hide the conversation history. It now restores the real session directly.; 1 improvement: The directory tree in the Files panel on the right side of the chat workspace is now collapsed by default to prevent it from squeezing the document area when documents are automatically opened. Collapse preferences are saved separately from the Resources page, and the empty state now includes a “Show file directory” entry. |
| [v10.0.148](./v10.0.148) | 2026-09-07 | Claude subscriptions reuse the claude-cac isolated environment for login; source is selectable and only genuinely available environments are listed (#2690), messages/fetch now exposes offset pagination, and responses include pagination info (#2672), ManageSchedule supports expressing trigger times in IANA time zones (#2637), Add governed media export and fix file retraction admission (#2646), Complete remote/clean capabilities; harden raw calls in business modules with handle zeroing (#2604); 40 fixes; 13 improvements |
| [v10.0.146](./v10.0.146) | 2026-09-05 | OFD Document Parsing, Email Attachments Saved Directly to Disk, Outlook/IMAP Email Search; 4 fixes; 2 improvements |
| [v10.0.145](./v10.0.145) | 2026-09-04 | Connection recovery page diagnostic export, Marketplace Agent usage instructions; 4 fixes; 1 improvement |
| [v10.0.144](./v10.0.144) | 2026-09-04 | Automatic installation of Agent dependent skills, Solver multi-engine evidence hardening; 2 fixes; 2 improvements |
| [v10.0.143](./v10.0.143) | 2026-09-03 | 7 fixes (selected highlights): Skill symlink warning |
| [v10.0.142](./v10.0.142) | 2026-09-03 | Multi-account credential management, Startup failure fallback and diagnostics, Secure browser form filling; 10 fixes; 1 improvement |
| [v10.0.141](./v10.0.141) | 2026-09-02 | Draggable resizing and collapsing for the Working Directory sidebar; 1 fix |
| [v10.0.140](./v10.0.140) | 2026-09-02 | Persistent output event stream; 4 fixes; 2 improvements |
| [v10.0.139](./v10.0.139) | 2026-09-02 | Human-AI Shared Data Workbench, Decision Workspace Closed Loop and Shared Graph Management, Zero-Configuration Ollama Compute Integration, Doubao Search and Tool Backend Priority, Skill External Binary Dependency Detection; 5 fixes; 4 improvements |
| [v10.0.138](./v10.0.138) | 2026-09-01 | Marketplace team asset distribution, Post-installation to-do list, File digest tool (FileDigest), Automatic task registration in conversations, Remote sources for team members; 11 fixes; 3 improvements |
| [v10.0.137](./v10.0.137) | 2026-09-01 | Unified catalog metadata and acquisition receipts; 6 fixes; 2 improvements |
| [v10.0.136](./v10.0.136) | 2026-08-31 | 7 fixes (selected highlights): Skill safety; 3 improvements (selected highlights): Skill safety and approval |
| [v10.0.135](./v10.0.135) | 2026-08-31 | PDF explicit page-image reading, Team repository pinned-version installation; 13 fixes; 5 improvements |
| [v10.0.134](./v10.0.134) | 2026-08-31 | GitHub Copilot subscription compute, Kimi WebBridge Marketplace entry, App back bar, More complete Git conflict resolution; 7 fixes; 1 improvement |
| [v10.0.133](./v10.0.133) | 2026-08-31 | Global Task Board Capability Toggle, Full-Width Message Style; 3 fixes; 1 improvement |
| [v10.0.132](./v10.0.132) | 2026-08-30 | Modernized Marketplace, Digital Human Personal Preferences; 7 fixes; 5 improvements |
| [v10.0.131](./v10.0.131) | 2026-08-30 | Ollama One-Click Configuration; 6 fixes; 3 improvements |
| [v10.0.130](./v10.0.130) | 2026-08-30 | Decision Workspace, Compute Service Governance, Deterministic External Browser Opening; 6 fixes; 3 improvements |
| [v10.0.129](./v10.0.129) | 2026-08-29 | Team content approval, Release build GUI takeover for multiple instances; 4 fixes; 1 improvement |
| [v10.0.128](./v10.0.128) | 2026-08-29 | Multi-engine solving and universal solver team platform capability, Global task board migrated to a protected built-in app; 8 fixes |
| [v10.0.127](./v10.0.127) | 2026-08-28 | Scheduled backup task management, Automatic pre-backup before restore, Agent update risk confirmation, Delegation delivery boundaries, Deterministic operation guard; 10 fixes; 4 improvements |
| [v10.0.126](./v10.0.126) | 2026-08-28 | enable cross-instance conversations (#2328)、ADR-106 P2 后端——定时任务调度、GFS 保留与 JSO... |
| [v10.0.125](./v10.0.125) | 2026-08-26 | 1 fix: Fix two false alarms on the connection recovery page during normal startup (#2262) |
| [v10.0.124](./v10.0.124) | 2026-08-26 | ADR-106 P3 第一刀——备份列表恢复按钮 (#2256)，修复 5 项问题 |
| [v10.0.123](./v10.0.123) | 2026-08-26 | 修复：生产 renderer 登录来源误判 (#2292) |
| [v10.0.122](./v10.0.122) | 2026-08-25 | Bailian Wanxiang 3.0 video generation, Agent model configuration delegation; 8 fixes; 3 improvements |
| [v10.0.121](./v10.0.121) | 2026-08-25 | Backup settings, Operations Center, Clone agent; 4 fixes; 2 improvements |
| [v10.0.120](./v10.0.120) | 2026-08-25 | Deferred retry; 3 fixes; 2 improvements |
| [v10.0.119](./v10.0.119) | 2026-08-25 | Minimal avatar rail for the conversation list, Quick toggle for the tool workspace; 3 fixes; 2 improvements |
| [v10.0.118](./v10.0.118) | 2026-08-25 | 7 fixes (selected highlights): Delegate calls; 1 improvement: Video downloads |
| [v10.0.117](./v10.0.117) | 2026-08-24 | Multi-instance connection management, Session sidebar grouped by instance, Cross-instance session interactions, Conversation export filtering and preview, PDF conversation bubble layout, Automatic built-in browser display, Image processing environment health check; 8 fixes; 6 improvements |
| [v10.0.116](./v10.0.116) | 2026-08-23 | My Apps and app resource management, Agent browser tab enumeration; 17 fixes; 8 improvements |
| [v10.0.115](./v10.0.115) | 2026-08-21 | 终端 URL 可点击并经横幅确认在内置浏览器打开 (#2111)、执行载体换成独立子进程 + Node 权限模型 (#2121)、智能体/团队导入导出支持... |
| [v10.0.114](./v10.0.114) | 2026-08-18 | Unified File and Document Workspace; 7 fixes; 1 improvement |
| [v10.0.113](./v10.0.113) | 2026-08-17 | Cross-origin embedded frame access, Stable element locators, Multi-condition wait commands, Browser script tool, Autonomous capability discovery and installation; 5 fixes; 5 improvements |
| [v10.0.112](./v10.0.112) | 2026-08-16 | Send failure recovery and timeout retraction, Browser element-level operation commands, Browser snapshot text tree and pagination; 3 fixes; 2 improvements |
| [v10.0.111](./v10.0.111) | 2026-08-16 | Usage Statistics Toggle, Agreement Version Management; 2 fixes |
| [v10.0.110](./v10.0.110) | 2026-08-16 | Built-in browser support in standalone session windows, Agent-visible UI understanding and controlled operation, Web page text reading, Notification read management; 7 fixes; 1 improvement |
| [v10.0.109](./v10.0.109) | 2026-08-16 | Full image avatar support, Remote Agent Service instance connection, Administrator privilege elevation interaction, Agent management of independent DesireCore instances, Built-in browser control handoff, Markdown editor Esc exit, Tooltips for icon buttons; 22 fixes; 8 improvements |
| [v10.0.108](./v10.0.108) | 2026-08-13 | Automatic follow-up for background tasks; 4 fixes; 1 improvement |
| [v10.0.107](./v10.0.107) | 2026-08-12 | Automatic local HostAgent connection, Provider-scoped smart routing, Sidebar search upgrade; 7 fixes; 3 improvements |
| [v10.0.106](./v10.0.106) | 2026-08-12 | Task Board Multi-Agent Collaboration, Task Board Global Workbench, Task Board Automation, Task Board Workflows, Global Multi-Agent Command Center, Context-Aware Agent Mentions; 6 fixes |
| [v10.0.105](./v10.0.105) | 2026-08-11 | Global Task Board, UI Takeover, Unlimited Import Size, Work Context; 7 fixes; 4 improvements |
| [v10.0.104](./v10.0.104) | 2026-08-11 | 6 fixes (selected highlights): Fixed an issue on macOS packaged builds where a newly created terminal would immediately show "Exited." Terminals now start correctly and continue running as expected. |
| [v10.0.103](./v10.0.103) | 2026-08-11 | 1 fix: Fixed an issue where, on Apple Silicon Macs without Rosetta, installing the x64 version caused the background task host’s self-check to incorrectly flag an architecture incompatibility as an anomaly. |
| [v10.0.102](./v10.0.102) | 2026-08-11 | Intelligent Model Routing; 2 fixes |
| [v10.0.101](./v10.0.101) | 2026-08-11 | Smart Model Routing, Subtask (Child Task), Detached Conversation Window, Cross-Restart Terminal Process Recovery, Immersive ASR/TTS Model Integration, Web Search Optimization, Skill Bundle Support, Built-In Browser Identity Consistency, Human-Like Agent Input Behavior, Drawnix Mind Map & Whiteboard Preview, Canvas Display Consolidation, Professional Three-Panel Tool Workbench, Review Workbench (Review), Delegation Constraints, Secure Token Channel, Secure Token Relay, Secure Token Management Panel and Auditing, Direct Entry on Credential Denial, Compute Whitelist Toggle and Visual Selection, User-Side Context Management with `/reset` and `/recall`, Team Lead (TL) Member Nesting, Conversation Read Management & Context Menu, 15 Main Menu Actions and Agent Switching Shortcuts, Copy Button for Code Blocks & Tables, Enhanced Image Preview, Merge Adjacent Approvals into a Deck, Improved Collapsed Chat Sorting, Worktree Base Selection, CDP Publishes Its Own Debug Port, Multi-Instance OAuth Deep Link Fix; 21 fixes |
| [v10.0.100](./v10.0.100) | 2026-08-09 | Browser Integration, Built-in Terminal, File Workbench, Task Manager, Delegation Run Details, Data Migration Guide, Phone Verification Code Login, In-App Payment, Background Updates & Silent Download, Context Window Indicator, Weak Network Detection & Prompt, Model Inference Intensity Display, Approval Policy Settings, Code Review Workbench, Conversation Grouping & Manual Sessions, Announcement Push, Team Publishing Wizard, Canvas Card Messages, Memory Card Enhancement, Batch Delete Messages; 7 fixes; 9 improvements |
| [v10.0.99](./v10.0.99) | 2026-08-05 | Models grouped by provider, API audit refresh, Beike Wings requirement clarification gate; 3 fixes; 3 improvements |
| [v10.0.98](./v10.0.98) | 2026-08-05 | Built-in browser workspace, Sub-agent conversation history viewable, Failed delegated tasks can be resumed, One-click undo for memory cards, Modified files list displayed each turn, Terminal panel shortcut, Terminal working directory mismatch warning, Agent discovery of models and reasoning tiers, Approval policy management tool, Approval feature supports mobile, MindOpt solver connector, Confirmation for automated tasks before exit, Background task manager, Real-time agent busy status, Session list avatar identification, Recoverable multi-agent optimization pipeline; 26 fixes; 6 improvements |
| [v10.0.97](./v10.0.97) | 2026-07-31 | File Workbench, Improved inter-Agent messaging, Intervene in Agent execution, Conversation management tool, Agent self-management of team repositories, Queued message visualization, macOS Full Disk Access permission guidance, Prevent task interruption, SMS human verification, Encrypted API Key storage, Mandatory phone binding for email accounts, Improved team export/import, Terminal tab number badges, Unified terminal viewport, Session entry locates next unread, Context compression improvements, GitHub CLI installation detection, Canvas window session isolation; 22 fixes; 12 improvements |
| [v10.0.96](./v10.0.96) | 2026-07-24 | Step-by-step Q&A, Same-turn skill tool unlocking, Enhanced automation information, Multi-fallback web search, Friendly explorer view, Enhanced terminal experience, Unified waiting strategy configuration; 9 fixes; 3 improvements |
| [v10.0.95](./v10.0.95) | 2026-07-23 | Manual Session Project & Worktree Isolation, MCP OAuth Authentication, Built-in AI Image Generation, Full-Screen Image Preview, Quick Jump Buttons in Message List, Automatic Memory Capture & Refinement, Plan File Protocol & Team Workspace, CDP Remote Debugging; 4 fixes; 5 improvements |
| [v10.0.94](./v10.0.94) | 2026-07-23 | Phone verification code login, Unified scheduling management tool, LSP semantic code navigation, Working directory capsule, RefreshAgentFS tool, Background command observation and stopping, Settings panel "New Instance" entry, WebSearch trusted result display, New instance entry; 14 fixes; 6 improvements |
| [v10.0.93](./v10.0.93) | 2026-07-21 | Real-time Terminal Theme, Terminal Split Layout, Increased Terminal Limit & Selector, Terminal Running Status Bar, Built-in Image Preview, Input Box Config Capsules, Two-row Input Layout, Parallel Multi-instance, Complete Team Export, View Sessions by Member; 4 fixes; 4 improvements |
| [v10.0.92](./v10.0.92) | 2026-07-20 | Interactive terminal system, Manual multi-session mode, Agent-controlled context, Delegation context control, Observable delegation, Team member session summaries, InspectRuns tool, Batch delete messages; 3 fixes; 6 improvements |
| [v10.0.91](./v10.0.91) | 2026-07-20 | Reasoning Depth Options, Version Gating for Skill Installation; 6 fixes; 6 improvements |
| [v10.0.90](./v10.0.90) | 2026-07-18 | Agent Management Tool; 3 fixes |
| [v10.0.89](./v10.0.89) | 2026-07-17 | Per-agent file security toggle, Checkpoint governance panel; 10 fixes |
| [v10.0.88](./v10.0.88) | 2026-07-16 | Team Identity Awareness, Add/Remove Document References in Message Editing, Network State Awareness and Automatic Recovery, Compute Environment Enhancements, Agent Interoperability Opened Up, Enhanced Undo Experience, Message Timestamp Tooltip; 10 fixes; 7 improvements |
| [v10.0.87](./v10.0.87) | 2026-07-14 | 1 fix: Fixed an issue where the progress window was unexpectedly terminated during automatic updates, preventing the application from restarting automatically after installation and requiring a manual start. |
| [v10.0.86](./v10.0.86) | 2026-07-14 | 1 fix: Fixed an issue on Windows where the progress window would not appear during an in-app upgrade, causing the upgrade to proceed silently. Now, a progress prompt window will pop up normally during the upgrade. |
| [v10.0.85](./v10.0.85) | 2026-07-14 | Windows Upgrade Progress Window, Announcement Pop-up Login Entry; 3 fixes |
| [v10.0.84](./v10.0.84) | 2026-07-13 | 1 fix: Fixed an issue where the built-in runtime was rejected on macOS due to notarization scanning, and could be falsely flagged by antivirus software on Windows: the built-in runtime is now encrypted and packaged to ensure it works out of the box without relying on online downloads. |
| [v10.0.83](./v10.0.83) | 2026-07-11 | Claude Subscription Integration (Not Yet Available), Claude Conversation Improvements, Windows GUI Automation, Three‑tier Prompt System, Thinking Depth Control, Compute Preset Update Notifications, Data Migration to a New Device, File “Open With” Menu, Manual Refresh for Apps & Services, Conversation PDF Export, Built‑in Runtimes, AgentFS Rollback Upgrade, Video Generation Integration with Doubao Seedance 2.0, Official Cloud Compute Accesses Happyhorse Video, Plan Discount Display; 24 fixes; 19 improvements |
| [v10.0.82](./v10.0.82) | 2026-06-29 | Marketplace page visual upgrade; 5 fixes; 1 improvement |
| [v10.0.81](./v10.0.81) | 2026-06-28 | AI text-to-image and text-to-video tools, Conversation rollback, Operations announcement banner, LLM task tool and floating task board, Marketplace metadata registry and external item support, Markdown editor history button, Copy as plain text, Conversation export with embedded images; 14 fixes; 8 improvements |
| [v10.0.80](./v10.0.80) | 2026-06-24 | 2 fixes: Fixed an issue where restarting the client after retrying a message caused the message to be displayed repeatedly; when manually retrying or editing a message, background requests from the old session are now automatically cancelled to avoid wasting API quota.; Fixed an issue where logging in, logging out of a cloud account, or session expiry caused abnormal switching of the local user identity, leading to new data directories being created repeatedly. The local user identity is now more stable. |
| [v10.0.79](./v10.0.79) | 2026-06-23 | Restored access to the compute model with consumption multiplier display, Conversation model selection guard; 2 fixes |
| [v10.0.78](./v10.0.78) | 2026-06-16 | 2 fixes: Fixed an issue where launching the app via the `dc://` protocol or a shortcut on Windows could cause an initialization failure.; Fixed an issue where the editor would prematurely open and display incomplete content when the agent was writing a document: the document now automatically opens only after the entire conversation round ends, ensuring the content is complete when it opens. Additionally, the “Accept/Reject” buttons for diff comparison during streaming generation have been disabled, preventing content corruption caused by mid-generation actions. |
| [v10.0.77](./v10.0.77) | 2026-06-15 | ChatGPT Subscription Integration (Codex), Compute Credit Packages & Balance, Conversation Export, Multi‑select Messages & Batch Export, Image Beautification Tool, Page‑by‑Page Deep PDF Reading, UnderstandImage Tool, Configurable AI Tool Backends, Mandatory Minimum Version Upgrade Prompt, Team Hover Card & Advanced Settings Consolidation, One‑Stop Operations for Apps & Services, Linux Install Script; 17 fixes; 9 improvements |
| [v10.0.76](./v10.0.76) | 2026-06-09 | Zoomable chart preview, Tool backend configuration, Scheduling receipts in chat, Image enhancement tool; 8 fixes; 4 improvements |
| [v10.0.75](./v10.0.75) | 2026-06-08 | Updated installation reminders; 3 fixes; 1 improvement |
| [v10.0.74](./v10.0.74) | 2026-06-06 | PDF Document Table of Contents Navigation, Export Documents to PDF; 3 fixes; 4 improvements |
| [v10.0.73](./v10.0.73) | 2026-06-05 | Local offline draw.io diagramming, Clone Agent, More secure external service authorization, Smarter PDF reading routing, Runtime environment injection and refresh feedback; 6 fixes; 4 improvements |
| [v10.0.72](./v10.0.72) | 2026-06-03 | 2 fixes: Fixed an issue where the app could report an error on startup in some cases, preventing exceptions during computing service initialization from affecting normal system entry.; Fixed an issue in Resource Manager where the "AI Services" list could incorrectly display official cloud computing resources. It now shows only locally configured available computing resources. |
| [v10.0.71](./v10.0.71) | 2026-06-02 | 1 fix: Fixed an issue where, in some cases, app development or build processes could fail immediately, improving the stability of version installation, execution, and packaging. |
| [v10.0.70](./v10.0.70) | 2026-06-02 | Service Catalog Governance and Self-Service Registration, Hidden Developer Mode, Automatic Model Spec Completion, Model Info Hover Card, Model List Grouped by Vendor, Drag-and-Drop File Upload Across the Entire Chat Area, Markdown File Paths in Replies Can Be Opened Directly, Technical Diagram Generation Skill, Meta Skills for Service Registration and Usage; 7 fixes; 3 improvements |
| [v10.0.69](./v10.0.69) | 2026-05-29 | Upgraded agent creation workflow, Image management when editing messages, Enhanced registration and password recovery experience, Email verification code login, More intuitive cloud model grouping, Image sending size control; 4 fixes; 4 improvements |
| [v10.0.68](./v10.0.68) | 2026-05-27 | Cloud account login and automatic compute binding, Version announcement popup, SuperDoc DOCX export, Agent automatically compresses the current conversation; 7 fixes; 6 improvements |
| [v10.0.67](./v10.0.67) | 2026-05-20 | 1 fix: For long-running agent tasks, when API retries occur, previously generated tool calls, reasoning steps, and conversation fragments will no longer be lost, allowing task records to be preserved more completely.; 1 improvement: For tasks that were affected in the past, a recovery solution is now available to reconstruct missing message records from session events, helping restore previously lost tool call history. |
| [v10.0.66](./v10.0.66) | 2026-05-19 | 2 fixes: Fixed an issue in asynchronous delegation scenarios where messages, delegation cards, and sub-agent reports could appear in the wrong order. The order shown during real-time conversation now remains consistent after refresh.; Fixed an issue where content written back asynchronously by sub-agents could be sent to the wrong conversation. Delegation results now reliably return to the current conversation context. |
| [v10.0.65](./v10.0.65) | 2026-05-19 | Chat formula rendering; 2 fixes; 1 improvement |
| [v10.0.64](./v10.0.64) | 2026-05-19 | Enhanced PDF Reading; 2 fixes; 2 improvements |
| [v10.0.63](./v10.0.63) | 2026-05-19 | 1 fix: When using models with vision capabilities, the Agent can now correctly retain and pass along image content read through the Read tool, preventing image information from being lost in the conversation or becoming unrecognizable to the model. |
| [v10.0.62](./v10.0.62) | 2026-05-19 | 4 fixes (selected highlights): Fixed an issue where the Agent failed to keep the cloud version when handling Git conflicts involving files that had already been deleted remotely. These conflicts can now be resolved correctly and the commit process can continue.; 1 improvement: Optimized how certain dependencies are loaded in desktop and Web modes, reducing exceptions during startup or runtime caused by missing component resources. |
| [v10.0.61](./v10.0.61) | 2026-05-19 | Team Git Version Management, High-Precision Math Tool, Model Capability Indicators, Paste File References into Chat, Immersive Voice Interaction, AI Next Message Prediction, Immersive Decision Overlay, `/steer` Mid-Execution Intervention Command, AskUserQuestion Timeout Mechanism, Skill Directory Context Injection, Enhanced Workflow Validation, Compute Token Plan Support; 23 fixes; 8 improvements |
| [v10.0.60](./v10.0.60) | 2026-05-15 | 1 fix: Fixed an issue on Windows where users might see a “Unable to uninstall old version files” error when upgrading the app. The automatic update process is now more stable. |
| [v10.0.59](./v10.0.59) | 2026-05-15 | Immersive Voice Interaction, AI Next Message Prediction, /steer Runtime Guidance Command, Heartbeat Notification Improvements, Project Skills Directory Upgrade; 16 fixes; 11 improvements |
| [v10.0.58](./v10.0.58) | 2026-05-14 | 3 fixes (selected highlights): Fixed an issue on Windows where automatic updates could sometimes fail with “Unable to uninstall old version files.” Users installed in either a local directory or Program Files can now upgrade more reliably. |
| [v10.0.57](./v10.0.57) | 2026-05-14 | 2 fixes: Fixed an issue on Windows where upgrades to DesireCore could fail for some users when system security scans temporarily locked program files. The upgrade process is now more stable.; Fixed an issue in some Windows environments where the installer did not fully terminate processes from the previous version, reducing cases where the upgrade would report a failure or be interrupted.; 1 improvement: Improved the compatibility and fault tolerance of the Windows installer, so the installation process can continue as much as possible even if the system lacks certain PowerShell capabilities or command execution encounters errors. |
| [v10.0.56](./v10.0.56) | 2026-05-13 | 1 fix: Fixed an issue with the release of the Windows installer package, ensuring that the desktop app can properly receive the automatic update and upgrade to this version. |
| [v10.0.55](./v10.0.55) | 2026-05-13 | 1 fix: Fixed an issue where some Windows users were unable to upgrade when DesireCore was installed in the Program Files directory. The installation and update process is now more stable. |
| [v10.0.54](./v10.0.54) | 2026-05-13 | 1 fix: Fixed an issue in the Windows version where automatic updates could fail or installations could behave abnormally because lingering child processes did not terminate properly, making the app update process more stable. |
| [v10.0.53](./v10.0.53) | 2026-05-12 | 1 fix: Fixed an issue where the Windows installer package could not be built and released properly. Windows users can now download and install v10.0.53 normally. |
| [v10.0.52](./v10.0.52) | 2026-05-12 | Immersive Voice Interaction, AI Next Message Prediction, /steer Real-Time Guidance Command, /compact Conversation Compression, Agent Conflict Resolver, Visual Editing for YAML Frontmatter; 20 fixes; 15 improvements |
| [v10.0.51](./v10.0.51) | 2026-05-11 | Conflict Resolution Dialog, Conversation Compression Command, Multilingual Skill Injection, YAML Frontmatter Rendering, Project-Level Skill Directory Upgrade, Enhanced Heartbeat Notifications, Xiaomi MiMo Support; 15 fixes; 6 improvements |
| [v10.0.50](./v10.0.50) | 2026-05-09 | Conversation Compression, Agent Conflict Resolver, Multilingual Skill Injection, YAML Frontmatter Rendering; 11 fixes; 10 improvements |
| [v10.0.49](./v10.0.49) | 2026-05-08 | Enhanced support for DashScope encoding options; 5 fixes; 2 improvements |
| [v10.0.48](./v10.0.48) | 2026-05-08 | Heartbeat notification file links, Enhanced workflow validation; 1 fix; 3 improvements |
| [v10.0.47](./v10.0.47) | 2026-05-06 | Browser automation capabilities (web-access v2.0), Site experience accumulation (SitePattern), Agent-level global skill exclusion; 6 fixes; 4 improvements |
| [v10.0.46](./v10.0.46) | 2026-05-05 | Multilingual UI support, Export Skills individually, Multilingual display for marketplace content, New music generation Skill, New runtime environment related Skills; 9 fixes; 5 improvements |
| [v10.0.45](./v10.0.45) | 2026-05-03 | Independent heartbeat check management, Virtualized message lists for long conversations, Expanded Workflow service capabilities; 7 fixes; 8 improvements |
| [v10.0.44](./v10.0.44) | 2026-05-01 | 1 improvement: Desktop runtime environment upgrade |
| [v10.0.43](./v10.0.43) | 2026-05-01 | Brand-new update flow, Automatic update mode, draw.io diagram editing support, Conversation date awareness; 9 fixes; 3 improvements |
| [v10.0.42](./v10.0.42) | 2026-04-28 | 2 fixes: Front-end page refresh shortcuts have now been fully disabled in the desktop app to prevent accidental presses from unexpectedly refreshing the current screen or interrupting its state.; Fixed an issue where the message list could scroll unstably in long conversations. When browsing message history, dragging the scrollbar, or switching back to a conversation, it is now less likely to jump, become misaligned, or lose the current position.; 3 improvements (selected highlights): Performance optimization for long conversations |
| [v10.0.41](./v10.0.41) | 2026-04-28 | Alpha Internal Testing Channel; 4 fixes |
| [v10.0.40](./v10.0.40) | 2026-04-28 | 3 fixes (selected highlights): Fixed an issue in multi-turn conversations where follow-up questions could get stuck on “Thinking” and fail to continue; subsequent replies now return more reliably and normally.; 1 improvement: Optimized compatibility handling for model requests. Compatible APIs such as Kimi now behave more stably and align better with the actual capabilities of the corresponding providers when deep thinking is enabled or disabled. |
| [v10.0.39](./v10.0.39) | 2026-04-27 | Enhanced Cloud Publishing and Importing, Agent Version Management, Media Generation Skills, Enhanced SuperDoc Smart Editing, Mermaid Diagram Preview; 14 fixes; 7 improvements |
| [v10.0.38](./v10.0.38) | 2026-04-27 | Agent Cloud Publishing and Importing, Agent Version Management, Media Generation Skills, SuperDoc Text Rewriting and Checking, SuperDoc Citation Navigation, SuperDoc Mermaid Preview; 14 fixes; 4 improvements |
| [v10.0.37](./v10.0.37) | 2026-04-25 | Approval Notification System, Memory Write Cards, Audit Log Export; 7 fixes; 4 improvements |
| [v10.0.36](./v10.0.36) | 2026-04-21 | 6 fixes (selected highlights): When encountering an empty stream during a conversation, a long period of no response in streaming mode, gateways that do not support streaming responses, or temporary network disconnections, the system now retries automatically or switches to a fallback strategy more reliably, reducing stuck messages, error interruptions, and the need to resend manually.; 2 improvements: Status messages on the "Runtime Environment" page are now more accurate and intuitive. The version count, toolchain badges, and package manager status now provide clearer loading feedback, reducing misunderstanding.; The logic for retrieving the list of available Python versions is now consistent with other runtime environments, and it will continue retrying automatically in exceptional cases, improving the stability of version list loading. |
| [v10.0.35](./v10.0.35) | 2026-04-20 | Built-in Windows PowerShell Tool, Continue Generating from the Input Box; 9 fixes; 3 improvements |
| [v10.0.34](./v10.0.34) | 2026-04-17 | 5 fixes (selected highlights): When an error occurs midway through a streaming reply, the error message will now reliably appear after the current AI response, instead of overwriting the reply content, missing the prompt, or appearing out of order.; 1 improvement: When creating a team, the explanation of team leader restrictions is now clearer, making related actions easier to understand when filling in parameters and using the feature. |
| [v10.0.33](./v10.0.33) | 2026-04-16 | Workflow System, Workflow Execution and Tracking, Workflow Result Cards, PowerShell Tool, Enhanced Workflow Skills, Skill Metadata Display; 7 fixes; 5 improvements |
| [v10.0.32](./v10.0.32) | 2026-04-15 | 4 fixes (selected highlights): Fixed an issue in handoff scenarios where messages were displayed incompletely. The source agent’s streamed content before the handoff, tool call cards, and the contextual information received by the target agent are now all fully preserved and displayed correctly.; 2 improvements: Optimized the overall color scheme and text hierarchy of the Mail Center. Timestamps, addresses, summaries, and read avatars in the mail list, detail view, and preview are now clearer and easier to read.; Improved interface consistency in the mail composer and quick reply area. The visual style of the toolbar, quote blocks, and error messages is now more unified. |
| [v10.0.31](./v10.0.31) | 2026-04-14 | Quick actions for user message cards; 6 fixes; 1 improvement |
| [v10.0.30](./v10.0.30) | 2026-04-14 | 1 fix: Fixed an issue where the protocol-compatible proxy could unexpectedly interrupt or crash when handling streaming responses, improving stability when integrating with compatible models and services. |
| [v10.0.29](./v10.0.29) | 2026-04-13 | Team Import/Export, Automatic Update Checks for Built-in Skills, Copy Audit Details; 10 fixes; 5 improvements |
| [v10.0.28](./v10.0.28) | 2026-04-13 | Structured Follow-up and Confirmation Interactions, Git Runtime Environment Detection; 4 fixes; 5 improvements |
| [v10.0.27](./v10.0.27) | 2026-04-10 | Global built-in email skills, Inline review of editor changes, Selective data import and export, Runtime environment now supports container detection; 7 fixes; 6 improvements |
| [v10.0.26](./v10.0.26) | 2026-04-09 | Built-in Global Skill Expansion, Explore Delegation Preset, Runtime Environment Management, Dedicated SendUserMessage Cards, All-New Brand Visuals; 6 fixes; 2 improvements |
| [v10.0.25](./v10.0.25) | 2026-04-08 | Agent Proactive Messages, In-Session Waiting; 2 fixes; 7 improvements |
| [v10.0.24](./v10.0.24) | 2026-04-06 | Error Log Panel, Tool Search; 3 fixes; 3 improvements |
| [v10.0.23](./v10.0.23) | 2026-04-01 | ZIP Agent Import; 3 fixes; 2 improvements |
| [v10.0.22](./v10.0.22) | 2026-03-31 | 3 fixes (selected highlights): In Windows environments, `.md` files in AI responses can now be correctly displayed as clickable links and opened properly, avoiding display issues or false matches caused by path parsing errors.; 1 improvement: Button display in the SuperDoc toolbar is now more stable on narrow screens, preventing the action bar from being squeezed and making horizontal viewing smoother. |
| [v10.0.21](./v10.0.21) | 2026-03-31 | 3 fixes (selected highlights): Fixed an issue on Windows where abnormal resolution of the user directory path could cause Agent handoff, routing, and Hook execution to fail. |
| [v10.0.20](./v10.0.20) | 2026-03-30 | 3 fixes (selected highlights): Fixed an issue where, when creating an agent from the plus menu, the popup could remain stuck on “Creating agent” without any success or failure feedback.; 1 improvement: Updated the update check experience |
| [v10.0.19](./v10.0.19) | 2026-03-29 | 1 fix: Fixed an issue where complex Markdown content such as blockquotes and tables would occasionally fail to display properly during streaming chat output. |
| [v10.0.18](./v10.0.18) | 2026-03-29 | Update Notes Pop-up, Team Organizational Chart, Enhanced Team Management, Tool Tag Interaction; 6 fixes; 5 improvements |
| [v10.0.17](./v10.0.17) | 2026-03-29 | First-Time Onboarding, Quick Agent Creation, Team Collaboration System, Agent Messaging, Local API Request Tool, Gradual Rollout Update Channel, Mermaid Charts in Chat, Native Document Export; 13 fixes; 6 improvements |
| [v10.0.16](./v10.0.16) | 2026-03-24 | Cloud Publishing, What-You-See-Is-What-You-Get Markdown Editing, Upgraded Delegation Collaboration Experience; 5 fixes; 3 improvements |
| [v10.0.15](./v10.0.15) | 2026-03-22 | Agent Folder Import, Built-in MCP Tools by Default, SuperDoc Resizable Split View; 8 fixes; 2 improvements |
| [v10.0.14](./v10.0.14) | 2026-03-19 | Message Read Aloud, `/new` Context Isolation, New Model Support; 8 fixes; 1 improvement |
| [v10.0.13](./v10.0.13) | 2026-03-19 | 1 fix: Sub-agents executing delegated tasks will no longer be interrupted early by the default 10-call tool usage limit. Complex tasks can now continue running until completion, while the 5-minute timeout safeguard remains in place. |
| [v10.0.12](./v10.0.12) | 2026-03-19 | AI Image Display and Saving, macOS Screenshot Permission Guidance, Gateway Protocol v3.6 Compatibility; 4 fixes; 3 improvements |
| [v10.0.11](./v10.0.11) | 2026-03-17 | Automatic Email Rule Processing, File-Based Image Transfer in Chat, Real-Time Streaming Token Display, Delete Individual Chat History Entries, SuperDoc Save Button, Beta-Only Model Provider; 5 fixes; 3 improvements |
| [v10.0.10](./v10.0.10) | 2026-03-13 | Persistent message queueing, Granular review in SuperDoc, Quick opening for Markdown files, Delegation-aware collaborative agents, Standalone Canvas capability; 8 fixes; 7 improvements |
| [v10.0.9](./v10.0.9) | 2026-03-12 | Fix Windows NSIS build compilation failure |
| [v10.0.8](./v10.0.8) | 2026-03-12 | Optimized bulk email sending for more efficient batch operations (#235); 5 fixes |
| [v10.0.7](./v10.0.7) | 2026-03-11 | commandDescriptors protocol, Windows version detection, scheduler enhancements (overlap protection/overflow fix) |
| [v10.0.6](./v10.0.6) | 2026-03-09 | Unified Delegation Tool, OpenClaw Import, Multi-Source Heartbeat, Heartbeat Monitor Panel, Registry Unification; 4 fixes; 2 improvements |
| [v10.0.5](./v10.0.5) | 2026-03-08 | Heartbeat System Enhancements, SuperDoc Diff Panel, SuperDoc Immersive Mode, Temperature Control, Mail Service Improvements; 7 fixes; 2 improvements |
| [v10.0.4](./v10.0.4) | 2026-03-08 | 1 fix: Fixed an issue in packaged Windows builds where certificate directory permission errors could cause the app to behave abnormally, resulting in more reliable startup and runtime behavior after installation.; 1 improvement: Improved how certificate resources are handled in the app, increasing compatibility and usability for packaged builds across different environments. |
| [v10.0.3](./v10.0.3) | 2026-03-07 | Skill Import, File Reference Passing; 5 fixes; 1 improvement |
| [v10.0.2](./v10.0.2) | 2026-03-06 | Conversation Draft Persistence, Virtualized Email List and Skeleton Loading, Automatic Mail Label Sync After Authorization; 2 fixes; 3 improvements |
| [v10.0.1](./v10.0.1) | 2026-03-06 | Version Check and Update in About; 1 improvement |
| [v10.0.0](./v10.0.0) | 2026-03-06 | Mail Center, HostAgent Device Pairing, Upgraded Approval System, Task Scheduling, Skill Import, MCP Service Installation & Management, Selective Data Cleanup, Editor Shortcuts, GUI Desktop Automation, Mail Reply & Label Management; 15 fixes; 13 improvements |

---

## v10.1.0 (In Development)

The first public release of DesireCore, including the following core features:

### New Features

- **Delegated Interaction**: Interact with agents through six primitives (teach rules, give examples, assign tasks, confirm, feedback, forget)
- **Agent System**: Create, edit, and import custom agents
- **Three-Domain Memory**: Core memory, relationship memory, shared memory
- **Super Document**: Code Review-style document collaboration mode
- **Multi-Provider Support**: Connect to 20+ AI providers including OpenAI, Anthropic, DeepSeek
- **Cross-Platform**: Desktop apps for macOS, Windows, Linux
- **Local-First**: All data stored locally by default for privacy

### Known Limitations

- Some advanced scheduling features will be available in future releases

---

## Version Management Architecture

The diagram below summarizes DesireCore's branching model, release channels, and tag conventions. The overall strategy: **any branch can be tagged into Alpha/Beta, with manual promotion to Stable, while the main branch (`main`) drives stable releases**.

![DesireCore Version Management Architecture](/img/changelog/version-architecture-en.svg)

### Branching & Development Flow

- **`main`**: The stable trunk. Only accepts PRs from `dev` or `hotfix/*`, and is the source for Stable releases.
- **`dev`**: The integration branch. All `feature/*` work merges here via PR; its HEAD maps to the Alpha channel by default.
- **`feature/*`**: Feature branches forked from `dev`. PR back to `dev` once complete.
- **`hotfix/*`**: Emergency fix branches forked from `main`. After merging into `main`, fixes are back-merged into `dev` to avoid regressions in upcoming releases.

### Release & Channel Flow

DesireCore releases progress through three channels — Alpha → Beta → Stable:

- **Alpha**: Development channel tracking the current commit on `dev`, used for day-to-day verification.
- **Beta**: Pre-release channel where maintainers pick a commit on `main` and tag it `vX.Y.Z-beta.N` for early adopters.
- **Stable**: Stable channel where, after Beta validation, maintainers manually promote the build to `vX.Y.Z`.

### Core Rules

- **Tags derive from commits**: Each release maps to a unique, reproducible commit.
- **No direct pushes to `main`**: All changes land via PR, gated by code review and CI.
- **Promotion, not rebuilding**: Beta → Stable is a channel switch — the binaries are byte-identical to the Beta build, so upgrading users receive exactly what was tested.
- **Hotfix back-merge**: After a `hotfix/*` lands on `main`, it must be back-merged into `dev` so the next release does not regress the fix.

### Build Artifacts & Version Conventions

Each Stable release ships multi-platform artifacts (macOS arm64/x64, Windows, Linux deb, etc.), distinguished by version number and platform identifier in the filename. Version numbers follow Semantic Versioning (`major.minor.patch`), with pre-release suffixes appended as `-alpha.N` / `-beta.N`.

---

:::info Version Notes
DesireCore follows Semantic Versioning. Each version number follows the format `major.minor.patch`.
:::
