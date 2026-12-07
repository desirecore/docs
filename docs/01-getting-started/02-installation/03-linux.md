---
title: Linux 安装（含国产操作系统）
description: 在 Linux 上使用 DEB 或 AppImage 安装和运行 DesireCore，支持 x64 和 ARM64 架构，兼容 Ubuntu、Fedora 及统信 UOS、银河麒麟、深度 Deepin、openKylin 等国产操作系统。
keywords: [Linux, 安装, AppImage, Ubuntu, Fedora, ARM64, 统信UOS, 银河麒麟, 深度Deepin, openKylin, 国产操作系统]
---

# Linux 安装（含国产操作系统）

DesireCore 提供 x64 和 ARM64 两种架构。在 Debian、Ubuntu 或兼容发行版上，若希望由 APT 管理安装，可使用 `.deb`；需要便携运行或使用非 APT 发行版时，选择 AppImage。两个格式均可从[官方发布页](https://github.com/desirecore/agent-os/releases)下载。

:::tip 老手速览
```bash
# 下载后两步即可运行
chmod +x DesireCore_x86_64_*.AppImage
./DesireCore_x86_64_*.AppImage
```
如遇沙箱报错，请直接跳到 [常见问题排查](#常见问题排查)。
:::

:::tip 国产操作系统用户
DesireCore 已在统信 UOS、银河麒麟（Kylin）、深度 Deepin、openKylin 等国产操作系统上完成适配测试。如需了解国产系统专属的安装说明和兼容性信息，请访问 [DesireCore 中国官网](https://www.desirecore.cn)。
:::

## 安装 DEB 包

1. 运行 `dpkg --print-architecture` 查看系统架构：x64 选 `amd64` 包，ARM64 选 `arm64` 包。
2. 从[官方发布页](https://github.com/desirecore/agent-os/releases)下载对应架构的一份 `.deb`。在下载目录用 APT 安装（文件名换成实际下载的名称）：

   ```bash
   sudo apt install ./DesireCore_amd64_10.0.220.deb
   ```

3. 从桌面应用菜单打开 **DesireCore**。

卸载时，在软件包管理器中移除 DesireCore；也可对下载的文件运行 `dpkg-deb -f ./DesireCore_amd64_10.0.220.deb Package`，查到准确包名后使用 `apt remove`。卸载包本身不会删除个人数据。

## 安装步骤

本节适用于 AppImage。

1. **下载 AppImage**

   前往 [官网](https://www.desirecore.cn)，点击下载按钮。网站会自动检测你的架构并提供对应的 `.AppImage` 文件。如需手动选择（x64 / ARM64），可点击"More download options"。

2. **添加执行权限**

   打开终端，进入下载目录，为 AppImage 文件添加执行权限：

   ```bash
   chmod +x DesireCore_x86_64_版本号.AppImage
   ```

   如果你使用的是 ARM64 架构（如树莓派等），文件名为 `DesireCore_arm64_版本号.AppImage`。

3. **运行 DesireCore**

   双击 AppImage 文件，或在终端中运行：

   ```bash
   ./DesireCore_x86_64_版本号.AppImage
   ```

:::tip 什么是 AppImage？
AppImage 是一种便携式应用格式——不需要安装，下载后直接运行。你可以把它放在任何你喜欢的目录里。
:::

## 推荐：安装 AppImage 启动器

:::info 生效版本
`v10.0.178+`（AppImage 启动器安装脚本）。
:::

Linux 安装包提供 AppImage 启动器安装脚本。它会把 AppImage 放到固定位置，并创建命令行入口、应用菜单项和桌面快捷方式。

典型安装结果：

| 路径 | 用途 |
|------|------|
| `~/.local/share/desirecore/DesireCore.AppImage` | 固定 AppImage 路径 |
| `~/.local/bin/desirecore` | 命令行启动入口 |
| `~/.local/share/applications/desirecore.desktop` | 应用菜单入口 |
| `~/.local/share/desirecore/launcher.env` | 沙箱或启动参数配置 |

如果脚本不可用，也可以继续按下面的方式手动创建桌面快捷方式。

## 手动创建桌面快捷方式

如果你希望从应用菜单中启动 DesireCore，可以手动创建一个桌面入口文件：

1. 将 AppImage 文件移动到一个固定位置，例如：

   ```bash
   mkdir -p ~/Applications
   mv DesireCore_x86_64_版本号.AppImage ~/Applications/DesireCore.AppImage
   ```

2. 创建桌面入口文件：

   ```bash
   cat > ~/.local/share/applications/desirecore.desktop << 'EOF'
   [Desktop Entry]
   Type=Application
   Name=DesireCore
   Comment=AI Agent Operating System
   Exec=/home/你的用户名/Applications/DesireCore.AppImage
   Icon=desirecore
   Terminal=false
   Categories=Utility;
   EOF
   ```

   请将 `你的用户名` 替换为你的实际用户名。

3. 之后你就可以在应用菜单中搜索"DesireCore"来启动了。

## 依赖项

AppImage 通常已包含所有必要的依赖，但在某些精简版发行版上，你可能需要安装 FUSE：

```bash
# Ubuntu / Debian
sudo apt install libfuse2

# Fedora
sudo dnf install fuse
```

## 常见问题排查

### 沙箱错误：`chrome-sandbox` / `SUID sandbox helper`

运行 AppImage 时如果出现类似以下报错：

```
The SUID sandbox helper binary was found, but is not configured correctly.
Rather than run without sandboxing I'm aborting now.
You need to make sure that /tmp/.mount_Desire.../chrome-sandbox is owned by root and has mode 4755.
Trace/breakpoint trap (core dumped)
```

这是因为 DesireCore 基于 Electron 构建，其 Chromium 内核需要 Linux **unprivileged user namespaces** 支持来运行沙箱。部分发行版（尤其是 Ubuntu 24.04+）默认通过 AppArmor 限制了此功能。

<details id="sandbox-diagnostics">
<summary><strong>🔧 完整排查与修复步骤</strong>（点击展开）</summary>

#### 第一步：诊断问题

在终端运行以下命令，确认系统的 user namespaces 状态：

```bash
sysctl kernel.unprivileged_userns_clone
sysctl kernel.apparmor_restrict_unprivileged_userns
```

- 如果 `kernel.unprivileged_userns_clone = 0`，说明 user namespaces 被禁用，请参照 [方案一](#方案一启用-unprivileged-user-namespaces)。
- 如果 `kernel.unprivileged_userns_clone = 1` 但 `kernel.apparmor_restrict_unprivileged_userns = 1`，说明 AppArmor 在限制，请参照 [方案二](#方案二为-desirecore-添加-apparmor-配置推荐)。

#### 方案一：启用 unprivileged user namespaces

若系统策略禁用了非特权用户命名空间，请向管理员确认受支持的安装方式，不要自行覆盖发行版或组织的全局限制。

#### 方案二：为 DesireCore 添加 AppArmor 配置（推荐）

在 Ubuntu 24.04 及以上版本中，管理员可为已核验的 DesireCore AppImage 使用单应用 AppArmor 配置。保留系统全局策略，不要把配置应用到未经核验的程序。

1. 将 AppImage 放到固定路径（避免每次更新版本后 profile 失效）：

   ```bash
   mkdir -p ~/Apps/DesireCore
   mv ~/DesireCore_x86_64_版本号.AppImage ~/Apps/DesireCore/DesireCore.AppImage
   chmod +x ~/Apps/DesireCore/DesireCore.AppImage
   ```

2. 创建 AppArmor profile：

   ```bash
   sudo tee /etc/apparmor.d/desirecore-appimage >/dev/null <<'EOF'
   abi <abi/4.0>,

   include <tunables/global>

   /home/你的用户名/Apps/DesireCore/DesireCore.AppImage flags=(unconfined) {
     userns,

     include if exists <local/desirecore-appimage>
   }
   EOF
   ```

   请将 `你的用户名` 替换为你的实际用户名。

3. 加载 profile 并运行：

   ```bash
   sudo apparmor_parser -r /etc/apparmor.d/desirecore-appimage
   ~/Apps/DesireCore/DesireCore.AppImage
   ```

</details>

若沙箱错误仍未解决，请保留系统防护，并携带发行版、架构、安装包版本和报错联系管理员或 DesireCore 支持。

## 卸载

由于 AppImage 不需要安装，卸载只需要删除文件：

1. 删除 AppImage 文件
2. 删除桌面入口文件（如果创建了）：`rm ~/.local/share/applications/desirecore.desktop`
3. 删除应用数据（可选）：`rm -rf ~/.desirecore/`
4. 删除 AppArmor profile（如果创建了）：`sudo rm /etc/apparmor.d/desirecore-appimage`

安装完成后，前往 [首次启动](../03-first-run.md) 了解启动后的引导流程。
