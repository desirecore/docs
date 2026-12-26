---
title: Composing and Replying
description: Learn how to compose new emails, reply, and forward in DesireCore, plus draft auto-save and signature management.
keywords: [send email, reply, forward, draft, attachments, signature]
---

# Composing and Replying

With a connected, send-capable mailbox and the mail feature enabled, you can write and send directly in DesireCore. The following describes the released v10.0.228 desktop behavior. Before sending, confirm the sending account, recipients, subject, body and attachment contents. Saving a draft is not sending. If an agent helps prepare or send email, a draft does not itself grant send authorization; review the actual send request under the applicable permissions and approval settings.

## Composing a New Email

In a single-account mail view, click **Compose**. In the unified inbox, Compose uses the only non-archive account or asks you to choose when there are several. This selection does not verify sending authorization. Check the displayed From account before entering content. Read-only archives do not provide a sending entry point.

The image below is the original older Chinese compose-window screenshot, retained for reference; it is not a new v10.0.228 application capture, and field positions or displayed state may differ.

![Compose dialog](/img/user-guide/email/compose-dialog.png)

### Recipient Input

- Confirm recipients with Enter, Tab or a comma; paste multiple addresses separated by commas, semicolons or line breaks. Contact suggestions can help you select a known address.
- The dialog requires a To recipient and a subject; its basic To validation checks for `@`. It does not prove an address is correct or deliverable. Review every To and Cc recipient before sending.
- Cc has its own input field. The current compose dialog does not expose a Bcc field.

### Rich Text Editor

The email body uses a WYSIWYG rich-text editor with support for:

- Text formatting: bold, italic, underline and strikethrough
- Ordered and unordered lists, text alignment, links and quotations
- Inline code via the toolbar

The editor produces HTML. The current compose editor has no dedicated inline-image insertion feature; do not rely on pasted images surviving as an email body image. Add image files as attachments and verify them in the attachment list instead.

### Adding Attachments

Click **Add Attachment** to select local files; multiple files are supported. The file picker filters for images, PDF, common Word/Excel/PPT formats, TXT, ZIP and RAR files. Added attachments show file name and size; individual attachments can be removed.

:::info Attachment Size Limit
The desktop file picker accepts each selected file up to 10 MiB (10 × 1,024 × 1,024 bytes). Larger selected files are skipped with a warning. This is not a total-message limit or a guarantee that the provider accepts the message; encoded attachments, the body and provider limits still matter. The mail service's 256 MiB HTTP request-body ceiling is also not a mailbox sending quota.

Outlook draft attachment uploads in this release use a separate per-file ceiling of 3 MiB. An oversized or failed draft attachment may be skipped while the draft body is saved; the local attachment remains. A Synced to server indication may therefore coexist with an attachment warning. Check the warning and actual attachment list before relying on the draft from another device.
:::

## Replying to Email

Two reply methods are available:

### Quick Reply

Reply directly at the bottom of the email preview panel without opening the full compose dialog. Toggle between:

- **Reply** — Use Reply-To if present; otherwise normally use From. When replying to your own sent message with no Reply-To, use its original recipients.
- **Reply All** — Add original To and Cc recipients using case-insensitive deduplication, normally excluding the current account. If excluding the account would leave To empty, the primary recipients are retained.

The preview toolbar's Reply and Reply All open this inline editor. Check the displayed recipients, but note the service calculates them from the retrieved source message before sending. Quick Reply keeps its editing text in the current UI, not a persistent draft; Ctrl+S or Cmd+S only shows a reminder and does not send. Cancel clears the editing text; it cannot recall an in-flight send.

### Full Reply

The full composer's context actions support Reply, but a separate user-facing entry has not been verified. The ordinary preview-toolbar buttons do not open it; use the inline reply for those entries. When a full reply composer is opened:

- The composer attempts to retrieve the complete source message and prefill its reply fields. If the To field was not edited, the send service computes recipients from the original message rather than overriding Reply-To with an old cached sender.
- A `Re:` prefix is added only if the subject has no recognized reply prefix. The service derives `In-Reply-To` and `References` from the original message ID; missing IDs are not invented.
- The source quotation appears in a separate read-only preview that can be removed or restored. Review what is included before sending.

## Forwarding Email

Click **Forward** in the toolbar to open the compose dialog. When forwarding:

- The subject gets a `Fwd:` prefix if it does not already have a recognized forwarding prefix.
- The source content is included as a separate removable quotation; the original attachments are not forwarded automatically. Add any needed attachments yourself.
- The recipient is entered manually. Review the quoted content and files for information that should not leave the original audience.

## Draft Management

### Auto-Save

The full composer records the current edit whenever content changes; new-email editing maintains an immediate local recovery slot. For a nonempty full draft, server autosave is debounced until editing stops for 2 seconds, or 10 seconds when attachments are present. It waits for attachment restoration and avoids resaving unchanged confirmed content. Save Draft or Ctrl+S/Cmd+S requests a save without waiting for that delay.

Check the status in the compose header: Saved and Synced to server are not the same. If server saving is unconfirmed, check the server draft before creating another copy; if restoration reports missing attachments, retry, add the files again, or explicitly remove them before server-save or send.

### Closing the Window

When closing an unsent full compose window:

- Empty or already-confirmed content can close directly. Unconfirmed content, missing attachments or an unknown server-save result opens the Save draft? prompt.
- **Save draft** — attempts to save and sync the current content; it closes only after the relevant result is accepted. A failed or incomplete save may keep the editor open, so read the warning.
- **Discard** — attempts to remove the corresponding draft and its server copy when known. This is not recall of a sent message. If cleanup fails, keep the warning and verify what remains.

### Viewing Drafts

Open the account's Drafts folder to check drafts visible to that account. A local recovery draft is not necessarily listed on the server. Reopening new-email compose in the same account may restore its unsent recovery content; full compose also supports restoring a specified draft ID, but an edit-on-click entry for every draft in the current three-column view has not been verified. Do not assume that clicking a draft or seeing its subject restores all content and attachments.

### Draft Sync

Gmail, Outlook and IMAP have provider-specific draft save/update paths when the account is available. A saved local draft is not proof that server saving succeeded or that cross-device recovery is complete:

| Account type | Draft storage | Notes |
|-------------|---------------|-------|
| Gmail | Gmail server | After server confirmation, check the corresponding Gmail draft |
| Outlook | Outlook server | The server draft may be missing skipped attachments; verify warnings and actual contents |
| IMAP | Server Drafts folder | Requires a usable server Drafts folder; if the save result is unknown or old-draft cleanup fails, verify the server first |

## Signature Management

The bottom of the compose window provides signature selection:

- Choose a saved signature, the default, or No signature. Full compose adds it after the written body but before the source quotation at send time; the saved draft body does not include that signature.
- Click **Manage Signature** to create or modify signatures. They are stored locally in this interface and use HTML; do not assume they sync to another device.
- Quick Reply may insert the default signature into the visible editing body. Check the selected signature before sending.

## Send Status

Feedback after sending:

- **Sending** — the request has been submitted and is awaiting a result; it is not a send receipt.
- **Success / Email sent** — the send interface confirmed success, then the composer attempts to clean up the relevant draft and refresh its view. Service acceptance is not proof that the recipient received or read the email.
- **Sent but cleanup or Sent-folder copy failed** — for example, IMAP can report `sent_copy_failed` after SMTP accepts the message. The message is already reported sent; the missing Sent copy or draft cleanup warning is not a send failure. Do not send again merely to fix the warning.
- **Failure or unconfirmed result** — the editor keeps the content where possible and shows an error. A lost connection or timeout does not prove the server did not send it; check the mailbox provider and Sent folder before deciding whether to retry, to avoid duplicates.

:::tip Offline Sending
Sending email is not supported by the offline replay queue. Save a draft when offline; once connected, verify its contents, attachments and recipients, then explicitly send if appropriate. If an earlier result is uncertain, first verify it. See [Sync and Offline](./09-sync-offline.md).
:::

## Next Steps

- [Labels and Folders](./07-labels-folders.md) — Learn how to organize emails with labels
- [Mail Rules](./08-rules.md) — Set up automated rules for email processing
