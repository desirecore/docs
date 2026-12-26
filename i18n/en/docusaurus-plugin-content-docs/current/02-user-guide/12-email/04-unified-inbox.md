---
title: Unified Inbox
description: Browse emails from all accounts in one view with provider filtering and folder switching.
keywords: [unified inbox, multi-account aggregation, provider filter, email browsing]
---

# Unified Inbox

When you have two or more accounts linked, the **Unified Inbox** lets you browse loaded messages from multiple accounts on the connected instance in a single list without switching between accounts.

## Entering the Unified Inbox

On the Accounts Home page, click the "Unified Inbox" card at the top. This card only appears when you have two or more accounts linked.

## Page Overview

![Unified inbox](/img/user-guide/email/unified-inbox.png)

### Top Bar

The top bar displays aggregate information for all accounts:

- **Unread / Total count** — Aggregate of currently known messages, not a complete live server count
- **Account count** — How many accounts are currently aggregated
- **Sync status** — Pulse animation shown during active sync
- **Compose** — If multiple accounts can send, choose the sender account; with just one, enter its compose interface directly
- **Sync All** — Requests sync for supported accounts; check partial failures and authorization errors. Archive-only accounts are not syncable

### Folder Tabs

Horizontal tabs let you switch between folders (Inbox, Sent, Drafts, Trash). The email list refreshes automatically when you switch.

### Provider Filter

Below the folder tabs, filter buttons allow you to narrow by account type:

![Provider filter](/img/user-guide/email/provider-filter.png)

- "All" is selected by default, showing mixed emails from every account
- Click a specific provider to show only emails from that type
- Each button displays the number of currently loaded messages for that provider, not the full remote mailbox count

### Authorization Failure Banner

If any account's authorization has expired, a prominent banner floats at the top of the page. Click "Re-login" to return to Accounts Home and re-authorize.

## Email List

Emails from all accounts are displayed in reverse chronological order. Each email has a **Provider badge** to identify its source:

- Gmail — Red badge
- Outlook — Blue badge
- IMAP — Purple badge

Unread emails show their subject in bold with an unread indicator dot on the left.

Scrolling near the bottom can load additional messages. The All view also offers a Load More button. A provider selection filters the loaded data; absence does not prove there are no older messages.

## Sorting and Search

### Sort Options

The current Unified Inbox is sorted by time descending and does not offer a separate sort switch. Use the relevant single-account mail list if you need different browsing options.

### Quick Search

The current Unified Inbox has no separate keyword search box. Filter by provider and folder, or open the relevant single-account view for keyword searching.

:::tip Advanced Search
Use [Advanced Filters](./05-reading-email.md#advanced-filters) in the single-account view and check the actual synced local search scope.
:::

## Labels and Batch Operations

### Single-Email Actions

Open a message to view its details. For non-archive-only accounts, applicable operations include marking as read, replying, marking or unmarking junk, and Gmail labels or Outlook categories where supported. The list does not offer hover archive/delete actions.

### Batch Operations

The current Unified Inbox has no cross-account multi-select or batch-action bar. For batch actions:

1. Return to Accounts Home, open the target single-account mail list, and select the folder to work with.
2. If the account permits editing, hover over a message and select its left-hand checkbox. The batch-action bar appears after selection. Select All applies to the current list data, not the entire server mailbox.
3. Use available actions such as Mark read, Mark unread or Delete and verify the selected count and scope. Delete behavior varies by provider.
4. Check the actual results. Messages are submitted separately, so some can succeed even when a batch reports failure. Refresh and verify before retrying only unfinished messages. Archive-only accounts do not offer these mutation controls.

:::info Cross-Account Batch Actions
Process each account separately when dealing with multiple mailboxes; do not confuse single-account batch actions with a cross-account batch interface.
:::

## Viewing Email Details

Click an email that can be opened to enter the detail view, which attempts to load the email body, attachments, and labels. If loading fails, do not treat the existing preview as the complete message. Opening an eligible unread message attempts to mark it as read; archive-only mail does not trigger the change. Check the state if the operation fails.

Use Reply for accounts with available sending capability; for forwarding use the available single-account entry. Receive-only or archive-only accounts cannot send merely because the message is visible.

## Next Steps

- [Reading Email](./05-reading-email.md) — Explore the full features of the single-account email view
- [Composing](./06-composing.md) — Learn how to send emails
