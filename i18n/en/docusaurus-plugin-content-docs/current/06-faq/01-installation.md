---
title: Installation and Startup Issues
description: Resolve common problems during DesireCore installation, startup, and updates
keywords: [installation, startup, update, white screen, installation failure, macOS, Windows, Linux]
---

# Installation and Startup Issues

## Download failed or very slow?

DesireCore installation packages are hosted on multiple download sources (CDN, build servers, GitHub Releases, etc.). The client and website automatically **speed-test** each source before downloading and pick the fastest one.

If you still experience download issues, you can try:

- Check if your network connection is normal
- Try using a VPN or switching network environments
- Get the latest download link from the official download page (the website also supports multi-source speed testing)

## macOS shows "Cannot open because the developer cannot be verified"?

First verify that the installer came from the [official download site](https://www.desirecore.com). If the publisher or signature is missing or unexpected, do not open the app. Download a fresh copy from the official site or contact support. For details, see [macOS installation](../01-getting-started/02-installation/02-macos.md).

## Windows shows "Windows protected your PC"?

This is a Windows SmartScreen source or reputation prompt. First confirm that the installer came from the official DesireCore download page, then inspect its publisher and digital signature in file properties. Proceed through the system UI only after those details match. Do not select “Run anyway” for an unknown source, missing signature, or unexpected publisher.

## Do I need to install Git, Python, or Node.js separately?

Usually not. The desktop app includes portable Git and prepares recommended managed runtimes in the background on supported platforms without replacing system-wide versions. Windows ARM64 in v10.0.220 and v10.0.221 does not offer managed Python through Hatch. See [Detailed System Requirements](../05-more/08-system-requirements-detail.md).

You can still install or use system versions. Git compares system and bundled sources by default and chooses an available, newer version. Manage additional Python and Node.js versions under **Explorer** → **Compute** → **Runtime Environment**. Tasks that explicitly require Docker, Podman, a specific runtime, or a system-level dependency still require separate setup.

## Does Windows GUI automation require HostAgent?

The standard DesireCore Windows installer bundles CUA Driver, so no separate HostAgent installation or connection is required. Local interface control still depends on driver availability and applicable authorization. Bundling in other editions depends on their packaging configuration. If the feature is unavailable, check CUA Driver under **Explorer → Compute → Runtime Environment**. Standard DesireCore on macOS also uses its bundled macOS CUA Driver and needs no separate HostAgent installation or connection. Editions that use the HostAgent companion app follow its connection prompts. Both local macOS control paths require the applicable system permissions.

If an agent cannot find the GUI tools, open **Explorer** → **Compute** → **Runtime Environment**, refresh, and check CUA Driver:

- Update to the latest Windows release of DesireCore and restart it.
- Check whether security software quarantined `cua-driver.exe` in the installation directory. Verify the file's source and signature/hash record before acting; do not simply disable system protection.
- If you installed CUA Driver separately, verify that the version on `PATH` runs correctly. DesireCore prefers the `PATH` version, then falls back to its bundled copy.

See [GUI Desktop Automation](../02-user-guide/09-capabilities/05-computer-use.md).

## Why does security software scan several command-line programs?

DesireCore agents may need local version control, scripting, and GUI capabilities, so the package may include independent Git, Python/Node.js archives, and a CUA Driver bundled for the corresponding platform and edition. Security software may scan each file during installation, extraction, or first execution. A scan by itself is not a malware finding.

Always use the official installer and keep system protection enabled. If security software reports a specific threat, do not blindly add an exclusion. Record the path, DesireCore version, detection name, and file hash, then report it through an official support channel. See [Third-Party Software and Licenses](../05-more/10-third-party-software.md) for component sources and license boundaries.

## White screen after startup?

A white screen does not necessarily mean data is corrupted. The app interface may have failed to load. In desktop v10.0.233, if you see “Desktop connection bridge did not load” (`desktop_bridge_unavailable`), the app could not establish its desktop connection and has stopped initializing the workspace instead of switching to Web mode. This message helps identify the problem; it does not mean the underlying cause of the missing bridge has been repaired. Quit completely and reopen the app. If the problem persists, review any available diagnostics before sharing them, then provide support with the error code, app version, and reviewed diagnostics. Do not disable system protections.

For other white-screen cases, start with these checks:

1. **Quit completely and reopen**: Confirm the app and this instance have exited. Do not stop other instances that are still working.
2. **Preserve diagnostic evidence first**: If Startup help is displayed, follow the available action to retry opening or export diagnostic logs. If Settings is accessible, use **Settings → About → Troubleshooting → Export diagnostics bundle**. The ZIP is saved locally. Review its contents before sharing it with support, and retain any warning about unavailable or truncated sources.
3. **Check the OS and graphics driver**: If the problem began after an OS or graphics-driver change, record the versions before and after. Do not delete the entire app data directory or modify another instance's cache to troubleshoot a white screen.

## Stuck on loading screen at startup?

If the loading screen persists, first review the message in Startup help. The app may be retrying a connection in the background; this is not proof of data corruption.

- **Local service has not started or cannot connect**: Use the retry or restart action shown on screen. If using a separate instance, check that it is the intended instance. For a remote connection, first confirm that the remote service is reachable rather than assuming local data is corrupted.
- **Permissions, disk space, or port conflicts**: When there is a specific error, check whether the current instance's data directory is writable, whether there is enough disk space, or ask support to identify the conflicting port. Do not terminate other processes indiscriminately.
- **Suspected data corruption**: Preserve the diagnostic ZIP, edition, version, affected instance, and error. Back up important data and ask support to identify the specific affected file. Renaming the entire data directory is not a general recovery procedure.

The standard DesireCore edition defaults to `~/.desirecore/` when its data root has not been redirected. Other editions and separate or custom instances may use different data roots. Interface caches may also differ between instances. Confirm the actual location first; see [Data Locations](../05-more/07-data-locations.md).

## How to update to the latest version?

The packaged desktop client checks for updates periodically, with a default check interval of five minutes. Discovering a new version does not mean it has started downloading or installing. While an update is downloading or awaiting installation, v10.0.233 pauses new version checks. Checking during that time reports local download progress or the pending installation target, not a fresh query for the latest release. View the current state in **Settings → About** and check for updates again once the current download or installation operation has ended.

1. Choose to download when prompted. If **Auto-update this channel** is enabled, the app can download in the background and prompt you to restart or install as appropriate for the platform.
2. On Windows, select **Quit & Auto-Upgrade** after the download. The main app closes and a separate upgrade-progress window opens; wait for it to finish, then launch the new version from that window.
3. On other platforms, follow the displayed restart or installation flow. Selecting **Later** temporarily suppresses repeated reminders.

In the official v10.0.235 desktop updater, Preparing download… or Switching to backup source… may appear without a measured percentage. That does not establish that the download is stuck at 0%. The download request uses a 60-second inactivity timeout with periodic checks, not a 60-second limit on the entire download. When a failure is retryable and another source is available, the app can switch to a backup source automatically. Wait for new progress or a definite error rather than starting another update concurrently. If you need to dismiss the download window temporarily, use Update in Background and continue waiting.

If this download is interrupted, look out for the app's normal update prompt: if the current channel's version list shows Unfinished download, select that version and click Resume Download. Manually checking for updates again does not guarantee that this resume entry appears. Selecting a version alone does not start a download. Resuming from the already downloaded portion is possible only when usable partial installer data remains locally, the release is still available for download, and the installer checksum matches. Switching mirrors does not guarantee continuing at the same percentage; if the server does not support a valid resume range, the full installer may need to be downloaded again. The completed resumed installer must still pass SHA-512 verification. Do not manually combine or rename partial installers. Download success is not installation success; follow the displayed instructions on a checksum error rather than forcing installation.

While the Windows upgrade-progress window is running, do not start DesireCore again or terminate update-related processes. If it fails, preserve the displayed error and use the window action to open the installation directory for troubleshooting. If other instances are reported as running, starting, or closing, follow the prompt and update from the main instance. Do not try to update a shared installation from a separate instance.

**Update channels**: The desktop Settings offers Stable (default), Beta, and Alpha. Alpha builds are extremely unstable and may cause data loss, crashes, failure to launch, or require reinstallation. Consider switching only after backing up important data and if you can accept these risks. See [About & Updates](../02-user-guide/10-settings/08-about.md#update-channels) for details.

If automatic update fails, use the official distribution channel for the current edition to obtain an installer for your platform, architecture, and update channel. Verify the installer identity, signature, and version before following its installation prompts. Do not overwrite the current app with a package for a different edition.

:::tip Back up before updating
Normal upgrades are designed to preserve user data, but this is not a guarantee against data loss. Back up important data before updating, especially when switching to Alpha, downgrading, or recovering from a failed update. Confirm the actual data root of your current instance rather than assuming all data is in `~/.desirecore/`.
:::

## AppImage won't start on Linux?

Make sure you have added execute permissions to the AppImage file:

```bash
chmod +x DesireCore-*.AppImage
```

If it still will not start, run the verified AppImage from a terminal and read the error. Follow [Linux troubleshooting](../01-getting-started/02-installation/03-linux.md#troubleshooting) for FUSE or Chromium sandbox errors. Do not disable the sandbox or weaken system protections.

## Can't find the application icon after installation?

- **macOS**: Check the `/Applications/` directory
- **Windows**: Check desktop shortcuts or Start Menu
- **Linux**: AppImage does not automatically create desktop shortcuts. You can manually create a `.desktop` file or use the AppImageLauncher tool

## How to completely uninstall?

1. Delete the application itself (same uninstall method as other apps)
2. Uninstalling the app is not the same as clearing local instance or remote service data. If you genuinely need to clear local data, first back up and confirm the edition, instance, and actual data location; then follow the applicable uninstall or data-cleanup instructions. Avoid deleting an entire generic directory or data belonging to another instance.
3. If you used a sign-in managed by OAuth, a CLI, or a subscription tool, sign out and clear that external credential according to the tool's instructions (optional)
