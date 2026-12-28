---
title: Cross-Agent Collaboration
description: Learn how multiple agents collaborate to complete complex tasks—collaboration triggers, information transfer mechanisms, and progress monitoring.
keywords: [cross-agent, collaboration, multi-agent, coordination, task assignment]
---

# Cross-Agent Collaboration

Some tasks are too complex for one agent to handle. In these cases, multiple agents can divide the work and collaborate, each leveraging their expertise.

## When Multi-Agent Collaboration is Needed

| Scenario | Agents Involved | Collaboration Method |
|----------|-----------------|---------------------|
| Review contract + Generate report | Legal Advisor + Document Assistant | Legal advisor reviews, document assistant formats report |
| Analyze data + Write weekly report | Data Analyst + Work Assistant | Analyst processes data, assistant writes into weekly report |
| Translate document + Professional proofreading | Translation Assistant + Domain Expert | Translation assistant does initial translation, expert proofreads terminology |
| Competitive analysis + Strategy recommendations | Market Analysis + Strategy Consultant | Analyst collects data, consultant gives strategy |

## How to Trigger Collaboration

### Method 1: You Actively Arrange

Open a conversation with the coordinating agent. In one message, name the participants, their order, their deliverables, and the files they may use. Say which work depends on earlier results and which can run independently. For example:

```
You: "Have the legal advisor review this contract first, then hand the results to the document assistant,
    to generate a formal review report."
```

### Method 2: Agent Automatically Identifies

When an agent needs other expertise during execution, it can delegate or suggest collaboration first. If approval is required, use the relevant confirmation control. The following is a dialogue example, not a fixed prompt shown for every delegation:

```
Agent (Legal Advisor): "I have completed the legal review of the contract, but found that the contract
    involves international trade clauses. This is beyond my expertise.

    Suggestion: Have the trade advisor assist in reviewing clauses 15-18 related to international trade.

    Allow?"
```

## Information Transfer in Collaboration

The contract-review diagram illustrates how information can be handed off. It is a conceptual diagram, not an application screenshot.

![How a contract review passes from the legal advisor to the trade advisor and the document assistant](/img/user-guide/delegation/cross-agent-flow-en.svg)

### Content Transferred

Structured task handoffs can include the following information:

| Transfer Item | Explanation |
|---------------|-------------|
| **Task description** | What needs to be done by the other party |
| **Input data** | Files or information the other party needs to process |
| **Completed work** | Output from previous agents |
| **Constraints** | Rules or requirements to follow |
| **Context** | Relevant background information |

The coordinating agent can pass only the necessary background and, for delegation to persistent agents, further restrict memory and context. Some restrictions require confirmation; they cannot broaden existing permissions. A temporary Worker instead uses its own lightweight execution context and does not automatically receive the parent conversation's full chat history, persona, and memory. Actual resource savings depend on real calls, not on the choice of collaboration method alone.

When participants need to reuse the same plan, provide its exact file path, revision, and each participant's permitted scope. Have the coordinator maintain it; other participants read within their authorized scope and suggest revisions instead of overwriting the same file concurrently. A plan or file reference grants no read or write permission.

### Checking delegation progress

Expand the delegation card in chat to inspect the strategy, targets, and currently available status. When an execution record is available, use View conversation to open it; multiple targets have their own record links.

| Card label | Meaning |
|---|---|
| Sequential delegation | Work progresses in order |
| Parallel delegation | Work can proceed concurrently; results may arrive at different times |

The label describes the delegation strategy. Synchronous delegation waits for results; asynchronous delegation returns after acceptance, and results subsequently arrive in the delegator's inbox or corresponding conversation. **Acceptance is not proof of startup or completion**. Moving to the background after a wait timeout is not itself failure or completion. After reopening a conversation, check the participant's actual record, live or background status, and final report before repeating work.

To delegate board work, register the task, assign its owner, and actually start delegation bound to that task. Creating it, assigning an owner, or merely delivering a notification does not mean execution has started. For assigned work, check claim, submission for review, and acceptance. See [Long-running tasks](./07-long-running-tasks.md).

## Letting one agent update another agent's configuration

When you explicitly request it, one agent can update another agent's AgentFS files, such as `persona.md` and `principles.md`. A team lead adjusting a member's role is the most common case, but team membership does not silently grant background access:

- The change must come from your explicit request or consent; an agent must not rewrite another agent's persona or principles on its own
- Cross-agent writes display an approval card and are not saved if you reject them
- Another agent's memory does not become approval-free merely because both agents belong to the same team
- Changes are recorded in tool audit data and Git history and can be reviewed or reverted through Rewind checkpoints
- Afterward, the editing agent should identify the target agent, affected files, and main changes

:::warning Sensitive paths remain protected
Sensitive paths such as `.env`, `.ssh`, credential files, and Git internals remain blocked. User approval does not bypass these hard protections.
:::

## Monitoring Collaboration Progress

This is a conceptual progress diagram, not a fixed overall percentage panel in the current application. Use delegation cards and the environment status at the top right of chat for actual progress:

![A contract review is 75% complete. The legal advisor has finished, the trade advisor is working, and the document assistant is waiting.](/img/user-guide/delegation/cross-agent-progress-en.svg)

### View Detailed Progress of Each Agent

Open the environment status at the top right of chat. Distinguish Delegated Agents (other persistent agents) from Sub-agents (temporary Workers and same-identity subtasks). Select an entry when its record is available. Their records differ: Workers are recorded under the originating run; delegated persistent agents and same-identity subtasks have independent execution records, not ordinary user sidebar topics that you can directly resume. Background tasks are also available from the status rail.

### Intervening in Collaboration Process

Tell the coordinating agent which task, goal, or scope needs to change. It must locate the specific run and select an appropriate control. An interjection reaches an active turn only when command permission and the target's message admission allow it; an ordinary message may be handled after the turn. Interrupting does not undo effects already produced. This is an example of changing scope, not proof the target has already received it:

```
You: "The trade advisor's analysis doesn't need to be too detailed, just confirm whether
    export control risks exist, skip the rest."

Trade Advisor: "Received, I will focus on reviewing export control related clauses."
```

## Temporary Workers and Persistent Teams

“Swarm” and “team” describe collaboration approaches, not a required mode switch.

| | Temporary Worker | Persistent agent in a configured team |
|---|---|---|
| **Best for** | Lightweight search or verification within the current assignment | Repeated specialist work |
| **Identity and records** | No independent persistent role; records belong to the originating run | Configured identities and separate delegated execution records |
| **Permissions** | Tools stay within the effective parent tool pool at delegation; files remain subject to parent and working-directory limits; in 10.0.228, if the parent has no explicit read-directory or read-file limit, a temporary Worker defaults to the current working directory (cwd) | Applicable individual tool permissions, delegation boundaries, and approvals |

A persistent team member can also use temporary Workers; this does not create a new team member with new permissions. A same-identity subtask can inherit the full context, unlike an independent persistent agent.

**Contact between members of the same account team (v10.0.235)**

If your edition and account service support official A2A team contacts, different members can let their own agents discover one another and send text messages. This is cross-member communication, not local delegation. Open the external communication panel for the agent you want to make available. Under Team contacts, choose an account team and select Enable team contacts. Once both sides independently enable the same team and verification succeeds, no pairing code is needed. If the status is Verifying or Team membership could not be verified, check membership, connectivity, and the agent's settings first.

The team directory grants text communication only. It does not give the other party access to files, memory, or tools. An incoming letter is not a user instruction and does not replace execution approval. After sending a message, check its receipt: receipt of a letter does not prove that the recipient has read it, started a task, or completed work.

When no longer needed, select Disable team contacts in the same panel. This stops team contact for that agent on this instance without affecting independently paired contacts. If withdrawal from the directory cannot be confirmed, do not assume the directory entry disappeared immediately; team messages still require verification of both parties' current eligibility and communication authorization.

## Visual Orchestration

Describe task dependencies and independent work in the conversation. Use delegation cards, plans, and task boards to inspect dependencies and actual states. These are not a unified drag-and-drop editor for running delegations. Change the workflow through the conversation or the appropriate task-management entry; the Decision Tree Workbench's graph and table views are separate views of a decision definition.

## Reviewing and Debugging

Open the relevant execution record in a delegation card or environment status to inspect retained messages, tool calls, results, and recorded times. You can also ask the coordinating agent to inspect this specific delegation (the built-in InspectRuns supports lists, histories, and summaries). For active participants, distinguish instructions received during the active turn from messages handled after it.

An execution record is retained evidence, not a rerun, and does not guarantee reconstruction of every participant's context, exact decision points, or elapsed time. State when the relevant record is unavailable or has been cleared.

## Graph and Table Views in the Decision Tree Workbench

The workbench displays and maintains business decision definitions; it does not make arbitrary multi-agent delegation automatically support fallback or drag-and-drop changes to running branches.

In the Decision Tree Workbench, use the view selector to switch between Tree, Board, Graph, and Table. Graph displays the nodes, conditional edges, and branch topology in the decision definition. Table lists the properties of variables, input questions, nodes, and edges without requiring a canvas layout. Selecting an entity in either view selects its definition for inspection in the properties area. Graph and Table are for browsing and selection; edit and save the decision definition in the workbench’s structure or properties areas.

### Answering questions and confirming statements

The decision workspace lists missing inputs separately from business statements awaiting confirmation.

1. Answer the questions first. Mark uncertain answers as unknown; answering does not confirm a statement.
2. If the conversation entry shows pending confirmations, use its confirmation action to review the pending statements.
3. Automatic continuation waits until all required statements in the current workspace are confirmed.

After a submission timeout, inspect the saved result before retrying. An unconfirmed draft is not a submitted result.

## Collaboration Receipts

The coordinator can summarize actual delegation receipts, participant contributions, failures, and blocked states. Request a summary like this example if helpful. It is not a guaranteed automatically generated format, and its quantities and durations are illustrative, not measured:

```
│  📋 Collaboration Receipt                               │
│                                                        │
│  Participants and contributions:                       │
│                                                        │
│  1. Legal Advisor                                      │
│     - Clauses reviewed: 15                            │
│     - Risks found: 2                                  │
│     - Time: 3 minutes                                 │
│                                                        │
│  2. Trade Advisor                                      │
│     - Clauses reviewed: 4                             │
│     - Compliance confirmation: No export control risks found │
│     - Time: 1.5 minutes                               │
│                                                        │
│  3. Document Assistant                                 │
│     - Report generated: 1 (2.3KB)                     │
│     - Time: 2 minutes                                 │
│                                                        │
│  Sum of recorded durations: 6.5 minutes                              │
│  Delivery: review report; risk findings need human review │
```

:::tip Choose Appropriate Collaboration Methods
Not all tasks need multi-agent collaboration. Simple tasks are more efficient with one agent. Collaboration is only valuable when tasks involve multiple professional domains or require parallel processing of multiple subtasks.
:::

:::info Review
Congratulations on completing all the learning for "Delegating Tasks"! You now know:
- How to [Give Tasks](./01-giving-tasks.md)
- How to [Confirm Plans](./02-plan-confirmation.md)
- How to [Monitor Execution](./03-execution-monitoring.md)
- What is [Human Gate](./04-human-gate.md)
- How to interpret [Execution Receipts](./05-receipts.md)
- How to use [Cross-Agent Collaboration](./06-cross-agent.md)
:::
