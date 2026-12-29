---
title: Viewing and Managing Memory
description: Find active records in Working Memory, inspect original files and organization results, and safely correct or forget memories.
keywords: [memory management, view memory, edit memory, delete memory, memory search]
---

# Viewing and Managing Memory

To see what the agent has saved, open Working Memory, select the right scope, and check active records and original files. A saved memory is not proof that every conversation will use it.

## Accessing Memory Management

1. In the conversation's Agent Profile panel, open **Working Memory**.
2. Select **Shared** or **Private**.
3. Check current records; switch to **Files** to inspect original files.

Shared memory is knowledge this agent shares across its users. It does not mean all agents in a team share one copy of that knowledge. Private memory is personal memory saved between you and this agent. Switching scope does not move files.

In formal v10.0.235, the numbers beside Shared and Private at the top of Working Memory count the source files retrieved for each scope, not active memory records; one file can contain several records. The numbers beside status tabs count records in that status, not keyword-filtered search matches. An empty search with a nonzero count does not establish that memories were deleted. The organization history and settings controls at the top apply to the selected scope; switching scope returns to its memory list.

## Viewing Memory Content

Expand a record to view its content, file path and, when present, effective start and end dates. Other views can show statuses such as Merged, Expired or Upcoming. When a corresponding file exists, choose **Open file** in the main window to inspect it in Resource Manager.

The Files list can include merged and inactive content. A file remaining does not mean its contents are active now, and active status does not prove that a particular request used it.

In a detached conversation window there is no Resource Manager. Selecting a source file opens Source preview in the current window as read-only plain text; it is not an editor and does not render Markdown or HTML from the source. If the preview says “Could not read the source file”, choose Refresh there to retry or close it to return to the previous list. If the source file list loads but memory status does not, you can still inspect the loaded source files within the current scope. That does not establish memory validity or organization status; use Refresh to check again.

:::tip Trace to Source
When an organization suggestion has sources, inspect them and check the original files and actual conversation evidence. Do not assume each record has an importance score, creation date or a link to its source conversation.
:::

## Searching Memory

Select Shared or Private, choose a status, then enter keywords.

### Natural Language Search

In **Search memories or files**, enter words actually present, such as `report format`, `Alpha` or `technical solution`. The Working Memory panel matches text and file paths in the current scope and selected list; Files matches file summaries and paths. Matching is case-insensitive, not semantic search across all memories or guaranteed confidence ranking.

If nothing matches, try a shorter term and check the scope, status or Files. No match does not prove the information is absent everywhere.

Shared and Private retain their own search terms, filters, and selected historical dates. Switching scope does not carry the private search term into the shared list. Returning from Resource Manager to the same agent's Working Memory attempts to restore the previous scope, filters, date, and reading position. This is reading state for the current panel, not evidence that memory files changed or a promise to save search history permanently. If the underlying files have changed, use Refresh to load the latest information.

### Filtering by Type

Working Memory filters by memory status. This panel does not offer filtering the list by type or importance score. Some memory files or cards can include type metadata such as these examples; the types help explain content rather than acting as panel filters.

| Type | Meaning | Example |
|------|---------|---------|
| `fact` | Fact | Company uses React |
| `preference` | Preference | Reports under two pages |
| `decision` | Decision | Use PostgreSQL |
| `commitment` | Commitment | Submit a draft by next Wednesday |
| `milestone` | Event | v2.0 launched in June |
| `lesson` | Lesson | Overnight deployments can cause problems |

### Filtering by Scope and Time

| View | Meaning |
|------|---------|
| Current | Records identified as active now |
| All | All records in the selected scope, including other statuses |
| Outside validity | Expired or not-yet-effective memories |
| Files | Original knowledge files, including merged and inactive contents |

Select **View by date** and a date and time to see records active then. This checks validity at that time, not restoring file versions or proving that the agent used a memory. When viewing historical time, operations such as organizing and forgetting are restricted. Select **Now** before working with current memories.

## Editing Memory

1. Find the record to correct, expand it and check its path.
2. In the main window, choose **Open file** (shown when a corresponding file exists), or locate it in **Files**. A detached conversation window offers only a source preview; use the main window to edit.
3. In Resource Manager, check the actual file, agent and user scope. If you have permission to edit, make and save only the necessary change.
4. Refresh Working Memory and verify the actual file and current status; inspect any related organization results if applicable.

Editing does not change approval or execution permissions. Changes to shared content can affect other users of this agent. Do not use another path to force an edit when you lack permission.

## Deleting Memory

1. Select the intended agent and Shared or Private scope; ensure you are viewing the current time.
2. Expand the target record and check the original file. One file can contain several pieces of knowledge.
3. If **Forget this memory** is available, read the warning. Choose **Delete file** only when you intend to delete that file.
4. Refresh and check the result. If the action fails, memory has changed or the action is unavailable, do not treat an earlier preview as proof of deletion.

:::warning Scope of Forgetting
This removes the relevant knowledge file and derived organization decisions; Undo batch cannot restore it. Chats, other files and repository history are retained, and a turn already running may still use old context. Forgetting a memory is not deletion of all personal data or historical copies and cannot guarantee the knowledge will never be mentioned again.
:::

See [Undo and Forget](../03-teaching/06-undo-forget.md) for the details.

## Marking Important Memories

The current Working Memory panel has no separate Pin/Unpin button or pinned-first list ordering. Memory files may contain metadata, but a file marker alone does not establish permanent protection.

For an important decision or long-term rule, confirm its scope and wording, save it in the intended memory or principles, and verify the actual write and subsequent application. Importance is not execution authorization and does not guarantee that a memory will never change, always be loaded, or appear in every conversation.

## Batch Management

The Working Memory panel has no unified multiselect action for bulk deletion, pinning or exporting memories. To clean up, examine the relevant original files within the correct scope, decide what to retain and act on them separately. Avoid deleting entire directories or changing unrelated shared knowledge.

Auto Dream organization batches compare duplicates, conflicts and changes. They are not a bulk-delete-all entry point. Review their changes and sources for verification but do not assume they cover every historic write.

## Reviewing Candidate Memories

Auto Dream can show **Needs review** organization suggestions in the Current list; it is not an approval form that pops up at the end of every conversation. When a suggestion appears, inspect its changes and sources and use the available **Accept**, **Use this** or **Keep originals** actions as appropriate.

A preview is not an applied change. Before organizing, check the permissions, switches and selected model under **Settings** for that scope. Previewing may call a model and submit knowledge files from that scope. After applying, verify status and files rather than assuming changes from the suggestion count. Organization and actual memory-write feedback are separate operations.
