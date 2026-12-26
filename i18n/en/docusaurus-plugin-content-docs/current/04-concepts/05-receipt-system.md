---
title: Receipt System
description: Check task status, tool calls, and recovery options in a receipt.
keywords: [receipt, Receipt, audit, trace, rollback, transparency]
---

# Receipt System

## What is a Receipt

A **receipt** records a task’s execution. After asking an agent to update a report, for example, check which tools it used, which files changed, and whether any steps failed.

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
| Version Snapshot | Bound Git Commit | "Snapshot" at that time |
| Session Info | Which user, which companion, which session | Sender/recipient info |

### Task Summary

| Field | Description |
|-------|-------------|
| Input Summary | What you asked the companion to do |
| Output Summary | What result the companion produced |
| Completion Status | Successfully completed / Rejected / Modified / Needs escalation |
| User Modification Count | How many adjustments you made to the result |

### Tool Call List

Records which tools the companion used, what inputs were given, what outputs were produced, how long it took, and whether it went through your confirmation.

### Retrieval Trail

Records what the companion searched for in memory and knowledge bases, what content was matched. This is particularly useful for understanding "why the companion did this."

### Step Type Statistics

Statistics on how many hardened steps, flexible steps, and human gates were in this task. Helps you understand the companion's autonomy level.

### Memory/Skill Patches

If this task taught the companion something new, the receipt records the specific diff — what was changed and why.

### Risk and Rollback

Check the risk level and any recovery options. What you can restore depends on checkpoint coverage.

## Uses of Receipts

### 1. Review a contract check

Compare the clauses cited in the receipt with the original contract to identify omissions.

### 2. Troubleshoot a result

If an email sounds wrong, check any sources listed in the receipt and review your writing preferences.

### 3. Restore files

If a checkpoint is available, review the diff and confirm which local files you can restore.

### 4. Estimate time saved

Through time data in receipts, you can quantify how much time the companion saved you:

```
Estimated time to do yourself: 30 minutes
Actual intervention time: 2 minutes
Companion execution time: 45 seconds
Time saved: 28 minutes
```

### 5. Continuous Improvement

Receipt data accumulates over time, allowing analysis of the companion's performance trends: Is the rework rate decreasing? Is the automatic completion rate increasing? Which types of tasks still need more training?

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
- Want to understand how companions continuously improve through receipts? Read [Self-Evolution](./self-evolution)
