---
title: Diff Visualization
description: Use Super Document's document review to inspect changes, read diff colors, and locate their source.
keywords: [Diff View, Modification Comparison, Visualization, Change Tracking]
---

# Diff Visualization

Super Document's Diff view helps you understand what changed in a particular document operation, such as a revised contract amount or deadline.

:::info Applicable version
This guide describes released v10.0.228. The document editor and the independent document review workbench are separate. In-place review interactions from older versions may no longer apply.
:::

## What is Diff View

After an Agent modifies a document, its change record and before/after differences may be retained. File content may already have been written; it does not necessarily wait for your confirmation. Select **View review** at the top of the Super Document editor to open the **Document review** workbench.

You can:

- Verify the target document path and select an actual record from **Change history**.
- If a diff is available, inspect the added and removed lines and context; if no line-level diff is available, open the file to inspect its current content.
- Select **Confirm this change** when you need to mark it reviewed. That records review status; it does not reapply or modify the file.
- If you need to undo the actual modification and **Revert in the source turn** is available, go to the source turn to handle it. This is not accepting or rejecting unwritten patches directly in the document editor. Verify the actual file after returning to it.

:::info While the Agent is writing
Viewing a historical record does not establish that the current modification has finished. Wait for writing to finish and check the source record before using available revert operations. If the Agent cannot be confirmed stopped, a revert request does not mean the file was reverted.
:::

## Color Coding Meanings

An available line-level diff typically shows old and new lines and locating context:

| Change Type | Color | Marking Method | Meaning |
|---|---|---|---|
| **Deletion** | Red | `-` prefix and red highlighting | Old content removed in the record |
| **Addition** | Green | `+` prefix and green highlighting | New content added in the record |
| **Replacement** | Red + green | Old line removed, new line added; text may be further highlighted | Compare before/after to understand the replacement |
| **Context** | Normal text color | Line numbers, no addition/removal prefix | Locate adjacent unchanged text |

:::tip Quick Reading Tips
Red means old and green means new. Both colors appearing together do not automatically prove a replacement. Moving content may appear as a deletion and addition at different positions, not a separate blue arrow. Check line numbers, context, and the actual document.
:::

## How to read differences {#three-view-modes}

In released v10.0.228, document review uses an independent line-level diff view, not three editor modes called Inline, Side by Side, and Unified. The headings below retain familiar reading concepts to explain how to read the diff.

### Text highlighting {#inline-mode}

For a small edit, compare the red old line and green new line. Illustrative example (not a screenshot of the actual interface):

```diff
- The implementation cycle is three months, requiring a team of 5.
+ The implementation cycle is six months, requiring a team of 8.
```

Word-level changes in similar lines may be highlighted further to help locate amounts, numbers, and wording.

### Comparing context {#side-by-side-mode}

When a paragraph is rewritten, compare old and new lines using their line numbers and expand relevant difference blocks. Document review uses the same line-level view; long lines can scroll horizontally within the diff area. Do not assume PC defaults to a side-by-side mode or mobile defaults to inline.

### Read the document and diff separately {#unified-mode}

The diff shows the recorded modification, not necessarily the document's final state. Use **Return to document** to inspect the complete text, and use Version History to compare committed versions. Document editing, diff review, and export previews are separate entry points.

## Navigating in Diff

When a document has multiple changes, use the actual visible controls:

| Action | Description |
|---|---|
| **Change history** | Select a recorded change and check its summary and time |
| Expand collapsed differences | The first three difference blocks initially expand; a larger diff may be collapsed as a whole |
| Show more lines | A longer block initially shows up to 50 lines; expand it as needed |
| **Return to document** | Return to the actual document to verify its content |

In official v10.0.235, a chat tool result can also display recognizable file differences, separately from the document review workbench described above. After expanding the corresponding tool result, if there is only one diff block, click the file-name and arrow row with its counts to expand or collapse it; no separate block heading needs to be opened. With several blocks, you can still expand them individually. Long content wraps in chat, and headings and line counts adapt to narrow widths. Added and removed lines retain green/red backgrounds and `+` / `-` markers, while the text uses the current theme's normal text color. Do not identify additions or deletions from text color alone.

A chat diff with more than 500 lines is collapsed as a whole by default. Once expanded, a multi-block diff initially shows the contents of its first three blocks, and a long block initially shows its first 50 lines; use the show-more-lines action to continue reading. A tool result that still has only a summary or an unrecognized diff may be displayed as plain text, which does not establish that no file changed. Expanding or collapsing only changes the reading display; it does not confirm a document review or modify a file. To check the current document content, open the corresponding file or document review workbench.

:::info Change Count
The pending-review count at the top of the document editor comes from unconfirmed document change records. Addition and deletion counts in the diff refer to the specific differences. They are not the same measures of approved or executed progress.
:::

## Reason for Change

A change record may include a summary. It does not guarantee a separate reason icon or sufficient evidence for every difference. For important changes, ask the Agent for the following details and verify them against the original sources:

| Element | Meaning | Example |
|---|---|---|
| **Purpose** | Why the change was made | "Make expression more formal, following business document standards" |
| **Basis** | What the decision was based on | "Reference user preference: formal tone" |
| **Scope** | What was modified | "Only affects second paragraph, doesn't change overall structure" |

A summary alone does not prove the rationale is correct or all changes have been reviewed. If the source record is incomplete, inspect the available evidence but do not confuse confirming a review with executing a revert.

## Next Steps

- [Review Changes](./04-review-changes.md) — Learn about review records and actual revert
- [Version History](./05-version-history.md) — Learn how to manage document versions
