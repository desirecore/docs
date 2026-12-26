---
title: Three-Layer Controllability
description: Understanding DesireCore's three layers of visibility, control, and recovery and their limits
keywords: [controllability, visible, controllable, reversible, Visible, Controllable, Reversible, safety]
---

# Three-Layer Controllability

When delegating a task, you can monitor progress, restrict actions, and restore some local changes. For a contract edit, review the file diff before allowing a write. Check recipients and attachments separately before sending the contract. These layers help manage risk, not guarantee that every action is fully visible, stoppable, or reversible.

## Three-Layer Controllability Model

![Three-Layer Pyramid](/img/concepts/three-layer-pyramid-en.svg)

### L1. Visibility

Check progress in chat and activity records. Expand available details to inspect tool parameters, results, and any recorded rules. File diffs show deletions in red and additions in green. Receipts cover what was actually recorded; approval does not mean execution succeeded, and a missing record does not prove an action did not occur.

### L2. Control

Review [tool and command approval settings](../02-user-guide/11-security/05-ai-approval.md). These are three conceptual outcomes, not three selectable approval modes:

- **Allow**: a matching allow rule still requires applicable tool permission, file scope, and independent authorization. It grants no additional access.
- **Approval required**: a person or AI decides according to the active mode; settings determine how unattended runs handle requests.
- **Deny**: a matching deny rule blocks the action; command deny rules take precedence over allow rules.

To interrupt work in the current conversation turn, use the available Stop control, then check the background tasks in the status rail or Operations. Detached Workers, delegated runs, and background commands may still be running. When a separate Stop control is available, verify the target, submit the stop, and check the actual outcome. An unconfirmed request is not a confirmed stop. Stopping does not undo effects already produced or guarantee that undelivered results will still be reported.

### L3. Recovery

Open [Rewind and Checkpoints](../02-user-guide/02-conversations/10-rewind-checkpoints.md) to check which chat records and local files a checkpoint actually covers. Distinguish conversation-only, state-only, and combined rewind. Compare changes before restoring; the preview is not a complete backup or evidence of a successful restore. Use version history to review recorded earlier agent configurations.

:::warning External actions require separate follow-up
Restoring local data cannot undo a sent email, payment, or publication. Check the destination service before retrying to avoid duplicates.
:::

## Deciding whether to proceed

![Trust Ladder](/img/concepts/trust-ladder-en.svg)

Both diagrams illustrate the concept, not evidence that a particular operation is authorized, stopped, or fully reversible.

1. Check which files, commands, or services the request involves.
2. If the scope is too broad, decline and specify what the agent may do.
3. Compare the actual result with the receipt. If something went wrong, check actual background activity and external service state before deciding what you can restore.

## Next Steps

- Want to understand specific step types? Read [Hardened/Flexible/Human Gate](./step-types)
- Want to understand task audit records? Read [Receipt System](./receipt-system)
