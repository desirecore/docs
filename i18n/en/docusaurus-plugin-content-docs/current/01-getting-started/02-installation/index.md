---
title: Installation Overview
description: Download and install the DesireCore desktop client for macOS, Windows, and Linux.
keywords: [installation, download, macOS, Windows, Linux]
---

# Install DesireCore

The DesireCore desktop client is available for macOS, Windows, and Linux.

Check the [system requirements](../01-system-requirements.md) and allow space for the download, installation, and temporary update files.

## Download

Go to the DesireCore website and choose an installer for your device:

> **Download**: [https://www.desirecore.com](https://www.desirecore.com)

The homepage recommends an installer. To check the operating system, CPU architecture, or another version, select **All Downloads** to open the platform list. Most users should prefer Stable; Beta is intended for users who want early access and accept potential issues. Alpha requires opting in through the app’s update-channel settings and is not a regular direct-download channel on the website.

Before downloading, confirm that the edition, operating system, and CPU architecture match your device. Treat the suggested installer as a recommendation; actual availability depends on the selected release channel.

## Available Packages

The table uses public standard DesireCore release assets from the [formal v10.0.228 release](https://github.com/desirecore/agent-os/releases/tag/v10.0.228) as examples of common desktop installer formats. Filenames and availability can change in other versions; follow the official release for your selected channel.

| Platform | Format | Filename Example | Guide |
|----------|--------|-----------------|-------|
| macOS (Apple Silicon) | `.dmg` | `DesireCore_arm64_10.0.228.dmg` | [macOS Installation](./02-macos.md) |
| macOS (Intel) | `.dmg` | `DesireCore_x64_10.0.228.dmg` | [macOS Installation](./02-macos.md) |
| Windows (x64) | `.exe` | `DesireCore_x64_10.0.228.exe` | [Windows Installation](./01-windows.md) |
| Windows (ARM64) | `.exe` | `DesireCore_arm64_10.0.228.exe` | [Windows Installation](./01-windows.md) |
| Linux (x64) | `.AppImage` | `DesireCore_x86_64_10.0.228.AppImage` | [Linux Installation](./03-linux.md) |
| Linux (ARM64) | `.AppImage` | `DesireCore_arm64_10.0.228.AppImage` | [Linux Installation](./03-linux.md) |
| Linux (amd64) | `.deb` | `DesireCore_amd64_10.0.228.deb` | [Linux Installation](./03-linux.md) |
| Linux (arm64) | `.deb` | `DesireCore_arm64_10.0.228.deb` | [Linux Installation](./03-linux.md) |

:::tip Not sure which one to pick?
The formal macOS release also includes `.zip` assets for the matching architectures. For normal installation, prefer the `.dmg` as described in the macOS installation guide. If the website recommendation is inaccurate, verify your device as follows:
- **macOS users**: Open the Apple menu at the top left → **About This Mac**. Check the chip or processor to determine whether you use Apple Silicon (arm64) or Intel (x64).
- **Windows users**: Check System type in **Settings → System → About**, then choose the matching x64 or ARM64 installer.
- **Linux users**: Check the package format and architecture for your system. x64, x86_64, and amd64 describe the same 64-bit architecture family; ARM64 is often displayed as aarch64. Choose AppImage or `.deb` using the Linux installation guide.
:::

:::info More Versions
Client release channels differ: the released v10.0.228 standalone Agent Service deployment supports a Web interface; the official Android page offers a public Beta, while invited iOS / iPadOS testers can use TestFlight (public Beta is being prepared). No public native HarmonyOS release entry has been confirmed. Web and mobile clients connect to an existing service; they do not provide every desktop capability. See [More Versions](./04-more-versions.md).
:::

Once the download is complete, click the corresponding installation guide above to continue.
