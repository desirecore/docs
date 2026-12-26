---
title: macOS Installation
description: Download, install, and uninstall DesireCore on macOS, including Gatekeeper handling.
keywords: [macOS, installation, DMG, Gatekeeper, Apple Silicon, Intel]
---

# macOS Installation

This guide covers how to install DesireCore on macOS.

:::tip Estimated time
Once the DMG is downloaded, drag the app to Applications to install it. Downloading, the first security check, and onboarding take different amounts of time depending on the network and system state.
:::

## Installation Steps

1. **Download the DMG file**

   Go to the [official website](https://www.desirecore.com) and select a macOS `.dmg` installer. Open the Apple menu → About This Mac to check the chip or processor: choose arm64 for Apple Silicon (M series), or x64 for Intel. If the website recommends the wrong architecture, choose manually under All Downloads.

   For example, the [standard DesireCore v10.0.228 official release](https://github.com/desirecore/agent-os/releases/tag/v10.0.228) lists `DesireCore_arm64_10.0.228.dmg` and `DesireCore_x64_10.0.228.dmg`. Use the actual file offered for your chosen version and edition; you do not have to install this specific version.

2. **Open the DMG file**

   Double-click the downloaded `.dmg` file to open the installer window.

3. **Drag to Applications folder**

   Drag the DesireCore icon into the Applications folder.

   <!-- Screenshot placeholder: Drag to install (macos-drag-install.png) -->

4. **Launch DesireCore**

   Open the Applications folder and double-click DesireCore to launch.

## GUI Automation: CUA Driver and HostAgent {#gui-automation-and-hostagent}

In standard DesireCore v10.0.228, local macOS GUI automation uses the bundled **CUA Driver**; there is no need to install or connect HostAgent separately. Some other editions use the HostAgent companion app instead; follow the connection prompts for that edition. Installing DesireCore does not by itself enable computer control.

Confirm the local connection to this Mac in Settings → Instances & Connections, open Settings → Computer use, and enable the Computer Control plugin and Local control as prompted. A remote connection cannot use this Mac’s local permission. The first time you inspect interfaces, click, type, or capture screenshots, macOS may request **Accessibility**, **Screen Recording**, or other permissions. Grant only what the task requires. System permissions do not authorize access to every application; confirm access to the target app for the task. If access has not recovered after a permission change, restart the relevant component as prompted and verify actual reading of a window without sensitive information. See [GUI Desktop Automation](../../02-user-guide/09-capabilities/05-computer-use.md).

## Handling Gatekeeper Prompts

On the first launch, macOS may display a prompt saying "DesireCore can't be opened because the developer cannot be verified." This is macOS's security mechanism (Gatekeeper) checking newly downloaded applications.

First check that the installer came from the [official download site](https://www.desirecore.com) and that the app has the expected publisher signature. If the source or signature cannot be verified, do not open the app; download a fresh copy or contact support. If macOS still blocks a verified copy, follow [Apple’s Gatekeeper guidance](https://support.apple.com/en-us/102445). Do not remove quarantine attributes or disable Gatekeeper.

## Uninstall

To uninstall DesireCore:

1. Quit DesireCore, then open **Finder** > **Applications**.
2. Drag the DesireCore application to the Trash.
3. Empty the Trash only after confirming that you no longer need to restore the app.

Uninstalling the app and clearing instance data are separate actions. If you plan to reinstall or keep your agents, memories, configuration, and conversations, do not delete the data directories along with the application. Standard DesireCore uses `~/.desirecore/` as its default data root when not redirected; other editions, independent or custom instances may differ, and UI caches may live elsewhere.

If you really want to clear data, first identify the actual instance and its data location, back up what you need to retain, and verify that the backup is usable before deciding what to remove. Do not delete entire directories based on fixed directory names. Uninstalling the local app does not automatically delete data from a remote service. See [Data Storage Locations](../../05-more/07-data-locations.md).

## Troubleshooting

- **DMG won't open**: Verify the download completed successfully, then try downloading again.
- **“Is damaged and can’t be opened”**: Do not force it open. Download the package for your chip again from the [official releases](https://github.com/desirecore/agent-os/releases) and follow [Apple’s guidance](https://support.apple.com/en-us/102445). If the warning persists or you cannot verify the signature, stop using that copy and contact support.
- **Slow performance on Apple Silicon**: Confirm you downloaded the arm64 version, not x64 (Rosetta translation incurs a performance penalty).
- **Other issues**: Visit the [FAQ](../../06-faq/index.md) or contact our support team.

After installation, head to [First Run](../03-first-run.md) to learn about the post-launch onboarding flow.
