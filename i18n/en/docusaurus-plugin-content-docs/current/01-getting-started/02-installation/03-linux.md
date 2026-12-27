---
title: Linux Installation (Including Chinese OS)
description: Choose a Linux x64 or ARM64 DEB/AppImage and check downloads, installation, FUSE, and sandbox requirements.
keywords: [Linux, installation, AppImage, Ubuntu, Fedora, ARM64, UnionTech UOS, Kylin OS, Deepin, openKylin]
---

# Linux Installation (Including Chinese OS)

Check the distribution and CPU architecture first, then choose a package from the [official releases](https://github.com/desirecore/agent-os/releases). Prefer DEB on Debian, Ubuntu, or a compatible APT distribution. For other distributions or portable use, check the FUSE and sandbox requirements before choosing AppImage.

Published standard v10.0.232 lists x64 assets (`DesireCore_amd64_10.0.232.deb` and `DesireCore_x86_64_10.0.232.AppImage`) and ARM64 assets (`DesireCore_arm64_10.0.232.deb` and `DesireCore_arm64_10.0.232.AppImage`). This chapter retains the v10.0.223 filenames, commands and screenshots checked at the time. The v10.0.232 filenames come from the release asset list, not a new installation, startup or sandbox test in this guide.

:::tip Experienced users — quick start
This x64 DEB example uses the official `v10.0.223` filename. Run it in the download directory, substituting your actual filename:

```bash
dpkg --print-architecture
sudo apt install ./DesireCore_amd64_10.0.223.deb
```

Use the `arm64` package on ARM64. AppImage users should continue with [Installation Steps](#installation-steps) and [Troubleshooting](#troubleshooting).
:::

:::tip Chinese Domestic OS Users
Versions of UnionTech UOS, Kylin, Deepin, and openKylin can differ in package management and security policy. Choose for your actual architecture and distribution; sharing the Linux name does not make every procedure interchangeable. See the [DesireCore China website](https://www.desirecore.cn) for distribution-specific information.
:::

## Install a DEB package

1. Run `uname -m`. On Debian/Ubuntu, you can also use `dpkg --print-architecture`:

   | System reports | Architecture in DEB filename | Architecture in AppImage filename |
   | --- | --- | --- |
   | `x86_64` / `amd64` | `amd64` | `x86_64` |
   | `aarch64` / `arm64` | `arm64` | `arm64` |

2. Download one DEB for your version and architecture from the [official releases](https://github.com/desirecore/agent-os/releases). For `v10.0.223`, x64 is `DesireCore_amd64_10.0.223.deb` and ARM64 is `DesireCore_arm64_10.0.223.deb`.
3. Check the package metadata in the download directory, then install with APT:

   ```bash
   dpkg-deb --field ./DesireCore_amd64_10.0.223.deb Package Version Architecture
   sudo apt install ./DesireCore_amd64_10.0.223.deb
   ```

   APT requires administrator privileges, checks dependencies, and asks for confirmation. To preview the changes, run `apt-get -s install ./DesireCore_amd64_10.0.223.deb` first. This is a simulation, not an installation. Once you have reviewed it, run the installation command above.
4. After installation succeeds, open **DesireCore** from the application menu. If startup fails, keep the full error and follow the checks below; do not disable the sandbox to force startup.

![Real Debian amd64 terminal checks of official v10.0.223 architecture, version, SHA-256, and AppImage filename](/img/getting-started/linux/linux-package-checks.png)

These SHA-256 values belong to this release’s assets. For another version, compare against that version’s release metadata. The underscores are part of the actual filenames.

## Installation Steps

These steps are for AppImage. The examples use actual `v10.0.223` names; do not type “version” literally or run several wildcard matches as one command.

1. **Download the AppImage**

   Expand Assets on the [official releases](https://github.com/desirecore/agent-os/releases) and choose your architecture: `DesireCore_x86_64_10.0.223.AppImage` for x64, or `DesireCore_arm64_10.0.223.AppImage` for ARM64. Use the filenames listed by the release you download.

2. **Add execute permission**

   In the download directory, this is the x64 example:

   ```bash
   chmod +x "./DesireCore_x86_64_10.0.223.AppImage"
   ```

3. **Check user namespaces, then launch from the terminal**

   ```bash
   unshare -Ur true && "./DesireCore_x86_64_10.0.223.AppImage" --enable-sandbox
   ```

   If the `unshare` check fails or the command is missing, the launch command will not execute. Ask your administrator for a supported installation path; do not disable the sandbox or change system-wide restrictions. For a missing `libfuse.so.2`, see [Dependencies](#dependencies).

:::warning v10.0.223 x86_64 AppImage launch entry
This package’s bundled `.desktop` entry contains `--no-sandbox`, and its AppRun adds a sandbox-disabling argument if the user-namespace check fails. Do not use that desktop entry or copy it into your own shortcut. The command above checks namespaces first and explicitly requires the sandbox. If safe startup still fails, use a distribution-supported installation method or contact DesireCore support instead of disabling protection.
:::

:::tip What is AppImage?
AppImage is a portable format that can live in a directory you choose. It still relies on system FUSE, graphics libraries, and security capabilities; it is not guaranteed to launch by double-clicking on every Linux environment.
:::

## Recommended: Install the AppImage Launcher

:::info Effective version
`v10.0.178+` (AppImage launcher setup script).
:::

Use only a trusted launcher that keeps the sandbox enabled. The optional AppImage launcher setup script in the source corresponding to published v10.0.232 defaults to automatic mode, which may retry with the sandbox disabled after certain sandbox startup failures. The default launcher does not guarantee an enabled sandbox; do not use this fallback. Ask your administrator to troubleshoot the system sandbox or contact DesireCore support for a protected launch method. The bundled desktop entry, optional setup script, and manual shortcut are different files; not every release package necessarily includes the script.

Existing default-edition launcher users can check these common locations. Custom XDG directories or another edition identity can change them:

| Path | Purpose |
| --- | --- |
| `~/.local/share/desirecore/DesireCore.AppImage` | Fixed AppImage path |
| `~/.local/bin/desirecore` | Command-line launcher |
| `~/.local/share/applications/desirecore.desktop` | Application menu entry |
| `~/.config/desirecore/launcher.env` | Launcher configuration; check for sandbox-disabling settings |

## Creating a Desktop Shortcut

DEB installation normally registers an application menu entry through the package manager; it does not require copying an AppImage entry.

For AppImage, first confirm that terminal startup preserves the sandbox and reaches the first-run screen, then keep the file in a fixed location. For the `v10.0.223` x86_64 entry issue described above, contact support for a launch method that does not disable the sandbox. Do not copy its bundled `.desktop` file, or assume removing one argument changes AppRun’s fallback behavior.

With a confirmed launcher, the desktop entry commonly lives at `~/.local/share/applications/desirecore.desktop`. Check its fixed `Exec` path, execute permission, and actual launch arguments. Moving or deleting the AppImage also requires updating the shortcut.

## Dependencies

`dlopen(): error loading libfuse.so.2` means AppImage failed at the mounting stage, before normal app startup. Use your distribution’s repository for its **FUSE 2 compatibility library**. The package may be named `libfuse2`, `libfuse2t64`, or a distribution-specific equivalent. Do not copy a package name without checking the OS version, or assume FUSE 3 supplies the FUSE 2 library. See [AppImage’s official FUSE troubleshooting](https://docs.appimage.org/user-guide/troubleshooting/fuse.html).

![Actual Linux AppImage startup failure due to missing libfuse.so.2; the DEB entry was inspected without system installation](/img/getting-started/linux/linux-fuse-check.png)

If your system blocks FUSE mounts, the AppImage runtime provides `--appimage-extract` to unpack it. Successful extraction proves only that the contents can be read; it does not prove installation, sandbox readiness, app startup or completed first-run configuration. Keep system security policies in place and check the sandbox requirements before launching.

## Troubleshooting

### Sandbox Error: `chrome-sandbox` / `SUID sandbox helper`

Keep the full output if an error like this appears. Do not change ownership or permissions on a temporary mount just by copying the error text:

```text
The SUID sandbox helper binary was found, but is not configured correctly.
Rather than run without sandboxing I'm aborting now.
```

This message has several possible causes. Chromium/Electron user-namespace sandbox support, SUID helper permissions, and distribution AppArmor policies can all affect startup. One error does not identify a particular Ubuntu setting.

<details id="sandbox-diagnostics">
<summary><strong>Full diagnosis steps</strong> (click to expand)</summary>

#### Step 1: Diagnose the Issue

Record the OS version, `uname -m`, package version/filename, and full error. Check whether `unshare -Ur true` succeeds. An administrator can also inspect:

```bash
sysctl kernel.unprivileged_userns_clone
sysctl kernel.apparmor_restrict_unprivileged_userns
```

Some kernels or distributions do not expose both settings. A missing key does not mean the sandbox is disabled or that the key must be created. Do not change global policy without your administrator’s confirmation.

#### Option 1: Enable unprivileged user namespaces

If policy prohibits unprivileged user namespaces, ask your administrator to confirm a supported package and protected launch method. Keep distribution and organizational restrictions in place instead of adding a global exception.

#### Option 2: Add an AppArmor profile for DesireCore (Recommended)

Some Ubuntu 24.04 and later systems restrict AppImage user namespaces. Ask an administrator to check application-specific policy supplied by the distribution or a trusted DEB package, including the verified binary and fixed path it covers. Do not copy a generic `unconfined` profile onto another machine. This guide does not require manually creating or loading one.

</details>

If startup with the sandbox still fails, stop retrying and give these details to your administrator or DesireCore support. A window appearing after adding `--no-sandbox` is not evidence that the issue is fixed.

## Uninstall

- **DEB**: use the package manager. First identify the exact package name with `dpkg-deb -f ./DesireCore_amd64_10.0.223.deb Package`; an administrator can then perform the appropriate APT removal.
- **AppImage**: quit the app, then remove the selected AppImage and shortcuts you created. If you installed an extra user-level launcher, also check its command entry, configuration, and icon; deleting the original download alone does not remove those files.
- **Personal data**: removing the application and deleting data are separate actions. The default directory is usually `~/.desirecore/`; custom or remote instances can differ. Back up first and confirm whether conversations, settings, and credentials are still needed. Deleting data is not a required uninstall step.
- **System policy**: let the package manager handle DEB-managed files. Any manually added AppArmor rules should be checked and removed by an administrator using the original installation procedure.

After installation, follow [First Run](../03-first-run.md) to set up your account and model connection. An open app window does not prove the account, model connection or first-run configuration has completed.
