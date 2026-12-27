---
title: Windows Installation
description: Complete steps to download, install, and uninstall DesireCore on Windows.
keywords: [Windows, installation, NSIS, SmartScreen]
---

# Windows Installation

This guide covers how to install DesireCore on Windows.

:::tip Estimated time
Download, installation, and initial component preparation times depend on your connection, disk performance, and security scans. Allow enough time; do not repeatedly launch the installer if progress is slow.
:::

## Installation Steps

1. **Download the installer**

   Go to the [official website](https://www.desirecore.com) and click the download button. The website attempts to recommend a corresponding `.exe` installer; confirm it matches your Windows system type. To manually select a version (x64 / ARM64), click "More download options". If unsure, check **Settings → System → About → System type** in Windows. Most 64-bit Intel or AMD computers use x64; ARM-based computers use ARM64. Do not rely on the installer icon alone.

   <!-- Screenshot placeholder: Download Windows installer (windows-download.png) -->

2. **Run the installer**

   Double-click the downloaded `.exe` file (e.g., `DesireCore_x64_version.exe`) to launch the setup wizard.

3. **Choose installation options**

   - You can choose the installation location (defaults to `C:\Users\YourUsername\AppData\Local\Programs\DesireCore`)
   - If the setup wizard offers this option, choose whether to install for the current user or all users

   <!-- Screenshot placeholder: Installation options (windows-install-options.png) -->

4. **Wait for installation to complete**

   Wait for setup to complete, then click "Finish". The first launch may also prepare local components; follow the prompts.

5. **Launch DesireCore**

   After installation, you can launch DesireCore by:
   - Desktop shortcut
   - Searching for "DesireCore" in the Start menu

## Local Components Included in the Installer

You don’t need to set up a development environment just to install DesireCore and start chatting. Here’s what comes in the installer and when you might need to install something separately.

### Portable Git

The installer bundles a portable version of Git. After first startup, DesireCore automatically selects the newer of the system and bundled Git by default. You can change the source on the **Explorer** → **Compute** → **Runtime Environment** page.

### Python / Node.js Runtimes

DesireCore prepares supported runtimes in the background and leaves system-wide versions in place. Before using Python or Node.js, open **Explorer → Compute → Runtime Environment** to check whether the runtime is ready.

:::info Effective version
`v10.0.222+` (native ARM64 Hatch and managed Python preparation components bundled for Windows ARM64). Bundled components do not mean managed Python has finished preparing; check Runtime Environment and the status of the Python version you need.
:::

Windows ARM64 releases `v10.0.220` and `v10.0.221` lack this feature. If you can’t upgrade yet, check whether Runtime Environment lists your local Python installation. See [Detailed System Requirements](../../05-more/08-system-requirements-detail.md).

### CUA Driver (GUI Automation)

On a local Windows instance, CUA Driver is enabled by default to operate application interfaces on the computer hosting that instance. The system first looks for the driver on PATH; if it cannot find one, it tries the driver bundled with the edition, if present. Enabled by default does not mean the driver is connected or a UI action has succeeded. Confirm that the selected instance can operate the intended computer and the driver is available, then describe a task to your agent, for example: “Open Notepad and type the meeting summary.” Check the actual result.

:::note Disk Usage and Security Scans
These archives and executables increase installer and post-import disk usage. Security software may scan them again when they are extracted or first executed. Allow the scan to finish; do not disable system protection merely to bypass a warning.
:::

Open **Explorer** → **Compute** → **Runtime Environment** to inspect actual versions and paths. See [Third-Party Software and Licenses](../../05-more/10-third-party-software.md) for sources and license boundaries.

## Handling Windows SmartScreen Prompts

On the first run, Windows Defender SmartScreen may display a "Windows protected your PC" warning. This may relate to Windows checking the reputation of the downloaded file or its publisher.

:::info Verify the source and signature first
The prompt by itself only means that Windows wants you to confirm reputation or source information; it does not by itself prove that a file is safe or unsafe. Download the installer only from the official DesireCore download page, and verify its publisher and digital signature before proceeding. Do not run copies from unknown sources or with an unexpected signature.
:::

Consider these steps only after verifying the official source, publisher, valid digital signature, and compatibility with your computer's security policy:

1. Click "More info"
2. Click "Run anyway"

<!-- Screenshot placeholder: SmartScreen handling (windows-smartscreen.png) -->

## Updates and Protected Directories

Automatic updates normally do not require administrator privileges when DesireCore uses its default location under `%LOCALAPPDATA%\Programs\DesireCore`.

If you install DesireCore under a protected directory such as `C:\Program Files\`, the updater may require administrator approval. Windows will display a UAC prompt before the installer continues. Before updating, DesireCore attempts to stop the old process and related subprocesses. While an upgrade is still installing, wait for the installer to finish rather than repeatedly opening DesireCore or starting multiple installers. If recovery is required, do not manually delete files involved in the upgrade. If the installer has exited and clearly reported failure, fully exit DesireCore and retry the official installer; restart Windows first if files remain locked. If recovery is still required or the app cannot start normally, keep the error details and contact support.

## Uninstall

To uninstall DesireCore:

1. Open **Settings** > **Apps** > **Installed apps**
2. Search for "DesireCore"
3. Click the **...** button on the right and select "Uninstall"
4. Follow the prompts to complete the uninstallation

:::warning Data Cleanup
If the uninstaller asks whether to also delete application data, keep the data if you plan to reinstall. Before selecting deletion, back up anything you need, confirm which local instance will be affected, and check whether the directory is shared with other instances. If the scope is unclear, do not select deletion; see data cleanup in [Data and Privacy Questions](../../06-faq/05-data-privacy.md).
:::

## Troubleshooting

- **Installer won't open**: Confirm the architecture and version, then compare the file size with that release on the [official release page](https://github.com/desirecore/agent-os/releases). For example, the [v10.0.228](https://github.com/desirecore/agent-os/releases/tag/v10.0.228) x64 installer is about 780 MiB and the ARM64 installer is about 690 MiB; sizes vary by release. If the download is incomplete or verification fails, download it again from an official source.
- **Security software blocks installation**: Keep real-time protection on. Check **Windows Security → Virus & threat protection → Protection history**. Download the right installer for your architecture from the [official releases](https://github.com/desirecore/agent-os/releases) and verify its digital signature in file properties. If the signature is invalid or the block persists, do not run the installer; contact support.
- **Other issues**: Visit the [FAQ](../../06-faq/index.md) or contact our support team.

After installation, head to [First Run](../03-first-run.md) to learn about the post-launch onboarding flow.
