---
title: Collaborative Writing
description: Learn how to collaborate with Agents to complete document writing, from initiating tasks to multi-round iteration.
keywords: [Collaborative Writing, AI Writing, Document Editing, Multi-round Iteration]
---

# Collaborative Writing

Describe the writing task in the conversation, inspect the document the Agent generates or revises, then review its changes. Give specific instructions for any further revisions. The ordinary document collaboration steps below describe the basic workflow in released v10.0.228, with additional guidance for map files in v10.0.235.

## How to Start a Document Writing Task

There are two common ways to enter Super Document:

### Method 1: Initiate from Conversation

Describe your writing needs to the Agent, specifying which Markdown file to create or revise. Super Document may open automatically after the Agent actually completes a recognizable document write or edit. A chat response or output still streaming does not guarantee a new document will open. When working on multiple files, do not rely on all of them opening automatically.

For example:

> "Help me write a weekly project report, including three features completed this week and plans for next week. Save it as weekly-report.md."

> "Make the third clause of this contract more rigorous. Do not change the amount or payment deadlines."

If the document does not appear, open the target file from its reference in the conversation or the file workbench. Check the file name and actual content rather than repeatedly sending the same writing request.

### Method 2: Open an Existing Document

Select an ordinary Markdown file accessible to the Agent (such as `.md` or `.markdown`) in the file workbench, or click its openable reference in the conversation. When the file can be read and is eligible for editing, it opens in Super Document. In the corresponding Agent conversation, identify the passage to revise. Other formats, oversized files, or inaccessible resources may use previews or other opening paths, or may fail to open rather than entering the Super Document editor.

For an outline arranged as a map, official v10.0.235 supports opening files with the full `.mind.md` suffix in the file workbench. When eligible for editing, the file uses the map editor by default, rather than ordinary Super Document. For example, a fictional `weekly-report.mind.md` can use `# Weekly report` as its heading and `- This week's progress` as a list item; headings and lists are recognized as map structure. Select a node, then use the Sibling, Child, and Note toolbar actions in editable map mode to organize content. Switch between Map and Source to view the same text. Code blocks, tables, and HTML are read-only on the map; switch to Source to revise them. You can also view Source if no headings or lists are recognized. Switching views alone does not save the file. When finished, use the available save action and verify the actual file content.

## Collaboration Workflow with Agents

A typical collaboration workflow is as follows:

### Step 1: Describe Your Needs

Tell the Agent what you want in the conversation area. The more specific, the better:

:::tip Good Requirement Descriptions
- "Change the second paragraph to formal business tone, but keep the original data and arguments."
- "Add a summary paragraph at the end, extracting three core points."
- "Check the entire text, fix all grammatical errors and awkward phrasing."
:::

:::warning Vague Requirement Descriptions
- "Help me fix this." (Fix what? How?)
- "Make it better." (What's the standard for "better"?)
:::

### Step 2: View Changes

After the Agent actually modifies the document, the file may already have been written. Select **View review** above the document and choose an entry from **Change history** in the independent document review workbench. Where a line-level diff is available, you can see:

- **Red marks**: Old lines removed in the record
- **Green marks**: New lines added in the record
- **Change summary**: If the record contains a summary, it helps locate the differences; a complete rationale is not guaranteed for every change

If no diff is available, return to the document and check the actual text. Do not interpret a missing diff as proof the file has not changed.

### Step 3: Review Decisions

For a record you want to inspect:

- **Confirm this change** — Mark the record reviewed; this does not rewrite the document.
- **Revert in the source turn** — When the source is complete and safe revert conditions are met, enter the source-turn review to revert line, hunk, or file changes, then verify the file result.
- **Edit** — Continue adjusting the actual document content, or ask the Agent to revise it to your new requirements.

### Step 4: Continue Iteration

Check the actual file from the previous round, save manual edits you want to keep, then continue the conversation with the specific passage and constraints for the next revision. If the source file changed or there is a version conflict, keep your draft and compare and merge the differences before proceeding, rather than overwriting unsaved changes.

## Document Format Support

Super Document is based on Markdown and can edit or preview the following common content types. Actual presentation depends on syntax, resource access, and rendering status:

| Content Type | Use | Notes |
|---|---|---|
| Headings and Paragraphs | Text structure | Multi-level headings, paragraphs, quotes |
| Lists | Organize items | Ordered lists, unordered lists, nested lists |
| Tables | Show data | Standard Markdown tables |
| Code Blocks | Code examples | Syntax highlighting, choose a language |
| Images | Illustrated content | Use image resources accessible to the document |
| Flowcharts | Mermaid diagrams | Source text may appear if the renderer is unavailable |
| Math Formulas | Equation layout | KaTeX math syntax; check the rendered result |

:::info About Export
Select **Export** from the editor's **More** menu, then choose an available format: Markdown, DOCX, or PDF. Markdown and DOCX read the source file; PDF exports from the editor preview on supported desktop clients. Save and check the document first when exporting a final copy. See [Version History](./05-version-history.md) for details.
:::

After exporting, open the generated file and check the layout of headings, tables, code blocks, images, and formulas. Do not assume every export format matches the editor preview exactly. PDF is suitable for reading and sharing; DOCX is suitable for further editing.

## Editing and Modifying

In addition to having the Agent modify through conversation, you can edit the document manually. Use the save action or `Cmd/Ctrl + S` to save it. Unconfirmed review records alone do not block saving; ongoing Agent output, a save or review write being committed, or an unverified file version may block it. Edits without a Git commit do not automatically become version records.

**Agent modifications and manual edits can be mixed**—for example, let the Agent generate a draft, manually fine-tune the wording, save and check the result, then have the Agent add a paragraph.

When the file's Git repository is detected with a configured remote, the editor's **More** menu provides **Version**. You can inspect actual commits and compare versions; when restoration is supported, historical content is loaded as a draft and must be saved before it is written to the file.

## Next Steps

- [Diff Visualization](./03-diff-view.md) — Identify additions, deletions, and replacements
- [Review Changes](./04-review-changes.md) — Find the steps for confirming review records, reverting changes, and saving
