---
title: 更多版本
description: DesireCore 的 Web 客户端、Android 与 iOS 测试渠道及其他平台说明
keywords: [Web, Android, iOS, 鸿蒙, HarmonyOS, 移动端]
---

# 更多版本

已经在电脑或服务器上使用 DesireCore，想换一台设备继续工作？除了 macOS、Windows、Linux 桌面客户端，还可以根据你的设备和现有服务选择 Web 或移动客户端。各平台的发布渠道和功能并不完全相同。

## 目前可以选择什么

| 平台 | 如何获取 |
| --- | --- |
| Web | 正式版 v10.0.228 的独立 Agent Service 部署支持通过浏览器访问 Web 界面；需使用你有权访问的实例地址。 |
| Android | [官方 Android 下载页](https://www.desirecore.cn/download/android/) 提供公开 Beta 测试渠道，适用于 Android 8.0（API 26）及以上的手机和平板。 |
| iOS / iPadOS | [官方 iOS 下载页](https://www.desirecore.cn/download/ios/) 提供 TestFlight 测试说明；面向 iOS / iPadOS 18.0 及以上。 |
| 鸿蒙（HarmonyOS） | 原生版本尚无可确认的公开发布入口；请以官方网站后续公告为准。 |

## 在浏览器中连接已有服务

如果你的 Agent Service 已部署并提供 Web 界面，在浏览器中打开部署者提供的可信 HTTPS 地址。在「设置 → 连接」中填写该实例的地址及授权信息，测试成功后保存，并确认当前连接的实例正确。部署者可以提供入口和连接说明；官网介绍页面并不是你的服务地址。

浏览器内的连接信息保存在当前浏览器会话中，并非系统加密存储。请只在可信页面录入授权信息，避免在共享电脑上保留会话。Web 客户端也不等同于桌面客户端：例如桌面窗口操作和系统代理设置并不能直接在 Web 界面完成。

## 在手机或平板上使用

- **Android**：从官方 Android 下载页查看当前 Beta 版本及安装说明；公开测试不需要测试员邀请。更新现有应用时，先确认安装包与已装应用的包名、签名兼容且版本可升级；不要仅为更新而先卸载旧应用。
- **iOS / iPadOS**：目前官网为「公测准备中」，已受邀测试员可通过原有邀请在 TestFlight 中安装或更新。公开测试开放后，以官方下载页和 TestFlight 显示的可安装状态为准。
- **连接服务**：移动端不是独立的智能体运行环境。安装后仍需连接已有 Agent Service：Android 按应用提示登录或使用一次性配对码；iOS / iPadOS 按官方说明在连接页填写可达、受信任的 HTTPS 地址及服务生成的一次性配对码完成配对。智能体和任务在所连接的服务上运行；安装成功不代表已经连接。

两种移动端测试渠道请以[官方移动端说明](https://www.desirecore.cn/download/mobile/)为准。Beta、受邀测试与正式应用商店上架是不同的状态；请不要把测试入口当作稳定版发布承诺。

## 桌面客户端

如果你需要桌面功能，可以继续使用桌面客户端：

- [macOS 安装指南](./02-macos.md)
- [Windows 安装指南](./01-windows.md)
- [Linux 安装指南](./03-linux.md)

平台发布和功能更新以 [更新日志](../../05-more/11-changelog/index.md) 和官方网站为准。
