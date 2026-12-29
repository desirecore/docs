---
title: Delegation Model
description: Learn six ways to guide an agent through a contract review.
keywords: [delegation, Delegation, interaction model, six primitives, teaching]
---

# Delegation Model

Ask a direct question to find the payment deadline in a contract. To review several agreements and produce a risk list, delegate the task with review criteria, an output format, and approval points.

## Six ways to guide a contract review

### 1. Teach

> "When reviewing contracts, first look at payment terms and breach clauses. If the penalty exceeds 30% of the contract amount, mark it in red to alert me."

This is an example internal review threshold, not a universal legal conclusion. Specify which agreements it applies to and any exceptions, then ask the companion to save it in an appropriate user preference, agent rule or skill. Check what was actually saved before trying it on one contract.

### 2. Demonstrate

> "Here's a contract I reviewed last time. Look at how I annotated it."

Give the companion examples, counter-examples and historical materials to help infer your working style. Identify which materials and rules may be reused long term; a demonstration alone does not prove they were saved or that a skill changed.

### 3. Clarify

> Companion: "This contract has two signing parties. Should I review them separately or treat them as related parties?"

When important facts affecting scope or judgment are missing, the companion should clarify them or identify missing facts and assumptions. Do not treat an inference as a verified contract fact.

### 4. Plan

> Companion: "I plan to complete this contract review in three steps: 1) Structure check 2) Clause risk analysis 3) Generate review report. If the report later needs to be sent to the other party, I will ask for confirmation immediately before sending it."

The official v10.0.235 release continues the workflow introduced in v10.0.231: for complex tasks, agree on goals, steps and deliverables with the companion first; save a versioned Plan file as needed for reuse or handoff. A missing plan file no longer blocks other authorized task operations, and for a simple, clearly scoped question you can state what you need directly. Review and adjust the plan through conversation, or edit the plan file when needed and available; you do not need to switch to a Plan mode or use a blanket “approve plan” button. A plan records steps and constraints, not a task claim or execution authorization.

### 5. Execute

Unless you explicitly ask for “plan only,” the companion proceeds when current authorization and necessary preconditions are satisfied. For example, it reads each contract, checks clauses and produces a report for review. Whether sending, publishing, deleting or other actions need confirmation depends on actual tool permissions and the approval policy. A rejected action, scope conflict or missing precondition cannot be bypassed using the plan. Clarify and wait for authorization if scope needs to change. Accepting a plan never replaces action-level permission; approval does not prove the action succeeded.

### 6. Reflect

> Companion: "Review complete. Found 3 high-risk clauses, 5 medium-risk clauses. Review report generated. Also, I noticed that this type of contract often has confidentiality period settings that are too short. I suggest adding confidentiality period checks next time."

Check the actual receipts, report and quoted clauses; confirm what was completed and what could not be completed. A lesson suggested during review does not mean a new rule has taken effect. If it should be saved, use the appropriate memory, rule or skill within current permissions, then check the change.

## Complete Delegation Flow

This illustrates a contract review that involves execution. If the scope is unclear, clarify and wait first; discuss an approach and save a plan file as needed. A simple read-only question does not need every step in the diagram.

```mermaid
flowchart TD
    accTitle: Typical delegation, review and optional lesson saving
    A["Assign task"]:::info --> B["Check task scope"]
    B -->|Unclear| C["Clarify goal<br/>and scope"]:::caution
    B -->|Ready| D["Discuss approach<br/>as needed"]
    C -->|Scope clear| D
    D --> E["Run authorized steps"]
    E -->|Approval needed| F["Confirm action"]:::caution
    F -->|Approved| E
    F -->|Denied| X["Stop affected steps"]
    E -->|Result received| G["Check receipts"]:::accent
    G --> H{"Save lesson?"}:::special
    H -->|Yes| I["Save and verify<br/>if authorized"]
    H -->|No| J["Deliver result"]
    I --> J
```

## Two Types of Conversation Intent

In DesireCore you do not need to manually switch modes. Teaching and delegation are two ways to understand and express a request, not independent mandatory workflows or permission levels.

### Teaching Intent

When teaching a new rule or skill or correcting behavior, identify what applies only to this task and what should be saved long term. Saving a rule or skill is a separate persistent change; check the write scope, approval and actual saved result.

Example conversations:
- "Write all emails to me in formal tone from now on"
- "When reviewing this type of contract, pay special attention to non-compete clauses"
- "That answer just now was wrong, it should be like this..."

### Delegation Intent

When assigning tasks, combine the six ways of interacting as needed rather than mechanically requiring six steps every time. In the official v10.0.235 release, save a Plan file as the task requires; when progress recording is allowed, generally register one Task rather than copying every Plan step into a task. Registering progress in ordinary chat is not a runtime-bound task claim.

Example conversations:
- "Help me review this contract"
- "Translate this requirements document into English"
- "Organize last week's meeting minutes"

## Reuse your review criteria

Save recurring checks as a skill. For the next review, supply the new contract and describe any changes to the criteria. Check the receipt, sample the quoted clauses, and review approval settings for sensitive actions. Task-board responsibility, claims, review submission and completion depend on available actions and acceptance results. A helper does not claim or submit for review on someone else's behalf.

## Companions Delegate to Each Other Too

Within authorization, companions can delegate to, message, interject into or request interruption of other companions. **The recipient's permissions are a ceiling, not full permissions automatically granted by delegation**: the current scope and tool approvals also apply. A temporary Worker is additionally constrained by its parent run's tool ceiling and actual file scope; delegated context can be further narrowed. Acceptance of an asynchronous delegation means the request was accepted, not that the recipient started or finished work; wait for actual results or receipts. Interruption also does not undo external side effects that have already occurred. See [Agent Permission Boundaries](./agent-permission-boundary).

## Next Steps

- Want to understand permissions across collaborating companions? Read [Agent Permission Boundaries](./agent-permission-boundary)
- Want to understand how companions control risk? Read [Hardened/Flexible/Human Gate](./step-types)
- Want to understand the "work report" after companions finish tasks? Read [Receipt System](./receipt-system)
- Want to understand how companions get smarter? Read [Self-Evolution](./self-evolution)
