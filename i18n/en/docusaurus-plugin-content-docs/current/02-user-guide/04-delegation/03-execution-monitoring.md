---
title: Execution Monitoring
description: Learn how to monitor progress while the agent executes tasks, understand deterministic and adaptive steps, and when to use a task list for key progress.
keywords: [execution, monitoring, deterministic step, adaptive step, pause, resume, progress, task list]
---

# Execution Monitoring

:::info Effective version
`v10.0.178+` (floating task board).
:::

Use natural language to direct the agent to continue, pause, or revise execution; an existing plan can also be adjusted as work proceeds. You can monitor progress and intervene at any time; there is no blanket plan-approval state to operate first. For long-running work, DesireCore uses the floating task board when responsibility, blockers, cross-agent coordination, or durable progress visibility genuinely need tracking.

## Real-Time Display of Execution Process

When the current conversation has a task list, you can see task-state updates in the chat. The contract review below illustrates how to read stage progress. **It is an illustration, not an actual UI screenshot.** Elapsed time, estimated time remaining, and the controls in the illustration are not guaranteed parts of every run.

![Illustration of contract review stage progress](/img/user-guide/delegation/execution-monitoring-en.svg)

### Step Status Indicators

The conversation's **Tasks** panel shows task states, not a combined list of approvals, risks, and background execution states.

| Status | Meaning |
|--------|---------|
| Backlog | Recorded but not yet open for execution |
| To do (may be awaiting claim on the full board) | Waiting for the owner to start processing |
| In progress | The task has entered its processing state; check its actual run |
| Blocked | A dependency is unmet or a blocker is recorded |
| In review | Results have been submitted and are awaiting review or acceptance |
| Completed | The task is marked completed under its rules |
| Failed | A failure has been recorded |
| Canceled / Deleted | Canceled or soft-deleted; this does not mean the corresponding background run has stopped |

Check Human Gate, tool approvals, and risk notices separately. These do not mean that results have been submitted or accepted.

## Task List (Transparent Progress)

A task list is not a state machine for the Plan, and it does not mechanically duplicate every Plan step. The agent creates task items only when work needs explicit ownership, blocker tracking, cross-agent coordination, or durable visibility of key progress. When a plan exists, simple sequences can still be tracked in the Plan file. You can still ask “where are we?” or “what’s left?” at any time.

### What the Task List Looks Like

Expand the task list to see the task title, status, and assignee. Click a task or **Open full board** for details such as dependencies, acceptance criteria, and activity. The contract review below is a text example, not a field-by-field copy of the floating panel:

```
📋 Task List (agent "Contract Review Assistant")

🔄 #1 Parse contract file, extract key clauses
        In progress · linked to .desirecore/plans/<plan-id>/PLAN.md

🔹 #2 Check penalty percentage
        Pending · depends on #1 completing

🔹 #3 Check payment terms
        Pending · depends on #1 completing

🔹 #4 Analyze imported equipment clauses (adaptive)
        Pending · risk: med · depends on #1 #2 #3

🔹 #5 Comprehensive risk assessment (adaptive)
        Pending · risk: med · needs your confirmation

🔹 #6 Send review report
        Pending · risk: high · needs your confirmation
```

### What task states mean

When looking at the current task on the Global Task Board, distinguish these facts before deciding what to do:

| What you see | What it confirms | What you can do |
|---|---|---|
| Assigned, still To do / awaiting claim | An owner is designated, but there is no claim showing the start of work | Check the assignee, prerequisites, and notification |
| Not notified | The assignment, review, or rework notification did not reach its intended recipient | Read the reason; notify again or change the owner if permitted |
| Run ended, not submitted | The run associated with the active claim has confirmed termination but the result has not been submitted | Check saved outputs and why the run ended. Resume in the original conversation only if it is marked resumable; otherwise use available actions to release the claim, restart, or hand over |
| Needs a reviewer / In peer review | A reviewer must be assigned, or the task is at the peer-review stage | Check the reviewer and review records; do not infer acceptance or rejection before a review decision |
| Awaiting your acceptance | A result is waiting for your acceptance | Open the submission, compare it with the criteria, accept it or request changes |
| Completed | The task has completed under its rules | Check the deliverable; a self-reported completion in a conversation is not human acceptance |

Task states do not report every background command in real time. When evidence of a run is missing (for example, there is no claim or its termination is unknown), don't infer success, failure, or termination from the task text or from an idle agent. If updates stop, inspect the task details and the run in Task Manager.

### Task Dependencies

A task can declare a prerequisite, such as completing a backup before migrating a database. The task board records prerequisite waiting and checks execution conditions under the applicable task rules; verify that the prerequisite result actually meets the business requirement.

Open a task to inspect its recorded dependencies; the Global Task Board may indicate **Waiting on predecessor**. Don't infer that a prerequisite is recorded or satisfied from the sequence described in the chat alone.

### Deviations from the Plan Reflect in the List

If the agent needs to adjust steps during execution, you can ask it to:

1. Proactively tell you "I'm going to deviate from the original plan, because X"
2. Incorporate your feedback through natural conversation; wait only when you explicitly require confirmation, otherwise update the relevant task items
3. Append the deviation log to the `## Execution Notes` section at the end of the plan file

The plan file and task list help you review the adjustments. Check actual runs, receipts, and saved outputs to confirm what happened and whether it succeeded.

### The current conversation and the Global Task Board

The conversation task list helps track current work. For work across conversations or multiple agents, open Global Task Board from the left navigation and browse by board or assignee. Board permissions determine which tasks can be viewed or changed; team members also follow assignment and review rules.

Registering a task does not start execution. See [Long-running tasks](./07-long-running-tasks.md) for the full sequence.

## Floating Task Board

When a conversation has an available task list, the floating task board appears in the chat. In the collapsed view, you can see the number of completed tasks / total tasks and the current in-progress item. Expand to see titles, states, assignees, and high-priority markers; open the full board for dependencies, timestamps, submissions, and exception reasons.

For example, 2 / 4 means that two of four recorded tasks are marked completed, not that half of the total time has elapsed. In the Global Task Board, a separately reported 2 / 4 steps is the agent's estimate of progress within a current task; only progress associated with the current execution responsibility is shown. Check the reporting time rather than treating it as acceptance or a time-remaining estimate. A confirmed ended run may show the step where it stopped; this does not automatically mean the task has failed.

The panel can withdraw once all tasks are finished; the conversation entry can still open the full board to review the tasks.

:::tip Difference from workflow cards
The workflow panel shows workflow nodes and runs; the task board records the responsibility, state, and acceptance of business tasks. They do not necessarily map one-to-one.
:::

## Deterministic Steps vs. Adaptive Steps

Execution steps may follow defined rules or involve AI judgment. Check the step type and the basis for its result.

### Deterministic Step

- **Characteristics**: Clear rules, certain results
- **Execution Method**: Executed precisely like a program
- **Predictability**: Results are normally reproducible when rules, input, and execution environment are the same
- **Examples**: Check if value exceeds threshold, extract specific fields, format conversion

```
⚙️ [Deterministic] Check penalty percentage
  Rule: Penalty ≤ 20% → Compliant
  Input: Contract clause 8, penalty = 15%
  Result: ✅ Compliant (15% ≤ 20%)
```

### Adaptive Step

- **Characteristics**: Requires AI understanding and judgment
- **Execution Method**: Based on contextual reasoning
- **Predictability**: Different inputs may have different reasoning paths
- **Examples**: Analyze contract semantics, assess comprehensive risk, generate reports

```
🧠 [Adaptive] Analyze imported equipment clauses
  Basis: Contract clauses 12-15 content
  Reasoning process:
    - Clause 12 mentions "imported equipment" but doesn't specify country of origin
    - Clause 13 has installation acceptance terms but doesn't mention Chinese instruction manual
    - According to learned rules: imported equipment must have Chinese instruction manual clause
  Result: ⚠️ Missing Chinese instruction manual clause, suggest adding
```

:::info What to check when reviewing results
Deterministic steps follow defined rules, but their inputs, rules, or environment may still be incorrect. Adaptive steps also involve AI judgment. Check results in both cases, and inspect the reasoning behind judgment-based results.
:::

## Stopping and Continuing Execution

| Your goal | Action | What to check next |
|---|---|---|
| Interrupt execution | Use the current run's stop action, or ask the agent to pause | Check Task Manager for background commands that are still running |
| Continue unfinished work | Ask the agent to inspect its plan and saved outputs before continuing | Completed steps, remaining work, and commands still running |
| Retry a failed step | Read the failure reason before requesting a retry | Check for saved files and submitted external requests to avoid duplicates |
| Restore local changes | Open [Rewind and Checkpoint](../02-conversations/10-rewind-checkpoints.md) | Check which files are covered and what will be restored |

:::info Effective version
`v10.0.233+` (shutdown scope preview and background-task selection).
:::

In the Agent panel's **Current Activity**, the Stop button, when available, targets the displayed active session; it does not shut down the entire Agent. To disable the Agent's schedules and request a stop for your active sessions across chats with that Agent, use the panel's power control, **Shutdown**. Review the session count and independent background tasks before confirming. Shutdown attempts to stop only the checked, currently stoppable independent background tasks; unchecked tasks may still be running. Review preparing or temporarily unavailable items again later, and take care with unsaved work before stopping an interactive terminal.

An **Offline** shutdown receipt does not mean all runs have stopped. Check sessions and selected tasks with unconfirmed stops, remaining background tasks, and whether cleanup was confirmed. If the scope has changed, shutdown is unconfirmed, or remaining tasks cannot be verified, use **Review again** or **Check remaining tasks** to read the latest scope before deciding whether to retry stopping.

Stopping execution does not guarantee cancellation of requests already accepted by external services. Retry, skip, and continuation options depend on the task; some operations cannot resume from the point of interruption.

## Exception Handling During Execution

The workflow panel also shows failures at run level, including startup or connection errors before any node begins. Absence of a failed node does not mean success. Read the run failure message and check completed actions before reconnecting or retrying.

When the agent encounters problems, it takes different handling approaches based on the situation:

### Automatic Retry

For temporary errors such as network timeouts, a tool or agent may retry under its applicable retry policy. Not every failure is automatically retried; the count below is an example:

```
⚠️ Step 4 execution failed: File read timeout
   Retrying automatically... (1/3)
   ✅ Retry successful
```

### Proactive Reporting

For problems it cannot solve on its own, the agent proactively tells you:

```
Agent: "Step 4 encountered a problem:

        ⚠️ Contract file clause 13 references an attachment (Attachment C: Equipment Specification),
        but I didn't find this attachment.

        Please choose:
        1. Provide Attachment C file
        2. Skip this step, mark 'missing Attachment C' in report
        3. Pause task, I'll handle it later"
```

### Inserting New Instructions During Execution

You can supplement instructions to the agent at any time during execution:

```
You: "Wait, clause 12's confidentiality period also needs special attention,
    if it exceeds 5 years mark it as a risk."

Agent: "Received, I will add confidentiality period check in subsequent steps.
        Current step unaffected, will incorporate in step 5 (comprehensive assessment)."
```

## Approval and Waiting in Delegated Tasks

Execution approval decides whether an operation may proceed; task acceptance checks the deliverable. These are not the same state. A child Agent may request approval while executing a command or tool. DesireCore displays the request and final decision in the child conversation and **mirrors both into the parent Agent conversation that started the delegation**. Notifications also prefer the parent conversation, so you do not need to switch panels just to approve the child operation.

| Approval mode | Waiting behavior during delegation |
|---|---|
| **AI Approval** | You can decide within 30 seconds; at expiry, the AI suggestion approves or rejects, or the operation is denied when no suggestion is available |
| **Always Ask / Allowlist miss / External Tools Only** | Waits for a human decision and does not reject merely because an ordinary approval countdown elapsed |
| **Allow All** | Skips ordinary confirmation, while deny lists, file scope, and tool permissions remain active |

A synchronous delegation has a separate wait limit. If the parent receives a “wait timed out” result first, the child task has not necessarily ended: it may still be running in the background or waiting for your approval. The timeout notice includes an available task reference; the parent can continue waiting, ignore a later result, or terminate the child task when supported.

:::info Next Step
During execution, certain high-risk operations will trigger "Human Gate" confirmation. Go to [Human Gate Confirmation Mechanism](./04-human-gate.md) for details.
:::

:::tip Will the task run for half an hour or longer?
See [Long-running tasks](./07-long-running-tasks.md) for instructions on saving stage progress, running commands in the background, and resuming from existing results after an interruption.
:::
