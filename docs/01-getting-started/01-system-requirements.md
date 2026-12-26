---
title: 系统要求
description: 运行 DesireCore 所需的硬件和软件环境，涵盖 macOS、Windows、Linux。
keywords: [系统要求, 硬件, 操作系统, 兼容性]
---

# 系统要求

DesireCore 桌面客户端提供 macOS、Windows、Linux 三大平台的安装包。[v10.0.228 正式发布页](https://github.com/desirecore/agent-os/releases/tag/v10.0.228) 可见三种系统的 x64（x86_64）和 ARM64 构建。下面是选电脑和安装环境的规划参考；有安装包不等于每个系统版本、发行版、设备和功能都已实测兼容。

:::tip 快速判断
如果主要用在线模型聊天、整理资料，可以先按 8 GB 内存规划，这不是实测的最低运行门槛。打算本机跑模型、同时开多个任务或处理大文件，建议从 16 GB 或更高的配置考虑，按实际模型的量化版本、上下文和并发留余量。20 GB 可用磁盘只是桌面应用的规划参考，首次安装、更新、应用数据和本地模型可能需要更多空间。
:::

## 桌面版

### macOS

| 项目 | 参考配置 | 推荐配置 |
|------|---------|---------|
| 系统版本 | macOS 14 (Sonoma)，配置参考 | macOS 26 (Tahoe) 或适用的更新版本 |
| 处理器 | Intel Core i5 第 10 代或 Apple 芯片（配置参考） | Apple M1 及以上 |
| 架构 | x86_64 / arm64 | arm64 |
| 内存 | 8 GB | 16 GB 及以上 |
| 磁盘空间 | 见[空间规划](../05-more/08-system-requirements-detail.md#存储空间分析) | 20 GB 可用空间作为规划参考 |

:::info Apple Silicon 原生支持
DesireCore 为 Apple 芯片 Mac 提供原生 arm64 包，也提供 Intel Mac 的 x64 包。在苹果菜单的「关于本机」确认芯片，再选择对应安装文件。部分功能存在架构限制，例如当前源码明确 Intel Mac 不提供离线人像抠图。
:::

macOS 当前构建的本机 GUI 自动化使用 CUA Driver。首次使用时按提示开启本机电脑操控，并授予辅助功能、屏幕录制等任务所需系统权限；授权就绪不等于已经执行桌面动作。

### Windows

| 项目 | 参考配置 | 推荐配置 |
|------|---------|---------|
| 系统版本 | Windows 10 (64 位，安装器检查的下限) | Windows 11 |
| 处理器 | x64：Intel Core i5 第 10 代 / AMD Ryzen 5 第三代；ARM64：对应架构处理器 | x64：Intel Core i7 第 13 代及以上 / AMD Ryzen 7 第五代及以上；ARM64 按任务考虑性能 |
| 架构 | x86_64 / arm64 | x86_64 / arm64 |
| 内存 | 8 GB | 16 GB 及以上 |
| 磁盘空间 | 见[空间规划](../05-more/08-system-requirements-detail.md#存储空间分析) | 20 GB 可用空间作为规划参考 |

:::info Windows 本机 GUI 自动化
Windows 和 macOS 的当前构建均使用 CUA Driver 承载本机 GUI 自动化，无需为这一能力另装 HostAgent。Windows 安装时请按系统类型选择 x64 或 ARM64 文件；实际功能还取决于本机权限、驱动和运行环境。macOS 需授予对应的系统权限。详见 [GUI 桌面自动化](../02-user-guide/09-capabilities/05-computer-use.md)。
:::

### Linux

| 项目 | 参考配置 | 推荐配置 |
|------|---------|---------|
| 系统版本 | Ubuntu 20.04 / Fedora 36 等为配置参考；统信 UOS、银河麒麟、深度 Deepin、openKylin 等需核对实际发行版兼容条件 | Ubuntu 22.04+ / Fedora 38+ 或满足同类依赖条件的版本 |
| 处理器 | x64：Intel Core i5 第 10 代 / AMD Ryzen 5 第三代；ARM64：对应架构处理器 | x64：Intel Core i7 第 13 代及以上 / AMD Ryzen 7 第五代及以上；ARM64 按任务考虑性能 |
| 架构 | x86_64 / arm64 | x86_64 / arm64 |
| 内存 | 8 GB | 16 GB 及以上 |
| 磁盘空间 | 见[空间规划](../05-more/08-system-requirements-detail.md#存储空间分析) | 20 GB 可用空间作为规划参考 |

Linux 提供 DEB 和 AppImage 文件。不同发行版的系统库、FUSE 和系统沙箱条件会影响安装与启动；有 ARM64 包不代表每项功能均已在 ARM64 设备上验证。

:::info 更多版本
Web、Android、iOS、鸿蒙等版本的可用范围与发布渠道可能不同。请以官网和[更多版本](./02-installation/04-more-versions.md)公布的实际版本为准；测试版不等于正式发行或桌面功能已全部具备。
:::

## 网络要求

网络是否必需取决于你使用的功能。在线模型、账号服务和需要下载或连接外部资源的任务需要相应网络；已准备好的本地数据与本地推理能力可在满足条件时离线使用。

- **访问你实际选用的算力服务**：例如 DesireCore 官方云端算力或 OpenAI（`api.openai.com`）、Anthropic（`api.anthropic.com`）、DeepSeek（`api.deepseek.com`）等第三方 API，不要求所有供应商都可达。
- **能够访问 DesireCore 的更新服务器**：例如 `download.desirecore.net`，以便获取最新版本和安全补丁
- **下载智能体、技能或连接外部资源**：如需要市场服务、GitHub 仓库或相关 CDN，请确保实际下载和连接目标可达；可用的替代线路取决于当前版本和配置，不能保证所有网络故障均可自动恢复。

**注意：** DesireCore 不随桌面包内置通用对话模型，可通过官方云端算力、自备 API Key 接入的服务，或已经下载并确认在本机运行的模型（例如 Ollama）提供智能能力。核心数据默认本地优先保存。账号登录、额度/订阅、官方云端模型列表及更新服务需要访问相应在线服务；自备 Key 也需要访问所配置的端点，不能视为不联网。任务中使用的联网工具、远程 Ollama 和在线资源另行判断。

:::tip 网络不太好？
如果你的网络访问某些供应商不太顺畅，可以考虑符合任务的数据处理要求且在你所在地区实际可达的算力服务。国内可选服务包括阿里云、智谱 GLM、月之暗面 Kimi、DeepSeek、MiniMax、硅基流动等；实际网络与延迟以你所在网络和所选端点为准。
:::

如需了解软件依赖、存储空间分析、端口使用等更多技术细节，请参阅 [详细系统要求](../05-more/08-system-requirements-detail.md)。

确认你的环境满足要求后，就可以开始 [安装 DesireCore](./02-installation/index.md) 了。
