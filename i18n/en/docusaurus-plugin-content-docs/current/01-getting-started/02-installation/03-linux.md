---
title: Linux Installation (Including Chinese OS)
description: Install and run DesireCore on Linux using DEB or AppImage, with support for x64 and ARM64 architectures. Compatible with Ubuntu, Fedora, UnionTech UOS, Kylin OS, Deepin, openKylin, and more.
keywords: [Linux, installation, AppImage, Ubuntu, Fedora, ARM64, UnionTech UOS, Kylin OS, Deepin, openKylin]
---

# Linux Installation (Including Chinese OS)

DesireCore is available for x64 and ARM64. Use the `.deb` on Debian, Ubuntu, or a compatible derivative if you want installation managed by APT. Use AppImage for portable use or a distribution without APT. Both formats are available from the [official releases](https://github.com/desirecore/agent-os/releases).

:::tip Experienced users — quick start
```bash
# Two commands after downloading:
chmod +x DesireCore_x86_64_*.AppImage
./DesireCore_x86_64_*.AppImage
```
If you hit a sandbox error, jump to [Troubleshooting](#sandbox-diagnostics).
:::

:::tip Chinese Domestic OS Users
DesireCore has been tested and verified on UnionTech UOS, Kylin OS, Deepin, openKylin, and other Chinese domestic operating systems. For platform-specific installation instructions and compatibility details, please visit the [DesireCore China website](https://www.desirecore.cn).
:::

## Install a DEB package

1. Run `dpkg --print-architecture`: choose the `amd64` package for x64 or the `arm64` package for ARM64.
2. From the [official releases](https://github.com/desirecore/agent-os/releases), download one `.deb` for your architecture. In the download directory, install it with APT (replace the filename with your actual download):

   ```bash
   sudo apt install ./DesireCore_amd64_10.0.220.deb
   ```

3. Open **DesireCore** from the desktop application menu.

To uninstall, remove DesireCore in your package manager. To identify its exact package name for `apt remove`, run `dpkg-deb -f ./DesireCore_amd64_10.0.220.deb Package` on the downloaded file. Removing the package does not by itself remove your user data.

## Installation Steps

These steps are for AppImage.

1. **Download the AppImage**

   Go to the [official website](https://www.desirecore.com) and click the download button. The website will automatically detect your architecture and provide the corresponding `.AppImage` file. To manually select a version (x64 / ARM64), click "More download options".

2. **Add execute permission**

   Open a terminal, navigate to the download directory, and add execute permission to the AppImage file:

   ```bash
   chmod +x DesireCore_x86_64_version.AppImage
   ```

   If you're on an ARM64 architecture (e.g., Raspberry Pi), the filename will be `DesireCore_arm64_version.AppImage`.

3. **Run DesireCore**

   Double-click the AppImage file, or run it from the terminal:

   ```bash
   ./DesireCore_x86_64_version.AppImage
   ```

:::tip What is AppImage?
AppImage is a portable application format — no installation required, just download and run. You can place it in any directory you prefer.
:::

## Recommended: Install the AppImage Launcher

:::info Effective version
`v10.0.178+` (AppImage launcher setup script).
:::

Linux packages include an AppImage launcher setup script. It places the AppImage in a fixed location and creates a command-line entry, application menu item, and desktop shortcut for you.

Typical installation result:

| Path | Purpose |
|------|---------|
| `~/.local/share/desirecore/DesireCore.AppImage` | Fixed AppImage path |
| `~/.local/bin/desirecore` | Command-line launcher |
| `~/.local/share/applications/desirecore.desktop` | Application menu entry |
| `~/.local/share/desirecore/launcher.env` | Sandbox or launch parameter configuration |

If the script is not available, you can continue with the manual approach below.

## Creating a Desktop Shortcut

If you'd like to launch DesireCore from the application menu, you can manually create a desktop entry file:

1. Move the AppImage file to a permanent location, for example:

   ```bash
   mkdir -p ~/Applications
   mv DesireCore_x86_64_version.AppImage ~/Applications/DesireCore.AppImage
   ```

2. Create a desktop entry file:

   ```bash
   cat > ~/.local/share/applications/desirecore.desktop << 'EOF'
   [Desktop Entry]
   Type=Application
   Name=DesireCore
   Comment=AI Agent Operating System
   Exec=/home/yourusername/Applications/DesireCore.AppImage
   Icon=desirecore
   Terminal=false
   Categories=Utility;
   EOF
   ```

   Replace `yourusername` with your actual username.

3. You can now search for "DesireCore" in the application menu to launch it.

## Dependencies

AppImage typically bundles all necessary dependencies, but on some minimal distributions you may need to install FUSE:

```bash
# Ubuntu / Debian
sudo apt install libfuse2

# Fedora
sudo dnf install fuse
```

## Troubleshooting

### Sandbox Error: `chrome-sandbox` / `SUID sandbox helper`

If you see an error like this when running the AppImage:

```
The SUID sandbox helper binary was found, but is not configured correctly.
Rather than run without sandboxing I'm aborting now.
You need to make sure that /tmp/.mount_Desire.../chrome-sandbox is owned by root and has mode 4755.
Trace/breakpoint trap (core dumped)
```

This occurs because DesireCore is built on Electron, whose Chromium engine requires Linux **unprivileged user namespaces** for sandboxing. Some distributions (especially Ubuntu 24.04+) restrict this feature by default via AppArmor.

<details id="sandbox-diagnostics">
<summary><strong>🔧 Full diagnosis and fix steps</strong> (click to expand)</summary>

#### Step 1: Diagnose the Issue

Run the following commands to check your system's user namespaces status:

```bash
sysctl kernel.unprivileged_userns_clone
sysctl kernel.apparmor_restrict_unprivileged_userns
```

- If `kernel.unprivileged_userns_clone = 0`, user namespaces are disabled — see [Option 1](#option-1-enable-unprivileged-user-namespaces).
- If `kernel.unprivileged_userns_clone = 1` but `kernel.apparmor_restrict_unprivileged_userns = 1`, AppArmor is blocking it — see [Option 2](#option-2-add-an-apparmor-profile-for-desirecore-recommended).

#### Option 1: Enable unprivileged user namespaces

If unprivileged user namespaces are disabled by policy, ask your administrator for a supported installation path. Do not override the distribution or organization’s system-wide restrictions.

#### Option 2: Add an AppArmor profile for DesireCore (Recommended)

On Ubuntu 24.04 or later, an administrator can use an AppArmor profile scoped to the verified DesireCore AppImage. Keep the system-wide policy in place. Do not attach the profile to an unverified binary.

1. Move the AppImage to a fixed path (so the profile doesn't break on version updates):

   ```bash
   mkdir -p ~/Apps/DesireCore
   mv ~/DesireCore_x86_64_version.AppImage ~/Apps/DesireCore/DesireCore.AppImage
   chmod +x ~/Apps/DesireCore/DesireCore.AppImage
   ```

2. Create an AppArmor profile:

   ```bash
   sudo tee /etc/apparmor.d/desirecore-appimage >/dev/null <<'EOF'
   abi <abi/4.0>,

   include <tunables/global>

   /home/yourusername/Apps/DesireCore/DesireCore.AppImage flags=(unconfined) {
     userns,

     include if exists <local/desirecore-appimage>
   }
   EOF
   ```

   Replace `yourusername` with your actual username.

3. Load the profile and run:

   ```bash
   sudo apparmor_parser -r /etc/apparmor.d/desirecore-appimage
   ~/Apps/DesireCore/DesireCore.AppImage
   ```

</details>

If sandbox errors persist, contact your system administrator or DesireCore support with the distribution, architecture, installer version, and error message. Keep the sandbox and system protections enabled.

## Uninstall

Since AppImage doesn't require installation, uninstalling is simply deleting the files:

1. Delete the AppImage file
2. Delete the desktop entry file (if created): `rm ~/.local/share/applications/desirecore.desktop`
3. Delete application data (optional): `rm -rf ~/.desirecore/`
4. Delete the AppArmor profile (if created): `sudo rm /etc/apparmor.d/desirecore-appimage`

After installation, head to [First Run](../03-first-run.md) to learn about the post-launch onboarding flow.
