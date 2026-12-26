---
title: Receipt System
description: Understand execution states and tool call summaries in receipts, and how to verify outcomes using related records.
keywords: [receipt, Receipt, audit, trace, rollback, transparency]
---

# Receipt System

## What is a Receipt

A **receipt** is an execution record. A longer run can produce multiple round receipts. After asking an agent to update a report, inspect the relevant outcome, tool calls, and available summaries, then check actual files or differences to confirm what changed. One successful round does not mean the entire task has been accepted.

## Check the outcome

1. Read the status and errors, then open the output to verify the content.
2. For email or publishing, check the destination before retrying to avoid duplicates.
3. To undo changes, check the available checkpoints and what they cover. External actions may be irreversible.

## Information in a receipt

Fields vary by task and action.

### Basic Information

| Field | Description | Analogy |
|-------|-------------|---------|
| Receipt ID | Unique identifier | Tracking number |
| Related Run | Use the run ID to locate the corresponding execution record | Related tracking number |
| Session Info | Check the related run for its user, agent, and session; verify Git snapshots separately if available | Sender/recipient info |

### Task Summary

| Field | Description |
|-------|-------------|
| Input Summary | What you asked the companion to do |
| Output Summary | What result the companion produced |
| Execution Outcome | Success / Partial / Failed; the automatic-completion flag is separate and does not establish success |
| User Modification Count | Receipts do not currently measure your actual edits to the result in the workbench. A missing record means not measured, not zero edits |

### Tool Call List

Inspect the receipt's tool chain for tool names, recorded start and end times, durations, and outcomes such as success or error. Current structured tool execution audit records retain parameter names only, not parameter values or credentials; older formats or compatibility records may have different fields. Output is a summary, not necessarily the full return value. For actual parameters, results, or approvals, inspect available call details, approval records, and saved outputs from the same run.

### Retrieval Trail

To find what memory or knowledge the agent referred to, check the related run's request audit and actual citations. Where a memory retrieval manifest is available, inspect its recorded items. If only a summary is retained or details are unavailable, do not infer a complete retrieval trail.

### Step Type Statistics

When the workflow retains its actual nodes and run records, inspect which nodes executed rules, called a model, or waited for a human response. Ordinary task receipts do not guarantee hardened/flexible/human-gate labels or counts for every step. Counts alone do not establish agent autonomy or result safety.

### Memory/Skill Patches

If this task updated memory or skills, inspect the saved content, revision history, or file differences where available, and then check the related receipt. Ordinary execution receipts do not guarantee a complete learning diff or reason for an update.

### Risk and Rollback

To understand the risk of an action, check actual risk notices in the related approval card or run record. To restore local changes, inspect available checkpoints and their coverage; the receipt itself is not a guarantee of reversal.

## Uses of Receipts

### 1. Review a contract check

Compare the clauses cited in the receipt with the original contract to identify omissions.

### 2. Troubleshoot a result

If an email sounds wrong, check any sources listed in the receipt and review your writing preferences.

### 3. Restore files

If a checkpoint is available, review the diff and confirm which local files you can restore.

### 4. Estimate time saved

The receipt duration is elapsed time from the start to the end of this round and may include waiting. To estimate human time saved, you must also supply the estimated time to do the work yourself and the time you actually spent intervening. Agent execution time is not itself human time saved. For example:

```
Estimated time to do yourself: 30 minutes
Actual intervention time: 2 minutes
Companion execution time: 45 seconds
Time saved: 28 minutes
```

The 28 minutes here estimate human effort avoided by subtracting actual human intervention from estimated manual effort. It is not a time difference measured automatically by the receipt or the entire task's actual delivery time.

### 5. Continuous Improvement

Use valid receipt outcomes, recorded human intervention, and tasks with explicit acceptance decisions to examine trends, such as which tasks need repeated rework or which complete without human intervention. Do not treat unrecorded edits or rework as zero, and use a consistent population when comparing rates.

## Find a past action

Locate the task by timestamp and receipt ID. If a Git commit is linked, compare the file changes. The details available depend on which fields were recorded.

## What if the receipt and the result disagree?

```mermaid
flowchart TD
    accTitle: Check a task result and choose a response
    A["Compare receipt and result"]:::accent --> B{"External action?"}
    B -->|Yes| C["Check the destination service"]:::caution
    B -->|No| D["Review local changes and checkpoints"]
    C --> E["Decide on follow-up"]:::info
    D --> F["Select what to restore"]:::info
```

For example, if you’re unsure whether a message went out, check the Sent folder before retrying.

## Next Steps

- Want to understand the overall trust-building framework? Read [Three-Layer Controllability](./three-layer-control)
- Want to learn how to improve an agent over time? Read [Self-Evolution](./self-evolution)
