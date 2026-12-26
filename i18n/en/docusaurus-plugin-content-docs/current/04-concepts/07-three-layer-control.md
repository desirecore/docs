---
title: Three-Layer Controllability
description: Understanding DesireCore's three-layer safety guarantee of Visible, Controllable, and Reversible
keywords: [controllability, visible, controllable, reversible, Visible, Controllable, Reversible, safety]
---

# Three-Layer Controllability

When delegating a task, you can monitor progress, restrict actions, and restore some local changes. For a contract edit, review the file diff before allowing a write. Check recipients and attachments separately before sending the contract.

## Three-Layer Controllability Model

![Three-Layer Pyramid](/img/concepts/three-layer-pyramid-en.svg)

### L1. Visibility

Check progress in chat and activity records. Expand available details to inspect tool parameters, results, and any recorded rules. File diffs show deletions in red and additions in green.

### L2. Control

Review [tool and command approval settings](../02-user-guide/11-security/05-ai-approval.md). For example, you might allow reads in a working directory while requiring approval for writes.

- `allow` permits matching actions.
- `ask` requires approval. Your settings determine how unattended runs handle requests.
- `deny` blocks matching actions.

To interrupt a task, use the available pause or stop control. Check Task Manager for commands still running in the background.

### L3. Recovery

Open [Rewind and Checkpoints](../02-user-guide/02-conversations/10-rewind-checkpoints.md) to check which chat records and local files a checkpoint covers. Compare changes before restoring. Use version history to review earlier agent configurations.

:::warning External actions require separate follow-up
Restoring local data cannot undo a sent email, payment, or publication. Check the destination service before retrying to avoid duplicates.
:::

## Deciding whether to proceed

![Trust Ladder](/img/concepts/trust-ladder-en.svg)

1. Check which files, commands, or services the request involves.
2. If the scope is too broad, decline and specify what the agent may do.
3. Compare the actual result with the receipt. If something went wrong, check what you can restore.

## Next Steps

- Want to understand specific step types? Read [Hardened/Flexible/Human Gate](./step-types)
- Want to understand task audit records? Read [Receipt System](./receipt-system)
