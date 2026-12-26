---
title: Learning Feedback
description: Learn to check the agent's understanding, actual memory writes and rule changes, and how to correct them.
keywords: [learning feedback, feedback card, memory, correction, knowledge verification]
---

# Learning Feedback

After teaching rules or examples, review the agent's understanding and verify whether the content was actually saved. A restatement in chat, a memory write card, and a change to a behavioral rule file are different evidence. They need not appear together every time you teach something.

## Learning Feedback Cards

When an agent saves memories through file writing or editing, or the system automatically saves eligible conversation content, a memory card may appear in the conversation. It reports the outcome of a memory write or confirmation that content is unchanged rather than a form that waits for fixed Correct, Modify and Undo buttons before saving. The absence of a card does not by itself prove that nothing was saved; check the actual file.

The image below is a **conceptual illustration of an older teaching flow**. It shows how to restate a rule and check its scope, not the current memory card's button layout.

![Older design illustration: understanding a rule and its scope.](/img/user-guide/teaching/feedback-card-new-en.svg)

### Information Included in the Card

An actual memory card can show the following information, depending on available data and the version:

| Field | What to Check |
|-------|-------------|
| Operation | Created memory, Updated memory or Memory confirmed (No changes) |
| Scope | Agent Memory, Private, Shared or User Profile; check whether this is the intended place |
| Memory type | Recognized types such as Fact, Preference, Decision, Commitment, Milestone and Lesson |
| Status | Saved, No changes or Undone |
| Preview and details | Expand to inspect the path, available line-change counts, content or diff excerpts; inspect the original file in the editor if necessary |
| Similar-memory notice | Check the existing file if a duplicate is suggested; this notice does not mean the write was blocked |

The card's summary need not be complete. A type label or summary alone does not establish that every teaching requirement has been applied correctly.

## How to Confirm Learning is Correct

Check where the information was saved, the full rule and when it applies. The following three approaches are things you can do in ordinary conversation and actual files, not a fixed three-button approval flow.

### Confirm Correct

For example, ask the agent to restate the contract review rule, list the actual save location and show the modification result. Then check the complete rule against your intent. If the rule is only for this task, explicitly say that no long-term save is required. To keep it for future work, state that intent and verify actual persistence.

Replying "Correct" does not automatically guarantee a write to the behavior manual. A Saved memory card is not proof that you have confirmed its correctness.

### Modify Understanding

```
The understanding is basically correct, but add one point:
this rule applies only to procurement contracts. The penalty
standard for sales contracts is 30%.
Show the existing rule's location and proposed change first,
and wait for confirmation before editing.
```

This older conceptual illustration explains how to add a condition. It does not mean that the current application generates a card with a Modify button.

![Older design illustration: adding conditions to a rule.](/img/user-guide/teaching/feedback-card-updated-en.svg)

### Undo Learning

If an actual memory card provides "Undo this memory", inspect that write before undoing it. A Memory confirmed card with No changes does not have an undo record for a new write.

Undo targets that memory write: creating a file typically means deleting it, and updating one typically means restoring its prior content. Permission, expiration or later file changes can prevent undo, and deleting other files is not a substitute. Chat history remains, and a running turn may still use old context. For other behavioral rule changes, inspect the actual files rather than assume that all learning can be undone at once.

## Correcting Misunderstandings

If later work applies a rule incorrectly, state the error and boundary directly. The following teaching example assumes your own specified review standard; it is not a general legal standard.

```
The agent flags a 25-day payment cycle as high risk.

You: Under the agreed 30-day baseline, the shortfall at 25 days is no more
than 50%, so mark it medium risk. High risk is a shortfall above
50%, such as 10 days. Find the incorrectly used rule, correct it,
and review the report again.
```

The older conceptual illustration helps explain how to distinguish the previous understanding from the correction. It is not a fixed correction card in the actual product.

![Older design illustration: comparing the previous understanding and correction.](/img/user-guide/teaching/feedback-card-corrected-en.svg)

For important work, inspect the corrected rule, files and deliverables. Correcting a memory does not automatically retract a sent message or undo an external action.

## Viewing Learning History

- Return to the relevant conversation and inspect actual memory cards and file operation results.
- Open Working Memory in the agent panel to view shared or private memories, source files and applicable conditions. Changes is a record of memory organization, not a comprehensive learning ledger.
- Inspect the agent's actual behavioral principles and relevant file history if the repository has version history.
- You can also ask the agent to summarize recent learning with actual file or conversation evidence, but do not treat that summary as a complete record.

## Learning Storage Mechanism

Different content may live in different places. Check its actual ownership rather than assume that a confirmation automatically writes into a fixed file based on knowledge type.

| Content | Where to Check |
|-------|----------------|
| Facts, preferences, lessons and other memories | Actual scope and file shown on memory cards |
| User details | Actual user profile; avoid writing to the wrong user or shared scope |
| Behavioral rules and constraints | Agent principles (such as `principles.md`) and actual modified files |
| Examples, documents and other experience | Specific resource files, skills or actual memory records |

Saving a memory does not automatically change behavioral permissions or approval settings. A rule is a behavioral agreement, not authorization to perform external actions.

## Multiple Learning Items in One Conversation

You can teach several related requirements together, but explain their purpose, for example:

```
Remember these three things: use Markdown for weekly reports;
follow the authorized CC agreement for client emails; use Chinese
code comments. Distinguish preferences from behavioral rules,
say where each will be saved, and check permissions before
creating or modifying files.
```

Whether one or several memory cards appear depends on the actual writes. Three statements do not necessarily mean three cards. Multiple writes may affect the same file, and undoing one can conflict with later changes. Verify each actual result.

## Effective Teaching Practices

| Practice | Purpose |
|----------|---------|
| Give specific, verifiable examples and scope | Reduce misunderstandings |
| Distinguish this task's request from long-term rules | Avoid unnecessary persistence |
| Verify actual save location, contents and changes | Check that the right content was saved |
| Explain reasons, boundaries and exceptions when correcting | Help the agent understand the desired changes |
| Use a small task without side effects to check the result | Verify application, not just verbal confirmation |

:::tip Establish Regular Review Habits
Periodically inspect Working Memory, rule files and actual execution results, particularly outdated or conflicting requirements. A previously correct rule may no longer apply.
:::

:::info Next Step
- If learning is incorrect, see [Undo and Forget](./06-undo-forget.md).
- Review [the Six Primitives](./02-six-primitives.md) to understand teaching interactions.
:::
