---
title: Intelligent Task Orchestration
description: Learn how agents divide, sequence, and assign tasks when preparing a client proposal.
keywords: [Task Orchestration, Intent Recognition, SOP, Workflow, Task Decomposition, Intelligent Scheduling]
---

# Intelligent Task Orchestration

For a client proposal, market research and competitor analysis can run in parallel. Drafting the proposal depends on both. **Task orchestration** means dividing work into subtasks, sequencing them, and involving agents with relevant skills when needed. Actual execution depends on the task, delegation, or workflow mechanism you use; not every complex request automatically creates a multi-agent flow.

## Describe the task

Specify the deliverable, available sources, and any steps that must finish first. Here are three common requests.

| What you say | Recognized as | Handling |
|---|---|---|
| "From now on, use a formal tone in emails" | Teaching | Confirm the content scope, then save a standing preference or rule |
| “Write a weekly report” | Single task | Handle in the current agent or delegate if needed |
| "Help me prepare next week's client proposal — needs market analysis, competitor comparison, and the proposal write-up" | Multi-step task | Divide as needed; choose an actual execution mechanism |

These are possible approaches, not a promise of fixed automatic classification or assignment. You can specify the target agent, expected deliverable, and steps that must await human confirmation.

### Task Decomposition

For a complex request, an agent can first make a plan and break work into smaller subtasks that are easier to execute and verify.

Take "help me prepare next week's client proposal" as an example. One possible decomposition is:

1. **Decompose subtasks**: market trend analysis, competitor data collection, competitor strengths/weaknesses comparison, proposal framework, proposal write-up, final formatting
2. **Analyze dependencies**: competitor comparison depends on the results of competitor data collection; the proposal write-up depends on conclusions from market analysis and competitor comparison
3. **Determine execution order**: market analysis and competitor data collection can run **in parallel** (they don't depend on each other); competitor comparison must wait for data collection to finish (**serial**); the proposal write-up waits for all upstream analyses to complete

Parallel work means prerequisites allow simultaneous execution; it does not guarantee an immediate start. To record explicit dependencies on a task board, create prerequisite tasks first and set dependencies when creating the downstream task. Claiming a task still checks whether prerequisites are complete. A completed prerequisite does not mean the downstream task has started; check actual delegation, permissions, and execution status.

### Choosing suitable agents {#automatic-capability-matching}

Once subtasks are defined, the current agent can suggest executors based on their roles, skills, and required permissions. You can also specify or check the targets. Delegating to other agents requires explicit targets; a temporary Worker can handle an independent subtask but is not another standing agent. Skill tags or historical performance do not establish a globally optimal assignment.

Continuing the client proposal, this is an example division of work, not a guaranteed system assignment:

| Subtask | Example executor | Why |
|---|---|---|
| Market trend analysis | Market Research Assistant | Has data retrieval and industry analysis skills |
| Competitor data collection | Market Research Assistant | Same as above; can run in parallel when capacity permits |
| Competitor strengths/weaknesses | Business Analyst | Specializes in structured comparison and SWOT analysis |
| Proposal write-up | Copywriting Expert | Skilled at organizing material and drafting proposals |
| Final formatting | Document Assistant | Expert in format conventions and visual layout |

If a target agent is busy, concurrent capacity is full, or approval is pending, work may queue or be blocked. The system does not guarantee that it automatically selects another agent. Reassignment depends on task-board permissions and work already performed; claiming, handoff, and review are distinct actions.

## Two Execution Modes

These are two ways to organize work. They use different execution mechanisms, not two settings that one engine switches automatically.

### Hardened Mode: SOP and Workflow

Picture a factory assembly line: what each station does, which tools are used, how long each step takes — it's all written in the operations manual. No matter who works today, the process is identical.

Hardened work is like that kind of assembly line. An SOP can document the procedure as a skill or instructions. When you need platform-governed structured execution, use a Workflow and check its definition, nodes, and execution revision. Workflow supports nodes such as code, model, agent, and human gates; a human gate can block until a real human responds. See [hardened step, flexible step, or human gate](./step-types). A natural-language SOP is not itself a platform-enforced workflow.

**When to use**:
- Business processes with high compliance requirements that need auditability
- Standardized tasks executed repeatedly (e.g., weekly report generation, customer onboarding)
- Scenarios where team collaboration requires unified standards

The biggest strength of hardened mode is being **predictable, auditable, and repeatable**.

### Flexible Mode: AI-Driven Orchestration

But not every task can have its flowchart drawn in advance. When you say "help me research what our competitors have been up to lately", even you may not know how many steps it'll take or which data sources are involved.

In flexible work, agents can dynamically plan execution paths based on the current context. It might first search public information, discover that a competitor just released a new product, and then add a "product analysis" subtask — all decided dynamically during execution.

**When to use**:
- Exploratory and research-oriented tasks
- Creative work (e.g., brainstorming, copywriting)
- Tasks where information is incomplete and adjustments need to happen along the way

The biggest strength of flexible mode is being **adaptive and able to handle uncertainty**.

:::tip The two modes can be mixed
You can combine a defined workflow and an agent’s dynamic planning, for example by gathering data using explicit nodes and then asking an agent to draft content. Specify where a fixed definition applies and where dynamic adjustments are allowed. Do not assume the system automatically chooses a workflow revision or execution mechanism.
:::

## End-to-End Status Tracking

Check actual status in the task board, delegation records, or Workflow run. These records offer different levels of execution evidence, not a guarantee that every problem is automatically recovered:

| Situation | System behavior |
|---|---|
| Subtask completes | Verify the deliverable and completion state; if acceptance is required, wait for review approval. Arrange eligible downstream work once prerequisites are complete |
| Queued or blocked | Check capacity, target availability, dependencies, permissions, or waiting for user input; address the blocking condition |
| Wait times out | A wait timeout does not necessarily mean execution failed or was cancelled. Check the original run before deciding to wait, resume, or delegate again |
| Subtask fails | Check the reason and effects already produced; use available resume, reopen, or reassign actions as appropriate |
| All deliverables are ready | Verify the deliverables and associated receipts individually; summarize them from the initiating agent when needed |

In official v10.0.235, when inspecting a submission summary on the task board, a long summary is collapsed initially. Select Show more to read the complete summary, then Show less; this does not change the submitted content. If a run reference is present, select View original to try to locate the answer from that time, rather than relying only on the summary or the latest reply in the conversation. If the notice reports newer replies or that the answer differs from what it was then, distinguish the original submission from later changes. If only the conversation opens and the notice says the original position was not recorded, that turn produced no answer, or the answer was withdrawn, do not treat the current display as the original answer. If the original was cleared, is gone, or is not accessible, only the summary may remain; follow the notice if it cannot be opened right now. A missing View original button does not prove that an answer was never written. Use these entries to inspect the actual deliverables, not as proof that the task has passed review.

For example, fan-out delegation to several agents can produce a batch receipt, but distinguish accepted, completed, and failed outcomes: acceptance does not mean delivery. For ordinary task boards, independent delegation, and Workflow, review the relevant records and artifacts separately rather than assuming a single complete combined receipt always exists. Before running work again, check whether the original run is still active, whether prerequisite results are valid, and what effects prior actions already produced to avoid duplicate execution.

## Next Steps

- Want to understand step controllability? Read [Hardened/Flexible/Human Gate](./step-types)
- Want to understand how multiple agents collaborate? Read [Cross-Agent Collaboration](../user-guide/delegation/cross-agent) in the user guide
- Want to understand the task receipt system? Read [Receipt System](./receipt-system)
