---
title: Linux 安装（含国产操作系统）
description: 在 Linux 上选择 x64 或 ARM64 的 DEB/AppImage，核对下载、安装、FUSE 和沙箱条件。
keywords: [Linux, 安装, AppImage, Ubuntu, Fedora, ARM64, 统信UOS, 银河麒麟, 深度Deepin, openKylin, 国产操作系统]
---

# Linux 安装（含国产操作系统）

先确认发行版和 CPU 架构，再从[官方发布页](https://github.com/desirecore/agent-os/releases)选择安装包。Debian、Ubuntu 或兼容的 APT 发行版可优先使用 DEB；其他发行版或便携使用可选择 AppImage，并先检查 FUSE 与沙箱条件。

已发布的标准版 v10.0.232 提供 x64（`DesireCore_amd64_10.0.232.deb`、`DesireCore_x86_64_10.0.232.AppImage`）和 ARM64（`DesireCore_arm64_10.0.232.deb`、`DesireCore_arm64_10.0.232.AppImage`）安装资产。本章保留 v10.0.223 当时核对过的文件名、命令和截图；v10.0.232 的文件名来自发布资产列表，并非本章对新版包的安装、启动或沙箱实测。

:::tip 老手速览
下面以官方 `v10.0.223` 的 x64 DEB 为例，在下载目录执行；文件名换成你实际下载的名称：

```bash
dpkg --print-architecture
sudo apt install ./DesireCore_amd64_10.0.223.deb
```

ARM64 应选择 `arm64` 包。AppImage 用户继续看[安装步骤](#安装步骤)与[常见问题排查](#常见问题排查)。
:::

:::tip 国产操作系统用户
统信 UOS、银河麒麟、Deepin、openKylin 等系统的版本、包管理器和安全策略可能不同。请按实际架构与发行版选择包，不要仅因同属 Linux 就假定所有步骤通用。发行版专属信息见 [DesireCore 中国官网](https://www.desirecore.cn)。
:::

## 安装 DEB 包

1. 打开终端运行 `uname -m`。在 Debian/Ubuntu 上也可运行 `dpkg --print-architecture`：

   | 系统显示 | DEB 文件中的架构 | AppImage 文件中的架构 |
   | --- | --- | --- |
   | `x86_64` / `amd64` | `amd64` | `x86_64` |
   | `aarch64` / `arm64` | `arm64` | `arm64` |

2. 从[官方发布页](https://github.com/desirecore/agent-os/releases)下载对应版本的一份 DEB。以 `v10.0.223` 为例，x64 是 `DesireCore_amd64_10.0.223.deb`，ARM64 是 `DesireCore_arm64_10.0.223.deb`。
3. 在下载目录核对包信息，并使用 APT 安装：

   ```bash
   dpkg-deb --field ./DesireCore_amd64_10.0.223.deb Package Version Architecture
   sudo apt install ./DesireCore_amd64_10.0.223.deb
   ```

   APT 需要管理员权限，会检查依赖并请求确认。想先预览安装计划，可以运行 `apt-get -s install ./DesireCore_amd64_10.0.223.deb`。这只是模拟，不代表已经安装；确认后再执行上面的安装命令。
4. 安装成功后，从应用菜单打开 **DesireCore**。如果启动报错，保留完整日志，按下方排查，不要通过关闭沙箱来强行启动。

![Debian amd64 终端实际核对官方 v10.0.223 包的架构、版本、SHA-256 与 AppImage 文件名，输出为英文](/img/getting-started/linux/linux-package-checks.png)

图中的 SHA-256 是该版本发布资产的校验值；下载其他版本时，应对照相同版本发布页的值。文件名中的下划线也是实际名称的一部分。

## 安装步骤

本节适用于 AppImage。下面使用 `v10.0.223` 的真实文件名作示例；不要把“版本号”原样输入终端，也不要一次运行多个版本的通配匹配结果。

1. **下载 AppImage**

   从[官方发布页](https://github.com/desirecore/agent-os/releases)展开 Assets，选择自己的架构：x64 为 `DesireCore_x86_64_10.0.223.AppImage`，ARM64 为 `DesireCore_arm64_10.0.223.AppImage`。其他版本以该版本列出的实际文件名为准。

2. **添加执行权限**

   在下载目录执行，下面是 x64 示例：

   ```bash
   chmod +x "./DesireCore_x86_64_10.0.223.AppImage"
   ```

3. **检查用户命名空间，再从终端启动**

   ```bash
   unshare -Ur true && "./DesireCore_x86_64_10.0.223.AppImage" --enable-sandbox
   ```

   `unshare` 检查失败或命令不存在时，后面的启动命令不会执行。请联系管理员确认受支持的安装方式；不要关闭沙箱或修改系统全局限制。若提示缺少 `libfuse.so.2`，继续看[依赖项](#依赖项)。

:::warning v10.0.223 x86_64 AppImage 的启动入口
这个包自带的 `.desktop` 入口包含 `--no-sandbox`，其 AppRun 也会在用户命名空间检测失败时追加关闭沙箱的参数。不要使用该桌面入口，或把它复制为自己的快捷方式。上面的命令先检查命名空间并明确要求沙箱；如果仍不能安全启动，请改用发行版支持的安装方式或联系 DesireCore 支持，不要尝试禁用防护。
:::

:::tip 什么是 AppImage？
AppImage 是便携格式，可以放在你选择的目录中运行。它仍依赖系统提供的 FUSE、图形库与安全能力，并不保证在所有 Linux 环境中都能直接双击启动。
:::

## 推荐：安装 AppImage 启动器

:::info 生效版本
`v10.0.178+`（AppImage 启动器安装脚本）。
:::

仅使用来源可信、保持沙箱开启的启动器。已发布的 v10.0.232 对应源码中的可选 AppImage 启动器安装脚本，默认自动模式在某些沙箱启动失败时可能关闭沙箱后重试。默认启动器不保证沙箱始终开启；不要使用这种回退方式，请由管理员排查系统沙箱环境或联系 DesireCore 支持，确认保留防护的启动方案。安装包内的桌面入口、可选安装脚本与手动快捷方式不是同一个文件，不要假定每个发布包都包含该脚本。

已有默认版启动器的用户可核对以下常见位置；自定义 XDG 目录或其他发行版身份会改变路径：

| 路径 | 用途 |
| --- | --- |
| `~/.local/share/desirecore/DesireCore.AppImage` | 固定 AppImage 路径 |
| `~/.local/bin/desirecore` | 命令行启动入口 |
| `~/.local/share/applications/desirecore.desktop` | 应用菜单入口 |
| `~/.config/desirecore/launcher.env` | 启动器配置；检查是否存在关闭沙箱的设置 |

## 手动创建桌面快捷方式

DEB 安装通常由包管理器注册应用菜单，不必另外复制 AppImage 的桌面入口。

AppImage 用户应先确认终端启动保持沙箱、并正常进入首次启动界面，再把文件放到固定目录。对于上面指出的 `v10.0.223` x86_64 启动入口问题，先联系支持取得不会关闭沙箱的启动方式；不要直接复制包内 `.desktop`，也不要只删掉其中一个参数就认定 AppRun 的回退行为已经改变。

已有经过确认的启动器时，桌面入口通常位于 `~/.local/share/applications/desirecore.desktop`。核对 `Exec` 指向的固定路径、文件执行权限和实际启动参数。移动或删除 AppImage 后，相应快捷方式也需更新。

## 依赖项

如果显示 `dlopen(): error loading libfuse.so.2`，AppImage 在挂载阶段就已失败，还没有正常进入应用。请按发行版的软件仓库安装对应的 **FUSE 2 兼容库**，包名可能为 `libfuse2`、`libfuse2t64` 或发行版提供的对应包；不要不分版本照抄包名，也不要用 FUSE 3 已安装来推断 FUSE 2 库一定存在。详见 [AppImage 官方 FUSE 排查](https://docs.appimage.org/user-guide/troubleshooting/fuse.html)。

![Linux 上真实 AppImage 启动因缺少 libfuse.so.2 失败的终端输出，另核对了 DEB 启动入口但没有执行系统安装](/img/getting-started/linux/linux-fuse-check.png)

如果系统不允许通过 FUSE 挂载 AppImage，可以使用 AppImage 运行时提供的 `--appimage-extract` 解包选项。解包成功只表示能读取包内容，不代表已安装或满足沙箱条件，也不代表应用已启动或完成首次配置。启动前仍需满足安全要求，请保留系统安全策略。

## 常见问题排查

### 沙箱错误：`chrome-sandbox` / `SUID sandbox helper`

如果出现下面的错误，先保留完整输出，不要按报错文字随意更改临时挂载目录的所有者或权限：

```text
The SUID sandbox helper binary was found, but is not configured correctly.
Rather than run without sandboxing I'm aborting now.
```

这个提示不只对应一种原因。Electron/Chromium 的用户命名空间沙箱、SUID helper 权限以及发行版的 AppArmor 策略都可能影响启动；只看一条报错不能断定是 Ubuntu 的某个开关。

<details id="sandbox-diagnostics">
<summary><strong>完整排查步骤</strong>（点击展开）</summary>

#### 第一步：诊断问题

记录发行版版本、`uname -m`、包版本/文件名和完整错误。检查 `unshare -Ur true` 是否成功；管理员也可查看下面的策略项：

```bash
sysctl kernel.unprivileged_userns_clone
sysctl kernel.apparmor_restrict_unprivileged_userns
```

不同内核或发行版可能没有其中某项。出现“找不到该项”不代表沙箱已关闭或必须新增这个 sysctl。不要在没有管理员确认时改变全局策略。

#### 方案一：启用 unprivileged user namespaces

若系统策略禁止非特权用户命名空间，请由管理员确认受支持的包和安全启动方式。保留发行版或组织的限制，不自行写入全局放行配置。

#### 方案二：为 DesireCore 添加 AppArmor 配置（推荐）

Ubuntu 24.04 及以后的部分系统可能限制 AppImage 的用户命名空间。请管理员优先核查发行版或可信 DEB 包提供的应用专属策略，并确认规则绑定的文件来源与固定路径。不要把适用于某个系统的 `unconfined` 配置直接复制到其他机器；本章不要求手动创建或加载此类 profile。

</details>

若仍不能保持沙箱启动，停止重试，携带上述信息联系管理员或 DesireCore 支持。不要把加上 `--no-sandbox` 后出现窗口当成问题已修好。

## 卸载

- **DEB**：通过软件包管理器移除。可先用 `dpkg-deb -f ./DesireCore_amd64_10.0.223.deb Package` 确认准确包名，再由管理员执行相应的 APT 移除操作。
- **AppImage**：退出应用后删除选定的 AppImage，以及你自己创建的快捷方式。若额外装过用户级启动器，另核对其命令行入口、配置和图标，不要只删下载目录中的原文件。
- **个人数据**：移除应用与删除个人数据是两件事。默认数据目录通常为 `~/.desirecore/`，自定义或远程实例可能不同。需要删除时先备份，并确认其中的对话、配置和凭据是否仍需保留；不要把删除个人数据作为普通卸载的必选步骤。
- **系统策略**：DEB 管理的文件交给包管理器处理；你或管理员曾手动添加的 AppArmor 规则，应由管理员按原安装方式检查和清理。

安装后，请按[首次启动](../03-first-run.md)指南完成账号和模型配置。看到应用窗口只是启动界面已打开，不代表账号、模型连接或首次配置都已完成。
