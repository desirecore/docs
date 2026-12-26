---
title: Conversation List
description: Learn about the structure, search, grouping, and management operations of the DesireCore conversation list.
keywords: [conversation list, search, new chat, agent grouping, ConversationList]
---

# Conversation List

The conversation list is where you select Agents and manage conversations. The full list can collapse to an avatar rail and expand again as the layout allows.

## List Structure

The expanded list contains search and actions at the top and Agent entries below. The existing conceptual diagram illustrates the layout, and its Agent names and messages are examples. Use the actual client for current buttons, grouping, and layout.

![New chat and search controls appear above general and professional agent conversations.](/img/user-guide/interface/conversation-list-en.svg)

### Header Area

- **Search box**: Search Agents and related content.
- **Plus menu** `[+]`: Choose New Conversation and other actions. Selecting New Conversation opens the Agent picker.
- **Collapse control**: Collapse the expanded list and reopen it when needed.

### Conversation Items

Each conversation item contains the following information:

| Element | Description |
|------|------|
| Agent Avatar | Avatar appearance generally follows the current display group |
| Agent Name | Displayed in the upper left |
| Timestamp | Time information shown in the list |
| Message Preview | Available summary or latest message preview, which may be truncated |
| Online Status | Shows the available online, offline, or busy indication, not proof of task completion |
| Unread Badge | Unread badge when there is unread content; collapsed groups may show an aggregate |

Agent entries select a Companion. With manual multi-session mode enabled, a separate session column lists its conversations, with Project grouping, pinning, archiving, and moving between projects. See [Managing Conversations](../02-conversations/06-managing-conversations.md).

## Agent Grouping

The list typically shows **General Agents** and **Professional Agents** according to their current display grouping. These groups do not define an Agent’s permissions or fixed role. Users can adjust grouping, and team leaders may appear in the general area.

If team members are nested under a leader, expand that row to see them. Folded chats are listed separately; connected instances may also appear in separate sections. Confirm the instance, Agent, and conversation you are viewing before proceeding.

## Search Function

Click the search box or use keyboard shortcuts for quick search:

- **Search scope**: Results can include Agents, conversation messages, projects, manual conversations, skills, and Marketplace entries. Each result type opens the corresponding location.
- **Result timing**: Local results update as you type. Remote results, such as history and Marketplace entries, may arrive later. When loading fails, do not treat an empty result as proof that no matching record exists.
- **Keyboard navigation**: Use up/down arrow keys to move through search results and Enter to open the selected result.

The search results panel replaces the conversation list area. Clear the search or press Esc to return to the conversation list.

## New Conversation

Open the `[+]` menu in the header and choose New Conversation to open the Agent picker:

1. Search for or select an available Agent.
2. Confirm that the intended Agent and instance are selected, then enter the chat interface.
3. For a separate conversation from an existing task, create a new session in manual multi-session mode when applicable. Selecting an Agent does not guarantee that a separate session was created or a welcome message was automatically sent.

You can also select an existing Agent entry or separate session to continue a previous conversation.

## Interaction States

Conversation items have three visual states:

| State | Appearance |
|------|------|
| Default | Transparent background |
| Hover | Hover feedback in the current theme |
| Selected | Selected highlight in the current theme |

The selected item is visually highlighted so you can identify the current Agent. Colors vary with the theme and state.

:::tip Conversation Persistence
Successfully saved conversations can generally be reopened in the original instance. Confirm that you are connected to that instance and that your current identity can access the conversation. Do not assume that unsubmitted or unsaved content has been preserved in the complete history. Back up important material as needed.
:::
