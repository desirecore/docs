---
title: Hardened/Flexible/Human Gate
description: Learn to distinguish rule-based operations, model judgment, and human confirmation, and verify the actual results.
keywords: [hardened step, flexible step, human gate, Hardened, Flexible, Human Gate, controllability]
---

# Hardened/Flexible/Human Gate

## Why Step Classification is Needed

Imagine: you ask AI to "process this month's expense reimbursements." In this task, some steps are deterministic (calculating amounts), some require AI judgment (categorizing expense items), and some must be decided by you (for example, you decide that reimbursements over 5,000 yuan require approval).

Without distinguishing these steps, either you wouldn't dare delegate the task to AI (what if it makes decisions on its own?), or you'd have to watch the whole time (in which case you might as well do it yourself).

Use the three concepts below to organize work: which operations follow rules, which require the agent's judgment, and which need a human decision. Not every action in an ordinary conversation has one of these labels; workflows also contain distinct execution nodes such as triggers, code, models, and agents.

## Three Step Types

### Hardened Step

**Execution according to rules set in advance.**

Hardened steps work well when you can define the handling method in advance, such as using the same formula to calculate an amount. Results are normally reproducible when the rules, inputs, and execution environment are unchanged. Database contents, external services, time, or environment changes can still affect results, and execution can time out or fail.

**Characteristics**:
- Based on rules, decision trees, fixed templates, or fixed API calls
- Results are normally reviewable and reproducible under the same conditions
- Rules or code can complete this step without the model deciding the method at runtime; the action may still have side effects or require approval

**Examples**:
- Calculating reimbursement amounts (mathematical operations)
- Formatting documents according to templates (fixed templates)
- Querying records in a database (fixed queries)
- Sending notifications in standard formats (fixed content)

### Flexible Step

**The agent has room for autonomous judgment.**

Flexible steps require AI model reasoning, generation, or induction capabilities. Like an experienced employee, applying their judgment within guidelines to handle problems.

**Characteristics**:
- Involves AI/LLM reasoning, text generation, information induction
- Results may vary depending on context
- Operates within behavioral rules, tool permissions, and approval settings; drafting a message does not authorize sending it

**Examples**:
- Analyzing risky clauses in contracts (requires understanding and judgment)
- Writing email replies (requires text generation)
- Summarizing meeting points (requires information extraction)
- Deciding task priority sorting (requires comprehensive judgment)

### Human Gate

**Introduce a confirmation point where a human decision is needed.**

If a workflow contains a human approval node, reaching it waits for a human response. Ordinary tool or command approvals in chat are a separate kind of pre-execution confirmation: whether you must decide depends on actual permissions, tool rules, the [approval mode and run conditions](../02-user-guide/04-delegation/04-human-gate.md), not just the step's name.

**Characteristics**:
- A workflow waits for a response at a human approval node
- The configured node can offer approve, reject, or modify; rejection can end the workflow
- Specify business thresholds, recipients, or sensitive actions in the task requirements. To make a workflow wait for a human response, configure the corresponding node. Examples are not built-in thresholds or an automatic approval list

**Examples**:
- Confirming content before sending emails (external communication)
- Payment operations exceeding amount thresholds (financial risk)
- Deleting or modifying important files (data security)
- Publishing content externally (brand risk)

## Comparison Table of Three Step Types

| Dimension | Hardened Step | Flexible Step | Human Gate |
|-----------|--------------|---------------|------------|
| **Executor** | Rules/Code | AI Model | Human |
| **Determinism** | Depends on rules, inputs, and environment | Has room for judgment | Depends on human decision |
| **Speed** | Depends on actual execution | Depends on the model and task | Depends on human response |
| **Risk** | Incorrect rules, changing data, and side effects can create risk | Check judgment and generated outputs | Human confirmation is a control, not a guarantee of correct or successful execution |
| **Analogy** | Assembly line worker | Experienced employee | Node requiring approval |
| **Applicable Scenarios** | Operations with clear rules | Requires understanding and judgment | High-risk or sensitive operations |

## When to Use Which Step Type

### Scenarios Suitable for Hardened Steps

- Calculations with clear formulas or rules
- Data format conversion
- Template filling
- Status checks and conditional judgments

### Scenarios Suitable for Flexible Steps

- Text understanding and generation
- Information extraction and induction
- Multi-factor comprehensive judgment
- Creative work

### Scenarios Suitable for Human Gates

These are situations where defining confirmation requirements in advance is useful, not a list of mandatory default approval triggers:

- Operations involving money
- External communication (emails, messages)
- Deletion or irreversible operations
- Involving privacy or sensitive information
- First-time execution of a new type of task

## Practical Operation Example

Taking "Help me review this contract" as an example:

| Step | Type | Description |
|------|------|-------------|
| 1. Parse contract format | Hardened | Extract contract section structure |
| 2. Identify key clauses | Flexible | AI understands clause meanings and marks risks |
| 3. Calculate penalty ratio | Hardened | Calculate according to formula, compare with threshold |
| 4. Write review comments | Flexible | AI generates professional review report |
| 5. Confirm whether to send to client | Human Gate | Wait for the specified human confirmation; actual sending still requires permissions and applicable approval |

These classifications describe the approach, not evidence of execution success. Before accepting the work, inspect actual workflow node runs, tool calls, available approval records, and saved outputs. An ordinary task receipt may not label every step with one of these three types. Before sending a contract externally, check the recipient and attachment; verify the actual sending result at the destination service. Approval alone does not mean the message was delivered.

## Next Steps

- Want to understand the "work report" after companions finish? Read [Receipt System](./receipt-system)
- Want to understand overall safety guarantees? Read [Three-Layer Controllability](./three-layer-control)
