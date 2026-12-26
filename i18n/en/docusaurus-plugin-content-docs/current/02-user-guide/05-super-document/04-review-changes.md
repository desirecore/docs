---
title: Review Changes
description: Learn how to confirm individual Super Document review records and safely revert file changes from their source turn.
keywords: [Review, Confirm Change, Revert Changes, Item-by-item Review]
---

# Review Changes

After the Agent uses a write or edit tool, the file may already have changed. Review is not the step that first applies a proposal. It lets you inspect existing changes, record that you have reviewed them, and decide whether to revert them or request another revision.

## Open the Review Panel

1. Find **View review** above Super Document. When there are unconfirmed document changes, the status shows their count.
2. Open **Document review** in the workspace, check the file name, and choose an item from **Change history**.
3. Inspect its summary (if available) and diff. If no line-level diff is available, return to the document and check its actual content.

| Where | What you can do |
|---|---|
| Document review | View the document's change history and confirm the selected change |
| Review in the source turn | Inspect the turn's file changes and actually revert them when supported |

The count in the document refers to unconfirmed records, not paragraphs waiting to be written to the file. Previous review decisions remain records; opening them does not automatically rewrite the file.

## Confirm or Revert a Change {#acceptreject-single-changes}

Check both the diff and the actual document before confirming a record, reverting file changes, or requesting another revision.

### Confirm this change {#accept}

Click **Confirm this change** to mark the review record **Confirmed**. This records the review time only. It does not apply unwritten content to the file or save the document again. If the button is unavailable, check whether that change is still being committed or whether the current review context is valid.

### Revert file changes {#reject}

If you do not want to keep the change, click **Revert in the source turn**. This entry requires a complete source record. Actual revert access is available only when the source can be tied to the conversation, Agent, run, file resource, and tool call.

1. In the source-turn review, check the target file and its changes from that turn. When a diff model is available, switch between **Inline** and **Split** (side by side).
2. Choose **Revert line**, **Revert hunk**, or **Revert file** as needed. The last option requires confirmation; reverting all content of a file created in this turn may delete that file.
3. Check the result and return to the document to verify its actual content. If the file was reverted but the open document has changed, review it again.

Actual reverts require confirmation that the run has stopped and that the target content can be safely reverted. Files without usable line-level diffs, deleted files, and other records that cannot be precisely reverted cannot be restored through this entry. If the file has changed since review and a conflict occurs, its current content is preserved. Do not interpret a conflict as a successful revert.

### Request Further Changes

If the direction is right but the wording needs adjustment, identify the passage and describe what to change in the conversation. You can also edit the document directly. Unconfirmed historical review records alone do not block ordinary saving; see below for the actual save restrictions.

## Batch Operations

To revert multiple files, first open the review for the relevant source turn and check its scope. Do not combine every historical change to this document into one action.

| Action | Result |
|---|---|
| **Confirm this change** | Confirm only the selected document review record |
| **Revert file** | After confirmation, attempt to revert this file's eligible changes from the turn |
| **Revert all files** | After confirmation, attempt to revert all eligible files from the turn without rewinding or deleting the conversation |

Batch revert does not guarantee complete success. Check the reported results, including **Reverted**, **already reverted**, **conflicts**, and **unsupported**. Deal with conflicting or unsupported files separately.

## Give Revision Feedback

In the same conversation, identify the passage and the change you need, for example: “The second paragraph is too formal; keep the original tone.” The Agent can use this instruction for its next revision. Review newly recorded changes afterwards; requesting a change does not mean it has been written.

## Keyboard Navigation

Use standard keyboard controls for buttons in the review workspace. While editing the document, keys still perform ordinary editing. Leaving or closing a review surface is not the same as reverting a file.

## Keyboard controls

| Key | Action |
|---|---|
| Tab | Move focus to the next focusable control |
| Enter or Space | Activate the focused, enabled button |
| Enter / Backspace in the document | Insert a line break / delete the character before the cursor |

## Save or Continue Editing

1. Return to the document and check the actual content you want to keep.
2. If you have edited it manually, use the editor's save action or `Cmd/Ctrl + S` to save.
3. To continue revising, give another instruction in the same conversation or edit the document directly.

Ordinary saving may be unavailable while the Agent is streaming, a save or review write is being committed, or the current file version cannot be verified. Wait for the relevant operation to finish and check the latest file. If a version conflict is reported, keep your draft, compare and merge the content before saving, rather than overwriting it blindly.

To revisit earlier content, see [Version History](./05-version-history.md).

## Next Steps

- [Version History](./05-version-history.md) — Learn how to view and manage document version history
- [Collaborative Writing](./02-collaborative-writing.md) — Review the complete collaboration workflow
