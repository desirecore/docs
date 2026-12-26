---
title: Version History
description: View Super Document's Git file history, compare with the latest commit, and safely load and save an older draft.
keywords: [Version History, Version Management, Revert, Version Comparison, Rollback]
---

# Version History

If you need to find a document's earlier content, Super Document provides version history based on Git file commits. An editing draft, a saved file, a local commit, and remote synchronization are different states; editing or exporting does not always create a version.

## Viewing Document Version History

Open the document and select **Version** from the editor's **More** menu to open the version history panel on the right. In released v10.0.228, this entry appears only when the system detects a configured remote for the file's Git repository. A missing entry does not prove there is no local history or that the document is lost.

You can review:

- **Version list**: Commits in reverse chronological order; scroll down to view earlier records.
- **Version identifier and time**: The first seven characters of the commit hash and the localized timestamp.
- **Commit message**: The recorded description, not an automatically identified conversation turn.
- **Change statistics**: Added and deleted line counts when those data are available.

The list comes from readable Git commits for the current file path. It is not every character edit, and there are no Patch, Turn, and Session levels to switch between. An edit can appear as a version only once a Git commit actually exists; uncommitted drafts, ignored files, or failed commits do not create successful version records. If the panel is empty, check the file, repository configuration, and actual Git history rather than assuming no edits occurred.

## Version Comparison

1. Find the commit you want and select **Compare** on that entry.
2. The dialog shows a Diff between that commit and the latest commit in the list, with both commit identifiers. Review the changes and close the dialog.
3. The latest commit may differ from the current editor draft or uncommitted disk content. Review the document and actual save state separately.

For example, if the conclusion of a client report was rewritten several times, compare an earlier record with the latest commit to identify added and removed text. This entry is not a picker for any two historical versions. To compare two non-latest commits, use Git in a code repository you are authorized to access and confirm the document path is the same.

## Reverting to Historical Versions

Check the current file and target commit before recovering an older draft.

1. If you have unsaved edits, copy the content you need to retain or finish saving first.
2. Find the target record in Version History and select **Restore**. This entry appears only for file resources that support safe restoration; if edits are unsaved, the system asks whether to replace the draft.
3. The system reads the file from the selected commit. If the conversation, document, version state, or editing content changes while reading, the delayed result does not overwrite the current content. A read failure is not a completed restoration.
4. When you see **Historical version loaded. Save to apply it.**, inspect the editor. If you only need one paragraph, edit the draft before saving. Loading historical content itself does not write to disk or create a Git commit.
5. Confirm the draft and select **Save** or press Ctrl/Cmd+S. If another writer modified the file, its version is unverified, or saving is temporarily unavailable, preserve your draft, reopen the latest file, and review the differences rather than overwriting others' changes.

:::warning Recovering an older draft is not creating a new version
Restoring replaces the current editing draft. Verify file save, successful commit, and remote synchronization separately; not all historical content is guaranteed recoverable. Loading a historical version does not undo previously executed review decisions. Per-change review and Git file history are separate mechanisms.
:::

## Version Management Best Practices

:::tip Develop Good Habits
1. **Modify step by step, review step by step**: Don't ask the Agent to change too much at once. Modifications in segments are easier to track and control.
2. **Record satisfactory versions**: Save important milestones and note the actual commit identifiers for later reference. Do not treat an uncommitted draft as a version.
3. **Review before modifying**: Complete one round of review before initiating the next round of modifications to avoid version confusion.
4. **Check before exporting**: Read the finished document, explicitly save and verify the actual file, then check that the export matches your expectations.
:::

## Exporting Documents

When the document is finished, select **Export** from the editor's **More** menu, then check the filename and target format:

| Format | Description |
|---|---|
| **Markdown** | Exports Markdown content from the source file for continued editing |
| **DOCX** | Converts the source file to a Word document; check images, tables, and layout afterward |
| **PDF** | Exports the current active document preview in the desktop editor; availability depends on client support |

Markdown and DOCX read the actual source file and may omit unsaved edits; PDF uses a different path. Verify the save state first, then open the actual exported file and check tables, images, formulas, and pagination. An export is not a Git-history backup, and exporting successfully does not establish that a version was created.

## Next Steps

- [Super Document Overview](./01-overview.md) — Review the core concept of Super Document
- [Agent Management](../06-agents/01-agent-types.md) — Learn how to manage your Agents
