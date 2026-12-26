---
title: Plan Files and Natural Collaboration
description: Learn when a plan is needed, how to ask for confirmation first, and how to review and save plans.
keywords: [plan, confirmation, review, steps, execution plan]
---

# Plan Files and Natural Collaboration

A plan organizes complex work; it is not a fixed chat mode. Ask the agent to explain its approach first, or explicitly wait for your confirmation before acting. Simple questions do not necessarily need a plan file.

## Why Plan Confirmation is Needed

Before important work, review the goal, steps, constraints and checks. This helps catch misunderstandings, fill gaps and agree on boundaries. For example, before reviewing a procurement contract, agree on the rules, preserve the original and save the report as a draft.

## When Does the Agent Automatically Make a Plan

| Task characteristic | Approach |
|---|---|
| Simple, clearly scoped read-only queries or explanations that fit in one answer | Usually answer directly; the number of reads alone does not decide |
| File edits, tests or calculations, operations changing external state, complex deliverables, work across turns or delegation | Prepare or read the applicable plan under the planning protocol before starting |
| Permission does not allow saving a required plan | Explain the conflict and ask for permission; "just do it" does not bypass the restriction |

For task-board work using the v10.0.228 planning protocol, performing the work and changing the task also requires a valid plan matching the current task identity. Viewing a task is not the same as doing its work; a different task's plan cannot automatically be reused. Task-board rules may differ across versions; check the actual task state and permission prompts.

## What the Plan Contains

![Execution Plan](/img/user-guide/delegation/plan-confirmation-en.svg)

The illustration explains the parts of a plan; it does not depict a dedicated current Plan Mode or fixed approval interface. Plans typically describe goals, constraints, steps, risks, deliverables and verification.

### Plan File Structure

This is an example for an ordinary agent workspace. Saving a plan must respect the actual allowed working directory and permissions.

```yaml
---
schema: 1
id: plan-review-contract
title: Review procurement contract
revision: "000001"
parent_revision: null
created_at: 2026-07-27T10:00:00+08:00
updated_at: 2026-07-27T10:00:00+08:00
workdir: /path/to/workspace
plan_path: /path/to/workspace/.desirecore/plans/plan-review-contract/PLAN.md
scope: agent
related_workdirs: []
---

# Review procurement contract

## Goal
Review the attached procurement contract, identifying legal and commercial risks.

## Constraints
- Follow previously taught contract review rules
- Do not modify the original contract file

## Steps
1. Parse the contract PDF, extract clause text
2. Check each clause against taught rules (penalties, payment terms, etc.)
3. Adaptively analyze imported equipment clauses
4. Generate review report
5. Save draft and wait for confirmation

## Verification
- Report covers all taught rules
- No overlooked high-risk clauses
```

**Frontmatter fields**:

| Field | Description |
|---|---|
| `schema` | Always `1` |
| `id` | Plan identifier |
| `title` | Plan title |
| `revision` | Six-digit revision, initially `"000001"` |
| `parent_revision` | Previous revision (`null` for the first revision) |
| `created_at` | Creation time (ISO 8601) |
| `updated_at` | Last update time |
| `workdir` | Absolute working directory |
| `plan_path` | Absolute path of the plan file |
| `scope` | Scope (`agent` or `team`) |
| `related_workdirs` | Related working directories |

Team plans also require the correct team identity. For task-bound plans in v10.0.228, the initial revision records the actual `task_ref.board_id` and `task_ref.task_id`; do not guess or rebind them. The body is free-form Markdown without mandatory step labels.

### Step Type Explanation

| Description in the plan | What it means |
|---|---|
| Follow a rule | Specify the input, rule and verification |
| Requires judgment | Identify what the agent needs to analyze |
| Requires human confirmation | Wait for explicit permission before the relevant action |

Risk notes are reminders and agreements; they do not automatically turn plan text into tool approvals. Actual actions still follow the approval mode, tool permissions and file access rules.

## Asking the Agent to Plan First {#asking-the-agent-to-always-plan-first}

If you want to confirm the approach before work starts on this request, use ordinary conversation or the send menu. There is no need to switch a global mode.

### Method 1: Use the options for this message {#method-1-click-the--button}

Open the menu beside the send button and select "Confirm plan before execution". It applies only to this message: give a brief approach, wait for explicit confirmation, and do not edit files or perform actions with external effects beforehand.

### Method 2: Ask in ordinary language {#method-2-keyboard-shortcut-shift--tab}

For example: "Give me a brief plan first and wait for my explicit confirmation before executing. Do not edit files or take actions with external effects before that."

### Method 3: Keep using the conversation {#method-3-slash-command-plan}

In versions using the file-based planning protocol, `/plan`, `Shift + Tab` and the old purple Plan Mode are not entry points to rely on. Use the send option or natural language above.

### One-time confirmation versus default judgment {#forced-mode-vs-auto-judgment}

| Scenario | Recommendation |
|---|---|
| Ask a simple question | Ask directly |
| Want to review important work first | Use this message's send option or explicitly request confirmation |
| Already authorized complex work without extra review | The agent should still obey required plan-saving and execution permissions |

## How to Review the Plan

### 1. Are Steps Complete?

Check that your goal, important rules and final acceptance are covered.

### 2. Are Step Types Reasonable?

Distinguish work with clear rules, work requiring analysis, and decisions that need your input.

### 3. Are Risk Warnings in Place?

Identify actions that may affect original files, external services, costs or other irreversible outcomes. Do not rely on risk labels as automatic authorization.

### 4. Human Gate Settings

State which actual operations must wait for your confirmation. Confirming the plan neither authorizes every tool operation nor means that an operation has been performed.

### 5. Is the Critical Files List Reasonable?

Check the directories that can be read or written, which files may be modified and which must remain unchanged.

## How to respond to a plan {#three-approval-options}

Say "proceed with this plan", "revise these points first", or "pause; do not execute". You do not need to wait for a fixed three-button approval card. Actual operation approval still follows permissions.

## Modifying the Plan

For example: "Check imported equipment clauses against the existing rules; save the report as a draft, do not send it." The agent should update the matching plan. If persistence is needed, check whether the files were actually saved; an in-memory plan or partial save is not success. If files conflict, permission is denied or the save outcome is uncertain, inspect the current state first rather than overwrite history or rely on an unconfirmed version.

## Quick Confirmation

For familiar work, say "No extra plan review is needed; follow our existing agreement." This does not waive the planning protocol, tool approvals or other authorization requirements.

## Where Plan Files Live

In versions using the file-based planning protocol, the usual location is `.desirecore/plans/<plan-id>/PLAN.md` under the actual allowed working directory, with the initial history file at `revisions/000001.md`. Revisions are appended under the protocol; the latest PLAN.md and the corresponding history revision should have matching content. The two files are not written as one atomic operation.

- Open and compare the ordinary Markdown files; do not store sensitive information in plans.
- Team plans must use the actual authorized team directory and the designated agent as writer. Other agents' access depends on permissions, not simply which agent is selected.
- You and your team decide whether to use Git. Saving a plan does not automatically commit, push or migrate old plans.
- Valid task identity, claiming, status and acceptance are still determined by actual task-board tool results. Plan text does not perform these operations.

:::info Next Step
Go to [Execution Monitoring](./03-execution-monitoring.md) to see records of work actually starting, stopping and completing.
:::
