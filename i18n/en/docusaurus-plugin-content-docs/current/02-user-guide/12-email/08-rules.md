---
title: Mail Rules
description: Understand mail rule matching, supported actions, and execution boundaries in DesireCore.
keywords: [mail rules, auto-classify, filters, automation]
---

# Mail Rules

Mail rules can help you sort incoming email without reviewing each message. This guide uses the verified v10.0.228 feature/API layer as its baseline and identifies v10.0.233 changes where applicable; it is not a UI walkthrough. Not every action in the rule definition is implemented; this guide has not verified a dedicated rule editor or manual-execution entry point in the v10.0.233 desktop mail UI. Use an available, authorized entry point in the current instance; do not edit local files or call internal service endpoints to work around missing UI.

## How Rules Work

![Rule execution flow](/img/user-guide/email/rule-flow-en.svg)

The diagram illustrates matching and stopping, not delivery or action completion. Enabled rules for the account are checked when background polling identifies a new message. Gmail and IMAP initially establish cursors; Outlook's initial sync establishes a local baseline. These baseline messages do not trigger the rules. Ordinary Outlook updates to known messages and IMAP messages moved into INBOX by the application's own not-spam operation are not new arrivals for this purpose.

The rule queue submits work in sequence; this does not mean that background agent runs finish in sequence. Closing the mail feature drops queued rules that have not started; previously submitted requests are not guaranteed to be cancelled, and already-known messages are not automatically replayed when mail is enabled again.

## Creating Rules

### Setting Conditions

A rule has a name, at least one condition, and at least one action. In v10.0.233, both creating and updating rules validate the supplied fields. A blank name, empty condition list, or empty action list is rejected before writing, so it does not overwrite the existing rule. Omitted fields remain unchanged when updating part of a rule. The rule service supports global rules and rules scoped to a provider and mailbox account. New rules default to enabled: first confirm the account, conditions and intended actions before enabling a real rule. A condition has three parts:

| Component | Description | Example |
|-----------|-------------|---------|
| **Field** | Which part of the email to match | Sender, recipient, subject, body, has attachments |
| **Operator** | How to match | Contains, does not contain, equals, does not equal, starts with, ends with, regex; attachment presence uses true or false |
| **Value** | Content to match | `newsletter@example.com`, `[Notification]` |

Text matching is case-insensitive. Sender and recipient are matched as display names plus addresses, not a guaranteed bare address; body matching uses stored body content or the available snippet. For this reason an exact address alone may not match, and a matched sender string does not prove sender identity. Malformed regular expressions do not match.

Multiple conditions can be combined with a logic operator:

- **All match (AND)** — Rule triggers only when all conditions are met
- **Any match (OR)** — Rule triggers when any single condition is met

### Setting Actions

A rule may contain multiple actions. The following table distinguishes actual backend behavior from reserved action types; it is not a list of buttons guaranteed to appear in the current UI.

| Action | Description |
|--------|-------------|
| **Add label** | Update label associations on the local copy |
| **Remove label** | Remove label associations on the local copy |
| **Move to folder** | Reserved; currently logs only and does not move the message |
| **Mark read** | Update the local read status |
| **Mark unread** | Update the local read status |
| **Star** | Reserved; currently logs only and does not add a star |
| **Archive** | Reserved; currently logs only and does not archive |
| **Forward** | Reserved; currently logs only and does not forward |
| **Delete** | Removes the local message copy and index entry; not a move to the server's Trash |
| **Auto reply** (`auto_reply`) | Send a configured fixed reply to the original From address; not an AI-generated reply |
| **Agent handling** (`agent_handle`) | Submit an email-handling request to the designated agent on the bound Agent Service connection |

Label and read-state rule actions operate on local storage; do not assume the provider's mailbox state has changed. A rule's `delete` action does not delete the server-side message. Outlook can treat that message as new on a subsequent sync because the local index no longer knows it; avoid combining local deletion with automatic reply or agent handling.

**Automatic reply and agent handling need special care.** Enable only after explicitly authorizing the intended account, recipient scope, and fixed reply or handling instructions. A fixed-text reply initiates a real outbound send request, not a test; this does not guarantee the reply was sent or delivered. Messages without a sender or sent from the same account are skipped. It goes only to the original From address, not Reply-To or all original recipients.

Agent handling passes sender, subject, a preview of up to 500 UTF-16 code units and other message context. A rule is bound to its Agent Service connection; a disabled mail feature or mismatched connection fails closed. It tries the `mail.received` webhook first. A missing declaration is not silently bypassed; only a 404 for an existing agent can use the query fallback. A successful request is acceptance, not proof that the agent ran, completed, or sent a reply. Inspect the agent's execution results separately.

## Rule Examples

### Auto-Classify Subscription Emails

> **Condition**: Sender contains `newsletter` OR `noreply`
>
> **Action**: Add label "Subscriptions", mark as read

### Highlight VIP Client Emails

> **Condition**: Sender text ends with `vip@client.example` (illustrative address; only matches text, not identity)
>
> **Action**: Add label "VIP Client"

### Filter Notification Emails

> **Condition**: Subject starts with `[Notification]` **AND** Sender contains `system`
>
> **Action**: Add label "Notifications", mark as read

## Managing Rules

### Rule Priority

The service combines global and matching account rules, then sorts them by numeric `priority` ascending (smaller numbers run first). Disabled rules and rules outside the current account are skipped. Verify the actual order rather than assuming a rule has run because it appears in a list.

### Stop on Match

Each rule has a `stopOnMatch` option:

- **Enabled** — After this rule matches and its actions have been attempted, no further rules are checked, even if an action failed
- **Disabled** — Even after matching, subsequent rules are still checked

:::tip When to Use "Stop on Match"
For overlapping conditions, put the more specific rule first and enable Stop on Match only if you intend to skip subsequent matching. It does not roll back previous actions, and an empty condition list does not act as a catch-all.
:::

### Manual Rule Execution

The service has two distinct operations for an existing stored message:

- **Test a rule** (`testRule`): inspect matching conditions and proposed actions without executing them. In v10.0.233, testing and execution share the same field reading and condition matching logic, including regex, and the test reports details for every condition. Testing only checks the conditions against that message; it does not establish that the rule is enabled, applies to the account, or that its actions will succeed.
- **Execute rules** (`executeRules`): evaluate and attempt all applicable enabled rules for the specified message, not just the single rule you inspected. It may send real replies or trigger agent work again. It is not an automatic historical-mail sweep or a dry run.

The result's matched-action count can include reserved actions that did nothing; check the actual output or changed state. Synchronous action and submission errors can produce a failure toast while the mail panel is open. Later background agent failures are not covered by that toast, so no alert is not proof of success. Before any historical execution, review all enabled rules and start with a non-destructive test on a controlled message.

## Next Steps

- [Sync and Offline](./09-sync-offline.md) — Learn about email sync and offline operations
- [Labels and Folders](./07-labels-folders.md) — Understand the label system for use with rules
