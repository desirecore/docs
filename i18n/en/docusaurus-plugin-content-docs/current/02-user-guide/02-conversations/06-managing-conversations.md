---
title: Managing Conversations
description: Learn how to create, switch, delete conversations and manage conversation context in DesireCore
keywords: [managing conversations, new conversation, delete conversation, clear context, conversation list, conversation switching]
---

# Managing Conversations

DesireCore organizes conversations by Companion. In manual multi-session mode, one Companion can have multiple independent conversations organized by Project. Select an Agent first, then select a conversation in its session column.

## Conversation List

The left panel (290px wide) displays all your conversations.

### List Structure

The conversation list is divided into two areas by Companion type:

- **General Companion** — Located at the top of the list, no group title. Such as DesireCore general assistant
- **Pro Companion** — Below the "Pro Agent" separator title. Such as Legal Assistant, Property Agent, etc.

### Conversation Item Information

Each conversation item displays:

- Companion avatar (General is circular, Pro is rounded square)
- Companion name
- Preview of the last message
- Time of the last message
- Unread message badge (red circle, showing unread count)

### Switching Conversations

Click an item in the conversation list to switch to that Companion's conversation. When switching:

- Right chat panel content automatically updates
- Unread count of the target conversation is cleared
- Message list automatically scrolls to the bottom
- Messages enter with `fadeUp` animation sequentially

## New Conversation

Click the "+" button in the conversation list header to create a new conversation. After creating a new conversation, it automatically switches to that conversation window.

:::info
Automatic and manual multi-session modes organize their lists differently. For manual mode, follow Create and Organize Conversations below.
:::

## Manual Sessions and Projects

### Create and Organize Conversations

1. Select an Agent and find a Project in its session column.
2. Create a conversation from the Project row, or choose a project with the project picker. Choose to work outside a project if no project is needed.
3. Send the first message to save the empty draft as a conversation.

Conversations support renaming, pinning, moving to a project, and archiving. On desktop, right-click a conversation to open its menu; pin and archive buttons appear at the end of the row when available. On the web, use the **Chat actions** button at the end of the row instead of relying on a right-click. To bring one back, open **Archived Sessions** and choose **Restore**. Display conversations by project or in one list, sorted by creation time, recent updates, or manual order.

### Set the Project Working Directory

A Project can contain several working directories. Starting with `v10.0.235`, you can select a folder for the current conversation without changing the entire project's default folder.

1. Open the **Work Directory** menu beside the chat composer, then select a registered project folder for this conversation. A conversation-specific choice affects only this chat, as indicated by **This chat only**. Outside a project, choose from the Agent's available folders.
2. To make the current conversation follow its project's default again, choose **Follow project default**. Outside a project, choose **Follow agent default**.
3. To change the project's default folder, open **Manage folders**, select a folder and choose **Save default**. This affects existing and new conversations that follow the default; conversations with their own folder keep it. Distinguish **Add to project and use…** from **Add folder only…** in the management view. The first folder added becomes the project default.

Wait until the current conversation finishes running and the folder has been saved before switching. If a team folder, a task project, or a bound worktree controls the working location, leave that scope before selecting a conversation-specific folder. A folder selection changes the working location; it does not create a Git worktree or grant extra file permissions. Existing registration, project membership and availability checks still apply; selecting a folder does not make it private to this conversation. Open terminals do not automatically change folders. If a mismatch warning appears, check the paths and create a new terminal if needed.

A Project can also have no folder for ordinary discussion; in that case, it has no project working directory for file or terminal operations. If a conversation-specific folder becomes unavailable, choose another folder in **Work Directory** or follow the default again. The app does not silently run in a different folder. If the project default this conversation follows is unavailable, or the project has been removed, repair the folder, move the conversation to another project, or remove its project binding before using directory capabilities or creating a terminal. Moving to another project or removing the project binding clears the conversation-specific folder. Select a folder again in the new scope.

### Create a Git Worktree

For a manual conversation with a Git working directory, open the mode menu next to the composer and choose **New Worktree**. Select the source directory and starting point, then confirm. The new worktree is a separate checkout for this conversation: its edits do not modify the source working directory.

:::info Effective version
`v10.0.220+` (the two worktree initialization options).
:::

In `v10.0.220`, both options are off by default. As of `v10.0.221`, only the desktop app connected to its local service preselects **Copy ignored local files**. You can clear it. Web and remote connections do not preselect it, and **Carry uncommitted local changes** remains off by default.

- **Carry uncommitted local changes** is available only when starting from **Current HEAD**. It copies staged and unstaged changes and ordinary untracked files without removing them from the source.
- **Copy ignored local files** copies regular files matched by the source checkout’s `.worktreeinclude` and ignored in both checkouts. Starting with v10.0.221, root-level `AGENTS.md` and `AGENTS.override.md` can also be copied without a manifest entry, provided they are untracked, ignored in both checkouts, and do not already exist in the destination. Ignored files may contain credentials. Check the manifest and local instruction files before confirming, and clear the option if you do not want to copy them. Reusing an existing worktree does not copy these files again.

### Manage Projects and Delete Conversations

Open the Project row menu (right-click on desktop, or use the project menu button at the end of the row on the web) to edit or pin a project, show its preferred directory in the system file manager, archive its chats, or remove the project.

| Action | Result |
|---|---|
| Archive a conversation | Restore it from the archived conversation list |
| Remove a project | Its directories and conversations remain; affected conversations need an updated binding before using directory capabilities |
| Delete one conversation | Permanently removes that conversation's records. **Back up chat history** is preselected. If a worktree is bound, choose whether to keep or remove it; confirm carefully before discarding uncommitted changes |

## Clear Chat History

Check the scope first. In **manual multi-session mode**, clearing history from the chat header deletes only the selected conversation; other manual conversations with that Agent are unaffected. The app then switches to another conversation or creates a new one, and can carry over your unsent draft. In **automatic conversation mode**, this action targets the current Agent's conversation history. It is unavailable for attached remote Agents.

1. Select the intended conversation or Agent, then click **More** (the three-dot icon) in the chat header.
2. Choose **Clear Chat History**.
3. **Back up chat history** is preselected in the confirmation dialog. It saves a ZIP in the local backup directory before deleting; backups are not automatically cleaned up.
4. If prompted about a bound worktree, prefer keeping it. Remove it or explicitly discard changes only when you no longer need them. Wait for the result; closing the dialog does not cancel a request already sent.

:::warning
Clearing history cannot be undone directly; a backup ZIP is not automatic recovery. Clearing chat history is not a way to erase all Agent data and long-term memory. Do not assume that learned knowledge (Playbook) or other resources were erased.
:::

## Context Management

:::info Effective version
`v10.0.178+` (context management and checkpoint recovery).
:::

For everyday context management, use a less destructive option instead of clearing your history:

| Action | Purpose | Keeps visible history |
|---|---|---|
| `/new` | Starts a new context boundary, useful when changing topics | Yes |
| `/compact` | Summarizes older context, useful for long tasks | Yes |
| Automatic compaction | Organizes context as its limit approaches | Yes |
| Rewind | Returns to a checkpoint before a user message | Keeps the old branch |
| Clear Chat History | Deletes the current conversation in manual mode, or the current Companion's conversation history in automatic mode | No |

See [Context Control](./09-context-control.md) and [Rewind and Checkpoints](./10-rewind-checkpoints.md).

## Delete an Agent and Its Conversations

If you no longer need a Companion and want to remove it from the list:

1. Click the "More" button in the chat header
2. Select "Delete Agent"
3. You can choose whether to also delete run records
4. After confirmation, the Companion and conversation are removed from the list

## Conversation Context

DesireCore conversations support context continuation across sessions:

- Reopening the same conversation restores its history; separate manual conversations maintain separate contexts
- The Companion can reference previous conversation content and learning outcomes
- Each session has an independent Run ID, but shares the Companion's long-term memory

### Topic Recovery

If the Companion was previously processing a topic (Matter), you can view unfinished topics through the running status panel and choose to resume and continue processing.

## Online Status

Each Companion in the conversation list displays an online status indicator:

| Status | Indicator | Meaning |
|------|------|------|
| Online | Green dot + breathing animation | Companion started, ready to interact at any time |
| Working | Orange dot | Companion is executing tasks |
| Offline | Gray dot | Companion not started |

If the Companion is offline, a power-on button is displayed in the chat header, clicking it starts the Companion.

## Next Steps

- Return to view detailed operations for [Sending Messages](./01-sending-messages.md)
- Understand the meanings of [Interaction Cards](./03-cards.md)
- Have questions? Check [FAQ](../../06-faq/index.md)
