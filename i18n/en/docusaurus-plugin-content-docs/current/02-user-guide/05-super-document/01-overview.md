---
title: What is Super Document
description: Learn how Super Document edits actual files with an Agent, displays differences, records reviews, and saves changes.
keywords: [Super Document, Diff, Collaborative Writing, AI Writing]
---

# What is Super Document

If you have used code review, the process will feel familiar: a developer submits changes and a colleague examines them. **Super Document** brings a similar review experience to ordinary Markdown documents. The Agent can operate on the actual file, and you can inspect recorded differences, confirm a review, revert file changes when supported, or continue editing manually.

The collaboration and review of ordinary Markdown documents below follows the established v10.0.228 workflow, with additional v10.0.235 guidance on opening shared-directory files across agents. Once the Agent has written the file, the document may already have changed. Not every change waits for your confirmation before taking effect.

## Compared with copying an Agent's reply

| Copying a reply directly | Using Super Document |
|---|---|
| Find changes by comparing the original yourself | Select an entry in Document review and inspect old and new lines when a diff is available |
| Copy the whole response or rewrite it | Confirm a review record, enter its source turn to revert eligible changes, or continue editing |
| Find another copy when you need an older draft | With an available version entry, inspect actual Git commits, compare differences, or load supported historical content as a draft |

Confirming a review only marks an entry as reviewed; it does not write the document again. Actual reverts, manual saves, and Git version records are separate operations. Not every save creates a version in history.

## When to use it

- Emails, reports, and proposals: ask the Agent to draft or revise, then inspect its changes.
- Contracts, bids, and legal documents: use the Agent to help with wording, then check the actual file and supporting information.
- Team documents: if Git commits exist, inspect the available version records.
- Knowledge notes: organize rough ideas into a document, then confirm review records as needed.

## Find Your Task

| Goal | Read |
|---|---|
| Write a document or revise an existing one | [Collaborative Writing](./02-collaborative-writing.md) |
| Understand additions, deletions, and replacements | [Diff Visualization](./03-diff-view.md) |
| Confirm review records or revert file changes from their source turn | [Review Changes](./04-review-changes.md) |
| View file history, compare versions, or restore a version | [Version History](./05-version-history.md) |

## Inspect, Review, and Save

1. Describe the writing or revision in the corresponding Agent conversation and wait for the actual file operation to finish. If the document does not open automatically, locate the target Markdown file in the file workbench or through an openable reference in the conversation.
2. Select **View review** above the document and choose an entry from **Change history** in the independent document review workbench. If no line-level diff is available, return to the document to inspect the actual text.
3. Select **Confirm this change** to record that it was reviewed. If you do not want to keep the actual modification and its source is complete, enter its source turn. Revert as needed only once the run is confirmed stopped and the target content can be safely reverted, then check the result. If the file conflicts, do not treat the revert request as a success.
4. Return to the document. If you made further manual edits, use the editor's save action or `Cmd/Ctrl + S` and check the result.

If two agents share a team directory and you need to open a file reference from the other agent in the current conversation's file workbench, first check the target agent and file path. In the official v10.0.235 release, the workbench waits for the target agent's directories to load before locating and activating the corresponding file tab, instead of selecting an existing tab just because a directory or file name matches. Opening the same target file reference again in the same workbench reuses its corresponding tab. If the target agent is removed while waiting, the app ends the open request and the late directory response does not open a file later. If the file cannot be opened, check the intended agent and file location before trying again.

Unconfirmed historical review records alone do not block ordinary saving. Ongoing Agent output, a save or review write being committed, or an unverified current file version may block it. If a version conflict occurs, preserve the draft and compare and merge the content rather than overwriting the current file. To revise further, give the next instruction in the same conversation and check the newly recorded changes. See [Review Changes](./04-review-changes.md) for controls and unavailable states.

### Diff colors

When a line-level diff is available, **red** marks old lines removed in the record and **green** marks new lines. The unchanged context in a normal text color helps locate them. Both colors appearing together do not necessarily mean a single replacement, and a missing diff does not prove the file is unchanged.

## Related tasks

- [Collaborative Writing](./02-collaborative-writing.md): draft and revise a document.
- [Diff Visualization](./03-diff-view.md): inspect additions, deletions, and replacements.
- [Review Changes](./04-review-changes.md): confirm records, revert file changes, and save.
- [Version History](./05-version-history.md): when the file's Git repository is detected with a configured remote, use **Version** from the **More** menu to inspect actual commits. If restoration is supported, load the historical draft and save it to write the file.
