---
title: Delegation and Collaboration Issues
description: Resolve common issues with Agent delegation, team collaboration, and task assignment in DesireCore
keywords: [delegation, collaboration, team, task, receipt, delegate, agent communication]
---

# Delegation and Collaboration Issues

The following describes the released v10.0.228 desktop and built-in tool behavior. Use the tool names available to the current Agent; historical records may retain earlier names.

## What's the difference between delegation and direct conversation?

| Comparison | Direct Conversation | Delegation |
|------------|-------------------|------------|
| Interaction | You interact directly with the current Agent | An Agent assigns work to another Agent, temporary Worker or subtask |
| Context | Uses the current conversation, available memory, and background you supply | Passes work and necessary context; selects new or continued work, not an automatic copy of all history |
| Use case | Questions, conversation, and complex work | Independent sub-tasks, other capabilities or parallel work |
| Result | Check the current conversation responses and execution records | Sync waits for a result; async first returns acceptance, then check the later report |

Delegation does not require creating a team first, and not every task has to go to another persistent Agent. Use `Delegate` to initiate new delegation. Normal synchronous and asynchronous cross-Agent delegation requires explicitly choosing new work or continuing existing work context. Temporary Workers and persistent Agents are different execution modes. See [Cross-Agent Collaboration](../02-user-guide/04-delegation/06-cross-agent.md).

## How do I check delegation progress?

1. **Synchronous delegation**: Check delegation status and returned results in the initiating conversation. Synchronous waiting has its own limit; a timeout can leave the child running in the background or waiting for approval.
2. **Asynchronous delegation**: First check the returned message ID (`correlation_id`). Acceptance is not a start or a completion, and a child run ID may not exist at acceptance time. Results later return to the delegator's inbox or corresponding conversation. Do not treat a background child run as a new conversation you can open and continue from the user's sidebar.
3. **InspectRuns**: Ask the delegator to use `InspectRuns(action="list")` for child runs delegated by the current conversation, then query `history` or `summary` with the actual `runId`. A retained temporary Worker record may be identified by `parentRunId` and `workerId`; pass the former as `runId` and also provide the latter for history. If inspecting only a member's latest run, confirm it is actually the delegation in question.

Before intervening, check the run state and actual report using [Execution Monitoring](../02-user-guide/04-delegation/03-execution-monitoring.md). Do not infer execution completion from a task board or a notification alone.

## How do I cancel a running delegation?

- **Delegation still waiting synchronously**: Click Stop in the current conversation. When the user explicitly stops this turn, the system attempts to propagate that stop to the corresponding synchronous child. If it reports that child stopping is unconfirmed, check the run records. A wait timeout, internal interruption, or already-detached child is not equivalent to this explicit user stop.
- **Background delegation**: Ask the delegator to stop the corresponding child run. With authority over that run, the released control tool is `ControlAgentRun` (built-in ID `DelegateControl`), with `action="terminate"` and exactly one of `runId`, `correlation_id`, or `session_id` from the async report or timeout notice. Do not use the old control action on `Delegate` or the retired `run_id` parameter. The stoppable session may not yet exist, may have already ended, or may be outside your authority. Check the final state.
- **Note**: Requesting a stop, confirming it stopped, and an external operation having completed are different facts. Stopping does not undo sent requests, saved data or other external effects. Canceling a task-board item does not establish that a background run has stopped. Check the original run and actual outputs before retrying.

## How do team members communicate?

DesireCore supports several collaboration approaches:

| Method | Tool | Use Case |
|--------|------|----------|
| Delegate task | Delegate | Ask another participant to execute a defined subtask |
| Send message | SendAgentMessage (built-in ID SendMessage) | Lightweight notifications, questions, requests or reports |
| Shared files | Authorized working directory | Exchange artifacts that participants can actually access |

Messaging uses `deliver_only` (delivery only), `request_async` (asynchronous request, default), or `request_wait` (wait for a response in the current call). Delivery does not mean the other Agent processed the message. Shared directories and file references are useful only if the recipient is authorized to access them.

The supervisor (team lead) can coordinate team work. The recipient's own permissions and this invocation's authorized scope still limit actual tools, data and approvals; belonging to a team does not automatically grant access. See [Agent Permission Boundary](../04-concepts/12-agent-permission-boundary.md).

## Where do I view Receipts?

Receipts are evidence recorded by supported tools or runs, not a complete evidence chain for every action. To view them:

1. From the corresponding delegation card, available run-record entry or result report, check evidence actually recorded for this delegation.
2. Inspect available execution records for tool calls, status, results, timing and related artifacts; contents depend on what was recorded and your permissions.
3. If an async report includes a child `runId`, use that exact reference; a retained temporary Worker record uses parent run and Worker references. Acceptance message ID, successful tool receipt, completed task and external service actually receiving the request are distinct facts.

A missing receipt alone does not prove that a task did not execute. Cross-check the run state, artifacts and external results using [Execution Receipts](../02-user-guide/04-delegation/05-receipts.md).

## What if delegation fails or times out?

Common causes and solutions:

1. **Target unavailable or cannot accept** — Verify the actual Agent identity, team relationship and message admission. Busy is not offline; idle status alone does not establish execution capability.
2. **Task description or context mismatch** — Specify the goal, necessary materials, expected artifact and existing work context. Distinguish starting new work from continuing it; do not guess that the previous task has stopped.
3. **Wait timeout or interruption** — Synchronous timeout may only end the wait while the child continues in the background. Async delegation can also fail, be interrupted or wait for approval. Inspect the original child run and actual report first. When a failure receipt explicitly supports resuming, ask the delegator to continue the original failed delegation with `ControlAgentRun(action="resume", runId=...)`. Otherwise follow the receipt's guidance rather than blindly starting again.
4. **Missing permissions or capabilities** — Check the recipient's tools, capabilities, admission and approval requirements. Command authority is not execution permission; do not change Agents to bypass approval.

:::tip
Split independent work into smaller delegated tasks with clear artifacts and acceptance conditions. For dependent tasks, wait for necessary prerequisite results first. Splitting work does not guarantee success.
:::

## How do I create a team for multi-Agent collaboration?

1. Confirm the needed Agents already exist. Use the available Agent management entry or `ManageAgent` to create missing Agents.
2. Have an authorized Agent use `ManageTeam(action="create")` to create a team, specifying the supervisor and members. This tool creates an ephemeral team; the caller is the default supervisor if not specified, and the core Agent cannot be made a team supervisor.
3. Check the returned team ID, supervisor, members and working directory mode; define task responsibility and permitted actions. Creating the team does not assign, claim, or execute its tasks.
4. The coordinator can use delegation, messages and task management as needed, then wait for actual artifacts or receipts. When using the task board, verify real claim, submission and acceptance states.

:::warning
ManageTeam does not automatically create missing members. All Agents must already exist before creating the team; success does not establish that every member has the necessary tools or data permissions.
:::
