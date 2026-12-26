---
title: Sync and Offline
description: Learn about DesireCore's email synchronization mechanism, polling strategy, and offline operation queue.
keywords: [email sync, offline mode, incremental sync, polling]
---

# Sync and Offline

DesireCore updates email copies on the current device through background synchronization, but it is not a complete mailbox mirror. Offline, you can read cached content; bodies or attachments not yet downloaded may be unavailable. Remote operations such as sending or deleting email require a connection to the mail service and confirmation of the actual outcome.

## Sync Mechanism

### Automatic Sync

When the mail service is enabled, the account can connect, and automatic sync is on, polling runs at the configured account interval. The default interval for new accounts is **5 minutes**, which you can adjust in account settings.

Initial background polling establishes a baseline. It does not mean all historical messages have been downloaded, nor are historical messages obtained during initialization all treated as new mail for notifications and rules.

<details>
<summary>Historical sync flow illustration</summary>

This diagram illustrates polling; its “Every 30 s by default” is obsolete. The current default is 5 minutes; check the account setting for the actual interval. The historical message count and notification flow shown do not guarantee success or full mailbox coverage for every operation.

![Sync flow](/img/user-guide/email/sync-flow-en.svg)

</details>

### Incremental Sync

DesireCore queries incrementally according to the provider's capabilities; in some cases, it rebuilds the baseline or falls back to regular polling:

| Account type | Incremental method | Description |
|-------------|-------------------|-------------|
| Gmail | History API | Uses `historyId` to find added messages. An expired cursor is reinitialized, without guaranteeing all intervening historical changes are recovered |
| Outlook | Delta API | Attempts updates or deletions through `deltaLink`; falls back to regular polling when unsupported |
| IMAP | UID tracking | Uses the Inbox UID cursor and UIDVALIDITY; rebuilds the baseline if the UID generation changes and retries missing UIDs for a limited number of rounds |

### Manual Sync

Refresh in a single-account view requests that account and reloads the current folder. **Sync All** in the Unified Inbox requests remotely supported Gmail, Outlook, and IMAP accounts in parallel, fetching up to 50 messages from the current folder per account, then reloading the local list. Read-only archives do not sync remotely.

If some accounts fail, check those accounts individually. One sync does not establish that the entire history of every account or folder has been recovered.

### Sync Status

The interface reports synchronization status and feedback:

- **Syncing** — A request or refresh is in progress, not completed
- **Sync failed** — Check the error, network, account connection, and authorization
- **Sync finished** — The last-sync time field may be set when background polling starts; a time such as “5 minutes ago” alone does not establish remote success or complete message downloads

## Local Storage

Mail data is normally stored under `mail/` in the current device's actual data root. A standard local installation may use `~/.desirecore/mail/`, but other instances, editions, or standalone deployments may differ. This is an illustration of the structure, not a manual deletion guide:

```
mail/
├── gmail/
│   └── user@example.com/
│       ├── meta.json       # Account info, sync state
│       ├── index.json      # Email index
│       └── messages/       # Saved message records
├── outlook/
│   └── ...
└── imap/
    └── ...
```

- **Index files** store lightweight email metadata for list display and search
- **Message files** store saved message content and attachment-related information; not all attachments are necessarily downloaded
- The credential field in account `meta.json` files is encrypted. Bodies, indexes, and attachment information still need protection; do not assume all mail files or sensitive information are encrypted

## Offline Operations

**Offline, prioritize reading cached mail and saving drafts; do not wait for mail to send automatically.** The offline queue API currently supports only local label association changes, not remote mailbox operations. The ordinary mail interface should not be treated as a guarantee that every operation is automatically queued or replayed when connectivity returns.

### Supported Offline-Queued Operations

The table describes offline queue API support, not offline enqueueing controls for every operation in the ordinary interface.

| Operation | Offline Queue Behavior |
|-----------|-------------|
| Mark read/unread | Remote offline queuing not supported |
| Delete email | Remote offline queuing not supported |
| Move to folder | Remote offline queuing not supported |
| Add/remove labels | Supports local label association changes to stored messages; no remote synchronization |
| Send email | Offline queuing not supported; save the draft and confirm before sending after reconnection |
| Archive | Remote offline queuing not supported |

### Queue Processing

The offline queue API can process local label operations in storage order. If you use it through an integration, note:

- Only valid local label operations are currently accepted; remote operations are explicitly rejected (HTTP 501)
- Only successful local label changes whose dequeue results have been persisted count as locally processed. The remote processed count is always 0; this is not a receipt for sending, deleting, or syncing mail
- Historical unsupported operations retain their failure reasons and are skipped after reaching the three-failure limit, rather than removed as successes. Queue handling is serialized within the same service process; this does not guarantee cross-process replay or automatic processing upon reconnection
- Clearing failed records or the queue does not establish remote completion or replace checking a send outcome

:::info Optimistic Updates
Some actions may update the interface first and revert the local display on failure. This is neither remote execution success nor proof of a remote transaction rollback. If a send outcome is unknown, first check Sent and the mail service's feedback, then decide whether to retry to avoid duplicate sends.
:::

## Sync Settings

In email account settings, you can configure each account:

| Setting | Description |
|---------|-------------|
| **Sync interval** | Default 5 minutes; disabling automatic sync still allows manual refresh |
| **New mail notification** | Account settings determine whether to push new email notifications; a notification alone is not proof that all mail has synchronized |

## Next Steps

- [Accounts Home](./02-accounts-home.md) — Review the email management interface
- [Add Accounts](./03-add-accounts.md) — Add more email accounts
