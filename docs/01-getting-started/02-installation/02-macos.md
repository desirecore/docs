---
title: macOS 安装
description: 在 macOS 上下载、安装和卸载 DesireCore，包含 Gatekeeper 处理和芯片说明。
keywords: [macOS, 安装, DMG, Gatekeeper, Apple Silicon, Intel]
---

# macOS 安装

本指南介绍如何在 macOS 上安装 DesireCore。

:::tip 预计耗时
整个安装过程通常只需 **1 分钟**——下载 DMG、拖入 Applications 即完成。
:::

## 安装步骤

1. **下载 DMG 文件**

   前往 [官网](https://www.desirecore.cn)，点击下载按钮。网站会自动检测你的 Mac 芯片类型（Apple Silicon 或 Intel）并提供对应的 `.dmg` 安装包。

2. **打开 DMG 文件**

   双击下载的 `.dmg` 文件，会弹出一个安装窗口。

3. **拖入 Applications 文件夹**

   将 DesireCore 图标拖拽到 Applications（应用程序）文件夹中。

   <!-- 截图占位: 拖拽安装 (macos-drag-install.png) -->

4. **启动 DesireCore**

   打开"应用程序"文件夹，双击 DesireCore 启动。

## GUI 自动化与 HostAgent

macOS 通过 **HostAgent** 操作本机应用界面。使用前请确认 HostAgent 已连接到 DesireCore。

首次使用界面读取、点击、输入或截图等能力时，macOS 可能要求授予 **辅助功能**、**屏幕录制**等权限。请只按实际任务需要授权；如果权限变更后能力没有立即恢复，重新启动 HostAgent 或 DesireCore 后再试。

## 处理 Gatekeeper 提示

首次打开时，macOS 可能会提示"无法打开 DesireCore，因为无法验证开发者"。这是因为 macOS 的安全机制 Gatekeeper 对新下载的应用会进行检查。

先确认安装包来自[官方下载站](https://www.desirecore.cn)，并核对应用的发布者签名。无法核实来源或签名时，不要打开；请重新下载或联系支持。已核验的官方副本若仍被阻止，请按 [Apple 的 Gatekeeper 指引](https://support.apple.com/zh-cn/102445)处理。不要清除隔离属性或关闭 Gatekeeper。

## 卸载

如果你需要卸载 DesireCore：

1. 打开 **Finder** > **应用程序**
2. 将 DesireCore 拖入废纸篓
3. 清空废纸篓

如果你还想清除应用数据，可以删除以下目录：

```
~/Library/Application Support/DesireCore/
~/.desirecore/
```

## 遇到问题？

- **DMG 无法打开**：确认文件下载完整，尝试重新下载。
- **提示「已损坏，无法打开」**：不要强行打开。从[官方发布页](https://github.com/desirecore/agent-os/releases)重新下载与芯片匹配的安装包，按 [Apple 的安全提示说明](https://support.apple.com/zh-cn/102445)核对。如果仍提示损坏或无法确认签名有效，停止使用该副本并联系支持。
- **Apple Silicon 用户运行缓慢**：确认下载的是 arm64 版本而非 x64 版本（Rosetta 转译会有性能损耗）。
- **其他问题**：前往 [常见问题](../../06-faq/index.md) 或联系支持团队。

安装完成后，前往 [首次启动](../03-first-run.md) 了解启动后的引导流程。
