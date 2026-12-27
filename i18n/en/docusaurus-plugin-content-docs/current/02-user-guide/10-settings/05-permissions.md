---
title: Permission Settings
description: Check system permission states, understand Linux N/A labels, and distinguish system access from tool approvals.
keywords: [permissions, system permissions, microphone, camera, notifications, Linux, settings]
---

# Permission Settings

Open **Settings → Permissions** to review system permissions and what uses them. This page concerns capabilities such as the microphone and camera. For confirmation of Agent tools and commands, see [Tool and Command Approval Modes](../11-security/05-ai-approval.md).

## Open and Refresh the Status

1. Click **Settings** at the bottom left, then select **Permissions**.
2. The **System Permissions** page opens directly. Read the status beside each entry.
3. After changing a system permission, return here and click **Refresh** at the bottom right to read the status again.

![Linux System Permissions page showing Microphone, Camera, and Notifications as N/A, with a Refresh button below](/img/user-guide/settings/permissions/permissions-linux-en.png)

The entries depend on the operating system. Each description identifies the features that need that permission; you do not need to enable every permission just to inspect the page.

## What Does N/A Mean on Linux?

On Linux, DesireCore does not provide a unified system permission query or request flow for Microphone, Camera, or Notifications, so these entries show **N/A**. This does not mean access is granted or that devices or notifications are ready to use. Check the actual device and desktop settings as described below.

Clicking **Request** may leave these entries at N/A without completing an operating-system authorization. Check the relevant sound, camera, or notification settings in your desktop environment, then try the feature in the app.

For a silent microphone, also check the input device and mute state. For missing notifications, check desktop notification settings and Do Not Disturb. A permission label does not replace testing the feature itself.

## Other States and Actions

On platforms that support the corresponding permission management, the page can show:

| State | Meaning |
| --- | --- |
| **Granted** | The system reports access granted; the device, service, and feature must still work. |
| **Denied** | The system reports access denied; address it in system settings. |
| **Not Requested** | A definite authorization result has not yet been obtained. |
| **Restricted** | The system limits this permission, and an in-app request may not change it. |
| **N/A** | This platform has no corresponding unified permission query or request flow. |

Use **Request** or **Open Settings** on the relevant row and follow the system prompt that appears. Click **Refresh** afterward. Some system permissions require restarting the app before taking effect.

## Troubleshooting

- **No “Go to Authorize” guide from older instructions**: Selecting Permissions in the sidebar opens the list directly. Use the button shown on the relevant row.
- **Refresh still shows N/A**: Refresh cannot turn an unsupported platform state into Granted. On Linux, continue with desktop and device settings.
- **Access is granted but a feature fails**: Also check the input device, mute state, notification settings, and any service that feature requires.
- **Looking for “Allow and remember” tool rules**: Those belong to tool approvals, separately from these system permissions.

## Web Mode

When using DesireCore in a browser, microphone and camera access also depend on that site's browser permissions. Review the current site's permission settings when needed. Browser authorization and the desktop app's system-permission states are separate.

## Related Pages

- [Language Settings](./02-language.md): Configure interface and dictation languages separately
- [Keyboard Shortcuts](./03-keyboard-shortcuts.md): Find, customize, and reset key combinations
- [Tool and Command Approval Modes](../11-security/05-ai-approval.md): Understand confirmation for Agent actions
