---
title: Chat History
description: Learn how to view, search, and navigate historical conversation records in DesireCore
keywords: [chat history, chat records, search, session, historical messages, infinite scroll]
---

# Chat History

You can review the conversation history you are authorized to access with a Digital Companion, search for content, or locate historical messages. Available history depends on the current connection, account, agent, visible session branches, and data that is still retained; not every past message is guaranteed to remain searchable.

## Viewing Historical Conversations

There are two ways to view historical records:

### Method 1: Scroll in Conversation

In the current conversation, scroll up near the top to load earlier messages page by page:

- Scrolling upward requests the next page when earlier records are available
- Loading animation appears at the top during loading
- Different sessions (Sessions) are marked with time separators

:::tip
When earlier messages load, DesireCore tries to preserve your reading position. If loading fails, check the connection and scroll upward again after it recovers. A temporary loading failure does not mean history has been deleted.
:::

### Method 2: Chat History Panel

Select **Chat History** in the chat header; in a narrow layout it is in the **More** menu. The desktop app can open history in a separate window that you can move outside the main window or onto another screen. If the separate window cannot open, search is restored within the current window.

In Chat History, switch between:

- **Messages**: Browse, search, or filter messages; scroll further to load more results. Select **Go to message** to return to the source conversation.
- **Session branches**: View branch previews, update times, message counts, and labels such as Current branch, New rewind branch, or Preserved old branch. Select **Open branch** to view it. The current branch cannot be deleted here. Review and confirm before deleting another branch.

Only accessible historical data is displayed; content in a running turn may not yet be fully saved to history.

## Searching Historical Messages

In the **Messages** view of Chat History, enter a keyword to search. The connected service searches the current agent and its relevant visible history, not all content that has ever appeared on every device.

**Search Function Features:**

- Results are requested shortly after you stop typing; wait while loading
- Supports filtering by category: All, Images, Files, Tool Calls
- Search results display matching message content previews
- Supports Markdown rendering preview, content fades at the bottom when too long
- Scroll further to load more results; select **Go to message** to attempt to return to the corresponding conversation

### Category Filtering

| Category | Description |
|------|------|
| All | No message-type restriction, within the current history scope |
| Images | Only display messages containing images |
| Files | Only display messages containing files |
| Tool Calls | Only messages with tool-call records; this does not establish actual execution or success |

If there are no matches, check your keyword, category, current connection, and session branch. A failed search or a record outside the visible scope can also prevent results from appearing. An empty result does not establish that the record is absent. Sidebar search can also find messages from other visible agents, but its results may be incomplete because of scope and processing limits.

## Message Location

After selecting **Go to message** in search results:

1. If the target is locatable, return to the conversation and attempt to scroll to the corresponding message, loading earlier records if needed.
2. A hit in a manual multi-conversation thread may only open that conversation rather than scroll to the exact message.
3. If the interface reports that the target cannot be located, the search interface stays open so you can continue viewing other hits. Reopening Chat History can restore the search conditions and reading position for that scope.

## Session Separators

When viewing historical messages in the merged view, different sessions are marked with separators:

- Display session timestamps
- Time and similar labels separate segments; the interface does not necessarily show session IDs directly
- Help you understand the time context of messages

## Multi-select and Export

Return to the conversation and use **Select Messages** to choose messages to export, or select conversation turns and an export scope as needed.

- Markdown is suitable for editing and archiving.
- PDF is suitable for sharing or reports, and is available only in the desktop app.
- You can include available image attachments; unavailable or inaccessible attachments may not export in full.
- Tool calls can be hidden, summarized, or expanded in full. Review for sensitive content before exporting.

See [Exporting Conversations](./08-exporting-conversations.md).

## Next Steps

- Learn how to [Manage Conversations](./06-managing-conversations.md), including creating new, deleting, and clearing context
- Learn [Context Control](./09-context-control.md) to distinguish history, compaction, and a new context
