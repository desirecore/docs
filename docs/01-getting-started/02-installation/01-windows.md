---
title: Windows 安装
description: 在 Windows 系统上下载、安装和卸载 DesireCore 的完整步骤。
keywords: [Windows, 安装, NSIS, SmartScreen]
---

# Windows 安装

本指南介绍如何在 Windows 上安装 DesireCore。

:::tip 预计耗时
整个安装过程通常只需 **1-2 分钟**（取决于下载速度）。
:::

## 安装步骤

1. **下载安装包**

   前往 [官网](https://www.desirecore.cn)，点击下载按钮。网站会自动检测你的系统架构并提供对应的 `.exe` 安装文件。如需手动选择（x64 / ARM64），可点击"More download options"。

   <!-- 截图占位: 下载 Windows 安装包 (windows-download.png) -->

2. **运行安装程序**

   双击下载的 `.exe` 文件（如 `DesireCore_x64_版本号.exe`），启动安装向导。

3. **选择安装选项**

   - 你可以选择安装位置（默认为 `C:\Users\你的用户名\AppData\Local\Programs\DesireCore`）
   - 选择是否为当前用户或所有用户安装

   <!-- 截图占位: 安装选项 (windows-install-options.png) -->

4. **等待安装完成**

   安装过程通常只需要几秒钟。完成后点击"完成"按钮。

5. **启动 DesireCore**

   安装完成后，你可以通过以下方式启动：
   - 桌面快捷方式
   - 开始菜单中搜索"DesireCore"

## 随安装包提供的本地组件

如果只是安装 DesireCore、开始对话，不用先装一套开发工具。下面是安装包随附的组件，以及哪些情况需要另装。

### 可移植 Git

安装包内含便携版 Git。首次启动后，DesireCore 会在系统版本与内置版本中自动选择可用且较新的来源。你也可以在 **资源管理器** → **算力** → **运行环境** 手动切换。

### Python / Node.js 运行时

在支持的平台上，DesireCore 会在后台准备托管运行时，不会替换系统全局版本。Windows ARM64 的 v10.0.220 和 v10.0.221 不提供 Hatch 托管 Python，详见[详细系统要求](../../05-more/08-system-requirements-detail.md)。

### CUA Driver（GUI 自动化）

CUA Driver 默认启用，用于操作当前 Windows 电脑上的应用界面。你可以直接向智能体描述任务，例如“打开记事本并输入会议摘要”。

:::note 磁盘占用与安全扫描
这些归档和可执行程序会增加安装包与首次启动后的磁盘占用。安全软件也可能在首次解包或运行时再次扫描它们；请等待扫描完成，不要通过关闭系统防护来强行绕过告警。
:::

你可以在 **资源管理器** → **算力** → **运行环境** 查看实际版本与路径。许可和来源说明见 [第三方软件与许可](../../05-more/10-third-party-software.md)。

## 处理 Windows SmartScreen 提示

首次运行时，Windows Defender SmartScreen 可能会弹出"Windows 已保护你的电脑"的提示。这是因为 DesireCore 是新发布的应用，Windows 还没有积累足够的信誉评分。

:::info 先核对来源和签名
这个提示本身只表示 Windows 的信誉或来源校验需要你确认，并不能单独证明文件安全或不安全。请只从 DesireCore 官方下载页获取安装包，并在继续前核对发布者与数字签名；不要运行来源不明或签名异常的副本。
:::

处理方法：

1. 点击"更多信息"
2. 点击"仍要运行"

<!-- 截图占位: SmartScreen 处理 (windows-smartscreen.png) -->

## 更新和受保护目录

如果使用默认安装位置（`%LOCALAPPDATA%\Programs\DesireCore`），自动更新通常不需要管理员权限。

如果你把 DesireCore 安装到 `C:\Program Files\` 等受保护目录，更新安装器需要管理员权限。此时 Windows 会弹出 UAC 确认窗口；确认后安装器会以管理员身份继续更新。

更新前 DesireCore 会尝试关闭旧进程和相关子进程，避免旧文件被占用。如果更新失败，可以先完全退出 DesireCore，必要时重启电脑后重新运行安装包。

## 卸载

如果你需要卸载 DesireCore：

1. 打开 **设置** > **应用** > **已安装的应用**
2. 搜索"DesireCore"
3. 点击右侧的 **...** 按钮，选择"卸载"
4. 按照提示完成卸载

:::warning 数据清理
卸载时会提示是否同时删除应用数据。如果你计划重新安装，建议保留数据；如果确定不再使用，可以选择一并删除。
:::

## 遇到问题？

- **安装程序无法打开**：确认文件下载完整（大小约 100-200 MB），尝试重新下载。
- **安全软件拦截**：保持实时防护开启。在 **Windows 安全中心 → 病毒和威胁防护 → 保护历史记录** 查看原因；从[官方发布页](https://github.com/desirecore/agent-os/releases)重新下载与架构匹配的安装包，并在文件属性中核对数字签名。签名无效或仍被拦截时，不要运行，联系支持。
- **其他问题**：前往 [常见问题](../../06-faq/index.md) 或联系支持团队。

安装完成后，前往 [首次启动](../03-first-run.md) 了解启动后的引导流程。
