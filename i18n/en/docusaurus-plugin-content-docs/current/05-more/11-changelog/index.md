---
title: "Changelog"
description: "DesireCore version changelog"
keywords: [changelog, version history, release notes]
---

# Changelog

This page records important changes in each version of DesireCore.

## Version Index

<!-- Summary guideline: List all new feature keywords separated by commas; for fix-only releases, describe the fix. Keep within 30-80 characters, never omit major features. -->

| Version | Date | Summary |
|---------|------|---------|
| [v10.0.238](./v10.0.238) | 2026-12-29 | Fixes: Fixed an issue where migrating chat drafts could accidentally delete new drafts in other windows, and prevented delayed sync events from displaying outdated drafts., Fixed an issue that prevented image attachments and thumbnails in message bodies from being previewed correctly in the history., Fixed media handling in chat exports: images now display correctly, and audio and video are represented by attachment descriptions., Fixed an issue where quick reply drafts were lost after switching email folders., Fixed an issue where email signatures did not use the current account information, and added a prompt to verify when the outcome of archiving a sent copy is uncertain., Fixed an issue where internal addressing information appeared when quoting incoming emails. Replies still reach the original sender and follow the approval process., Fixed identity and time attribution in incoming email reviews to avoid confusing different senders' questions and answers with subsequent notifications., Restored the keyboard shortcut for exiting immersive mode and fixed keyboard focus after closing the browser environment panel in the narrow sidebar. |
| [v10.0.237](./v10.0.237) | 2026-12-28 | Dynamic model pricing, Cross-graph evidence verification; 2 fixes, 2 improvements |
| [v10.0.236](./v10.0.236) | 2026-12-28 | Decision Workbench, Diagram Editing and Simulation, Conversation Follow-up and Resumption, Knowledge and Evidence Linking, Task Collaboration Overview, Agent Improvement Preview, Skill Update Preview; 6 fixes, 6 improvements |
| [v10.0.235](./v10.0.235) | 2026-12-28 | Session working directory、Team agent communication、Image editing、App launcher... |
| [v10.0.234](./v10.0.234) | 2026-12-27 | Conversation filters and inbox、Cross-device reminder links，修复 9 项问题，改进 4 项 |
| [v10.0.233](./v10.0.233) | 2026-12-27 | Session and task control、To-do management、Decision follow-up、Send voice dicta... |
| [v10.0.232](./v10.0.232) | 2026-12-26 | File reminders、Link decisions to tasks，修复 8 项问题，改进 5 项 |
| [v10.0.231](./v10.0.231) | 2026-12-26 | Mind Maps、Decision Maps、Legacy Decision Tree Conversion、Tasks and Projects、Vi... |
| [v10.0.226](./v10.0.226) | 2026-12-23 | Goal progress display, independent speech recognition settings, on-demand plugin resources, and agent tools from plugins; 4 fixes and 5 improvements. |
| [v10.0.225](./v10.0.225) | 2026-12-23 | Local and real-time speech、Working-memory consolidation and recall、Background... |
| [v10.0.224](./v10.0.224) | 2026-12-21 | Local speech recognition and synthesis、Working-memory consolidation and tempo... |
| [v10.0.223](./v10.0.223) | 2026-12-17 | External A2A onboarding, existing agent registration, optional native real-time voice and SIP, Beta media generation profiles |
| [v10.0.222](./v10.0.222) | 2026-12-15 | 打包时核对安装包内的发行版投影 / Verify the packaged edition projection (#9102)、聊天 Markdown ... |
| [v10.0.221](./v10.0.221) | 2026-12-10 | BrowserAct 少用动作的参数结构按需读取 (#8189)、省略 Excel 编辑器时从 Renderer 剔除 GridPath / Strip ... |
| [v10.0.220](./v10.0.220) | 2026-12-07 | 外部浏览器 Playwright 运行时可由发行版省略 (#7826)、publish from Git with Railpack / 从 Git 仓库... |
| [v10.0.219](./v10.0.219) | 2026-12-04 | 交付有界长历史分支与稳定版候选 (#7282)、支持编辑智能体开场白，留空沿用默认问候 (#6416)、从单条业务规则创建决策树 / Author a d... |
| [v10.0.218](./v10.0.218) | 2026-12-03 | 汇总实际随包许可并核对交付内容 / Inventory and verify bundled licenses (#6997)、准备双平台市场发布包 (#... |
| [v10.0.217](./v10.0.217) | 2026-11-30 | 记录并上报快照分段耗时 / Report checkpoint snapshot timings (#6529)、桌面账号与空间设置 / Refine d... |
| [v10.0.214](./v10.0.214) | 2026-11-28 | 区分浏览器动作与验证并支持聊天打开交付页 (#6459)，修复 2 项问题 |
| [v10.0.211](./v10.0.211) | 2026-11-23 | Improved release notes generation and publishing |
| [v10.0.210](./v10.0.210) | 2026-11-23 | 文件工作台支持可编辑演示文稿与 PowerPoint 导出 / Editable presentations and native PowerPoint ... |
| [v10.0.209](./v10.0.209) | 2026-11-20 | 按现有审批记录本机 MCP 启动信任 (#6323)、支持 Codex 会话速度选择与继承 / Add per-conversation Codex sp... |
| [v10.0.208](./v10.0.208) | 2026-11-18 | 支持准备式配对凭据与持久化失败恢复 (#6264)，修复 1 项问题 |
| [v10.0.205](./v10.0.205) | 2026-11-17 | 自我认知列出已接入的 MCP 服务端，ToolCatalog 可按服务端 ID 检索 / List connected MCP servers in se... |
| [v10.0.204](./v10.0.204) | 2026-11-16 | 市场卸载改为归档 / Archive agents uninstalled from Market (#6243)、增加模型快速模式配置与请求传递 (#6... |
| [v10.0.203](./v10.0.203) | 2026-11-08 | 团队成员接入统一 Agent 更新链路 (#5814)，修复 29 项问题，改进 5 项 |
| [v10.0.202](./v10.0.202) | 2026-11-07 | 补齐外部执行事实与原视频作业查询 (#5851)、完成轮级 Sampling 与 MRTR 语义 (#5730)、完成列表 TTL 与订阅恢复 / Com... |
| [v10.0.201](./v10.0.201) | 2026-11-06 | 工具调用审计写入接受判定所用的 Schema 摘要，收尾 PR5 核对遗留 / Record the acceptance schema digest i... |
| [v10.0.200](./v10.0.200) | 2026-11-05 | Linux 前台命令独立分组与 POSIX 孤儿脚本回收（ADR-334）/ Per-command systemd scopes on Linux an... |
| [v10.0.199](./v10.0.199) | 2026-11-04 | 随包携带 FFmpeg 7.1.5-dc1 / Bundle FFmpeg 7.1.5-dc1 (ADR-287) (#5646)、FFmpeg 套件手动... |
| [v10.0.198](./v10.0.198) | 2026-11-03 | Built-in plugins and open-source notices、MiniMax speech synthesis adapter、Off... |
| [v10.0.196](./v10.0.196) | 2026-11-02 | Local audio/video transcription、Mobile file editing and review、Read-only mobi... |
| [v10.0.195](./v10.0.195) | 2026-10-29 | 修复：Fixed an issue where sub-sessions that had been granted delegation permiss... |
| [v10.0.192](./v10.0.192) | 2026-10-28 | Task board workspace integration、Self-reported task step progress、Structured ... |
| [v10.0.191](./v10.0.191) | 2026-10-27 | 修复：Backup & Transfer、Security Hardening |
| [v10.0.190](./v10.0.190) | 2026-10-26 | 修复：Fixed an issue where task-bound runs without a schedule were incorrectly r... |
| [v10.0.189](./v10.0.189) | 2026-10-26 | Proactive Markdown review、Delegated card background outcome、Dispatch run popu... |
| [v10.0.188](./v10.0.188) | 2026-10-25 | 修复：Fixed an issue where a document review still incorrectly reported “not sav... |
| [v10.0.187](./v10.0.187) | 2026-10-25 | Cross-device email access and reliable sending、Workspace incremental upgrade、... |
| [v10.0.183](./v10.0.183) | 2026-10-15 | Built-in General Assistant、Browser automation and controlled launch、Webhook m... |
| [v10.0.181](./v10.0.181) | 2026-10-13 | Agent development workbench and My Apps publishing、Intranet repository distri... |
| [v10.0.180](./v10.0.180) | 2026-10-12 | Theme-aware launch page, file access choices, mobile chat handoff, versioned history attachments |
| [v10.0.177](./v10.0.177) | 2026-09-27 | Workspace-level instance tabs; Team leads in a single team default to team sco... |
| [v10.0.176](./v10.0.176) | 2026-09-25 | User self-service invoicing; 5 fixes; 1 improvement |
| [v10.0.175](./v10.0.175) | 2026-09-23 | Agent Autonomous Application Installation and Maintenance; Team Task Board Cre... |
| [v10.0.174](./v10.0.174) | 2026-09-23 | Fixed an issue where macOS installation packages failed validation or coul... |
| [v10.0.173](./v10.0.173) | 2026-09-22 | Unified Marketplace card detail experience; Improved built-in app presentation... |
| [v10.0.172](./v10.0.172) | 2026-09-21 | Quick new session from a project, 6 fixes, 1 improvement |
| [v10.0.171](./v10.0.171) | 2026-09-20 | Session persistence recovery; 6 fixes; 3 improvements |
| [v10.0.170](./v10.0.170) | 2026-09-19 | Skill-first application installation and verification-based state tracking; Ma... |
| [v10.0.169](./v10.0.169) | 2026-09-19 | Account lifecycle management; DesireCore Control; 7 fixes; 3 improvements |
| [v10.0.168](./v10.0.168) | 2026-09-17 | Fixed an issue where several features, including decision workspaces, deci... |
| [v10.0.167](./v10.0.167) | 2026-09-17 | Fixed an issue where, after migrating data from Windows or an external dri... |
| [v10.0.166](./v10.0.166) | 2026-09-16 | Local HTML preview, exact resource viewer, task approval links, read-only workflow definitions, decision-tree reference panel, 14 fixes, 5 improvements |
| [v10.0.165](./v10.0.165) | 2026-09-16 | Fixed an issue where IMAP folders named “Junk Mail” in Simplified or Tradi... |
| [v10.0.164](./v10.0.164) | 2026-09-16 | Multi-distribution instance management、Data directory ownership protection、Pr... |
| [v10.0.163](./v10.0.163) | 2026-09-15 | Browser takeover and conversation recovery, 1Password credentials, instance registry v2, Claude subscription UI context |
| [v10.0.162](./v10.0.162) | 2026-09-14 | 1Password credential source，修复 3 项问题，改进 1 项 |
| [v10.0.161](./v10.0.161) | 2026-09-14 | Added “Creation Time” sorting to manual sessions、Added support for the DeepSe... |
| [v10.0.160](./v10.0.160) | 2026-09-13 | Account System and Credential Authorization、Agent-Driven Application Associat... |
| [v10.0.159](./v10.0.159) | 2026-09-13 | Structural combination validation，修复 2 项问题 |
| [v10.0.158](./v10.0.158) | 2026-09-13 | Structured file validation、JSON batch input for file summaries、Team shared wo... |
| [v10.0.157](./v10.0.157) | 2026-09-12 | Unified update rules for marketplace agents、Reset to upstream、Automatic upgra... |
| [v10.0.156](./v10.0.156) | 2026-09-11 | WeChat auto-renewal and purchase page redesign、Scheduled task completion crit... |
| [v10.0.155](./v10.0.155) | 2026-09-10 | 修复：Fixed an issue where messages containing invalid timestamps in session his... |
| [v10.0.154](./v10.0.154) | 2026-09-10 | 修复：Fixed an issue where the embedded browser could become permanently unavail... |
| [v10.0.153](./v10.0.153) | 2026-09-10 | 修复：Fixed the issue where the Windows version could not properly provide insta... |
| [v10.0.152](./v10.0.152) | 2026-09-10 | 修复：Fixed build failures on macOS and Windows caused by native dependency vers... |
| [v10.0.151](./v10.0.151) | 2026-09-09 | On-demand tool disclosure and same-turn discovery activation，修复 5 项问题，改进 3 项 |
| [v10.0.150](./v10.0.150) | 2026-09-08 | Immersive voice and digital human interaction、Document collaboration and revi... |
| [v10.0.149](./v10.0.149) | 2026-09-07 | 修复：Fixed an issue where, when an agent already had a real session, greeting i... |
| [v10.0.148](./v10.0.148) | 2026-09-07 | Claude subscriptions reuse the claude-cac isolated environment for login; sou... |
| [v10.0.146](./v10.0.146) | 2026-09-05 | OFD Document Parsing、Email Attachments Saved Directly to Disk、Outlook/IMAP Em... |
| [v10.0.145](./v10.0.145) | 2026-09-04 | Diagnostic Export on Connection Recovery Page、Agent Usage Instructions，修复 5 项... |
| [v10.0.144](./v10.0.144) | 2026-09-04 | Automatic installation of Agent dependent skills、Solver multi-engine evidence... |
| [v10.0.143](./v10.0.143) | 2026-09-03 | 修复：Skill symlink warning、Subtask approval and Q&A display、False interruption ... |
| [v10.0.142](./v10.0.142) | 2026-09-03 | Multi-account credential management、Startup failure fallback and diagnostics、... |
| [v10.0.141](./v10.0.141) | 2026-09-02 | Resizable and collapsible working directory sidebar, fixed incorrect update blocking |
| [v10.0.140](./v10.0.140) | 2026-09-02 | Persistent output event stream，修复 4 项问题，改进 2 项 |
| [v10.0.139](./v10.0.139) | 2026-09-02 | Shared data workbench, decision workspaces, Ollama onboarding, Doubao search, skill dependency checks |
| [v10.0.138](./v10.0.138) | 2026-09-01 | Marketplace team asset distribution、Post-installation to-do list、File digest ... |
| [v10.0.137](./v10.0.137) | 2026-09-01 | Unified catalog metadata and acquisition receipts，修复 6 项问题，改进 2 项 |
| [v10.0.136](./v10.0.136) | 2026-08-31 | 修复：Skill safety、Delivery pairing and reminders、Delegation recovery、Marketplac... |
| [v10.0.135](./v10.0.135) | 2026-08-31 | PDF explicit page-image reading、Team repository pinned-version installation，修... |
| [v10.0.134](./v10.0.134) | 2026-08-31 | GitHub Copilot subscription compute、Kimi WebBridge Marketplace entry、App back... |
| [v10.0.133](./v10.0.133) | 2026-08-31 | Global Task Board Capability Toggle、Full-Width Message Style，修复 3 项问题，改进 1 项 |
| [v10.0.132](./v10.0.132) | 2026-08-30 | Modernized Marketplace、Digital Human Personal Preferences，修复 7 项问题，改进 5 项 |
| [v10.0.131](./v10.0.131) | 2026-08-30 | Ollama One-Click Configuration，修复 6 项问题，改进 3 项 |
| [v10.0.130](./v10.0.130) | 2026-08-30 | Decision Workspace、Compute Service Governance、Deterministic External Browser ... |
| [v10.0.129](./v10.0.129) | 2026-08-29 | Team content approval: Changes to team rules and member lists require user ap... |
| [v10.0.128](./v10.0.128) | 2026-08-29 | Multi-engine solving and universal solver team platform capability、Global tas... |
| [v10.0.127](./v10.0.127) | 2026-08-28 | Scheduled backup task management、Automatic pre-backup before restore、Agent up... |
| [v10.0.126](./v10.0.126) | 2026-08-28 | enable cross-instance conversations (#2328)、ADR-106 P2 后端——定时任务调度、GFS 保留与 JSO... |
| [v10.0.125](./v10.0.125) | 2026-08-26 | 修复：修正连接恢复页在正常启动时的两处误报 / Fix two false alarms on the connection recovery page ... |
| [v10.0.124](./v10.0.124) | 2026-08-26 | ADR-106 P3 第一刀——备份列表恢复按钮 (#2256)，修复 5 项问题 |
| [v10.0.123](./v10.0.123) | 2026-08-26 | 修复：生产 renderer 登录来源误判 (#2292) |
| [v10.0.122](./v10.0.122) | 2026-08-25 | 修复：Fixed an issue where a configured provider allowlist would silently disapp... |
| [v10.0.121](./v10.0.121) | 2026-08-25 | Backup settings、Operations Center、Clone agent，修复 4 项问题，改进 2 项 |
| [v10.0.120](./v10.0.120) | 2026-08-25 | Deferred retry，修复 3 项问题，改进 2 项 |
| [v10.0.119](./v10.0.119) | 2026-08-25 | Minimal avatar rail for the conversation list、Quick toggle for the tool works... |
| [v10.0.118](./v10.0.118) | 2026-08-25 | 修复：Delegate calls、Disconnected state、Authorized clients list、Restricted opera... |
| [v10.0.117](./v10.0.117) | 2026-08-24 | Multi-instance connection management、Session sidebar grouped by instance、Cros... |
| [v10.0.116](./v10.0.116) | 2026-08-23 | My Apps and app resource management、Agent browser tab enumeration，修复 17 项问题，改... |
| [v10.0.115](./v10.0.115) | 2026-08-21 | 终端 URL 可点击并经横幅确认在内置浏览器打开 (#2111)、执行载体换成独立子进程 + Node 权限模型 (#2121)、智能体/团队导入导出支持... |
| [v10.0.114](./v10.0.114) | 2026-08-18 | Unified File and Document Workspace，修复 7 项问题，改进 1 项 |
| [v10.0.113](./v10.0.113) | 2026-08-17 | Cross-origin embedded frame access、Stable element locators、Multi-condition wa... |
| [v10.0.112](./v10.0.112) | 2026-08-16 | Send failure recovery and timeout retraction、Browser element-level operation ... |
| [v10.0.111](./v10.0.111) | 2026-08-16 | Usage Statistics Toggle、Agreement Version Management，修复 2 项问题 |
| [v10.0.110](./v10.0.110) | 2026-08-16 | Built-in browser support in standalone session windows、Agent-visible UI under... |
| [v10.0.109](./v10.0.109) | 2026-08-16 | Full image avatar support、Remote Agent Service instance connection、Administra... |
| [v10.0.108](./v10.0.108) | 2026-08-13 | Automatic follow-up for background tasks，修复 4 项问题，改进 1 项 |
| [v10.0.107](./v10.0.107) | 2026-08-12 | Automatic local HostAgent connection、Provider-scoped smart routing、Sidebar se... |
| [v10.0.106](./v10.0.106) | 2026-08-12 | Task Board Multi-Agent Collaboration、Task Board Global Workbench、Task Board A... |
| [v10.0.105](./v10.0.105) | 2026-08-11 | Global Task Board、UI Takeover、Unlimited Import Size、Work Context，修复 7 项问题，改进 4 项 |
| [v10.0.104](./v10.0.104) | 2026-08-11 | 修复：Fixed an issue on macOS packaged builds where a newly created terminal wou... |
| [v10.0.103](./v10.0.103) | 2026-08-11 | 修复：Fixed an issue where, on Apple Silicon Macs without Rosetta, installing th... |
| [v10.0.102](./v10.0.102) | 2026-08-11 | Intelligent Model Routing，修复 2 项问题 |
| [v10.0.101](./v10.0.101) | 2026-08-11 | Smart Model Routing、Subtask (Child Task)、Detached Conversation Window、Cross-R... |
| [v10.0.100](./v10.0.100) | 2026-08-09 | Browser Integration、Built-in Terminal、File Workbench、Task Manager、Delegation ... |
| [v10.0.99](./v10.0.99) | 2026-08-05 | Models grouped by provider、API audit refresh、Beike Wings requirement clarific... |
| [v10.0.98](./v10.0.98) | 2026-08-05 | Built-in Browser Workspace、Background Task Manager、MindOpt Solver Connection、... |
| [v10.0.97](./v10.0.97) | 2026-07-31 | Built-in File Workbench、Comprehensive Upgrade of Inter-Agent Messaging、SMS Ve... |
| [v10.0.96](./v10.0.96) | 2026-07-24 | Step-by-step Q&A、Same-turn skill tool unlocking、Enhanced automation informati... |
| [v10.0.95](./v10.0.95) | 2026-07-23 | Manual Session Project & Worktree Isolation、MCP OAuth Authentication、Built-in... |
| [v10.0.94](./v10.0.94) | 2026-07-23 | Phone verification code login、Unified scheduling management tool、LSP semantic... |
| [v10.0.93](./v10.0.93) | 2026-07-21 | Real-time Terminal Theme、Terminal Split Layout、Increased Terminal Limit & Sel... |
| [v10.0.92](./v10.0.92) | 2026-07-20 | Interactive terminal system、Manual multi-session mode、Agent-controlled contex... |
| [v10.0.91](./v10.0.91) | 2026-07-20 | Reasoning Depth Options、Version Gating for Skill Installation，修复 6 项问题，改进 6 项 |
| [v10.0.90](./v10.0.90) | 2026-07-18 | Agent Management Tool，修复 3 项问题 |
| [v10.0.89](./v10.0.89) | 2026-07-17 | File access whitelist changed to per-agent opt-in (no interception by default... |
| [v10.0.88](./v10.0.88) | 2026-07-16 | Team Identity Awareness、Add/Remove Document References in Message Editing、Net... |
| [v10.0.87](./v10.0.87) | 2026-07-14 | 修复：Fixed a regression where the app failed to restart automatically after an ... |
| [v10.0.86](./v10.0.86) | 2026-07-14 | 修复：Fixed an issue on Windows where the progress window would not appear durin... |
| [v10.0.85](./v10.0.85) | 2026-07-14 | Windows Upgrade Progress Window、Announcement Pop-up Login Entry，修复 3 项问题 |
| [v10.0.84](./v10.0.84) | 2026-07-13 | Runtime Encrypted Packaging，修复 1 项问题 |
| [v10.0.83](./v10.0.83) | 2026-07-11 | Claude subscription integration (not yet available)、Windows GUI automation、Thinking depth control... |
| [v10.0.82](./v10.0.82) | 2026-06-29 | Marketplace page visual upgrade: The marketplace list and detail pages have b... |
| [v10.0.81](./v10.0.81) | 2026-06-28 | Rewind、Text-to-Image/Video Tools、Task Board、History Version Viewer、Operationa... |
| [v10.0.80](./v10.0.80) | 2026-06-24 | 修复：stabilize local user identity (#889)、Update Docs Changelog 字体安装去 sudo + 整段... |
| [v10.0.79](./v10.0.79) | 2026-06-23 | 恢复官方算力 /me/models 接入 + 对话模型选择禁用生成类模型 (#869)，修复 4 项问题 |
| [v10.0.78](./v10.0.78) | 2026-06-16 | 修复：Fixed an issue on Windows where the app could fail to launch when opened v... |
| [v10.0.77](./v10.0.77) | 2026-06-15 | Conversation Export、ChatGPT Subscription Integration、Billing and Balance Cent... |
| [v10.0.76](./v10.0.76) | 2026-06-09 | Zoomable chart preview、Tool backend configuration、Scheduling receipts in chat... |
| [v10.0.75](./v10.0.75) | 2026-06-08 | Updated installation reminders，修复 3 项问题，改进 1 项 |
| [v10.0.74](./v10.0.74) | 2026-06-06 | PDF Document Outline Reading、Export Documents as PDF，修复 3 项问题，改进 6 项 |
| [v10.0.73](./v10.0.73) | 2026-06-05 | Offline Diagram Editing and Conversational Diagram Generation、Runtime Environ... |
| [v10.0.72](./v10.0.72) | 2026-06-03 | 修复：Fixed an issue where the app could report an error on startup in some case... |
| [v10.0.71](./v10.0.71) | 2026-06-02 | 修复：Fixed an issue where, in some cases, app development or build processes co... |
| [v10.0.70](./v10.0.70) | 2026-06-02 | Service Catalog Governance and Self-Service Registration、Hidden Developer Mod... |
| [v10.0.69](./v10.0.69) | 2026-05-29 | Upgraded agent creation workflow、Image management when editing messages、Enhan... |
| [v10.0.68](./v10.0.68) | 2026-05-27 | Cloud account login and automatic compute binding、Version announcement popup、... |
| [v10.0.67](./v10.0.67) | 2026-05-20 | 修复：For long-running agent tasks, when API retries occur, previously generated... |
| [v10.0.66](./v10.0.66) | 2026-05-19 | 修复：Fixed an issue in asynchronous delegation scenarios where messages, delega... |
| [v10.0.65](./v10.0.65) | 2026-05-19 | Chat formula rendering，修复 2 项问题，改进 1 项 |
| [v10.0.64](./v10.0.64) | 2026-05-19 | Enhanced PDF Reading，修复 2 项问题，改进 2 项 |
| [v10.0.63](./v10.0.63) | 2026-05-19 | 修复：When using models with vision capabilities, the Agent can now correctly re... |
| [v10.0.62](./v10.0.62) | 2026-05-19 | 修复：Fixed an issue where the Agent failed to keep the cloud version when handl... |
| [v10.0.61](./v10.0.61) | 2026-05-19 | Team Git Version Management、High-Precision Math Tool、Model Capability Indicat... |
| [v10.0.60](./v10.0.60) | 2026-05-15 | 修复：Fixed an issue on Windows where users might see a “Unable to uninstall old... |
| [v10.0.59](./v10.0.59) | 2026-05-15 | Immersive Voice Interaction、AI Next Message Prediction、/steer Runtime Guidanc... |
| [v10.0.58](./v10.0.58) | 2026-05-14 | 修复：Fixed an issue on Windows where automatic updates could sometimes fail wit... |
| [v10.0.57](./v10.0.57) | 2026-05-14 | 修复：Fixed an issue on Windows where upgrades to DesireCore could fail for some... |
| [v10.0.56](./v10.0.56) | 2026-05-13 | 修复：Fixed an issue with the release of the Windows installer package, ensuring... |
| [v10.0.55](./v10.0.55) | 2026-05-13 | 修复：Fixed an issue where some Windows users were unable to upgrade when Desire... |
| [v10.0.54](./v10.0.54) | 2026-05-13 | 修复：Fixed an issue in the Windows version where automatic updates could fail o... |
| [v10.0.53](./v10.0.53) | 2026-05-12 | 修复：Fixed an issue where the Windows installer package could not be built and ... |
| [v10.0.52](./v10.0.52) | 2026-05-12 | Immersive Voice Interaction、AI Next Message Prediction、/steer Real-Time Guida... |
| [v10.0.51](./v10.0.51) | 2026-05-11 | Conflict Resolution Dialog、Conversation Compression Command、Multilingual Skil... |
| [v10.0.50](./v10.0.50) | 2026-05-09 | Conversation Compression、Agent Conflict Resolver、Multilingual Skill Injection... |
| [v10.0.49](./v10.0.49) | 2026-05-08 | Platform-specific update checks、Expanded Tongyi Qianwen compute and encoding ... |
| [v10.0.48](./v10.0.48) | 2026-05-08 | Heartbeat notification file links、Concurrent heartbeat support for multiple a... |
| [v10.0.47](./v10.0.47) | 2026-05-06 | Browser automation capabilities (web-access v2.0)、Site experience accumulatio... |
| [v10.0.46](./v10.0.46) | 2026-05-05 | Multilingual UI support、Export Skills individually、Multilingual display for m... |
| [v10.0.45](./v10.0.45) | 2026-05-03 | Independent heartbeat check management、Virtualized message lists for long con... |
| [v10.0.44](./v10.0.44) | 2026-05-01 | 改进：Desktop runtime environment upgrade |
| [v10.0.43](./v10.0.43) | 2026-05-01 | Brand-new update flow、Automatic update mode、draw.io diagram editing support、C... |
| [v10.0.42](./v10.0.42) | 2026-04-28 | 修复：Front-end page refresh shortcuts have now been fully disabled in the deskt... |
| [v10.0.41](./v10.0.41) | 2026-04-28 | Alpha Internal Testing Channel，修复 4 项问题 |
| [v10.0.40](./v10.0.40) | 2026-04-28 | 修复：Fixed an issue in multi-turn conversations where follow-up questions could... |
| [v10.0.39](./v10.0.39) | 2026-04-27 | Enhanced Cloud Publishing and Importing、Agent Version Management、Media Genera... |
| [v10.0.38](./v10.0.38) | 2026-04-27 | Agent Cloud Publishing and Importing、Agent Version Management、Media Generatio... |
| [v10.0.37](./v10.0.37) | 2026-04-25 | Approval Notification System、Memory Write Cards、Audit Log Export，修复 7 项问题，改进 2 项 |
| [v10.0.36](./v10.0.36) | 2026-04-21 | 修复：When encountering an empty stream during a conversation, a long period of ... |
| [v10.0.35](./v10.0.35) | 2026-04-20 | Built-in Windows PowerShell Tool、Continue Generating Button in the Input Box，... |
| [v10.0.34](./v10.0.34) | 2026-04-17 | 修复：When an error occurs midway through a streaming reply, the error message w... |
| [v10.0.33](./v10.0.33) | 2026-04-16 | Workflow System、Workflow Execution and Tracking、Workflow Result Cards、PowerSh... |
| [v10.0.32](./v10.0.32) | 2026-04-15 | 修复：Fixed issues during Agent delegation handoff where background information ... |
| [v10.0.31](./v10.0.31) | 2026-04-14 | Quick actions for user message cards，修复 6 项问题，改进 1 项 |
| [v10.0.30](./v10.0.30) | 2026-04-14 | 修复：Fixed an issue where the protocol-compatible proxy could unexpectedly inte... |
| [v10.0.29](./v10.0.29) | 2026-04-13 | Team Import/Export、Automatic Update Checks for Built-in Skills、Copy Audit Det... |
| [v10.0.28](./v10.0.28) | 2026-04-13 | Structured Follow-up and Confirmation Interactions、Git Runtime Environment De... |
| [v10.0.27](./v10.0.27) | 2026-04-10 | Global built-in email skills、Inline review of editor changes、Selective data i... |
| [v10.0.26](./v10.0.26) | 2026-04-09 | Built-in Global Skill Expansion、Explore Delegation Preset、Dedicated SendUserM... |
| [v10.0.25](./v10.0.25) | 2026-04-08 | Agent Proactive Messages、In-Session Waiting，修复 2 项问题，改进 1 项 |
| [v10.0.24](./v10.0.24) | 2026-04-06 | Error Log Panel、Tool Search，修复 3 项问题，改进 3 项 |
| [v10.0.23](./v10.0.23) | 2026-04-01 | ZIP Agent Import，修复 3 项问题，改进 2 项 |
| [v10.0.22](./v10.0.22) | 2026-03-31 | 修复：In Windows environments, `.md` files in AI responses can now be correctly ... |
| [v10.0.21](./v10.0.21) | 2026-03-31 | 修复：Fixed an issue on Windows where abnormal resolution of the user directory ... |
| [v10.0.20](./v10.0.20) | 2026-03-30 | 修复：Fixed an issue where, when creating an agent from the plus menu, the popup... |
| [v10.0.19](./v10.0.19) | 2026-03-29 | 修复：Fixed an issue where, during streaming output of conversation content, com... |
| [v10.0.18](./v10.0.18) | 2026-03-29 | Update Notes Pop-up、Team Organizational Chart、Enhanced Team Management、Tool T... |
| [v10.0.17](./v10.0.17) | 2026-03-29 | First-time onboarding, quick agent creation, team collaboration, agent messaging, HttpRequest tool, update channels, Mermaid rendering, SuperDoc DOCX/PDF export |
| [v10.0.16](./v10.0.16) | 2026-03-24 | Cloud publishing (GitHub/Gitee/Gitea), Markdown WYSIWYG editor, delegation UX upgrade |
| [v10.0.15](./v10.0.15) | 2026-03-22 | Agent folder import, built-in MCP tools by default, SuperDoc resizable split panes |
| [v10.0.14](./v10.0.14) | 2026-03-19 | Message read-aloud, `/new` context isolation, add GLM-5-Turbo & MiniMax-M2.7 models |
| [v10.0.13](./v10.0.13) | 2026-03-19 | Remove sub-agent 10-round tool call limit; complex delegated tasks run to completion |
| [v10.0.12](./v10.0.12) | 2026-03-19 | AI image display & one-click save, macOS screenshot permission guide, Gateway Protocol v3.6, Linux deb package |
| [v10.0.11](./v10.0.11) | 2026-03-17 | Email rule automation, image file-based transfer, real-time streaming token display, single message deletion |
| [v10.0.10](./v10.0.10) | 2026-03-13 | Persistent message queue (survives restart), SuperDoc granular review, delegation-aware collaboration, standalone Canvas |
| [v10.0.9](./v10.0.9) | 2026-03-12 | Fix Windows NSIS build compilation failure |
| [v10.0.8](./v10.0.8) | 2026-03-12 | Bulk email optimization, fix file picker, Outlook sync, Ubuntu compatibility and NSIS build issues |
| [v10.0.7](./v10.0.7) | 2026-03-11 | commandDescriptors protocol, Windows version detection, scheduler enhancements (overlap protection/overflow fix) |
| [v10.0.6](./v10.0.6) | 2026-03-09 | Unified delegation tool (sync/async/handoff), OpenClaw import, multi-source heartbeat & monitoring panel, registry unification |
| [v10.0.5](./v10.0.5) | 2026-03-08 | Heartbeat enhancements (timezone/retry/suppression), SuperDoc Diff & immersive mode, end-to-end Temperature control |
| [v10.0.4](./v10.0.4) | 2026-03-08 | Fix Windows packaged build certificate directory permission startup failure |
| [v10.0.3](./v10.0.3) | 2026-03-07 | Local folder skill import, followUp file reference passing, fix image upload discard issue |
| [v10.0.2](./v10.0.2) | 2026-03-06 | Conversation draft auto-save, email virtual scrolling with skeleton loading, auto-sync labels after email auth |
| [v10.0.1](./v10.0.1) | 2026-03-06 | Add version check and update in Settings About page |
| [v10.0.0](./v10.0.0) | 2026-03-06 | Mail center (Gmail/Outlook/IMAP), HostAgent device pairing, approval system upgrade, task scheduling, MCP service management, GUI desktop automation |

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
