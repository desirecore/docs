---
title: Main Interface Layout
description: Learn about the three-column main interface layout structure and the responsibilities of each area in DesireCore.
keywords: [layout, three-column layout, interface structure, NavRail, conversation list, chat area]
---

# Main Interface Layout

In DesireCore v10.0.228, the main window starts with the left function navigation, conversation list, and chat area. Expand the workspace for files, terminals, and other tools. Some conversations can also use a separate window; the actual layout depends on the task and available space.

When the right-side tool workspace is expanded in chat, its header shows a **workspace tab strip**. Resource tabs can refer to a file, terminal, web page, or review. You can switch between, create, and close resource tabs. These differ from the left-side navigation tabs such as Chat, Resources, and Apps: navigation switches feature areas, while workspace tabs switch resources within the current conversation.

## Layout Diagram

The original diagram illustrates the basic layout without an expanded tool workspace, not an actual screenshot of the current release. Its 62px and 290px labels and sample conversation are older examples; see the current defaults and entry points below.

![DesireCore three-column layout](/img/user-guide/interface/three-column-layout-en.svg)

## Three-Column Responsibilities

### Left: Navigation Rail (NavRail)

In formal v10.0.228, the navigation rail has a default style width of **52px** and switches between application features. From top to bottom, the rail includes the account area, primary navigation and pinned apps, and bottom tools. See [Navigation Rail](./02-navigation-rail.md) for details.

### Middle: Content List Area

With the tool workspace closed, the conversation list has a default width of **244px**. Dragging, user preferences, and available window space can change it. Other modules have their own content layouts:

| Feature entry | Main content |
|----------|--------------|
| Chat | Conversation list (grouped by Agent) |
| Agent Society (built-in app) | Agent and contact relationships, no longer a fixed Relationships navigation tab |
| Resources | Resource manager |
| Apps | Apps & Plugins workspace, with peer tabs for installed apps and plugins |
| Marketplace | Agent/Skill marketplace |
| Operations Center | View runs, activity, and related information |

In Chat, this area displays the currently visible Agents and conversations; the actual entries depend on the edition and configuration.

### Right: Main Content Area

Occupies the remaining space (**flex-1 adaptive**), this is your main workspace. In chat mode, this is the chat area; when switching to other tabs, it displays the full interface for the corresponding function.

In chat mode, the expanded tool workspace can sit beside the chat area or use a compact layout when space is limited. Resource tabs appear in the workspace header. Opening a file, terminal, web page, or review adds its tab. Select a tab to switch resources. Closing a tab follows the close behavior for that resource type, including unsaved or running content. Saved resource tabs can reappear when you reopen the conversation. A tab reference does not prove that the previous terminal, web page, or file editing state has been restored. If a resource is unavailable, reopen or restore it according to the actual message; temporary side chats do not automatically restore after restart.

## File Workspace

Open a file tab, then click the floating **File actions** button in the content area. Markdown, Super Document, code, PDF, and board views share this entry; available editing and preview features depend on the format.

| Goal | Action or behavior |
|---|---|
| Find the outline, task links, or file actions | Open **File actions** and select an action available for the format |
| Locate a document section | Expand the outline, which starts collapsed |
| Browse a PDF | Use the page navigation in the preview |
| Operate the menu with a keyboard | Focus and open its entry; closing the menu returns focus to the entry |
| Switch tabs in a narrow panel | The active tab scrolls into view; file actions leave the tab strip available for navigation |

### Output Omitted When a Terminal Reconnects

After an application restart, a terminal may reconnect with output missing from its replay. If output produced while the application was closed exceeded the retention limit, the active terminal tab shows an omission banner with the dropped byte count. Review the notice, then dismiss it when ready.

## Responsive Behavior

DesireCore adjusts the layout based on the actual content width, current tool, and layout preferences:

- **Navigation Rail** has a default style width of 52px in formal v10.0.228.
- **Conversation List** can be resized by dragging and may collapse to a narrow rail when space is limited.
- **Chat and tool workspace** can switch between side-by-side, focused, or compact layouts.
- If space is limited, collapse the tool workspace, enlarge the window, or switch to the resource you need.
- In formal v10.0.228, the **chat header’s own width** triggers compact mode below 480px, moving some buttons into the “More” menu. This is not the full window width.

:::info Flip View
In supported conversations, use “Immersive Interaction” in the header (or “More” in compact mode) to enter the current conversation’s immersive interface. Whether a 3D avatar appears depends on the edition and actual loading status; use “Back” at the top to return to chat. See [Digital Avatar Interface](./05-digital-avatar.md) for details.
:::

## Design Style

DesireCore's interface adopts the **Liquid Glass** design language. These design characteristics are illustrative; actual appearance depends on theme and interface state:

- **Semi-transparent glass material**: Panels and cards have Gaussian blur effects, with background colors subtly visible
- **Fine borders**: 0.5px thin divider lines between panels
- **Highlight reflections**: Some elements have subtle glossy effects at the top
- **Soft shadows**: Multi-layered shadows create a sense of depth
