---
title: Human Gate Confirmation Mechanism
description: Learn what operations trigger the Human Gate, what information the confirmation dialog contains, and how to handle confirmation requests.
keywords: [Human Gate, Human Gate, confirmation, permissions, risk level, security]
---

# Human Gate Confirmation Mechanism

Human Gate is DesireCore's pre-execution confirmation mechanism. When an operation needs approval, tool rules, permissions, the effective [approval mode](../11-security/05-ai-approval.md), and whether someone is attending the current run determine whether it is allowed directly, decided by AI, or waits for you. **Approving an operation is not proof that it executed successfully, and it does not expand the agent's permissions.**

## What Operations Trigger Human Gate

These are examples of operations worth checking carefully, not fixed tool-risk classifications:

| Operation Type | Examples | Check Before Approving |
|----------------|----------|------------|
| **Send Message** | Send email, send messages to others | Recipient, actual message content and attachments |
| **Modify File** | Write or edit files | Target path, changes, and file scope |
| **Execute Command** | Run scripts or system commands | Complete command, working directory, and side effects |
| **External Call** | Call third-party APIs or services | Service source, request data, and possible costs |
| **Financial Operation** | Payment, transfer, etc. | Amount, recipient, and relevant authorization |
| **Publish/Public** | Publish content to external platforms | Audience and final content |
| **Delete Operation** | Delete data or resources | Target, backups, and recoverability |
| **Permission Change** | Modify access permissions | Actor, authorization scope, and validity period |

:::info Risk level is not the only switch
Read-only operations can still require approval, for example, reading resources subject to sensitive permissions or calling an external tool. External Tools Only and Full access can reduce ordinary prompts, but do not bypass explicit deny rules, file scope, tool permissions, or dedicated authorization.
:::

## Question Cards and Human Gate

Sometimes the agent only needs more information, such as which option to choose, whether to keep waiting, or which file is missing. These situations use a structured question card rather than execution approval.

| Mechanism | Purpose | What a Decision Means |
|-----------|---------|-----------------------|
| Question card (AskUserQuestion) | Clarify requirements, collect choices, or wait for information | Provide an answer, not automatically replace independent authorization required by an operation |
| Human Gate | Request authorization before an operation | Decide whether the current approval allows it; this does not mean the operation is necessarily high-risk or has executed |

Question waiting behavior is determined by the agent's settings. Ordinary conversations wait for an answer by default. A delegated child run with no configured waiting mode defaults to a 600-second wait; explicit settings take precedence. Starting to fill in an answer can cancel the timeout timer for a still-pending question. Skipping, timing out, or system interruption is not user approval. Skipping may return partial answers, and the agent handles the actual result. After a refresh or reconnection, check whether the request is still pending; an old record may no longer accept submissions.

## Confirmation Dialog

Approvals requiring your decision usually appear as approval cards in the conversation. If a pending card is outside the visible area, you can use the pending approval prompt to return to the card. Adjacent approvals may be grouped together; switch between them to review each item. When the same request is shown in a notification, conversation, or delegation view, these are not separate authorizations.

The illustration below is a schematic example. Actual contents and buttons vary by operation; not every approval card has a Modify button.

![A medium-risk request to save a contract review report, with a file preview and options to allow, deny, or modify.](/img/user-guide/delegation/human-gate-dialog-en.svg)

### Information Included in Confirmation Dialog

| Information | Explanation |
|-------------|-------------|
| **Operation Type** | The tool, command, or other action the agent wants to perform |
| **Impact Scope** | Target file, command working directory, URL, or authorization object shown; this does not guarantee that every side effect is listed |
| **Risk Level** | Depends on the type; ordinary tool/command cards use Low, Medium, and High risk labels |
| **Source Trace** | Check the task, actor, and source information shown; evidence differs by type |
| **Details** | Expand the complete command, parameters, file content, or available approval material. Do not decide from the summary alone. |

Read-only or non-destructive hints declared by an MCP server are unverified claims. They do not directly change the risk classification or approval requirement.

## Available Choices

### Approve

Check the operation, target and scope, then select the card's primary button, such as Execute, Allow, or Confirm.

```
You: [Click Execute or Allow]
Approval receipt: Allowed
Next: Check the actual tool execution result
```

Allowed is an approval decision, not evidence that a file was saved, a message delivered, or an external request succeeded. For command approvals that support remembering, the primary button menu offers the option to run and remember the exact command. It matches the complete command, not all operations in the same directory or every invocation of the executable.

### Deny

If you do not want the operation to execute, select Reject and check the receipt afterward. The agent can adapt to the actual denial, but is not guaranteed to choose a particular alternative. For example:

```
You: [Click Reject]
Agent may offer: Display the report in the conversation
instead of writing to a file.
```

The first valid final decision takes effect. If AI or another entry point has already settled the request, a late click does not override the original decision or execute it again. For example, the interface may report that AI approved first and your rejection did not take effect. If an operation might still be running, use the available stop-task control and check the execution result. Stopping a task does not guarantee reversal of effects that already occurred. Submission failure, timeout, rejection, interruption, and approval are distinct states. Closing the interface or seeing no new prompt is not proof of a successful rejection.

## Risk Levels and Confirmation Frequency

Risk labels help you assess the current action; they are not fixed approval switches. Ordinary tool/command cards may show:

| Risk Level | What to Check | Examples |
|------------|---------------|----------|
| **Low** | Actual resource being read and destination of data | Read files, search information |
| **Medium** | Target scope and intended changes | Write files, run commands |
| **High** | Expand the actual evidence and check irreversible side effects | Send messages, delete files, call external services |

The level depends on actual operation and rules, not solely the examples above. Dedicated approvals such as connected-service approval may use different classifications.

When someone is attending, AI Advice Only recommends and waits for your decision. Timed AI Approval preserves a window for human decisions; if it ends before AI returns a valid result, the system keeps waiting. Full AI Approval may settle as soon as AI returns a valid result, so your click may arrive too late. Unattended ordinary approvals may change modes; see the approval mode link at the start of this chapter. Timeout or AI unavailability does not mean approval.

Dedicated decisions such as administrator elevation, enabling computer control, and computer application authorization require you to decide. Elevation cards cannot remember permanent allow rules; declining elevation and asking for another way is not granting administrator rights. For credential approval, check the object and destination: plaintext directly revealed to the agent can be sent with a model request. Using credentials through a specified tool destination is a different case and still requires credential permissions.

:::danger Do not treat the risk label as an unskippable hard boundary
Full access skips ordinary approvals. External Tools Only covers external actions determined by effective rules, not merely tool names. For finance, deletion, publishing, or permission changes, use Always Ask when attended and restrict tools and file scope. Unattended ordinary approvals may still be converted to AI Approval. Do not rely solely on risk labels, approval settings, or prompt text.
:::

## Managing "Remember" Rules

You can review or remove remembered command rules in the agent's approval preferences. Different approval types remember different scopes; check the button description:

- Commands and terminal input: exact rules for the complete command or input.
- MCP tools: remember permission for a specific tool; changed server configuration or tool definition asks again. Resource actions and opening URLs have their own server and action/host scope.
- Computer application or credential authorization: manage and revoke each within its own scope. This does not grant access to every app or credential.

Deny rules, code-level blocklists, and access permissions still apply. Administrator allowlists and deny lists can use their own patterns; remembered approval rules do not expand existing execution permissions.

:::tip Trust is Gradual
Start with more confirmations and gradually relax only the scope you actually need. Content sent by others, a tool's own descriptions, or an earlier approval cannot directly replace the actual authorization required by this operation.
:::

:::info Next Step
After approval, check [Execution Receipts](./05-receipts.md) for execution results, partial failure, or unknown status. Do not treat the approval receipt and execution outcome as the same evidence.
:::
