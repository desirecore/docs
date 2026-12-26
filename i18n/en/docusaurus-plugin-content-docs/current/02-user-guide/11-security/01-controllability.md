---
title: Three-Layer Controllability
description: Learn how to inspect execution records, handle approvals, and restore local changes through checkpoints.
keywords: [controllability, security, visible, controllable, reversible, transparency]
---

# Three-Layer Controllability

Execution records, approval rules, and checkpoint restoration provide visibility, control, and reversibility. The sections below describe how to use them and their limits.

## Visible: Inspect What Is Happening

Expand tool cards and execution receipts in chat, or open Operations → Activity, to inspect supported operations and results. When approval is required, read the operation, parameters, affected resources, risk, and available context before deciding. Required approval depends on the current mode and applicable rules.

Expand details where offered to inspect commands or file changes. Check the recorded result rather than assuming an approved request succeeded. Available receipt fields depend on the operation; a missing field is not evidence that it was recorded elsewhere. To investigate model requests, open Operations → Diagnostics → API Audit. Distinguish model request records from conversation messages; a conversation message alone is not evidence of a model call.

## Controllable: Decide Whether to Continue

Use the actions offered on the approval card to allow, reject, or adjust a supported request. Where a remembered rule is offered, check its scope before saving it. A broad remembered rule affects future matching requests.

Command approval, file access, and operating-system permissions are separate controls. Approval mode does not change existing file access scope, and the file-tool scope does not isolate command processes such as Bash. To change file access, open the agent's `agent.json` configuration in its resources (the Permissions group in the configuration form), check `file_security.accessMode`, and save it. This is not a setting in the conversation's approval menu. Microphone and camera permissions are managed through the relevant OS permission flow, not the conversation’s approval menu.

### Change Approval from a Conversation

1. Open the intended Agent’s conversation and find the shield button below the input. It displays the last confirmed approval group.
2. Click it and read the scope. The current panel has three main options: **Full access**, **AI approval**, and **I decide**. Expand **More options** for the detailed modes.
3. To confirm commands that require approval individually during an interactive conversation, choose **I decide** (its default is **Always Ask**). Wait for the save to succeed and the menu to close, then verify that the button displays **I decide**, rather than looking for the old **Always Ask** main button.
4. Reopen the menu and, if necessary, expand More options to verify the exact mode, affected Agent, and next-turn notice. You can also check the same setting in the Agent resource detail's approval selector.

The original screenshot below shows the old approval menu for reference. The released v10.0.228 uses the three options described above and no longer includes a File access tab. Follow the current steps and the actual client instead.

![Old English conversation approval menu screenshot with the former Approval Mode and File access tabs](/img/user-guide/security/controllability/control-mode-en.png)

The **Always Ask** description in the current panel's detailed modes says that unattended runs, such as scheduled tasks and background sub-tasks, have no human to click, so AI decides on the spot. This choice does not mean every background task pauses for you. Changing approval mode also does not undo completed actions or replace OS permissions, file-access scope, or deny rules.

If the button still shows loading, saving, or a warning, read the reason in the menu. During saving, the last confirmed setting is displayed. A failed save keeps the menu open and shows the reason; resolve it and verify the setting again. Clicking an option alone does not confirm that the setting took effect.

## Reversible: Check Recovery Scope First

Open [Rewind & Checkpoints](../02-conversations/10-rewind-checkpoints.md) to inspect differences and the available recovery scope before restoring.

| Content | Recovery boundary |
| --- | --- |
| Conversations and local files | Limited to the records and recoverable files covered by the checkpoint |
| Sent email, payments, publishing, and other external actions | Must be handled through the corresponding service; a local rewind cannot undo them |
| Interrupted tasks | Check outputs, execution records, and commands still running before continuing or retrying |

Restoring a conversation does not automatically restart every step. Confirm whether an external action already happened before repeating it.

## Use the Three Layers Together

First inspect the request and context. Then decide whether to proceed. If recovery is needed, inspect the checkpoint’s actual scope. The [approval modes](./05-ai-approval.md) determine when you intervene; the [risk level](./02-risk-levels.md) helps you assess an operation’s impact.

## Related Pages

- [Risk Levels](./02-risk-levels.md)
- [Tool and Command Approval Modes](./05-ai-approval.md)
- [Audit Trail](./03-audit-trail.md)
- [Data Security](./04-data-security.md)
