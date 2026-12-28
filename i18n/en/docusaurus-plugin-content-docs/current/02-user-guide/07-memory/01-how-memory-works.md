---
title: How Agents Remember You
description: Learn the basic principles of DesireCore's memory system—how agents accumulate experience, remember preferences, and the difference between memory and regular chat history.
keywords: [memory system, agent memory, personalization, learning mechanism]
---

# How Agents Remember You

DesireCore can save preferences, facts, and experiences suitable for long-term use as memories for later conversations. Chat history stores individual messages; memory stores organized information. Only memories that have actually been saved and meet current retrieval conditions may be used in later exchanges.

## Memory vs. Chat History

| | Chat history | Memory |
|---|---|---|
| Stores | Messages from the conversation | Organized preferences, facts, and experiences |
| Used to | Review or continue a conversation, subject to context rules | Retrieve and refer to information in later conversations, subject to scope and relevance |
| Managed | View by conversation | View in the applicable memory scope and check original files; edit or delete when authorized |

Think of chat history as a recording and memory as notes collected from it. Deleting notes does not delete the original recording; saving notes also does not turn the entire conversation into memory.

## Where Memory Comes From

There are two main paths:

1. **Writing during a conversation** — You explicitly ask the agent to remember a rule, or the agent identifies information worth keeping. When writing is permitted, it can save the information to an appropriate memory file during the current conversation. Check the memory card and original file to see whether it was saved or updated, or whether the content was unchanged.
2. **Automatic deposit after a topic completes** — The system considers explicit memory requests, important tasks and decisions, preferences, and key facts to determine whether to save information. Not every conversation produces or writes new memories, and not every memory waits for individual manual review.

In the official v10.0.235 release, distinguish **Saved**, **No changes**, **Save failed**, and **Undone** when checking a memory card in a conversation. If the card has expandable details, select its summary or arrow: when an update includes a diff, old and new lines use red and green backgrounds with `-` and `+` markers. Updates without a diff still display any available summary; a missing diff does not establish that no change occurred. Selecting or copying text in the expanded details does not collapse the card. Expanding or collapsing, undoing, and **View in editor** are separate actions, with the latter two shown only when the relevant controls are available. Simply expanding the card to inspect it does not write or undo a memory again, nor does it prove that the memory will be loaded in every future conversation.

Auto Dream consolidation suggestions are a separate operation, not the process of writing a new memory. When needed, review the proposed changes and sources, then decide whether to adopt them using the available controls.

:::tip Verify the information you want to keep
Tell the agent explicitly what should be remembered long term and what is only for the current task or should not be written to memory. A verbal "I've remembered it" does not establish an actual write; check the current agent, memory scope, and write result. To edit or delete existing memories, see [Viewing and Managing Memory](./03-view-manage.md). Deleting a memory does not erase the original conversation or other copies.
:::

## How Memory Affects Agents

Saved memories that are currently applicable may be retrieved in later conversations. For example, they can help with:

- **Response style**: Refer to your preference for concise or detailed answers
- **Project background**: Recall saved information about a project
- **Deadlines**: Refer to saved dates in relevant later conversations; this does not mean a scheduled reminder has been created
- **Past decisions**: Find a saved choice or conclusion

For example, if you tell a legal advisor that you are a CTO at a technology company and verify that the relevant user profile information has been saved, the agent may refer to it in later related conversations. Memory can reduce repeated introductions, but it does not guarantee that all memories are loaded or correctly used in every turn.

## Memory Scope in Manual Conversations

In manual multi-conversation mode, automatically included conversation summaries and active topics are limited to the current conversation, even within a shared project. Original records and long-term memories are different kinds of content. Long-term memories that meet current user, agent, validity, and authorization conditions can be used across conversations. Tell the agent which past chat to review when you need it, and verify the actual source; separate conversations do not isolate all files or memories from one another.

## Three memory domains

When learning, check three possible write scopes:

- **User profile**: Stable, objective identity information about the current user
- **Relationship memory**: Preferences, agreements, and experiences from the current user's collaboration with the current agent, shown as private memory in Working Memory
- **Core memory**: Non-private knowledge and experience that the same agent can reuse for its users, shown as shared memory in Working Memory

The shared memory label does not mean knowledge is automatically shared across agents, nor does it imply that the reserved team or workspace shared scope is enabled. Actual access depends on the current identity and permissions.

:::info Next Step
For what each domain stores and who can access it, see [Three-Domain Memory Explained](./02-three-domains.md).
:::

## How memory is maintained

Memories are not automatically ranked and deleted by frequency of use:

- **Retrieval**: Checks applicability, ranks by query content and path, and is subject to candidate limits and the context budget.
- **State changes**: Memories may expire, be not yet effective, be superseded, or be consolidated. Not being included in the current context does not mean that the original file was deleted.
- **Consolidation and archiving**: Archiving conversation topics and background consolidation of knowledge files are separate operations. Preview consolidation suggestions using the available controls, verify sources and applied results, and see [Auto-Learning and Forgetting](./04-auto-learning.md).

### Pin a memory
If a memory is important, explicitly ask the agent to remember it long term and check whether the corresponding file was saved in the `pinned/` directory of the applicable memory scope. Retrieval gives knowledge in that directory a ranking boost. The current Working Memory panel has no separate Pin/Unpin button; retrieval priority does not guarantee permanent storage, loading in every turn, or protection from deletion.
