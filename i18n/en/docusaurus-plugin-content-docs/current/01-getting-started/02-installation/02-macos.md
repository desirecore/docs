---
title: macOS Installation
description: Download, install, and uninstall DesireCore on macOS, including Gatekeeper handling.
keywords: [macOS, installation, DMG, Gatekeeper, Apple Silicon, Intel]
---

# macOS Installation

This guide covers how to install DesireCore on macOS.

:::tip Estimated time
The entire installation typically takes just **1 minute** — download the DMG, drag to Applications, done.
:::

## Installation Steps

1. **Download the DMG file**

   Go to the [official website](https://www.desirecore.com) and click the download button. The website will automatically detect your Mac's chip type (Apple Silicon or Intel) and provide the corresponding `.dmg` installer.

   :::tip Manually select architecture
   If the auto-detection is inaccurate, click "More download options" to choose manually. Click  > **About This Mac** in the top-left corner and check the "Chip" field: select the ARM64 version for "Apple M series", or the x64 version for "Intel".
   :::

2. **Open the DMG file**

   Double-click the downloaded `.dmg` file to open the installer window.

3. **Drag to Applications folder**

   Drag the DesireCore icon into the Applications folder.

   <!-- Screenshot placeholder: Drag to install (macos-drag-install.png) -->

4. **Launch DesireCore**

   Open the Applications folder and double-click DesireCore to launch.

## GUI Automation and HostAgent

macOS uses **HostAgent** to operate local application interfaces. Before using GUI automation, check that HostAgent is connected to DesireCore.

The first time you use interface inspection, clicking, typing, screenshots, or similar capabilities, macOS may request **Accessibility**, **Screen Recording**, or other permissions. Grant only what the task requires. If a capability does not recover immediately after a permission change, restart HostAgent or DesireCore and try again.

## Handling Gatekeeper Prompts

On the first launch, macOS may display a prompt saying "DesireCore can't be opened because the developer cannot be verified." This is macOS's security mechanism (Gatekeeper) checking newly downloaded applications.

First check that the installer came from the [official download site](https://www.desirecore.com) and that the app has the expected publisher signature. If the source or signature cannot be verified, do not open the app; download a fresh copy or contact support. If macOS still blocks a verified copy, follow [Apple’s Gatekeeper guidance](https://support.apple.com/en-us/102445). Do not remove quarantine attributes or disable Gatekeeper.

## Uninstall

To uninstall DesireCore:

1. Open **Finder** > **Applications**
2. Drag DesireCore to the Trash
3. Empty the Trash

To also remove application data, delete the following directories:

```
~/Library/Application Support/DesireCore/
~/.desirecore/
```

## Troubleshooting

- **DMG won't open**: Verify the download completed successfully, then try downloading again.
- **“Is damaged and can’t be opened”**: Do not force it open. Download the package for your chip again from the [official releases](https://github.com/desirecore/agent-os/releases) and follow [Apple’s guidance](https://support.apple.com/en-us/102445). If the warning persists or you cannot verify the signature, stop using that copy and contact support.
- **Slow performance on Apple Silicon**: Confirm you downloaded the arm64 version, not x64 (Rosetta translation incurs a performance penalty).
- **Other issues**: Visit the [FAQ](../../06-faq/index.md) or contact our support team.

After installation, head to [First Run](../03-first-run.md) to learn about the post-launch onboarding flow.
