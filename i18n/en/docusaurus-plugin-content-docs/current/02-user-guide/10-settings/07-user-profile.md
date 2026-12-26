---
title: User Profile
description: Find account settings and distinguish Guest Mode, account names, and the local profile.
keywords: [user, profile, avatar, name, personal information, settings, email binding, account merge, invoices]
---

# User Profile

In DesireCore, account details manage your display name and online account, while the local user profile records stable objective facts, separately from personal preferences and Agent memories. Check your sign-in state first, then choose the information you want to manage.

## Find Account and Profile Settings

1. Open **Settings → Account**. The avatar at the top left also opens account settings.
2. Check the sign-in state first. **Guest Mode / You’re not logged in** shows only **Log in / Register**, without a name or avatar editor.
3. Click **Log in / Register** when you need account settings. To continue without signing in, press `Esc` to close the login window and return to local features.

![English Account settings in Guest Mode, with a login entry and no name editor](/img/user-guide/settings/user-profile/profile-guest-en.png)

Guests can read local conversations without registering. The sections below explain how account details, subscriptions, credits, and local profiles differ.

## Name and Avatar After Signing In

In **Settings → Account**, find **Name** in the profile area and click **Edit name**. Enter a new name and click **Save**, or **Cancel** to discard the edit. A name must not be empty and can contain up to 20 characters. Saving an online account name requires a connection. If an error appears, keep the page open, check connectivity, and retry; text in the input is not proof that it was saved.

Avatar uploads are unavailable in Account settings. When connected to an administrator-managed deployment, the Account page may offer a separate local display name; changing it saves the new name locally without changing the server-side account details. Account name, displayed avatar, local display name, and the Agent-facing user profile below are separate pieces of information. Check them separately.

## User Profile and Agent Memory {#user-profile-and-agent-memory}

Your display name in Settings is not the same as the long-term profile that Agents use in conversations. Changing an account name or local display name does not mean the long-term profile has been updated.

### profile.md: Your Digital Profile {#profilemd-your-digital-profile}

The user profile is stored at `users/<your-ID>/profile.md` under the data root of the DesireCore instance that is actually running. That root depends on edition and deployment configuration; it is not always `~/.desirecore`. The profile is intended for stable objective facts, for example:

- Name and identity
- Occupation and professional field

A conversation may refer to this profile when it has the current user identity and the relevant user context is allowed to load. Communication habits, personal preferences, working agreements and project context should be stored within their appropriate scopes rather than all being written into the profile.

### How the Profile Is Formed {#how-the-profile-is-formed}

1. Tell the Agent directly, for example: "Please remember that I am a backend developer, and save only that occupation in my user profile." If this information is for the current conversation only, explicitly ask not to save it.
2. Check whether a memory write was actually completed. When writing is permitted, the Agent should report the actual write result and the target file; a reply such as "I'll remember," a suggestion to save, or an approval request is not evidence of a completed write.
3. If the profile is inaccurate later, specify the information to correct or remove. Where authorized, inspect the target file and the actual change result. Whether a later conversation refers to the corrected information still depends on what that conversation actually loads and how it responds.

:::info
The profile file resides in its own instance's data directory. That does not mean its content can never leave the device during inference: selected context may be sent to the chosen model. Deleting one profile file does not reset an Agent to its initial state; conversation history, other preferences and memories may remain and must be checked separately.
:::

### How It Differs from Private Agent Memory {#how-it-differs-from-private-agent-memory}

| Item | User profile (profile.md) | Private Agent memory (memory/) |
|---|---|---|
| Contents | Stable objective facts | Experience, preferences and agreements from working with this Agent |
| Scope | Belongs to the current user; context inclusion depends on conversation identity, loading conditions and authorization | Scoped to this user and this Agent; not shared memory for all Agents |
| Example | "The user is a Python developer" | "The user prefers code before explanations" |
| Storage | `users/<ID>/profile.md` | `users/<ID>/agents/<agentID>/memory/` |

All paths above are relative to the current instance's data root. Agents may also have separate general experience (`agents/<agentID>/memory/`), as well as history or summaries maintained by the conversation system. These are not the user profile and are not removed simply by clearing the profile.

## Guest Mode and Login

You can use local conversations, agents, and files without signing in. Signing in also enables subscriptions, credits, and selected online services.

| Sign-in status | Available features |
|---|---|
| Guest mode | Local conversations, agents, and files; no account required |
| Signed in | Account profile, official cloud compute, subscriptions, credits, and selected online services |

## Sign Up and Sign In

For an ordinary official cloud account, click **Log in / Register**, then use the verification-code, password, or email entry offered in the window. An administrator-managed deployment may provide administrator-created accounts and a login-only entry; use the sign-in methods supported by that deployment. Phone verification explains that an unregistered number creates an account after verification. To remain a guest, close the window without sending a code. Use the displayed entries for email registration, password recovery, and other available methods.

After signing in, DesireCore can sync account resources such as:

- official cloud model provider
- credit balance and expiring credits
- subscription status
- available partner models

## Bind an Email or Merge Accounts

After signing in, bind or change your email:

1. Open **Settings → Account** and find the email row. Choose the binding or change action offered for its current state.
2. Enter the new email and complete the verification shown in the interface.
3. After binding, you can sign in with that email and your password.

### If the email belongs to another account

The interface guides you through merging accounts. Confirm that both accounts belong to you, choose which one to keep, and complete verification.

Check these details before merging:

- The other account will be permanently closed. A merge cannot be undone.
- Its balance, orders, and usage records will move to the retained account.
- Whether sign-in methods move depends on the options in the merge interface.

## Request an Invoice

After signing in, open **Invoices** in the billing and invoices area of **Settings → Account**:

1. Select eligible paid orders for the current account. Submit a single or batch request; each invoice corresponds to one order.
2. Select or create a personal or company invoice title.
3. Choose a general or eligible special VAT invoice and enter the delivery email. Remarks are optional.
4. Submit the request, then check its status and details under **Requests**.

| What you want to do | How it works |
|---|---|
| Manage invoice titles | Create, edit, delete, or set a default title |
| Request a special VAT invoice | Use a company title and complete the required company details |
| Cancel a request | Available only when the request's status allows cancellation |
| Receive the invoice again | Submit a **Resend** request; delivery is not immediate |

Requests are usually processed within 1–2 business days. Once issued, the tax bureau emails the PDF, OFD, or XML file to the delivery address. Check your spam folder if it has not arrived.

## Common Problems

- **No name editor**: check whether you are still in Guest Mode. The guest page does not show that form.
- **Online login content will not load**: check connectivity or the server connection settings in the login window. You can close it and return to local features.
- **Agents use a different name**: the account name, local profile, and an Agent’s private memory are separate. Changing a name does not rewrite existing conversations.

## Sign Out

Signing out clears the local cloud-provider session state so expired tokens are not reused. It does not delete your local conversations, agents, files, or custom API keys.

:::info Local-first
Login only affects account, subscription, and cloud compute capabilities. Your core data remains stored on your local device.
:::
