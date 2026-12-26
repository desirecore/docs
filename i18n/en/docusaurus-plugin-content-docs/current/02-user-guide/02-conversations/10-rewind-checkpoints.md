---
title: Rewind and Checkpoints
description: Use rewind checkpoints to restore conversation and agent working state.
keywords: [Rewind, Checkpoint, rollback, restore state]
---

# Rewind and Checkpoints

When an agent goes in the wrong direction, Rewind lets you restart a conversation from before a selected message. A checkpoint records a point you can return to, along with the working state tracked at that point. **Rewinding a conversation is not the same as restoring files, and restoring files does not undo every action.**

## When to Use

- The agent misunderstood you and you only want to try another direction: choose Conversation only.
- You want to restore backed-up files or documents while keeping the chat: choose State only.
- You want to restore tracked working state and restart from an earlier message: choose Conversation + State.
- You are unsure about changes to memory, skill files, or agent configuration: inspect the preview and confirm actual coverage first.

## Entry Points

In conversations where rewind is supported and you have management permissions:

- Type `/rewind` in the input box.
- Choose **Rewind** in the action bar of an eligible user message.
- Choose **Rewind to Earlier** in the chat header menu.
- Use the default shortcut `Cmd + Alt + Z` on macOS or `Ctrl + Alt + Z` on Windows/Linux.

The latest message or a message without an available checkpoint may not offer rewind. If the current turn is still running, wait for it to finish. History mutation through this entry point is not supported in attached remote conversations; some task-bound runs may also reject branching without the required authority.

## Modes

| Mode | Effect |
|------|--------|
| Conversation only | Create a new conversation branch from before the selected user message, without restoring files or working state |
| State only | Restore working state covered by the checkpoint, without changing the conversation or its branch |
| Conversation + State | The default option; first restore covered working state, then attempt to create a new conversation branch |

The panel calculates the impact after you select a checkpoint and recalculates when you change modes. A preview is not a restoration result or a guarantee of a complete backup.

1. Wait for the preview, and check the target message and mode.
2. Review items to be restored or removed, files changed by other programs, delegated subtasks, and uncovered operations. The latter two are not automatically undone by this rewind. If the impact on some artifacts cannot be determined, do not assume those files are unchanged.
3. Back up important files first. State restoration may overwrite recent edits made by other programs and remove tracked files created after the checkpoint.
4. After confirming, inspect the actual result. If restoration partly fails, items already restored may not be rolled back automatically. Check the files and conversation branch before deciding whether to retry.

## Automatic Checkpoints

When checkpoints are enabled, the system normally creates an anchor after a user message and saves the pre-change state of tracked writes. It does not create a separate checkpoint for every tool call, media generation, or export. Availability also depends on retention settings, limits, and cleanup.

- Recovery of files, media, memory, skill files, and AgentFS depends on tracking settings and actual backups.
- Categories no longer tracked, excluded paths, files above backup limits, and cleaned-up data may not be restorable.
- If the checkpoint contains a complete AgentFS working-tree snapshot, restoring it may change agent configuration and files and remove files created later, including files not committed to Git. Do not treat every ordinary project directory as a complete working-tree snapshot.

## Limits

Rewind mainly restores covered local DesireCore state. It cannot undo external side effects that have already occurred, such as sent emails, remote API calls, database writes, pushed commits, or completed third-party transactions and approvals. Untracked file writes, including some command-line or manual operations, may also be outside its coverage.

Skill file contents may be restored, but installing or uninstalling skills during that period is not automatically undone. Delegated subtasks are not affected by this rewind, and subtasks still running may continue.

For external side effects, check the audit records and the actual external service state before deciding whether to undo, correct, or stop an action separately. A successful rewind message does not prove that external effects have been reversed.

## How Branching Works

Only modes that include the conversation attempt to create a new execution branch. A branch may already have been created even if part of state restoration failed:

![Rewind branching diagram](/img/user-guide/conversations/rewind-branch-en.svg)

- **The old branch is preserved**: The source conversation history is not deleted in place when it forks. Later messages excluded from the new branch remain accessible in the old branch.
- **A new branch is created**: Continue from before the selected message. The old branch's history is not an independent copy of every working file.
- **Repeated rewinds**: You can rewind again to an available checkpoint. State only does not create a conversation branch.

:::tip Safety Net
An old branch lets you revisit the conversation, but it is not a file backup or a guarantee of no risk. If you only want to explore another answer, prefer Conversation only. When restoring working state, check the preview and backups first, paying particular attention to external actions that have already occurred and files other programs are using.
:::
