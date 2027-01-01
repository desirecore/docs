---
title: What is Delegation Interaction
description: Use a contract review example to specify a task, inspect the plan, and check results.
keywords: [delegation interaction, delegation, apprenticeship, AI interaction, DesireCore]
---

# What is Delegation Interaction

When you delegate a task, describe the result, materials the Agent may use, acceptance criteria and actions requiring your confirmation. This explanation follows the released v10.0.235 behavior, using a fictional preliminary contract-review example.

> First propose a preliminary review plan based on the authorized checklist, explaining how to verify clause numbers, excerpts and issues for legal counsel. Wait for my confirmation before beginning. Leave the original unchanged and do not send email.

For recurring reviews under the same internal criteria, organize reusable steps as a skill when saving is permitted, then verify with a new nonsensitive sample. An attachment reference does not establish that the complete material has been read; flag unverified content.

## Three Key Features of Delegation Interaction

### 1. Teachable

You can teach the agent "how to do things" in natural language. No coding required, no dragging and dropping flowcharts. Just like talking to a colleague, tell it your experience, standards, and preferences.

> "For this fictional company's internal preliminary review, check the breach clauses first. If liquidated damages exceed 30% of the contract value, flag them for focused human review. This percentage is an internal agreement, not a legal standard."

Specify whether the rule applies only now or should be reused. Verbal agreement does not prove it was saved. For long-term retention, write only within the permitted scope and verify the actual file location, content, scope and loading in a later task, then test samples with different percentages. See [Teaching Rules](./03-teach-rules.md) and [Giving Examples](./04-demonstrate.md).

### 2. Delegable

You can delegate work without teaching rules first each time. The official v10.0.235 release continues the workflow introduced in v10.0.231: for complex tasks, agree on goals, steps and acceptance criteria first, and save a plan file as needed for reuse or handoff. A missing plan file no longer blocks other authorized task operations. For a simple, clearly scoped read-only query or explanation, state your request directly. If saving is needed but writing is not permitted in the current scope, clarify first rather than bypassing the restriction. For work tied to a taskboard task, still check the actual task identity; a plan does not replace a task claim or authorization to act.

> "Within the permitted working directory, pre-review this procurement contract against the confirmed internal checklist. List the original clause locations, sources still to verify and a draft. Do not change the original."

If you only want a proposal, say “Give me the proposal only and wait for my confirmation before executing; no file changes or external side effects before confirmation.” If saving a plan file is allowed, specify that scope too. Confirming a proposal grants no extra permission; actual tool permissions, file access and approval settings still apply. See [Plan Files and Natural Collaboration](../04-delegation/02-plan-confirmation.md) and [Tool and Command Approval Modes](../11-security/05-ai-approval.md).

Responsibility, claims, status and acceptance in the taskboard are recorded by the actual task service, not determined by plan text. Acceptance of a delegation does not mean it has been executed or completed; use [Execution Monitoring](../04-delegation/03-execution-monitoring.md) to check actual status, blockers, deliverables and review results. Plan protocols may vary across versions; follow the actual released version and interface indications.

### 3. Auditable

Inspect the available [Execution Receipts](../04-delegation/05-receipts.md) and [Audit Trail](../11-security/03-audit-trail.md), distinguishing a request, actual execution, results and failures. A recorded request or proposal does not prove recipient delivery or business success. Within authorization, verify clause numbers and excerpts against the original contract and mark missing evidence. If anything is wrong, identify the clause and request re-review; assisted pre-review is not formal legal advice. For file changes, check actual file coverage and operations that may not be reversible in [Rewind and Checkpoints](../02-conversations/10-rewind-checkpoints.md) before deciding to restore.

:::info Next Step
Ready to start? Go to the [Six Primitives Complete Guide](./02-six-primitives.md) to learn how to interact with your agent.
:::
