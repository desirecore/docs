---
title: macOS 安装
description: 在 macOS 上下载、安装和卸载 DesireCore，包含 Gatekeeper 处理和芯片说明。
keywords: [macOS, 安装, DMG, Gatekeeper, Apple Silicon, Intel]
---

# macOS 安装

本指南介绍如何在 macOS 上安装 DesireCore。

:::tip 预计耗时
下载 DMG 后，将应用拖入 Applications 即可开始安装。下载、首次安全检查和引导所需的时间取决于网络及系统状态。
:::

## 安装步骤

1. **下载 DMG 文件**

   前往 [官网](https://www.desirecore.cn)，选择 macOS 的 `.dmg` 安装包。先通过苹果菜单 → 关于本机确认芯片或处理器类型：Apple Silicon（M 系列）选 arm64，Intel 选 x64。如果网站推荐的架构不对，在所有下载中手动选择。

   例如，[标准 DesireCore v10.0.228 正式发布页](https://github.com/desirecore/agent-os/releases/tag/v10.0.228) 提供 `DesireCore_arm64_10.0.228.dmg` 和 `DesireCore_x64_10.0.228.dmg`。下载时以你选择的版本和发行版实际提供的文件为准，不必固定使用这一版本。

2. **打开 DMG 文件**

   双击下载的 `.dmg` 文件，会弹出一个安装窗口。

3. **拖入 Applications 文件夹**

   将 DesireCore 图标拖拽到 Applications（应用程序）文件夹中。

   <!-- 截图占位: 拖拽安装 (macos-drag-install.png) -->

4. **启动 DesireCore**

   打开"应用程序"文件夹，双击 DesireCore 启动。

## GUI 自动化：CUA Driver 与 HostAgent {#gui-自动化与-hostagent}

在标准 DesireCore v10.0.228 中，macOS 本机 GUI 自动化使用随包的 **CUA Driver**，不需要额外安装或连接 HostAgent。部分其他发行版使用 HostAgent 伴生应用，请按该发行版的连接提示操作。安装 DesireCore 本身不等于已经开启电脑操控。

在「设置 → 实例与连接」确认连接的是这台 Mac 的本地实例，打开「设置 → 电脑操控」，按界面开启「电脑操作」插件和本机控制。远程连接不能使用这台 Mac 的本机授权。首次使用界面读取、点击、输入或截图等能力时，macOS 可能要求授予 **辅助功能**、**屏幕录制**等权限；按实际任务需要授权。系统权限已授予也不代表所有应用都可以操作，还需按任务确认目标应用的授权。若权限变更后尚未恢复，按提示重启相关组件，再用无敏感信息的窗口检查实际读取结果。详情见 [GUI 桌面自动化](../../02-user-guide/09-capabilities/05-computer-use.md)。

## 处理 Gatekeeper 提示

首次打开时，macOS 可能会提示"无法打开 DesireCore，因为无法验证开发者"。这是因为 macOS 的安全机制 Gatekeeper 对新下载的应用会进行检查。

先确认安装包来自[官方下载站](https://www.desirecore.cn)，并核对应用的发布者签名。无法核实来源或签名时，不要打开；请重新下载或联系支持。已核验的官方副本若仍被阻止，请按 [Apple 的 Gatekeeper 指引](https://support.apple.com/zh-cn/102445)处理。不要清除隔离属性或关闭 Gatekeeper。

## 卸载

如果你需要卸载 DesireCore：

1. 先退出 DesireCore，再打开 **Finder** > **应用程序**。
2. 将 DesireCore 应用拖入废纸篓。
3. 确认无需恢复该应用后，再清空废纸篓。

仅卸载应用与清除实例数据是两件事。计划重新安装或保留智能体、记忆、配置及对话时，不要把数据目录一起删除。未重定向的标准 DesireCore 默认数据根为 `~/.desirecore/`；其他发行版、独立或自定义实例可能不同，界面缓存也可能另有位置。

如确实要清除数据，先确认实际实例及其数据位置，备份需要保留的内容并确认备份可用，再决定需要清理哪些内容。不要按固定目录名称整批删除。卸载本机应用也不会自动删除远程服务的数据。请参阅 [数据存储位置](../../05-more/07-data-locations.md)。

## 遇到问题？

- **DMG 无法打开**：确认文件下载完整，尝试重新下载。
- **提示「已损坏，无法打开」**：不要强行打开。从[官方发布页](https://github.com/desirecore/agent-os/releases)重新下载与芯片匹配的安装包，按 [Apple 的安全提示说明](https://support.apple.com/zh-cn/102445)核对。如果仍提示损坏或无法确认签名有效，停止使用该副本并联系支持。
- **Apple Silicon 用户运行缓慢**：确认下载的是 arm64 版本而非 x64 版本（Rosetta 转译会有性能损耗）。
- **其他问题**：前往 [常见问题](../../06-faq/index.md) 或联系支持团队。

安装完成后，前往 [首次启动](../03-first-run.md) 了解启动后的引导流程。
