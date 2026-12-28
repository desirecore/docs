---
title: Labels and Folders
description: Learn how to use labels and folders to organize emails, including system labels, custom labels, and global labels.
keywords: [email labels, folders, categories, global labels]
---

# Labels and Folders

Before organizing mail, distinguish folders, which represent a location or classification in the app, from labels, which are additional markers. A label displayed in DesireCore is not necessarily an actual label on the email provider. The label and category interface below follows the established v10.0.228 workflow, with additional guidance for checking IMAP move outcomes in the official v10.0.235 release.

## Folders

Open an individual email account to find six common entries above the email list. The Unified Inbox offers Inbox, Sent, Drafts, and Trash.

| Folder | Purpose |
|-------|---------|
| Inbox | View received email |
| Sent | View records of sent email |
| Drafts | View unsent drafts |
| Trash | View email classified as trash |
| Archive | Archive category in the individual-account view |
| Spam | Spam category in the individual-account view |

These are normalized folder classifications in the app, not a complete mirror of the provider's native folder tree. Gmail uses system labels, Outlook maps provider folders, and IMAP locates actual server folders using names and special-use markers. If a corresponding folder is unavailable or mail has not been fetched successfully, a list can be empty or show an error. An empty list does not mean there is no mail on the server, or that archiving or deletion is complete.

## Label Types

| Label type | Source | Description |
|---------|--------|-------------|
| **Provider labels or categories** | Gmail / Outlook | The app attempts to import a provider list after authorization; the display is a local sync result, not necessarily complete or current |
| **Account labels** | Local DesireCore | Local definitions and email associations bound to a particular account; not automatically remote labels |
| **Global labels** | Local DesireCore | The local service supports global definitions; this does not mean every account has controls to create, apply or filter by combinations of them |

Even if names and colors match exactly, the interface alone does not prove two labels are the same remote object.

## Creating and Managing Labels

### Creating a Label

Open an individual Gmail message, use the label menu in its preview or detail toolbar, and select **Create new label**. The current form takes a name and color and creates a local label for the current account, for example, "To Reply" or "Project A". This form has no control to switch to global scope or set visibility and sort weight.

Outlook uses the create-category entry in its category menu. Providing a name and color attempts to create a category with the Outlook provider. The provider may reject the request; do not treat a temporary client display as evidence of successful remote creation when an error occurs.

### Editing and Deleting Labels

Deletion in the ordinary Gmail label menu targets manageable local label definitions. System labels cannot be deleted through that menu. Deleting a local definition does not delete the message itself, but does not guarantee removal of all old associations from every message or deletion of a similarly named Gmail label. Imported provider labels may not be editable or deletable locally and may reappear after refreshing.

The Outlook category selector offers edit or delete for entries with a valid remote category identifier. These operations request changes to the provider's category object. Before deleting, check that you intend to remove a mailbox-wide category, not merely deselect it from the current message. If the action fails or the local list still contains an old entry, check the provider's actual state rather than repeatedly deleting objects with the same name.

## Applying Labels to Emails

The preview or detail toolbar for an individual message exposes different controls by account type:

- **Gmail**: use the label menu to select or deselect labels one by one. The ordinary label selector writes to DesireCore's local mail record, not Gmail's remote label-modification endpoint. Local markings may be overwritten by provider records during a later fetch.
- **Outlook**: use the category selector to select or deselect provider category names. The app first requests that Outlook modify the message categories, then updates its local record on success. A failed request, lost response, or failed local write requires verification on both sides.
- **IMAP**: ordinary message previews and details do not expose a label or category selector. An IMAP read flag is not a custom label.

If an edition does not bundle the provider and the account is limited to reading its local archive, label and category operations are unavailable. To remove a marker from just one message, deselect it in that message's picker rather than deleting the entire label or category definition.

## Label Sync Mechanism

Ordinary operations do not provide identical bidirectional synchronization across providers:

| Operation | Gmail | Outlook | IMAP |
|------|-------|---------|------|
| Read list | Attempts to import provider labels after authorization | Attempts to import provider categories after authorization | Reads accessible folders, mail, and supported flags |
| Create, edit, delete definitions | General label controls target local definitions; the provider list may be unchanged | Dedicated category controls request provider creation, update, or deletion, then refresh the local list | No ordinary custom-label control |
| Apply to message | Ordinary picker modifies local mail records only; a new fetch may overwrite the record | Category picker calls the provider, then updates the local record | No ordinary label picker |
| Color and name | Local colors and imported mappings; no guarantee of an exact remote match | Provider preset color mapping; arbitrary colors or rename requests may be rejected | No label interface |
| When to verify | Check the actual Gmail list and message when remote consistency matters | Check the actual Outlook category and message | Check the provider's actual folder and read status |

### Triggering Manual Sync

1. Open the relevant mailbox from Accounts Home and select the appropriate folder.
2. Use **Sync** in the mail view and wait for the sync or error message. Follow any load-more prompts to fetch older mail.
3. Reopen the message and label or category picker, and compare the result with the email provider.

Ordinary mail sync fetches mail and states; it does not guarantee a complete refresh of label or category definitions. Gmail label lists and Outlook category lists have separate sync paths. Success of ordinary mail sync is not evidence that label-list sync completed. See [Sync and Offline](./09-sync-offline.md).

### Gmail Labels

After successful authorization, the app attempts to fetch and import Gmail's label list. This step may fail independently. Imported definitions display names and order; a slash in a name (for example, `Work/ProjectA`) does not establish an expandable hierarchy in the app. The sync implementation adds or updates the labels returned and does not guarantee removal of old items absent from the provider list.

The ordinary Gmail label menu uses local label operations. Even though Gmail supports remote label modification, DesireCore's local display is not evidence that Gmail received the change. If you need consistent remote labels or associations, check and manage them in Gmail's own interface; another mail sync does not substitute for remote confirmation.

### Outlook Categories

The Outlook category picker uses dedicated provider endpoints. Selecting a category attempts to update the message's remote categories; creating, editing, and deleting categories affect provider category definitions. The provider may constrain names, preset colors, and permissions. Request success does not mean all local associations have immediately refreshed.

Current category-list synchronization adds or updates returned categories but does not guarantee removal of old entries absent from the remote list. If an old item remains after deletion, check whether it still exists in Outlook. A stale local cache is different from a failed provider deletion.

### IMAP Accounts

The app displays mail based on accessible IMAP folders and supported flags, with read and unread actions. This version's ordinary interface has no entry for creating or applying custom or global labels to IMAP messages. Do not treat read state, stars, and custom flags as interchangeable.

In the official v10.0.235 release, marking an IMAP message as spam or removing its spam status attempts to move that message to the server's spam folder or Inbox. When marking a message as spam, the app rejects the request if the corresponding spam folder cannot be found; it also rejects a move if the server cannot safely move only the selected message. If the move is not confirmed, do not assume the failure rolled everything back: a copy may already exist in the destination while the original remains in place. Sync and check both actual folders before deciding what to do next, rather than immediately repeating the action.

Even after the server confirms a move, the destination message may not have been fetched yet. Its disappearance from the original list does not establish that you have verified the destination. Open and sync the relevant destination folder; if necessary, check the actual location in the provider's own mail interface.

:::tip Using local labels
Global labels are a scope for local label definitions. They do not automatically create labels with every provider or establish that a label was applied across accounts. When using consistent business categories across providers, check each mailbox's actual capabilities and results separately.
:::

## Filtering Emails by Label

This version's mail list has no separate left-side label tree or Ctrl/Cmd multi-label filter. In an individual account, select a folder, enter a keyword, or use advanced filters for sender, date, attachments, and unread status. These filters operate on fetched or synced mail, not an exhaustive server search. The Unified Inbox offers folder and provider filters.

To view the complete remote set for a provider label, use that provider's own mail interface. Local label associations in DesireCore may not cover all historical mail either.

## Next Steps

- [Mail Rules](./08-rules.md) — Understand automatic conditions, label actions, and actual execution boundaries
- [Sync and Offline](./09-sync-offline.md) — Check remote fetching, local cache, and operation outcomes
