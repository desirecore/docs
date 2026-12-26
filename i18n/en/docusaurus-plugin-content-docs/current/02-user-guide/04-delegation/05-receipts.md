---
title: Execution Receipts
description: Learn about the agent's execution receipt mechanism—what receipts are, what information they contain, how to view and interpret them, and how to roll back through receipts.
keywords: [receipt, Receipt, audit, rollback, execution record, traceability]
---

# Execution Receipts

Receipts are one of DesireCore's core mechanisms—supported agent executions can leave receipts to help you review recorded goals, tools, outcomes, and evidence. A receipt is not a complete network capture and does not guarantee a viewable record for every operation.

## What Are Receipts

A receipt is a detailed "work report" to help you understand what the agent did, which tools it used, and which evidence and outcomes were recorded. Contents depend on the evidence available for that execution.

You can analogize it to:
- Bank transaction receipts
- Courier delivery receipts
- Code commit records

**Check the receipt before judging the result.** A receipt alone does not establish task success or that an external service received a request; a missing receipt alone does not establish that nothing happened.

## What Receipts Contain

Execution details may show the goal, outcome, tool call chain, evidence, input, and output. The illustration and contract-review examples below explain possible fields; they are not screenshots of the actual interface or real receipts. IDs, rule thresholds, durations, and statuses are illustrative.

![Example execution receipt for a procurement contract review](/img/user-guide/delegation/receipt-example-en.svg)

### Basic Information

```
┌──────────────────────────────────────────────────────┐
│  📋 Execution Receipt                                  │
├──────────────────────────────────────────────────────┤
│                                                        │
│  Receipt ID: RCPT-20250315-143022                     │
│  Task: Review procurement contract XX-2025-001        │
│  Execution time: 2025-03-15 14:30 - 14:35             │
│  Total time: 5 min 12 sec                             │
│  Status: ✅ Completed                                  │
│                                                        │
└──────────────────────────────────────────────────────┘
```

### Input and Output Summary

```
│  📥 Input                                              │
│  User instruction: "Help me review the procurement contract in the attachment" │
│  Attachment: XX Technology Procurement Contract.pdf (128KB) │
│                                                        │
│  📤 Output                                             │
│  Review report saved to: docs/review-report-XX-2025-001.md │
│  Found 2 risks, 4 compliant items                     │
│  Comprehensive risk level: Medium                     │
```

### Step Execution Details

```
│  📝 Execution Steps                                    │
│                                                        │
│  1. ⚙️ [Deterministic] Parse contract file        ✅ 0.8s    │
│  2. ⚙️ [Deterministic] Check penalty percentage   ✅ 0.2s    │
│     └─ 15% ≤ 20% → Compliant                          │
│  3. ⚙️ [Deterministic] Check payment terms        ⚠️ 0.2s    │
│     └─ 15 days < 30 days → Risk                       │
│  4. 🧠 [Adaptive] Analyze imported equipment clauses ⚠️ 1.5min │
│     └─ Missing Chinese instruction manual clause      │
│  5. 🧠 [Adaptive] Comprehensive risk assessment   ✅ 1.2min  │
│  6. 🚪 [Human Gate] Save report after confirmation ✅ 3.5s   │
│     └─ User confirmation: Approved                    │
```

### Basis Traceability

```
│  📚 Basis                                              │
│                                                        │
│  Rules referenced:                                     │
│  - Penalty standard (≤20%) — from March 1 teaching    │
│  - Payment terms standard (≥30 days) — from March 1 teaching │
│  - Imported equipment Chinese instruction manual — from March 5 teaching │
│                                                        │
│  Examples referenced:                                  │
│  - Review report template — from March 2 teaching     │
```

### Change Records

```
│  📂 File Changes                                       │
│                                                        │
│  New file: docs/review-report-XX-2025-001.md          │
│  Change size: 2.1KB                                   │
│  [View file content]                                   │
```

## How to View Receipts

### View in Conversation

When a conversation shows an execution summary, tool call, or receipt, you can review it first. Do not treat an agent-generated text summary as independent execution evidence.

Open **Operations → Activity** in the left navigation and locate the record matching the time, agent, and task. Select a record that supports opening **Execution Details**. Expand the tool call chain, input, output, and available evidence; load earlier rounds if available.

### View Historical Receipts

Availability depends on the connected instance, filters, and record permissions. The following is only an example of asking in natural language; the agent may not be able to list arbitrary history or provide clickable receipt IDs.

```
You: "Show the last 5 receipts."

Agent: "Recent execution receipts:

        1. RCPT-20250315-143022  Review procurement contract     ✅ Complete
        2. RCPT-20250315-140055  Write meeting minutes           ✅ Complete
        3. RCPT-20250314-163200  Organize weekly report data     ✅ Complete
        4. RCPT-20250314-100830  Translate technical document    ✅ Complete
        5. RCPT-20250313-153045  Send client email               ✅ Complete

        Check available execution details in Operations."
```

### Search Receipts

```
You: "Find all receipts about contract review from last week."
```

## How to Interpret Receipts

First check whether the outcome is successful, partial, or failed, then inspect individual tool results, errors, and actual outputs. If you see an unauthorized, expired or missing, temporarily unavailable, or skipped damaged/oversized-record notice, check permissions, instance, filters, or retry loading as appropriate. Do not interpret missing records as success or non-execution.

Focus on the following aspects:

| Focus Point | Why It's Important |
|-------------|-------------------|
| **Step type distribution** | Many deterministic steps indicate high rule-based task structure, many adaptive steps indicate high AI judgment component |
| **Human Gate trigger count** | Approval grants the relevant authorization; it does not prove successful execution. Trigger count alone does not establish safety. |
| **Warnings and risk items** | Content needing careful checking |
| **Basis traceability** | Confirm whether the agent made judgments based on correct rules |
| **Execution time** | Abnormally long execution may indicate task complexity exceeded expectations |

### Distinguish Preparation, Submission, and Observed Responses

To check whether a model request was actually submitted, open **Operations → Diagnostics → API Audit → Model Requests** and select the relevant record, rather than relying solely on an execution receipt or prompt preview. For example, MCP server instruction evidence distinguishes the following:

| Audit evidence | What it shows | What it does not show |
|---|---|---|
| Assembly or prepared protocol request | Context preparation, possibly including instructions | Submission or tool authorization |
| Submitted to the provider transport | The final serialized request was handed to the underlying transport | Provider receipt, processing, or model reading |
| Response headers observed | A response was observed for that attempt | A complete response or successful business operation |
| Cancelled before submission; no submission on a fully observed path | No submission for that attempt or observed path | That no other path made a request |
| Uncertain submission, no observed response, or incomplete coverage | Insufficient evidence; even after a local failure, provider receipt may be unknown | That the provider did not receive the request; verify external results before retrying |

For MCP instructions, assembly transformation counts and the status of the submitted copy are distinct evidence. Zero transformations means only that no changes were detected; an unknown transformation status must not be treated as redacted. Shared copies separately omit marked text, which does not prove the outgoing model copy was redacted. Body retention depends on audit settings at the time of the call. A receipt or audit summary is not proof of the complete body. Check for sensitive content before sharing. See [Audit Trail](../11-security/03-audit-trail.md) and [Data Security](../11-security/04-data-security.md).

## Rolling Back Through Receipts

A receipt helps locate a problem but is not an arbitrary step-undo button. Locate the relevant change, then open [Checkpoints](../02-conversations/10-rewind-checkpoints.md) to review what you can restore. Local recovery cannot reverse sent emails, payments, or publications. Follow up in the relevant service.

| What to restore | What to check first |
|---|---|
| A single change | The file diff and recovery options for that step |
| The most recent turn | The checkpoint before that turn and the files it covers |
| A session | Whether a checkpoint exists for the start of the session |
| An earlier version | Whether version history contains the version you need |

```
You: "Find files changed by step 4 and check for an available restore checkpoint."

Agent: "First check the checkpoint and file differences. If no checkpoint
        covers the change, manual editing or re-execution may be necessary.
        Confirm the scope before restoring."
```

:::tip Check Receipts Before Rolling Back
Before deciding to roll back, carefully review the step details and basis traceability in the receipt. Sometimes the problem isn't with execution but with rules—in this case, modifying rules is more effective than rolling back.
:::

:::info Next Step
When you have multiple agents, they can collaborate to complete complex tasks. Go to [Cross-Agent Collaboration](./06-cross-agent.md) to learn about multi-agent collaboration mechanisms.
:::
