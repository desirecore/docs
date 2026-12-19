---
title: Three-Layer Controllability
description: Learn how to inspect execution records, handle approvals, and restore local changes through checkpoints.
keywords: [controllability, security, visible, controllable, reversible, transparency]
---

# Three-Layer Controllability

Execution records, approval rules, and checkpoint restoration provide visibility, control, and reversibility. The sections below describe how to use them and their limits.

## Visible: Inspect What Is Happening

Use tool cards, execution receipts, and Activity to inspect operations and results. When approval is required, read the operation, parameters, affected resources, risk, and available context before deciding. Required approval depends on the current mode and applicable rules.

Expand details where offered to inspect commands or file changes. Check the recorded result rather than assuming an approved request succeeded. Available receipt fields depend on the operation; a missing field is not evidence that it was recorded elsewhere.

## Controllable: Decide Whether to Continue

Use the actions offered on the approval card to allow, reject, or adjust a supported request. Where a remembered rule is offered, check its scope before saving it. A broad remembered rule affects future matching requests.

Command approval, file access, and operating-system permissions are separate controls. Microphone and camera permissions are managed through the relevant OS permission flow, not the conversation’s approval menu.

### Change Approval from a Conversation

1. Open the intended Agent’s conversation and find the shield button below the input. Its text shows the current approval mode.
2. Click it and read the scope and mode descriptions. The menu scrolls; **Approval Mode** and **File access** are separate tabs.
3. To confirm commands individually during an interactive conversation, choose **Always Ask**. Wait for the menu to close and check that the button now says **Always Ask**.
4. Reopen the menu or app to verify the saved choice. The menu names the affected Agent and says that it applies from the next turn.

![English conversation approval menu with Always Ask selected and the Agent scope and separate file-access setting shown](/img/user-guide/security/controllability/control-mode-en.png)

The **Always Ask** description explicitly says that unattended runs, such as scheduled tasks and background sub-tasks, have no human to click, so AI decides on the spot. This choice does not mean every background task pauses for you. Changing approval mode also does not undo completed actions or replace OS permissions, file-access scope, or deny rules.

If the button still shows loading, saving, or a warning, read the reason in the menu and wait for a successful save before continuing. Clicking an option alone does not confirm that the setting took effect.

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
