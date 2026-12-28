---
title: Teaching Rules (Teach)
description: Learn how to teach effective rules to your agent through natural language, including rule hierarchies, characteristics of good rules, and common teaching pitfalls.
keywords: [Teach, teaching rules, behavioral norms, rule hierarchy, teaching]
---

# Teaching Rules (Teach)

Teaching rules is the most direct teaching method—using natural language to tell the agent "when encountering this situation, do this." The following describes expressing, saving and verifying rules in the released v10.0.228.

## What Are Rules

Rules are behavioral guidelines you tell the agent. Each rule answers a core question: **In what situation, do what, and why.**

When you say to the agent:

> "When writing emails, if it's for clients, use a formal tone; if it's for internal team members, it can be more casual."

This is teaching a rule. First say whether it applies only to the current task or should be followed in the future. For long-term use, specify its scope, for example: "This is my personal email-style preference; please remember it and tell me where it was actually saved."

In this release, if memory writing is permitted and applicable long-term information is present, the Agent is guided to save it during the turn using a write or edit tool and report the file location. Saying "I remember" does not prove a write occurred. If you prohibit memory writes or the permitted change does not include memory, the Agent should not attempt a write or use memory as a substitute for a denied operation. After saving, verify whether future tasks actually load, interpret and follow the rule.

Long-term rules do not all live in a single "behavior manual" file. Choose storage by scope:

- Preferences and agreements specific to working with you belong in the current user–Agent private relationship memory; stable objective personal information belongs in the user profile. Only nonprivate domain knowledge and experience that can be reused across users belong in the Agent’s own shared memory; personal preferences do not belong there.
- Duties and constraints applying to the Agent itself across relevant users can be placed in `principles.md` (behavioral principles) or `instructions.md` (Agent-specific long-term instructions). The latter is full plain Markdown; the former uses L0/L1/L2 content layers. Changes to the Agent package may affect other users, so confirm the scope.
- Shared team business rules can go in the team's shared rules file, subject to actual approval of the rules and members. Reusable detailed procedures can be organized as skills; project plans, materials and deliverables stay in the working directory.

See [File Formats](../../05-more/06-file-formats.md) and [Editing Principles](../06-agents/05-edit-principles.md).

## How to Teach a Good Rule

Good rules have three characteristics: **Specific, Executable, and Bounded.** The amounts, thresholds and approvers below illustrate business agreements, not built-in DesireCore rules or general legal standards.

:::tip Good Rules vs. Vague Rules

**Good Rule—Specific, Executable**:
> "When reviewing contracts, if the penalty percentage exceeds 20% of the total contract amount, mark it as 'high risk' and provide revision suggestions in the review report."

**Vague Rule—Not Specific, Hard to Execute**:
> "Pay attention to penalty fees when reviewing contracts."

---

**Good Rule—Has Clear Boundaries**:
> "When replying to client emails, use a formal tone and avoid internet slang and emojis. But if the client uses a casual tone first, you can relax appropriately."

**Vague Rule—No Boundaries**:
> "Make the email a bit more formal."

---

**Good Rule—Explains "Why"**:
> "Numbers in financial reports must be kept to two decimal places because this is a company financial policy requirement that will be checked during audits."

**Vague Rule—Only "What" Without "Why"**:
> "Keep numbers to two decimal places."
:::

### Formula for Good Rules

```
When [trigger condition], execute [specific action], because [reason].
If [exception situation], then [alternative solution].
```

**Example**:

> "When the received contract amount exceeds 500,000 yuan, pause automatic approval and list the items requiring human confirmation, because company regulations require large contracts to be approved by the Chief Legal Officer. If it is a contract renewal with exactly the same terms as the previous one, list the evidence and submit it for the already authorized normal confirmation process."

## Rule Hierarchy

Not all rules are equally important. Expressing requirements as mandatory, recommended or preferred is useful. These are **natural-language conventions**, not three enforced rule levels automatically classified by DesireCore:

| Level | Meaning | Agent Behavior | Applicable Scenario |
|-------|---------|----------------|---------------------|
| **Mandatory** | A business requirement that must be followed and not changed unilaterally | State the boundary and escalation path; critical actions also need permission and approval controls | Safety red lines, compliance requirements |
| **Recommended** | Follow by default, with agreed exceptions | Explain when it applies and how to handle conflicts | Business best practices |
| **Preference** | Personal preference applied within its agreed scope | Clarify priorities and check the final result | Format preferences, style preferences |

The actual L0/L1/L2 labels describe prompt content-loading layers, not these three priorities. Agent principles, team rules and different memory scopes have distinct loading boundaries. Natural-language rules cannot replace actual permissions and approval settings.

### How to Specify Levels

You can naturally express levels when teaching rules:

```
Mandatory rules: "Never send emails without my confirmation."
                 "Confidentiality clauses in contracts are mandatory and cannot be deleted."

Recommended rules: "Review reports are best presented in table format."
                   "Generally, handle urgent tasks first."

Preference rules: "I prefer using Markdown format."
                  "If possible, write reports in Chinese."
```

:::warning Note
Words such as "must," "never," and "prohibited" help express explicit requirements, but words alone do not set permissions, configure approvals or guarantee alerts. State the scope, exceptions and how to confirm conflicts. For real actions such as sending email, deleting files or spending money, check the [tool and command approval modes](../11-security/05-ai-approval.md) and actual permissions. Teaching rules must not expand existing authorization.
:::

## Common Scenarios for Teaching Rules

### Scenario 1: Teaching Business Rules

```
You: "When helping me review contracts, pay attention to the following rules:
    Mandatory: Payment terms must be 'payment within 30 days after acceptance,' no prepayment accepted
    Mandatory: Contract term not exceeding 3 years
    Recommended: Penalty clauses should be reciprocal, not just binding on us
    Preference: Contract summary in table format"
```

### Scenario 2: Teaching Communication Style

```
You: "When writing reports in the future:
    - Start with the conclusion directly, no preamble
    - Speak with data, use fewer adjectives
    - If there's anything uncertain, clearly mark it
    - Don't use openings like 'Dear leaders'"
```

### Scenario 3: Teaching Exception Handling

```
You: "If a client requests early delivery:
    1. First assess if there are sufficient resources
    2. If the gap is within 1 week and resources are sufficient, draft an acceptable delivery response first
    3. If the gap exceeds 1 week, you need to tell me and wait for my confirmation
    4. Before making an external commitment, check actual authorization and approval requirements; if delivery is not feasible, explain why and propose an alternative"
```

If you want an agent to remember a check after changing certain types of files, use personal file reminders introduced in the official v10.0.232 release rather than adding that preference as a rule shared by all users. For an interface-development example in v10.0.235, open Resources → Prompt Center, expand the target agent, choose File reminders if supported by the current service, then select Add reminder. Enter the extensions `.ts, .tsx` and reminder text such as “After changing the interface, check whether text and buttons fit in narrow windows.” Use Try a file name with the fictional `Panel.tsx` to test whether the last extension matches; this test does not open the file, send a reminder, or save settings. Confirm and select Save and enable; it applies from your next message. Disable it if not needed for now, keeping its extensions and reminder text.

These reminders apply in regular direct chats when the agent creates or modifies a matching workspace file with a built-in editing tool. Reading files or changes made via the command line or another app do not trigger them. Batches containing external tools or sensitive results are also skipped. Each enabled reminder can be sent at most once per turn, with the next model request in that turn; if there is no further request, it will not be sent. A reminder is not a guarantee of execution or of a mandatory check: verify the actual outcome. The text may be sent to the model, so leave out passwords, keys and other sensitive information.

## Viewing Taught Rules

To verify whether rules were actually saved, inspect the relevant scope:

- In conversation, ask: **"List the contract-review rules you actually saved, their file locations and scopes; identify anything not saved separately."** An Agent's verbal list may be incomplete and is not a substitute for the real files.
- For rules saved to memory, check write status, path and content on learning feedback cards when they appear, and inspect the relevant working-memory scope. See [Learning Feedback](./05-learning-feedback.md).
- For rules stored in the Agent package, open **Resources → Agents**, select the correct instance and Agent, and inspect the corresponding configuration file. For team rules, confirm the team and actual approval status.

Saving a rule does not mean it loads in every turn. Memory retrieval depends on the query, ownership, validity time and budget. Appropriately layered principles usually load L0/L1, while L2 is read on demand rather than all being included every turn. Long-term instructions load when their section is enabled. Configuring a rule does not change requests already sent.

To verify effectiveness, first inspect a rule's source and content in the available prompt preview. This proves only what was assembled for the preview, not actual sending. Then check output on a nonsensitive sample with no external side effects, and use [Audit Trail](../11-security/03-audit-trail.md) to inspect the corresponding request where actual recording settings and permissions allow. If the result differs from the rule, first check saving, loading and conflicts before revising.

:::info Rules Can Also Be Modified
Taught rules are not set in stone. You can say "Locate that penalty-fee rule first, propose changing it to 25%, and change only that rule," or request deleting a specific preference. Verify the actual storage location, modification scope and result, without deleting other rules still needed in the same file. See [Undo and Forget](./06-undo-forget.md) for details.
:::

## Common Pitfalls in Teaching Rules

| Pitfall | Problem | Suggestion |
|---------|---------|------------|
| Teaching too much at once | Agent has difficulty distinguishing rule priorities | Focus on one topic each time, teach in batches |
| Conflicting rules | Different requirements for the same matter can yield inconsistent results | Review existing rules, specify scope, exceptions and conflict handling |
| Only "what" without "why" | Agent cannot flexibly handle edge cases | Explain the reason for each rule |
| Rules too general | Agent's interpretation may differ from your expectations | Be specific, try an example and check the result |

:::tip Next Step
Rules work better with examples. Go to [Giving Examples (Demonstrate)](./04-demonstrate.md) to learn how to reinforce the agent's understanding through concrete cases.
:::
