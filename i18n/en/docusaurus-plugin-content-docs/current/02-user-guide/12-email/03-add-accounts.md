---
title: Add Email Accounts
description: Learn how to add Gmail, Outlook, and IMAP email accounts in DesireCore, and the automatic sync that follows authorization.
keywords: [add account, OAuth, IMAP configuration, email account]
---

# Add Email Accounts

DesireCore supports adding multiple email accounts. You can mix different account types; they all appear together in the Accounts Home.

## Opening the Add-Account Dialog

On the Accounts Home page, click the **+ Add Account** button in the top-right corner to open the dialog. Gmail, Outlook and IMAP/SMTP are listed. Editions may omit a provider component or OAuth application identity; unavailable options are disabled. If the list of available providers cannot be loaded, check the mail service connection and try again.

<details>
<summary>Historical interface example: add-account dialog</summary>

This older image illustrates the entry point and provider types only. It does not mean all three options are available in every edition. Use the availability shown in your current client.

![Add-account dialog](/img/user-guide/email/add-account-dialog.png)

</details>

## Adding a Gmail Account

Gmail uses Google OAuth 2.0, so do not enter your Google password into DesireCore. The provider may require its own sign-in and additional verification:

1. Select **Gmail** in the dialog; entering an email address is optional
2. Click **Sign in with Google** to open the Google sign-in page in a browser
3. Sign in with your Google account and grant DesireCore access to email
4. Return to DesireCore and check account addition; completing the callback and successfully syncing mail are separate.

During authorization, the dialog displays a "Waiting for authorization..." status message.

:::tip Authorization Scope
Current Gmail scopes include reading, sending and modifying mail (including labels), plus the email address and basic profile needed to identify the account. Review the actual provider authorization screen rather than assuming mail-only access.
:::

## Adding an Outlook Account

Outlook uses Microsoft OAuth 2.0 authorization, with a flow similar to Gmail:

1. Select **Outlook** in the dialog
2. Click **Sign in with Microsoft** to open the Microsoft sign-in page in a browser
3. Sign in with your Microsoft account and authorize
4. Return to DesireCore after authorization and verify the added account and later sync result.

Outlook supports personal and Microsoft 365 business accounts, subject to tenant policies. Current requested scopes include mail read/send/read-write, user profile, mailbox settings for categories and offline access; check the actual consent screen.

## Adding an IMAP Account

For providers that do not support OAuth (such as QQ Mail, 163 Mail), IMAP/SMTP protocol is used:

1. Select **IMAP/SMTP** in the dialog
2. Enter your email address; the display name is optional
3. The system auto-detects common providers and pre-fills server settings
4. Enter your password (or app-specific password / authorization code)
5. Click **Add Account**; IMAP and SMTP are verified separately. If IMAP passes and SMTP fails, explicitly choose receive-only setup if desired; it will not be treated as capable of sending.

You can click **Test Connection** first to check the incoming and outgoing servers separately. During connection, the dialog shows Connecting. Stop waiting only exits this view; the submitted account-addition request may still complete, so inspect the account list before retrying. Receive-only accounts show SMTP not verified; sending, replying and sending drafts are unavailable until SMTP re-verification succeeds in Account Settings.

### Supported Preset Providers

The following providers have pre-configured IMAP/SMTP server addresses and ports—no manual configuration needed:

| Provider | Notes |
|----------|-------|
| QQ Mail | Requires an authorization code instead of login password |
| 163 Mail | Requires an authorization code |
| 126 Mail | Requires an authorization code |
| Sina Mail | — |
| Yahoo Mail | Requires an app-specific password |
| iCloud Mail | Requires an app-specific password |
| Alibaba Corporate Mail | — |
| Tencent Corporate Mail | — |

:::warning About Authorization Codes
QQ Mail, 163, and similar Chinese providers typically do not allow direct IMAP login with your account password. You need to enable IMAP in the provider's web settings and generate an **authorization code**, then use that code instead of your password.
:::

### Custom Server Configuration

If your provider is not in the preset list, you can fill in the settings manually:

- **IMAP server address**: e.g., `imap.example.com`
- **IMAP port**: SSL/TLS defaults to `993`; explicit STARTTLS defaults to `143`
- **SMTP server address**: e.g., `smtp.example.com`
- **SMTP port**: SSL/TLS defaults to `465`; explicit STARTTLS defaults to `587`

Advanced Settings lets you select incoming and outgoing encryption separately. SSL/TLS is the default; explicitly selected STARTTLS requires a successful upgrade and refuses plaintext fallback. Follow your provider settings without weakening encryption.

## Automatic Post-Setup Actions

After setup, automatic mail service operations depend on account capabilities and settings:

1. **Sync labels/categories** — Pull existing labels (Gmail) or categories (Outlook) from the server
2. **Fetch recent emails** — Download the latest emails from your inbox
3. **Start background sync** — Poll at the account interval if automatic synchronization is enabled
4. **Notify frontend** — Refresh the account list via WebSocket

Account addition does not prove the first sync completed or SMTP can send. Passing a connection test does not mean a particular message has been sent or delivered. Check the actual account state, sync outcome and sending capability; trigger manual sync if needed.

## Next Steps

- [Unified Inbox](./04-unified-inbox.md) — Browse emails from multiple accounts in one view
- [Reading Email](./05-reading-email.md) — Learn about the single-account email view
