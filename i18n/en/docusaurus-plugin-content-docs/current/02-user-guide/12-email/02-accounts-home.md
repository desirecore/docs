---
title: Accounts Home
description: Understand the email management home page—account list, unread counts, unified inbox entry, and account status management.
keywords: [account management, email home, unread email, account status]
---

# Accounts Home

When you open email management, you first see the **Accounts Home**. It displays all your linked email accounts and an aggregate unread count.

## Page Overview

![Accounts home](/img/user-guide/email/accounts-home.png)

### Top Bar

The top bar shows summary information and action buttons:

- **Connected / Total** — A summary of the current list’s connection states, not a live count of online accounts or successful syncs
- **Unread count** — The sum of local unread counts returned for the list; a read failure may show zero, which does not prove that no unread mail remains on the provider
- **Add Account** — Click to open the add-account dialog

### Unified Inbox Entry

When you have **two or more** accounts linked, a prominent gradient card appears at the top of the account list. Click it to enter the [Unified Inbox](./04-unified-inbox.md) view.

### Account Cards

Each email account is displayed as a card:

![Account card](/img/user-guide/email/account-card.png)

| Element | Description |
|---------|-------------|
| Display name | The name you set for the account, or the email address |
| Connection status | Check Connected, Error and other states, as well as separate notices such as Not included in this version and SMTP unverified |
| Unread badge | Local unread count returned for the account |
| Provider info | Account type, authentication method and the time displayed on the card; in released v10.0.228 this time comes from account creation, not the most recent successful sync |
| Settings | Modify display name and other account options |
| Delete | Remove this account (confirmation required) |

**Click the card body** to enter that account's email list.

## Account Status

### Normal

Connected means that the account is not currently marked as having failed authorization in the list. It does not guarantee that the provider is reachable, syncing has finished, or sending is available. Gmail and Outlook OAuth checks are separate from IMAP account/password authentication and SMTP sending verification.

If the card shows Not included in this version, the current client lacks support for that account type. The account is available for existing local history only and syncing is paused; local mail and settings are retained. To resume online sync, use a client version that includes support for that account type. If an IMAP account shows SMTP unverified, sending and replying are disabled; that does not necessarily mean receiving failed.

To check whether mail has updated, open the account’s message list and select Sync if the account supports online syncing. Inspect the sync feedback and messages actually returned; the card time or unread count does not establish that all remote mail has been synced.

### Authorization Expired

When a Gmail or Outlook authorization check fails (including a failed check request), the card shows Error. This does not necessarily mean authorization expired. Here is how to proceed:

1. Check connectivity and the actual error shown on the card or in the message list.
2. Open the account. If the message list shows Account authorization has expired, select Reauthorize and complete the provider’s flow.
3. After authorization succeeds, the client refreshes the authorization state and attempts to fetch mail again. Check the actual sync feedback and updated messages.

The mail panel rechecks authorization when it receives an expiry notification. If the panel is closed, connectivity fails, or the check request fails, the status is not a guarantee of real-time monitoring. IMAP uses different credentials and SMTP verification; follow its actual error message.

:::warning Re-authorize Promptly
Reauthorize when OAuth access is confirmed to have expired. Restored authorization does not mean all messages have synced; inspect the actual result.
:::

### Account Settings

Click the **Settings** button on a card to modify the display name. Different account types have additional options:

| Setting | Description |
|---------|-------------|
| Display name | Name shown in the account list and email views |
| Sync interval | Time between automatic polling for new emails |
| New mail notification | Whether to push notifications for new emails |

When you select Save, the display name and other settings are submitted separately. If an error appears, one update may have succeeded while the other failed. Check the displayed account name, reopen Settings to verify the other options, then correct the unsaved part. Do not assume everything rolled back.

For an IMAP account marked SMTP unverified, select Re-verify SMTP in Account Settings. Passing verification removes that sending restriction; it does not mean a message has been sent.

## Deleting an Account

Select the **Delete** button on a card and confirm. The client requests that the account’s sync activity stop, removes the local account directory (including local mail, settings and credentials stored there), then refreshes the account list. Check that you no longer need any local-only content first; afterward, check that the account has been removed from the list.

:::info No Impact on Original Emails
This operation does not send a request to the provider to delete original emails, and it does not revoke provider-side OAuth access. To revoke provider authorization, use the provider’s own account security settings separately.
:::

## Next Steps

- [Add Accounts](./03-add-accounts.md) — Learn how to add new email accounts
- [Unified Inbox](./04-unified-inbox.md) — Browse aggregated emails from multiple accounts
- [Reading Email](./05-reading-email.md) — Enter the single-account email view
