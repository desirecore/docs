---
title: What is Delegation Interaction
description: Use a contract review example to specify a task, inspect the plan, and check results.
keywords: [delegation interaction, delegation, apprenticeship, AI interaction, DesireCore]
---

# What is Delegation Interaction

When you delegate a task, describe the result, the materials the agent may use, and the actions you want to review. For example, try this request for a preliminary contract review.

> Check the purchase agreement against the attached checklist. List clause numbers, excerpts, and questions for legal review. Show me the plan first. Leave the original unchanged and do not send email.

For recurring reviews, save the steps as a skill and try it on another contract to check whether the rules fit.

## Three Key Features of Delegation Interaction

### 1. Teachable

You can teach the agent "how to do things" in natural language. No coding required, no dragging and dropping flowcharts. Just like talking to a colleague, tell it your experience, standards, and preferences.

> "When reviewing contracts, first look at the penalty clauses. If the penalty exceeds 30% of the contract amount, mark it as high risk."

Once you’ve saved this rule, test it on examples with different penalty percentages.

### 2. Delegable

Once taught, you can delegate tasks to the agent. It first creates or updates a plan in the workspace, lets you review and revise it through natural conversation, and then executes within the permissions you allow.

> "Help me review this procurement contract."

Say “Plan only” to review the plan first. Otherwise, the agent can proceed with authorized steps. Check tool permissions and approval settings before delegating sensitive actions.

### 3. Auditable

Check the receipt for tool calls, results, and errors. Compare clause references and excerpts with the original contract. If anything is wrong, identify the clause and ask for another review. For file changes, check which files the checkpoint covers before restoring them.

:::info Next Step
Ready to start? Go to the [Six Primitives Complete Guide](./02-six-primitives.md) to learn how to interact with your agent.
:::
