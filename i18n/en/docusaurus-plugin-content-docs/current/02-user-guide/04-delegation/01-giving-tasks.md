---
title: Giving Tasks
description: Learn how to clearly describe a task to your agent, and the difference between "giving a task" and "simple inquiry."
keywords: [giving tasks, delegation, task description, delegate, task scope]
last-reviewed: 2026-07-22
---

# Giving Tasks

You've taught the agent rules and examples; now it's time to hand over the work.

## The Difference Between "Giving a Task" and "Simple Inquiry"

There is no need to switch to a special mode. Say directly what you want to know or what you want the agent to do. These are two common kinds of request, not an exhaustive list of intents:

| Type | What You're Doing | Agent's Response | Example |
|------|-------------------|------------------|---------|
| **Simple Inquiry** | Asking for information or advice | Answer directly; use authorized read-only tools when facts need checking | "What should I look out for in a contract’s penalty clause?" |
| **Giving a Task** | Delegating work that needs execution or a deliverable | Check the goal, scope, and permissions; prepare a plan when required, then execute | "Help me review this procurement contract and produce a report." |

The same phrase, “check this,” could mean reading a status, running tests, changing a file, or publishing a result. State the outcome you need and say explicitly if you only want an explanation or allow read-only inspection. In an ordinary chat that is not linked to a Global Task Board item, a simple, clearly scoped read-only inquiry does not require creating a persistent plan or task.

:::tip How to Let the Agent Know You're Giving a Task?
You can use action-oriented expressions:

- "Help me review..." / "Help me write..." / "Help me organize..."
- "Take this document..." / "Check..."
- "I need you to complete..."

If you only want an explanation or advice, try:
- "What is..." / "What do you think..." / "Explain..."
:::

## How to Clearly Describe a Task

A good task description lets the agent complete work faster and more accurately. A complete task description contains four elements:

### 1. What to Do (Goal)

Clearly state the result you want:

```
You: "Help me review the procurement contract in the attachment and output a review report."
```

### 2. How to Do It (Standards)

If you have specific requirements or standards:

```
You: "Focus on penalty clauses, payment terms, and warranty period when reviewing.
    Use the template I taught you last time for the report format."
```

:::info If You've Taught Rules Before
If you have taught the agent contract review rules, refer to the saved rules or template instead of repeating everything. For important work, check the current version, applicability, and actual output; teaching a rule before does not guarantee that this task will use it correctly.
:::

### 3. Scope and Boundaries

Let the agent know what should and shouldn't be done:

```
You: "Only look at the main body of the contract, no need to review appendices and attachments.
    If you find major risks, tell me first, don't directly send revision suggestions to the other party.
    Save the report in output/ and leave the source contract unchanged."
```

### 4. Time and Priority (Optional)

If there is urgency, state the deadline:

```
You: "This contract is quite urgent, need review results by 3 PM this afternoon."
```

A deadline is a business requirement, not a scheduled job or a guarantee of on-time completion. Check actual progress against it.

## Good Task Description Examples

:::tip Good Task Description vs. Vague Task Description

**Good Description**:
> "Help me review the 'XX Technology Procurement Contract.pdf' in the attachment. Focus on checking whether penalty clauses and payment terms meet company standards. Use the review report template I taught you before for the output format. If there are high-risk clauses, highlight them in red in the report."

**Vague Description**:
> "Take a look at this contract and see if there are any problems."

---

**Good Description**:
> "Help me write an email to Director Zhang telling him that next Tuesday's meeting is moved to Wednesday at 2 PM because of a conference room conflict. Tone should be formal but friendly, keep it brief. Draft it only; do not send it."

**Vague Description**:
> "Help me write an email."

---

**Good Description**:
> "Organize last week's sales data (Excel in attachment), group statistics by region, and find the 3 regions with the fastest year-over-year growth. Output as a concise data table plus a summary analysis."

**Vague Description**:
> "Help me analyze the data."
:::

## What Happens After Giving a Task

This diagram shows a typical execution task. As of the released v10.0.228, work involving actual operations, persistent changes, delegation, or multi-step delivery requires creating or reading a plan within the authorized scope first. When working on a linked Global Task Board item, the agent also has to check its matching task plan and actual claim or review permissions. An ordinary clarification or simple read-only inquiry not linked to a task does not require creating a new plan.

```mermaid
flowchart TD
    accTitle: How the agent checks goals and permissions, plans, executes and verifies output
    A["You assign a task"]:::info --> B{"Required operations authorized?"}
    B -->|Scope or permission unclear| C["Clarify and wait for your reply"]:::caution
    C --> B
    B -->|Authorized and needs execution| D["Prepare plan, clarify goal if needed"]
    D --> E["Execute after prerequisites are met"]
    E -->|Action needs approval| F["Pause and wait for approval"]:::caution
    F -->|Approved| E
    F -->|Denied or not authorized| H["Stop the restricted action and explain"]
    E -->|Execution ends| G["Verify actual results and deliver"]:::accent
```

A plan is not approval or proof that work is complete. If a required plan file cannot be written within the permitted scope, the agent should explain the conflict and wait for clarification rather than bypass the restriction. Check actual progress using plans, task records, tool results, and deliverable files. Approved means the operation is allowed; you still need to verify actual execution and success.

In official v10.0.235, if a task requires you to clarify details through a question card, and submission fails while the question is still waiting, the interface may show “Answer not delivered. Your draft is kept locally, please retry.” Review your answer and try submitting it again. If the question has been interrupted, selections, text, and notes you entered but did not deliver may appear in the notice “This question has ended. Your answer was not sent”. Choose Copy answer to copy the text to the clipboard, then paste it elsewhere if you need to keep it; if copying fails, select the text directly in the notice. The notice does not disappear automatically and remains visible after copying, but does not persist after closing the notice or window, exiting the app, refreshing the page, switching accounts, or signing out. It does not automatically resubmit or send the answer to the Agent. If the details are still needed, check the current task and conversation before sending the relevant content as a normal message. Answering a question does not itself approve another operation.

## Task Scope Control

Use your task description to tell the agent which decisions it may make itself and which require asking you first. These are constraints on this task, not approval-mode switches.

| Control Level | Applicable Scenario | Expression |
|---------------|---------------------|------------|
| **Autonomy within scope** | Low-risk, repetitive tasks | "Proceed within the scope above and ask me about new risks first" |
| **Key Node Confirmation** | Medium-risk tasks | "Ask me about important decisions, use your judgment for the rest" |
| **Step-by-Step Confirmation** | High-risk or first-time execution | "Explain each work step and wait for my confirmation before taking it" |

These requests do not increase the agent’s permissions, change approval settings automatically, or override required human gates. Even if you permit independent handling, tool, file, and conversation permissions still apply.

:::info Next Step
Work that requires a plan can create or read a Plan in an authorized working directory. See [Plan Files and Natural Collaboration](./02-plan-confirmation.md) to learn how to review, edit, and revise it through natural conversation.
:::
