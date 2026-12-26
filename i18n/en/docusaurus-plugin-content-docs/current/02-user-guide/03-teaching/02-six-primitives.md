---
title: Six Primitives Complete Guide
description: Understand Teach, Demonstrate, Clarify, Plan, Execute and Reflect, and how to use them in an illustrative procurement contract review.
keywords: [Six Primitives, Teach, Demonstrate, Clarify, Plan, Execute, Reflect, interaction primitives]
---

# Six Primitives Complete Guide

Teach, Demonstrate, Clarify, Plan, Execute and Reflect are ways to understand collaboration with an agent. Combine them as needed. Not every task must go through all six steps, and they are not six product modes you need to switch between.

## Six Primitives Overview

| Primitive | Verb | Typical Initiator | Meaning |
|-----------|------|--------------|---------|
| **Teach** | Tell | You | State goals, rules and exceptions; distinguish this task from long-term rules |
| **Demonstrate** | Show | You | Provide examples, counterexamples and reasons for handling them that way |
| **Clarify** | Ask | Agent | Fill in necessary conditions, including through ordinary conversation |
| **Plan** | Plan | Both | Agree on the approach, steps, authorization and verification |
| **Execute** | Do | Agent | Act within current authorization and check actual results |
| **Reflect** | Review | Both | Check outcomes, examine deviations and propose improvements; verify any actual long-term save |

## Understanding the Six Primitives Through a Complete Scenario

Here is a **hypothetical procurement contract review** to illustrate how these approaches can work together. The numbers are assumed internal review rules for this example, not universal legal standards. This section is not an actual reviewed contract, real application screenshot or execution receipt.

### Step 1: Teach—Tell It the Rules

First state your goals and review rules, for example:

```
For this procurement contract, check the following internal rules:
1. Penalties do not exceed 20% of the contract value.
2. Payment terms are at least 30 days.
3. The warranty period is at least 12 months.
4. Imported equipment contracts include a Chinese manual clause.
Use these rules only for this review; do not alter the original contract.
```

If you want the agent to follow a rule in the future, specify the intent to save it and its scope, then verify the actual rule file or memory write. Stating a rule alone does not prove it has been persisted or will always be applied correctly.

### Step 2: Demonstrate—Show It Examples

Rules alone may not be enough. Add historical examples you are authorized to provide:

```
Here is an authorized review example. Clause 8 specifies a penalty
of 50% of the contract value, above the example's 20% procurement
threshold. It was marked as strongly recommended for revision.
Follow this reporting style, but read actual clauses and amounts
from the new contract.
```

Examples help explain the decision method. They are not facts about the current contract and do not automatically override other business rules. Check that the agent understands which conditions apply to each contract.

### Step 3: Clarify—It Asks Proactively

When information is missing, the agent can ask in a message or a question card. For example:

```
This hypothetical contract involves imported equipment but does
not specify the country of origin.
Do different origins have different review standards?
Are there additional requirements to check?
```

Provide the missing conditions or explicitly defer those parts. Skipping, timing out or interrupting a question is not approval. If no answer is available, do not assume a missing condition is satisfied. Operations needing your separate authorization still follow the actual approval mechanism.

### Step 4: Plan—It Creates a Plan

For complex work, state the approach and necessary boundaries. For example:

```
Give me a review plan first and wait for explicit confirmation
before executing. Do not modify files or take actions with external
effects before confirmation.

Proposed checks:
1. Check penalties, payment terms and warranty.
2. Check imported equipment clauses and mark unverifiable items.
3. Prepare risk notes and a report draft under the agreed rules.
4. If sending the report, separately confirm recipients and final content.
```

You can also choose "Confirm plan before execution" beside the send button; it applies only to this message. Simple read-only questions do not necessarily require saving a plan file. Complex work and actual task-bound work using the v10.0.228 planning protocol have corresponding plan admission and permission requirements. A written approach, successful plan persistence, task claiming and execution authorization are separate. If necessary file writing is not permitted, resolve that permission conflict rather than skip the requirement.

:::info What are Deterministic, Adaptive, and Human Gate?
In this example, deterministic means checking according to clear rules; adaptive means analysis requiring judgment; a human gate means an operation that should wait for explicit permission. These ideas help communicate how work is divided. Stating them in an ordinary plan does not mean the system automatically creates fixed steps, runs a program or produces approval cards. Actual approval depends on tool rules, permissions, the approval mode and run state.

See [Execution Monitoring](../04-delegation/03-execution-monitoring.md) for details.
:::

### Step 5: Execute—It Executes the Task

Work within actual authorization and inspect progress and tool receipts. If you explicitly asked to confirm the plan first, the agent must wait for confirmation. Even after confirming a plan, operations that require separate authorization must not run ahead of it.

Below is an **illustrative result format**, not an actual completed review:

```
Clause 8: Penalty 15%, meets the example's rule.
Clause 5: Payment terms 15 days, below the example's threshold.
Clause 12: Warranty 24 months, meets the example's rule.
Chinese instruction manual clause: not found in the portion inspected;
further verification needed.
Report draft: verify actual save result; not sent.
```

Check the source text, the actual portion read and operation receipts. A requested tool is not necessarily running, and execution in progress is not completion. Distinguish failure, cancellation and unknown outcomes. Finding no clause in the portion examined is not proof that it is absent from the entire contract.

### Step 6: Reflect—It Reviews and Summarizes

Review actual outcomes, distinguishing confirmed matches, concerns, items requiring verification and actions not executed. Decide what should change next time:

```
In the illustrative data, two items meet the agreed standards.
Payment terms need attention; the Chinese manual clause still
needs verification.
Sending the report has not occurred.
Next time, identify the imported equipment attachments to inspect.
Show the proposed rule change and scope before deciding whether to save it.
```

Reflection does not guarantee that behavioral rules automatically change after every task. Inspect deliverables and actual receipts, then decide whether to save the experience for future work. Verify memory or file changes before treating them as saved.

## The Cycle of Six Primitives

The diagram illustrates one possible sequence, from teaching to execution and correction based on feedback. It is not a state machine that the system forces every task through:

```mermaid
flowchart TD
    accTitle: The cycle of six primitives from teaching to reflection
    A["Teach"]:::info --> B["Demonstrate"]
    B --> C["Clarify"]
    C --> D["Plan"]:::special
    D --> E["Execute"]
    E --> F["Reflect"]:::accent
    C --> F
    F -.-> A
```

You can ask a question directly, adjust an existing plan or retry a specific failure. Reliability depends on accurate rules, sufficient information, tools and actual verification. Additional rules and examples can also introduce conflicts or duplication, so review them regularly rather than assume every cycle automatically improves reliability.

## When to Use Which Primitive

The decision tree is a reference for natural ways to express intent, not a guarantee of automatic intent recognition or authorization.

![Decision tree for choosing how to interact with an agent](/img/user-guide/teaching/primitive-decision-tree-en.svg)

:::tip Small Tip
State what you actually need, as if speaking with a colleague. Make boundaries explicit: "for this task only," "save this for future work," or "show me the plan first and do not execute before confirmation." If the agent misunderstands, correct it and check actual results.
:::

## Deep Dive into Each Primitive

The following chapters describe the commonly used primitives:

- [Teaching Rules (Teach)](./03-teach-rules.md) — How to teach effective rules
- [Giving Examples (Demonstrate)](./04-demonstrate.md) — How to help the agent understand using examples
- [Learning Feedback](./05-learning-feedback.md) — How to check understanding and actual persistence
- [Undo and Forget](./06-undo-forget.md) — How to correct incorrect learning
