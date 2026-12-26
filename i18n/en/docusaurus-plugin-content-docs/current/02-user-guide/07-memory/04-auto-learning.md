---
title: Auto-Learning and Forgetting
description: Understand conversation learning, knowledge validity, retrieval priority, and background organization, and learn how to verify and control memory.
keywords: [auto-learning, forgetting mechanism, memory weight, foresight signals, user profile]
---

# Auto-Learning and Forgetting

DesireCore can save valuable information as memories and use or organize them later. Conversation archiving, knowledge expiry, background organization, and user deletion are different operations, not stages through which every memory must pass.

## How Agents Automatically Learn

### Conversation Reflection

An agent can write information worth retaining into memory files during a conversation. When a topic completes, the system also evaluates whether it should become knowledge automatically. This considers explicit memory requests, important tasks or decisions, preferences, and important facts; a new knowledge file is not necessarily written after every conversation. Examples of information you can explicitly ask an agent to remember include:

- Preferences you express ("I prefer concise reports")
- Important facts ("Our company has 200 employees")
- Key decisions ("We decided to rewrite the backend in TypeScript")
- Commitments and agreements ("Submit the proposal before next Wednesday")
- Milestone events ("Product v3.0 officially launched")
- Lessons learned ("Last deployment failed because we didn't test the rollback script")

For information you need later, say "Remember this rule" and check the memory-write receipt or actual file. An answer saying "Remembered" does not prove the file was saved. You can also explicitly ask the agent not to write this information into long-term memory; this does not delete the existing chat history.

### Foresight Signals

When a topic completes, the system can also use a model to extract **Foresight Signals**:

| Signal Type | Description | Example |
|-------------|-------------|---------|
| **deadline** | Deadline | "Contract expires on March 15" |
| **followup** | Follow-up item | "Need to confirm technical solution next week" |
| **reminder** | General reminder | "Client visit on Tuesday" |
| **risk** | Risk warning | "Supplier may delay delivery" |
| **opportunity** | Opportunity lead | "Client mentioned new cooperation intention" |

Foresight extraction runs in the background and can return no result if the model or parsing fails. Active signals can be included in later conversation context. The system checks due dates and expiry, but this does not mean a separate scheduled notification was created or delivered.

:::tip Control Reminders
If you need a reminder at a particular time, create an explicit [scheduled task](../08-automation/03-scheduled-tasks.md) and check its actual state and trigger records. Do not rely on conversation foresight alone.
:::

## Forgetting Mechanism

### Why Forgetting is Needed

Distinguish information not loaded into the current round, information no longer effective, and files that were actually deleted:

- **Information Overload**: The current context budget cannot include all historical information.
- **Outdated Information Interference**: Technical decisions from three months ago may have been overturned.
- **Misuse of Historical Knowledge**: Old information can still be useful for audit, but should not be treated as a current fact.

### Memory Lifecycle

These are the main storage stages of **conversation topics**, not an automatic deletion chain for every knowledge memory:

```mermaid
flowchart LR
    accTitle: Three storage stages for conversation topics
    A["In progress<br/>Active"]:::accent --> B["Completed<br/>Recent"]:::info
    B --> C["Historical archive"]
```

| Stage | Description | What this round may use |
|-------|-------------|------------------|
| **Active** | Conversation topics in progress | Current conversation within context rules and budget |
| **Recent** | Recently completed topics | Summaries or content loaded on demand |
| **Archived** | Historical topics organized by time | Historical indexes and on-demand retrieval |

Knowledge memories have their own validity and organization states. Archiving a conversation topic does not imply that its related knowledge files are deleted.

### When Forgetting Occurs

Understand these situations separately:

1. **Conversation Archiving** — When automatic archiving is enabled, older topics beyond the recent-topic count limit can move to the archive. This is not physical deletion of knowledge files.
2. **Knowledge No Longer Effective** — Validity changes, replacement by a new rule, or a conflict found during organization can affect what is retrieved now. Historical originals may still exist.
3. **Explicit Deletion** — Confirming "Forget this memory" in the memory library deletes the corresponding knowledge file and decisions derived from it, rather than merely archiving it on expiry.

### Auto Dream memory consolidation

Auto Dream is not a mandatory stage after conversation archiving. It refines and organizes knowledge files in the background. Feedback about writing style may become a usable preference. Review the sources and change records to check whether the result matches your intent.

```mermaid
flowchart TD
    accTitle: Knowledge organization and validity are not a deletion chain
    A["Original knowledge files"]:::accent --> B["Refine or organize"]:::special
    B --> C["Evaluate validity and decisions"]
    C --> D["Current"]:::info
    C --> E["Expired, future or superseded"]:::caution
    C --> F["Duplicate, conflict or combined"]
```

Organization states affect retrieval, but do not imply lossless consolidation of every detail or deletion of source files. In Settings, use "Preview changes," inspect the suggestions and their sources, and decide whether to "Apply". Review available undo operations in Changes for applied organization; undoing a batch cannot restore a deleted knowledge file.

:::tip Deep Dive
Want to understand the full mechanism of Auto Dream? Read the concept document [Auto Dream: Memory Consolidation](../../concepts/auto-dream).
:::

### Never-Forget Protection

For important information, explicitly ask the agent to remember it in the long term and to store suitable entries in the designated `pinned/` directory. This gives entries a retrieval-ranking boost, but validity, access scope, and budgets still apply. It is not a guarantee of perpetual loading, indefinite preservation, or protection against deletion. For important rules, check the original file, validity, and actual retrieval.

## Memory Weights

Memory files can record type, confidence, importance, and access count. Actual knowledge retrieval first evaluates applicability, then ranks by query and path scores, within item limits and a token budget. Do not treat a memory's type as a fixed retrieval score or an automatic retention period.

| Factor | Actual role | How to understand it |
|---------|---------|------|
| Validity | Affects whether knowledge is current | Expired facts should not be treated as current evidence |
| Organization decisions | Affect duplicate, replacement, or conflict states | Inspect the originals and sources when needed |
| Query match | Affects candidate ranking | Search using a concrete question |
| `pinned/` path | Gives knowledge entries a retrieval boost | Does not guarantee loading |
| Count and budget | Limit injection in the current round | Omission from context does not mean deletion |
| Type and importance | Describe information and inform deposit decisions | Not a fixed long- or short-term retention weight |

## User Profile

The user Profile is a separate file of objective information reusable across agents for the same user, such as a stated profession, domain, or stable background. Personal preferences and collaboration details that may change should be saved within their actual applicable scope, not all in the profile.

You can ask an agent to correct known facts and check the profile or memory file it wrote. Completing a certain number of topics does not prove the profile was updated. Do not treat inferred subjective feelings as objective facts.

## Controlling Learning Behavior

Open the agent's Working Memory view to inspect Shared or Private memories. Different operations have different scopes:

| What You Want to Do | How to Operate |
|---------------------|----------------|
| Avoid writing this information to long-term memory | Explicitly say not to remember it and check any memory-write result; this does not delete chats |
| Delete a knowledge file | Expand the current memory record, choose "Forget this memory," and check the confirmation |
| Give important memory higher retrieval priority | Explicitly ask the agent to remember it in the long term and verify the `pinned/` source file; permanent protection is not guaranteed |
| Organize manually or control background organization | In Settings, check "Background refinement" and "Organize after writes"; use "Preview changes" for manual review |
| Inspect old knowledge or undo organization | Use All, Files, or View by date; in Changes check the available "Undo batch" operation |

:::warning Memory and Privacy
Knowledge files are stored within their memory scope. Background organization sends the selected scope's knowledge files to the selected model; chat transcripts are not its input. Other conversation or summarization requests may send their relevant content to a model. Deleting a knowledge file does not erase chats, other files, or repository history, and undoing an organization batch cannot restore that file. To remove information more comprehensively, inspect these storage locations separately.
:::
