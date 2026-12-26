---
title: Email Management Overview
description: Learn how DesireCore email management unifies Gmail, Outlook, and IMAP accounts in a single interface.
keywords: [email management, multiple accounts, Gmail, Outlook, IMAP]
---

# Email Management Overview

**DesireCore Email Management** brings connected, available email accounts together in one interface. This guide describes released `v10.0.228`. Adding an account, reading a local copy, synchronizing server mail, and sending messages are distinct operations whose actual status should be checked.

## Supported Account Types

| Account type | Authentication | Typical use |
|-------------|---------------|-------------|
| **Gmail** | OAuth 2.0 | Personal Google accounts, Google Workspace |
| **Outlook** | OAuth 2.0 | Personal Outlook/Hotmail, Microsoft 365 |
| **IMAP/SMTP** | Username and password or provider authorization code | QQ Mail, 163 Mail, corporate email, etc. |

:::tip Quick Understanding
Gmail and Outlook use their respective OAuth authorization flows, but availability depends on the services and OAuth applications included in the edition and the actual account authorization. IMAP/SMTP requires the provider to enable the relevant protocols and provide valid server settings and credentials. An account verified for receiving but not for SMTP cannot send; successful addition does not establish that both receiving and sending work.
:::

## Core Features

- **Multi-account management** — Add multiple accounts of different types; view and switch between them in one place
- **Unified inbox** — Aggregate available mail from added accounts, sorted by time; this is not a complete mirror of all accounts and historical mail
- **Send and receive** — Read, reply to, and compose emails with rich-text editing and attachments; sending requires an available sending account and provider connection
- **Messages and conversations** — Available single-account views support individual messages or threads; operations are limited for read-only archives
- **Search and filtering** — Search by keywords and conditions; results depend on provider, local cache, and the actual loaded scope
- **Labels and categories** — Manage local labels and synchronize supported labels or categories from Gmail and Outlook; a local change is not necessarily synchronized back to the provider
- **Mail rules** — Process newly identified messages using conditions. The released rule service/API supports local labels, read-state changes, fixed auto-replies and Agent handling, among other actions. Rule-based archiving and forwarding are not implemented; verify whether the current edition provides a dedicated rule editor. See [Mail Rules](./08-rules.md)
- **Batch operations** — Select permitted messages to mark as read or delete in bulk; check the actual outcomes
- **Drafts and signatures** — Use drafts and signatures while composing; a saved draft is not a sent message
- **Periodic sync** — While the mail service is running and an account is reachable, poll according to account settings (5 minutes by default for new accounts). Notifications depend on sync and notification settings; instant or global delivery is not guaranteed
- **Offline access** — Read cached content; bodies or attachments not yet downloaded may be unavailable. The current offline queue API supports local label associations only, not automatic replay of remote sending or deletion. See [Sync and Offline](./09-sync-offline.md)
- **Local storage** — The mail service retains local copies on its host device and encrypts account credentials; this does not mean all mail files are encrypted or that no data leaves the device

## Navigation Structure

Email management has three main views. The diagram illustrates navigation between Accounts Home, single-account and Unified Inbox views; it is not a screenshot of the current UI. Accounts Home offers Unified Inbox when at least two accounts have been added. The layout and available operations depend on the current release and account state.

![Navigation structure](/img/user-guide/email/navigation-structure-en.svg)

## Data Security

Distinguish the mail service's local cache, data on the provider's servers, and content shared with an Agent or another service:

- **Encrypted credentials**: OAuth tokens and passwords in IMAP/SMTP configurations are stored with AES-256-GCM encryption. Local mail bodies and indexes do not use the same credential-encryption mechanism; protect the device, storage and backups
- **Local copies**: Email content and indexes are normally stored in `mail/` under the actual data root on the device hosting the mail service. A standard local installation commonly uses `~/.desirecore/mail/`; this is not a fixed path for every device or instance and does not mean all server mail has been downloaded
- **Ordinary sending, receiving and sync**: The mail service communicates with email providers using Gmail, Microsoft Graph or configured IMAP/SMTP services. Providers themselves process email data; their storage and processing policies, the actual connection environment, and other networked operations should be considered separately

:::info Privacy Note
Local caching does not mean email content never leaves the device. For example, enabling Agent handling in mail rules submits context such as sender, subject and up to 500 UTF-16 code units of body preview to the Agent Service bound to that rule, which may be remote; acceptance does not establish that the Agent has completed processing. Using cloud models or other networked tools to handle mail may also send task-relevant content to those services. Before enabling them, check the account, destination Agent, connection, compute service and authorization scope. DesireCore's official cloud-inference zero-retention commitment for inference content (except necessary billing metadata) does not mean no data leaves the device or automatically apply to other providers or email services. See [Data Privacy FAQ](../../06-faq/05-data-privacy.md).
:::

## Next Steps

- [Accounts Home](./02-accounts-home.md) — Understand the account management interface
- [Add Accounts](./03-add-accounts.md) — Learn how to add your first email account
