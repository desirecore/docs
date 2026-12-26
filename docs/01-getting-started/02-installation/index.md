---
title: 安装概览
description: 下载并安装 DesireCore 桌面客户端，支持 macOS、Windows、Linux 三大平台。
keywords: [安装, 下载, macOS, Windows, Linux]
---

# 安装 DesireCore

DesireCore 桌面客户端支持 macOS、Windows 和 Linux 三大平台。

:::info 安装前确认
请先查看 [系统要求](../01-system-requirements.md)，并按安装包大小、安装占用和更新临时文件预留空间。
:::

## 下载

前往 DesireCore 官网，先选适合当前设备的安装包：

> **下载地址**：[https://www.desirecore.cn](https://www.desirecore.cn)

官网首页会推荐安装包。若要核对系统、芯片架构或选择其他版本，点击「所有下载」展开平台列表。一般用户优先选择正式版；测试版适合愿意提前体验并接受潜在问题的用户。内测版需要在应用内申请切换更新通道，不是官网的常规直接下载渠道。

下载前确认当前发行版、操作系统和 CPU 架构均匹配。界面推荐仅作参考，实际可获取的版本取决于所选发布渠道。

## 各平台安装包

下表使用标准 DesireCore [正式版 v10.0.228](https://github.com/desirecore/agent-os/releases/tag/v10.0.228) 的公开发行资产名称举例，并列出常用桌面安装格式。其他版本的文件名和供应情况可能变化，请以所选渠道的官方发布为准。

| 平台 | 安装包格式 | 文件名示例 | 指南 |
|------|-----------|-----------|------|
| macOS (Apple Silicon) | `.dmg` | `DesireCore_arm64_10.0.228.dmg` | [macOS 安装指南](./02-macos.md) |
| macOS (Intel) | `.dmg` | `DesireCore_x64_10.0.228.dmg` | [macOS 安装指南](./02-macos.md) |
| Windows (x64) | `.exe` | `DesireCore_x64_10.0.228.exe` | [Windows 安装指南](./01-windows.md) |
| Windows (ARM64) | `.exe` | `DesireCore_arm64_10.0.228.exe` | [Windows 安装指南](./01-windows.md) |
| Linux (x64) | `.AppImage` | `DesireCore_x86_64_10.0.228.AppImage` | [Linux 安装指南](./03-linux.md) |
| Linux (ARM64) | `.AppImage` | `DesireCore_arm64_10.0.228.AppImage` | [Linux 安装指南](./03-linux.md) |
| Linux (amd64) | `.deb` | `DesireCore_amd64_10.0.228.deb` | [Linux 安装指南](./03-linux.md) |
| Linux (arm64) | `.deb` | `DesireCore_arm64_10.0.228.deb` | [Linux 安装指南](./03-linux.md) |

:::tip 不确定选哪个？
macOS 正式发布还提供对应架构的 `.zip` 资产，日常安装优先按 macOS 安装指南选择 `.dmg`。如果官网推荐不准确，按下列方式确认你使用的设备：

- **macOS 用户**：点击左上角苹果菜单 → **关于本机**，查看芯片或处理器信息确认是 Apple Silicon（arm64）还是 Intel（x64）。
- **Windows 用户**：在「设置 → 系统 → 关于」查看系统类型，选与设备匹配的 x64 或 ARM64 安装包。
- **Linux 用户**：核对系统的软件包格式与架构。x64、x86_64、amd64 指同一类 64 位架构，ARM64 常显示为 aarch64；按 Linux 安装指南选择 AppImage 或 `.deb`。
:::

:::info 更多版本
客户端的发布渠道不同：正式版 v10.0.228 的独立 Agent Service 部署支持 Web 界面；Android 官网提供公开 Beta，iOS / iPadOS 已受邀用户可通过 TestFlight 测试（公测准备中），鸿蒙原生版本尚无可确认的公开发布入口。Web 和移动端需连接已有服务，不等于桌面端所有功能均可用，详见 [更多版本](./04-more-versions.md)。
:::

下载完成后，点击上面对应的安装指南继续操作。
