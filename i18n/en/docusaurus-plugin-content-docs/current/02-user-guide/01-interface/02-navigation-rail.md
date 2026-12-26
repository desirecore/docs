---
title: Navigation Rail
description: Learn about each button and function entry in the DesireCore left navigation rail (NavRail).
keywords: [navigation rail, NavRail, Tab, function entry, settings, notifications]
---

# Navigation Rail

The Navigation Rail (NavRail) sits at the far left of the workspace. Use it to switch workspaces, open pinned apps, check notifications, or enter the Operations Center. Available entries depend on the current account, edition, and enabled capabilities.

## Structure Overview

The rail includes an account area at the top, primary navigation and pinned apps, and bottom tools. This earlier schematic is retained as a layout reference, not a pixel-accurate screenshot of v10.0.228. Use the text below and your current interface for the relationships entry, avatar position, Marketplace and Apps order, Activity entry, and notification badge.

![The rail shows window controls and the logo, navigation buttons, then the bottom toolbar.](/img/user-guide/interface/navigation-rail-en.svg)

## Function Navigation Buttons

| Order | Function | Description |
|------|------|------|
| 1 | **Chat** | Open the conversation list and chat area |
| 2 (if enabled) | **Task Board** | Open the global Task Board; this fixed entry is hidden without the corresponding capability |
| Next | **Resources** | Manage Agent skills, tools, files, and available resources |
| Next | **Marketplace** | Browse the catalog, install capabilities, and see available updates |
| Next | **Apps** | Open the Apps workspace to use apps or manage plugins |

Relationships has moved into a built-in app, rather than a separate fixed primary navigation button. Look for it in Apps when needed. Pin commonly used apps to the rail; if vertical space runs out, some pins move into an overflow entry. The bottom Operations Center combines the former Activity records and background Task Manager.

## One Entry for Apps and Plugins

The primary rail has one **Apps** button. It opens **Apps & Plugins**, with two peer tabs:

- **Apps**: open and organize installed standalone applications, including existing pinning and Agent associations.
- **Plugins**: inspect platform extensions, enable or disable contributions, configure them, and review diagnostics.

Switching tabs preserves visited views, searches, selections, and drafts. Unsaved configuration uses the existing leave confirmation. Plugin settings opened from an Agent panel or resource entry can still return to that actual source.

**Discover plugins** opens the Marketplace's Apps category with the product type set to Plugin. No installed plugins or matching catalog entries produces an empty state. Service connections and runtime diagnostics remain in Resources. Sharing the entry grants no new access permissions.

## Bottom Toolbar Area

### Notification Bell

The bell icon at the bottom of the navigation rail is the entry point for the Notification Center.

- The bell badge combines unread notifications and pending cloud invitations, rather than counting all past notifications
- When the combined count exceeds 99, a dot replaces the number; its color follows the theme's action accent
- Click the bell to open Notification Center. See [Notification Center](./06-notifications.md) for details

The Operations Center has a separate badge for tasks needing attention. It is neither the bell's unread count nor a total of all past run failures.

### Settings Button

On desktop, click the bottom gear to open Settings. On the web, open Settings from the More menu. Configure the available appearance, shortcuts, language, and compute options there.

### User Avatar

The account area at the top shows your avatar and identity. On desktop after sign-in, use the avatar's account menu; if workspace switching is supported, it also appears there. A selected cloud team has a team indicator beside the avatar.

- Use the displayed guest prompt to identify guest mode; sign in through the More menu.
- On the web, if there is no account or workspace-switching menu, the avatar can open the profile entry. Available actions depend on your identity and deployment.

## Interaction States

Navigation buttons have three visual states:

| State | Appearance |
|------|------|
| Default | Secondary icon color from the current theme |
| Hover | Theme-provided hover background |
| Selected | Theme-provided active background, border, shadow, and accent color |

Use the selected style to identify the current workspace; actual colors vary with the theme.

:::tip Drag Window
On desktop, drag the empty middle area to move the window; pinned app buttons remain clickable or draggable as apps. macOS reserves the top-left space for native window controls when not in full screen and releases it in full screen; Windows and Linux use their own window controls. In the Windows chat view, the upper-left window title bar also contains a button to expand or collapse the conversation list, making more room for the workspace. This button is hidden on other feature pages.
:::
