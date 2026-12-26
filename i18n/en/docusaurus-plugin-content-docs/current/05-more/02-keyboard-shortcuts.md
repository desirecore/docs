---
title: Keyboard Shortcuts Cheatsheet
description: Common DesireCore keyboard shortcuts and defaults, organized by function
keywords: [keyboard shortcuts, hotkeys, shortcuts, efficiency]
---

# Keyboard Shortcuts Cheatsheet

The tables summarize common bindings and defaults. Actual behavior can depend on the operating system, editor, focus, and custom configuration. Check the current combinations in Settings > Keyboard Shortcuts and the available operations in your editor.

The existing overview is a conceptual illustration, not a current interface screenshot. F1 in this illustration is an old example and differs from the unified configuration binding Mod+Shift+P; use the text below for current defaults and scope.

![DesireCore Keyboard Shortcuts Overview](/img/more/keyboard-shortcuts-overview-en.svg)

## Shortcut Modes

Editor configuration defines three modes, with Unified as the default. Not every version or editor necessarily offers controls to switch among all three.

| Mode | Description | Best For |
|------|-------------|----------|
| **Native Mode** | Preserves built-in shortcuts of each editor | Users who don't want to change their habits |
| **Unified Mode** (Recommended) | Uses DesireCore unified shortcuts | Most users |
| **Custom Mode** | Adjusts supported editable shortcuts; some fixed bindings cannot be changed | Power users |

The following lists unified configuration defaults and their scope. Native editor keys can differ, and a registered command does not guarantee every editor has a handler. `Mod` means `Cmd` on macOS and `Ctrl` on Windows/Linux. Some shortcuts always use `Ctrl` and do not vary by platform.

## Global Shortcuts

| Action | macOS | Windows/Linux | Description |
|--------|-------|---------------|-------------|
| Show/Hide Window | `Ctrl+Alt+Space` | `Ctrl+Alt+Space` | Desktop global shortcut, requires successful OS registration |
| Screenshot | `Cmd+Shift+S` | `Ctrl+Shift+S` | In-app capture entry; requires an available composer, permissions, and capabilities, not a system-wide shortcut |

## Workspace Tabs

Workspace shortcuts work within applicable windows and switch between resource tabs such as files, terminals, web pages, and reviews within a conversation. `Ctrl+Tab` shortcuts stay the same on every platform.

| Action | macOS | Windows/Linux | Description |
|--------|-------|---------------|-------------|
| New workspace tab | `Cmd+T` | `Ctrl+T` | Create a composite page |
| Side chat | `Cmd+Alt+S` | `Ctrl+Alt+S` | Create an independent temporary chat |
| Close current tab | `Cmd+W` | `Ctrl+W` | Follows the resource's close behavior, with confirmation when needed |
| Next tab | `Ctrl+Tab` | `Ctrl+Tab` | Move through workspace order |
| Previous tab | `Ctrl+Shift+Tab` | `Ctrl+Shift+Tab` | Move through workspace order |
| Next tab (alternate) | `Cmd+Alt+→` | `Ctrl+PageDown` | Alternate key combination |
| Previous tab (alternate) | `Cmd+Alt+←` | `Ctrl+PageUp` | Alternate key combination |
| Select tab 1–8 | `Cmd+1`–`Cmd+8` | `Ctrl+1`–`Ctrl+8` | Select by mixed resource-tab order |
| Select ninth tab | `Cmd+9` | `Ctrl+9` | Select the ninth tab, or the last only if fewer than nine are open |
| Focus address bar | `Cmd+L` | `Ctrl+L` | Available in a web tab |
| Show/Hide workspace | `Cmd+Shift+B` | `Ctrl+Shift+B` | Expand or collapse the resource workspace |

If a tab shortcut does not respond, close any dialog or overlay covering the workspace. For a custom binding, check shortcut settings and resolve any conflicts.

## Chat Input

| Action | macOS | Windows/Linux | Description |
|--------|-------|---------------|-------------|
| Send Message | `Enter` | `Enter` | Request sending when IME composition or active autocomplete candidates do not consume the key; not proof of delivery |
| New Line | `Shift+Enter` | `Shift+Enter` | Insert line break in input field |
| Cancel Input | `Escape` | `Escape` | Blurs the input if not handled first by prediction or autocomplete; does not clear the draft or stop a running task |
| Accept prediction | `Tab` or `→` | `Tab` or `→` | Fill a ready prediction when text is empty and autocomplete is not active; does not directly send it |
| Browse input history | `↑` / `↓` | `↑` / `↓` | Press ↑ on empty input to enter previous user-message text, then ↑/↓ to browse; nonempty input outside history preview moves the caret normally |
| Rewind | `Cmd+Alt+Z` | `Ctrl+Alt+Z` | Opens the current conversation rewind selection, does not directly rewind |
| Toggle immersive document interaction | `Cmd+Shift+Enter` | `Ctrl+Shift+Enter` | Toggle when an active document and applicable surface are available; not a voice recording shortcut |
| Previous / next agent | `Alt+↑` / `Alt+↓` | `Alt+↑` / `Alt+↓` | Switch agents in the applicable interface |
| Agent picker | `Cmd+K` | `Ctrl+K` | Open the agent picker in the applicable interface; editor focus may give it an editing meaning |
| Focus conversation search | `Cmd+Shift+K` | `Ctrl+Shift+K` | Focus search in an applicable conversation view |
| Select agent 1–9 | `Cmd+Alt+1`–`Cmd+Alt+9` | `Ctrl+Alt+1`–`Ctrl+Alt+9` | Select by current agent order, distinct from workspace tab selection |

History preview restores text only, not previous attachments. Esc can cancel active dictation. Use the actual voice entry to start recording; do not treat the immersive document interaction shortcut as a recording key.

## Super Document

Use review panel buttons to accept or reject changes. Focus a button with `Tab`, then activate it with `Enter` or Space. Press `Esc` inside the floating review panel to collapse it.

## General Editing

| Action | macOS | Windows/Linux | Description |
|--------|-------|---------------|-------------|
| Undo | `Cmd+Z` | `Ctrl+Z` | Undo last action |
| Redo | `Cmd+Shift+Z` | `Ctrl+Y` | Redo last action |
| Cut | `Cmd+X` | `Ctrl+X` | Cut selected content |
| Copy | `Cmd+C` | `Ctrl+C` | Copy selected content |
| Paste | `Cmd+V` | `Ctrl+V` | Paste from clipboard |
| Select All | `Cmd+A` | `Ctrl+A` | Select all content |

## Editor General

These are configuration defaults for common editor commands. Actual behavior depends on the focused editor implementing the command. Keys such as `Mod+Shift+S` and `Mod+W` have other uses in other areas, so check focus.

| Action | macOS | Windows/Linux | Description |
|--------|-------|---------------|-------------|
| Save | `Cmd+S` | `Ctrl+S` | Save current file |
| Save As | `Cmd+Shift+S` | `Ctrl+Shift+S` | Save as new file |
| Close File | `Cmd+W` | `Ctrl+W` | Close current file |
| Find | `Cmd+F` | `Ctrl+F` | Find in file |
| Replace | `Cmd+H` | `Ctrl+H` | Find and replace |
| Find Next | `Cmd+G` | `Ctrl+G` | Find next match |
| Find Previous | `Cmd+Shift+G` | `Ctrl+Shift+G` | Find previous match |
| Go to Line | `Cmd+L` | `Ctrl+L` | Jump to specific line number |
| Fullscreen | `F11` | `F11` | Toggle fullscreen mode |

## Markdown Editor

| Action | macOS | Windows/Linux | Description |
|--------|-------|---------------|-------------|
| Bold | `Cmd+B` | `Ctrl+B` | Bold selected text |
| Italic | `Cmd+I` | `Ctrl+I` | Italic selected text |
| Inline Code | `Cmd+K` | `Ctrl+K` | Configured inline-code binding; check actual editor operation |
| Strikethrough | `Cmd+Shift+X` | `Ctrl+Shift+X` | Add strikethrough |
| Insert Link | `Cmd+L` | `Ctrl+L` | Insert link |
| Insert Image | `Cmd+Shift+I` | `Ctrl+Shift+I` | Insert image |
| Insert Table | `Cmd+Alt+T` | `Ctrl+Alt+T` | Insert table |
| Insert Code Block | `Cmd+Alt+C` | `Ctrl+Alt+C` | Configured binding; use the toolbar if the editor does not handle it |
| Toggle Preview | `Cmd+P` | `Ctrl+P` | Toggle edit/preview mode |

## Rich Text Editor

| Action | macOS | Windows/Linux | Description |
|--------|-------|---------------|-------------|
| Bold | `Cmd+B` | `Ctrl+B` | Bold selected text |
| Italic | `Cmd+I` | `Ctrl+I` | Italic selected text |
| Underline | `Cmd+U` | `Ctrl+U` | Underline selected text |
| Strikethrough | `Cmd+Shift+X` | `Ctrl+Shift+X` | Add strikethrough |
| Insert Link | `Cmd+K` | `Ctrl+K` | Insert hyperlink |
| Heading 1 | Unassigned | Unassigned | Set as H1 |
| Heading 2 | Unassigned | Unassigned | Set as H2 |
| Heading 3 | Unassigned | Unassigned | Set as H3 |

## YAML/Code Editor

| Action | macOS | Windows/Linux | Description |
|--------|-------|---------------|-------------|
| Format Document | `Cmd+Shift+F` | `Ctrl+Shift+F` | Auto-format code |
| Toggle Comment | `Cmd+/` | `Ctrl+/` | Toggle line comment |
| Fold Code | `Cmd+Shift+[` | `Ctrl+Shift+[` | Fold current region |
| Unfold Code | `Cmd+Shift+]` | `Ctrl+Shift+]` | Unfold current region |
| Fold All | `Cmd+K Cmd+0` | `Ctrl+K Ctrl+0` | Fold all code regions |
| Unfold All | `Cmd+K Cmd+J` | `Ctrl+K Ctrl+J` | Unfold all code regions |
| Command Palette | `Cmd+Shift+P` | `Ctrl+Shift+P` | Unified configuration binding; native Monaco keys may differ |

## Custom Shortcuts

In "Settings > Keyboard Shortcuts", you can:

- Hover over or focus an editable shortcut and click Edit. Read-only items cannot be changed.
- Press the new combination, preview it, and confirm Save.
- Conflict checking covers the same functional group and workspace-related bindings. Different groups may reuse keys, and OS-reserved keys can still fail to work.
- Reset a modified item to restore its default. Reset All is available when modifications exist.
