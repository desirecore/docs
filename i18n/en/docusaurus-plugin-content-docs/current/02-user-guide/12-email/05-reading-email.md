---
title: Reading and Managing Email
description: Learn the full features of the single-account email view—two-column layout, message and conversation modes, search and filtering, batch operations, and quick reply.
keywords: [read email, search email, conversation mode, batch operations, quick reply]
---

# Reading and Managing Email

Click an account card on Accounts Home to enter that account's email view. The following describes the released v10.0.228 desktop behavior. Read-only archives and normally connected accounts have different available actions. Check the current account and folder first; search results from one account are not the contents of all mailboxes.

## Page Overview

At the top are the account and action area, followed by the folders and browsing mode. The main area contains the list and preview. This chapter uses text directions for these entries rather than showing real mailbox contents in example screenshots.

### Top Bar

- **Back** — Returns to Accounts Home and triggers an account-list refresh.
- **Search bar** — Filters local mail within the current folder as you type; complete bodies and older messages may not yet be synchronized.
- **Sync status** — The Sync button indicates loading or synchronization; progress and errors are shown separately. Check the actual result.
- **Sync** — Requests synchronization and refreshes the current folder; wait for the result. Read-only archives do not offer this action.
- **Compose** — Opens the composer for this account; read-only archives have no send entry.

### Folder Tabs

The action area is followed by Inbox, Sent, Drafts, Archive, Spam, and Trash. Changing folders clears the selected message or conversation and loads the selected folder. The active tab is highlighted; the Inbox unread badge is calculated from currently loaded messages, not an exact unread count for the entire server mailbox.

### View Mode Toggle

For normally connected accounts, two browsing modes are available beside the folder tabs:

- **Message mode** (default) — Each email is displayed individually.
- **Conversation mode** — Groups messages in the current list by thread or conversation ID; a matching subject alone does not guarantee the same group.

Read-only archives remain in Message mode and have no mode switch.

### Two-Column Layout

In a wide view, a 320px message or conversation list appears on the left and the adaptive preview panel on the right. When the mail-view container is narrower than 900px, only the list or preview is displayed at a time. Close the preview to return to the list.

## Message Mode

### Email List (Left Column)

Each message item shows an unread indicator, sender, subject, summary and time. Unread text is bold and the selected item has a colored vertical bar on the left.

The message list uses virtual scrolling; outside search mode, scrolling down can load more mail. Search mode does not automatically scroll to load indefinitely; see Keyword Search below.

#### Quick Actions

In the normal account's message list, hover over a message to see the available quick actions on the right:

| Button | Function |
|--------|----------|
| Read/Unread | Toggle read status |
| Archive | No independent Archive quick action in the current single-account list |
| Delete | Request deletion of the message |

The current single-account list does not connect an independent Archive quick action; the Archive folder tab is not an archive command. Read/unread and delete actions update the list first and attempt rollback on API failure. A visible change is not server confirmation; after deletion fails or times out, check the provider's actual state before retrying.

#### Batch Operations

Hover over a message to see its selection control on the left; checking an item opens the batch-action bar above the list. A connected account supports deselecting or selecting all currently loaded, filtered list entries (not the entire server folder), marking them read or unread and deleting them. In supported folders, batch Mark as spam is also available.

A batch may succeed only in part. A local rollback or error does not undo already successful server operations. Check actual results rather than blindly retrying the entire batch. Read-only archives have no batch modification entry.

### Email Preview (Right Column)

Selecting a message displays its available summary while requesting details; the summary may remain if the detail request fails. A preview is not proof that the complete body and attachments were retrieved. Opening an unread message in a normal account attempts to mark it read; read-only archives do not do this.

In v10.0.235, when an IMAP account fetches message summaries from the server and stores them in the local cache, it reuses previously cached full bodies, attachment information, and local labels only when the account, actual server folder, message number (UID), and known numbering generation (UIDVALIDITY) match, and the Message-ID does not conflict if both copies have one. A verified copy of a message whose full body was already retrieved is not downgraded merely because a summary arrives again; server-side states such as read status, draft status, and folder still refresh from the new summary.

For example, a rebuilt server folder may reuse an old UID for another email. A matching subject, number, or even Message-ID alone cannot establish that it remains the same message. If the generation differs or is missing, the newly retrieved summary is not combined with the old body, attachment information, or labels. You may see only a summary again or no longer see the previously cached labels.

If this happens, check the account and folder. If disconnected, reconnect; then reopen the relevant item from the current folder list, wait for its details to load, and check the sender, time, body, and attachments. A missing old body or label in the preview does not prove the server deleted the email. Do not treat a summary that has not been reverified as the complete original for replying, forwarding, or other actions.

#### Top Toolbar

The preview toolbar provides Close, Reply, Reply All (where applicable), Forward, labels/categories depending on the account, and spam actions for eligible messages. The current single-account preview toolbar has no separate Archive or Delete button; use the actual available Delete action in the message list. Read-only archives have no modification, send or forward entry.

#### Email Headers

The preview shows sender name or address, an avatar initial, To, Cc if present and receipt time, plus estimated size, non-normal priority and attachment indicator. Existing labels appear in applicable normal accounts; a recipient's displayed name is not necessarily a full email address.

#### Email Body

HTML messages are sanitized and rendered inside a sandboxed iframe; scripts in the email do not execute. Plain text preserves line breaks. Normal HTML messages can load remote images and open links; that does not establish that a sender or attachment is trustworthy.

Junk HTML mail blocks remote images and external links by default. Only after checking the source should you consider Show images and enable links to unblock the current body. Displaying the contents does not move the email back to Inbox. Plain-text junk mail still displays a banner, but does not have the HTML image-unblock step.

#### Attachments

Once details return attachment metadata, a normal account can show file names and sizes. Images and PDFs can attempt preview; clicking other files downloads them. When multiple attachments are present, Download All can package them into a ZIP. Preview or download may fetch the attachment again and can fail; do not assume that the file is saved before it arrives. Read-only archives do not expose attachment-list actions here. Do not open attachments from untrusted sources.

#### Quick Reply

Reply and Reply All (where applicable) use the inline editor below the preview. The toolbar reply buttons also expand it instead of opening a full compose dialog. Verify the reply recipients before sending. Quick Reply does not persist a draft. See Composing and Replying below.

:::tip No Selection State
In the wide view, the preview asks you to select a message from the list when none is selected. The narrow view shows the list first.
:::

## Conversation Mode

For normal accounts, Conversation mode groups currently loaded and filtered messages by thread ID, not by their subject alone or with a guarantee that the entire server-side thread was fetched.

### Conversation List (Left Column)

Each conversation displays its latest message's subject, participants in the loaded mail, message count, unread count and latest time. The list and counts change with the loaded scope or active filters.

### Conversation Detail (Right Column)

Selecting a conversation displays its currently grouped messages as collapsible cards, from oldest to newest:

- Click an individual header to expand or collapse its message. A summary body attempts to fetch complete details when expanded; collapsed cards do not proactively fetch the full body.
- Expanding an individual unread message attempts to mark that message read. Expand All changes expansion state, not a confirmed read operation for every message.
- Quick Reply at the bottom uses the latest message in the conversation as the source; check the recipients before sending.

## Search and Filtering

### Keyword Search

Typing in the search bar filters the current folder using locally synchronized, loaded subject, body preview, available body, or sender name/address without case sensitivity. In this release, automatic local-cache scanning is capped at 2,000 messages. This is not a server-wide full-text search or proof that all messages and their full bodies are synchronized. If there is no match, check the displayed search scope and use Load older email from server when available, then review the results.

| Shortcut | Function |
|----------|----------|
| `/` | Focus the search field outside inputs and text areas |
| `Enter` | Submit a nonempty keyword |
| `Esc` | Clear existing text or blur the empty input |

### Advanced Filters

Click the filter button beside the search bar to open the panel. Enter the sender and date range, select attachments or unread conditions, then Apply. Sender matching uses name or address and the date range uses receipt time. Keywords and applied filters work together. Clearing text alone does not clear advanced filters; reset the filters and clear the keyword to return to the unfiltered list.

## Authorization Failure Handling

If synchronization encounters an authorization failure, a banner appears near the toolbar. Normal Gmail and Outlook accounts can choose Re-authorize, confirm the original account in the provider's interface, wait for the app to confirm authorization and then attempt fetching mail. Authorization success is not the same as successful synchronization; check errors or timeouts.

IMAP does not support this OAuth reauthorization dialog flow. First verify the existing account's login settings, and do not delete an account or local mail merely to dismiss an error.

## Action Feedback

Operations may show progress, success or errors. The list-action toast in this chapter disappears after about three seconds by default and can be closed manually. Temporary messages or optimistic list changes are not proof that all server operations completed. For batch, offline and uncertain results, check individual messages and provider feedback.

## Next Steps

- [Composing](./06-composing.md) — Learn how to send new emails and reply
- [Labels and Folders](./07-labels-folders.md) — Organize emails with labels
