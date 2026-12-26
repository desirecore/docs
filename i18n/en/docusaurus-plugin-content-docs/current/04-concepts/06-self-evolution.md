---
title: Self-Evolution
description: Understanding how DesireCore agents continuously learn and grow through interaction
keywords: [self-evolution, Self-Evolution, learning, memory, experience accumulation]
---

# Self-Evolution

:::info Effective version
The mechanisms below describe released `v10.0.228`. Standing instructions in `instructions.md` have been available since `v10.0.179+`.
:::

## Agents Are Not Static

DesireCore agents can retain experience and rules from their work and use applicable knowledge and capabilities in later tasks. **Self-evolution** here means changes to working assets such as memories, rule files, and skills. It does not mean the model is retrained on every conversation or guarantee greater accuracy simply from more use.

For example, you can teach a companion a weekly-report rule that it may save and reference when writing future reports. To check whether learning took place, distinguish its understanding, actual saving, later use of the correct rule, and the resulting deliverable.

## Three-Layer Evolution Mechanism

These three layers explain different forms of evolution, not three automatic stages of every task.

### Layer 1: Rule Learning (What You Teach)

This is the most direct evolution method — you explicitly tell the companion how to do things.

**Trigger**: You actively teach during conversation

**Examples**:
- "When writing weekly reports for me in the future, follow this format: first what was completed this week, then next week's plan, finally problems encountered"
- "When reviewing contracts, if you find unclear intellectual property ownership, you must mark it in red as a warning"

**Output**: The companion may first restate the rule or propose a change, or it may write an appropriate file directly when existing permissions and approval settings allow. You can request proposed changes before confirming a write; do not assume every teaching interaction follows a fixed diff, human approval, and activation sequence. Check the write result or file for evidence of successful saving. Separately verify whether the relevant content is read and used under later context rules. Save content by ownership: role and expression in persona, boundaries and priorities in principles, agent-specific stable responsibilities and delivery requirements in optional `instructions.md`, and detailed methods in skills. Personal preferences remain in the user scope. See [File Format Reference](../05-more/06-file-formats.md).

### Layer 2: Experience Accumulation (Learned from Interaction)

The companion can write memories during conversation. When a topic is completed, the system may assess whether its contents warrant automatic deposit. Neither means unconditional rewriting of the user profile.

**Triggers**:
- The companion actually writes memory in an applicable scope during a conversation.
- On topic completion, assess whether to deposit memory based on explicit requests, content value, preferences and other factors. Not every topic results in a write; respect explicit requests not to remember.
- When relevant organization policies are enabled, [Auto Dream](./auto-dream) may refine, compare or produce decisions about saved memories; entering a queue and completing it are distinct states.

**Examples of content that may be retained**:
- Your communication style: "User prefers concise, direct answers"
- Your professional preferences: "User cares more about financial risk than legal compliance"
- Your work habits: "User typically schedules tasks for the week on Monday mornings"
- Common problem patterns: "This type of contract often has confidentiality clause omissions"

### Layer 3: Capability Expansion (New Skills and Tools)

Installing skills or connecting tools can extend available capabilities. Verify installation, enabling, availability to the current run, and successful execution separately; the existence of a skill or tool does not establish new authorization.

**Methods**:
- Install professional skill packages from the agent marketplace
- Connect new MCP tools
- The companion suggests "I need to learn this capability"; a suggestion is not evidence of successful installation or invocation

## Four Evolution Modes

These four modes describe use cases, not four separate product switches or a fixed approval policy.

| Mode | Trigger Condition | Possible Output | What to Check |
|------|-------------------|--------|---------------------|
| **Implicit Learning** | Conversation write or eligible topic deposit | Memories such as facts, preferences or experience | Actual memory scope, save result, and source content |
| **Explicit Teaching** | You actively "teach" the companion | Proposed or actual changes to rules, skills or memories | Proposed changes or actual files, approvals and effective scope |
| **Review Evolution** | Explicit review task, topic deposit or enabled memory organization | Summaries, improvement proposals or organization decisions | Distinguish summaries, saved knowledge, pending and applied organization |
| **Collaborative Evolution** | Shared discussion or organization across users or agents | Joint suggestions or actual shared assets | Check the applicable collaboration scope and sharing permissions; no automatic consensus or synchronization of each person's private experiences |

## Evolution Safety Boundaries

Free evolution sounds great, but without constraints, it could lead to companion "personality drift" or "memory pollution." Therefore, DesireCore sets strict evolution governance mechanisms.

### Content Changes and Permission Boundaries

`persona.md`, `principles.md`, and `instructions.md` are editable content files. Review the specific diff when changing role, boundaries, or stable responsibilities, and follow existing tool permissions and approval policy. A heading in these files is not an immutable system permission level.

Content changes do not automatically elevate permissions or bypass approval. Saved standing instructions are read when new input, explicit continuation, or restoration is accepted; the same execution turn retains its original snapshot.

### Changes Reviewable

Different changes have different evidence and recovery options. There is no single universal evolution approval queue or guarantee that every change produces a diff.

- **Memory writes**: Inspect the actual memory card or file, distinguishing creation, updates and unchanged content. When the write offers an undo action, use it according to the current state; later file modifications, unavailable records or insufficient permission may prevent undoing it. See [Learning Feedback](../02-user-guide/03-teaching/05-learning-feedback.md).
- **Rule or skill files**: Inspect the actual files and available diffs or version history. Changes to an agent’s own definition files through general file tools may remain uncommitted. At service startup or an eligible idle update path, the system attempts to commit changes eligible for versioning. Busy or degraded states or unsuitable staged changes can defer or skip this step; not every change enters version history immediately.
- **Memory organization**: Inspect actual previews, pending or applied decisions. Undoing organization, undoing an individual memory write and restoring a file version are distinct operations; they do not automatically reverse external actions already executed.

### Risk Grading

Tool risk badges help assess possible impact; they do not by themselves determine whether you must confirm. Check the actual tool, scope, approval mode, rules and runtime conditions. See [Risk Levels](../02-user-guide/11-security/02-risk-levels.md).

| Example Change | What to Check |
|---------|---------|
| Update user preference memory | Memory ownership for the current user and agent, actual save and undo evidence |
| Modify behavioral rules or skills | Change content, actual files and required approvals; descriptions do not grant new permissions |
| Adjust authorization or act externally | Relevant permission and approval settings, operation target and actual outcome; do not rely on risk colors alone |

## You Always Maintain Control

You can check and control self-evolution in these ways:

1. **Describe the learning scope**. Make clear which requirements apply only to the current task and which should persist; check the actual memory and file scope.
2. **Check approvals and outcomes**. If you want to review each change before saving, state that requirement and check the effective approval mode. Not every change requires or waits for a human approval.
3. **Review version history**. If a change causes problems, compare differences and restore an available earlier version; use the relevant recovery mechanism for uncommitted changes or memories outside version history.
4. **Check the evidence**. Use the conversation, files, memory-write receipts, organization records and actual version history; do not assume one exhaustive ledger of all evolution activity.

The goal is to make the companion better fit your work requirements. Verify its performance on a similar task before deciding whether further adjustment is needed; even saved rules do not guarantee the model will follow them correctly every time.

## Next Steps

- Want to know where the companion's evolution results are stored? Read [AgentFS Filesystem](./agentfs)
- Want to understand how you can intervene at any time? Read [Three-Layer Controllability](./three-layer-control)
