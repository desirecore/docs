---
title: Undo and Forget
description: Learn to undo a memory write, forget a specific memory, and safely revise teaching content that no longer applies.
keywords: [undo, forget, memory, reset, rollback, Undo, Forget]
---

# Undo and Forget

If you taught the wrong rule or saved the wrong preference, first identify where it was actually stored. Memories, the agent's behavioral rules, user profile and chat history are not the same thing. Changing one does not automatically change the others.

## Undoing Recent Operations

### Undo in Learning Feedback Card

When a Created memory or Updated memory card appears in the conversation, expand it to inspect the path, content and changes. Make sure it is the write you want to correct, then choose "Undo this memory" if the action is available on that card.

In the official v10.0.235 release, clicking the available **Undo this memory** button on a card immediately requests an undo, without a second confirmation dialog from the card. If you only want to read the record, expand the card summary instead; check the write before deciding whether to undo it.

- Undo a new memory: delete the memory file created by that write.
- Undo a memory update: restore the file's contents from before that write. If the file has already been deleted, it is not recreated.
- Undo applies only to that card's write. An expired record, insufficient permission or subsequent file changes may prevent undo. Inspect the current file instead of forcing an overwrite.

After the card shows **Undone**, check the actual outcome. If the undo result deleted the file, the card no longer offers **View in editor**. If the previous content was restored and viewing is still available, use that entry to inspect the file. You can also return to the relevant memory panel and refresh to verify. Avoid letting the agent continue editing the same memory file at the same time.

:::warning Undoing a memory does not erase history
The original words and write record remain in the conversation history. The system attempts to inform the agent of the undo in the next turn, but a turn already generating may still use the old context. If an incorrect memory affects important work, stop the relevant work first, correct it and check subsequent behavior. Do not treat "Undone" as proof that past actions were reversed or a guarantee that the content will never be referenced again.
:::

### Undo in Conversation

If the card has no undo action, or the problem is a behavioral rule rather than a memory, ask the agent to locate the content first. For example:

```
Undo the penalty rule you just learned. First find the actual file,
show its current contents and the proposed revision, and wait
for my confirmation before saving. Keep other rules and the
original contract unchanged.
```

Check the specific location, change scope and actual save result. Sending that message or receiving a verbal confirmation does not mean the system has undone a memory write.

## Making the Agent Forget Specific Rules

When the content is stored in Working Memory, you can manage the selected memory in the memory panel:

1. Open Working Memory in the agent panel and choose the correct Shared or Private scope.
2. Search for the content or filename under Current or All. Expand the record and check the actual path, contents and validity dates. The historical time view is for inspecting earlier states; choose Now before making changes.
3. If you intend to delete the entire corresponding knowledge file, select "Forget this memory", read the prompt, and select "Delete file".
4. Check that deletion succeeded and refresh to verify. If memories have changed or the operation fails, examine the current content again before deciding; do not assume the old preview proves deletion.

Forgetting targets the selected actual source and revision: the system records an exclusion, removes related organization results, and deletes the file after checking the source revision. If the file also contains rules you still need, edit only the relevant content instead of deleting the whole file.

:::warning Forgetting has a defined deletion scope
A knowledge file deleted by this action cannot be restored by Undo batch. Chats, other files and repository history remain. Backups, synchronized copies and external service data are not automatically deleted either. If the same rule exists elsewhere, the agent may still use it. Forgetting is not a complete and permanent erasure of all data.
:::

### Batch Viewing and Managing Rules

Ask the agent to list candidate content and its actual locations before making changes, rather than deleting items by a vague subject. For example:

```
Find rules and memories about email wording, and list their sources,
saved locations and current contents.
Propose changing only the email length limit to 500 words.
Keep pre-send confirmation and all other rules.
Show me the changes and wait for confirmation before editing.
```

Review each actual file or memory item and check the result. Do not treat the number of items in an automatically generated list as proof of complete deletion.

## Check the scope before resetting {#resetting-agent-to-initial-state}

:::danger Do not treat reset as erasing all learning
Reset to upstream is an agent repository operation for an agent with a corresponding remote repository, not a universal way to clear learning, chats or personal data. It can discard local commits or staged changes, and content such as purely untracked files may remain. Check the upstream source, actual changes, backups and configuration you need to keep before proceeding.
:::

If you want to cultivate a different agent, consider creating a new one and verify which user profile, shared memories, skills and other resources it will reference. Creating an agent does not delete original memories or isolate every shared resource. Do not rely on a message like "Reset all your learning content" or a fixed confirmation phrase to guarantee a return to the initially installed state.

### Revise only one business domain {#partial-reset}

For a particular business domain, first list the actual sources of its rules, examples and memories. Then revise or forget the items that no longer apply, preserving files still needed for other domains. Check actual writes, deletions, denied permissions and unknown results. Do not assume the entire domain has been cleared.

Under Changes in Working Memory, Undo batch is also available when applicable. It only targets the latest active organization batch; it does not restore a forgotten knowledge file or undo all the agent's learning.

## Operation Comparison Table

| Operation | Scope | What to Check |
|-----------|-------|---------------|
| Card undo | One memory file write associated with the card | Valid undo record and permission; inspect conflicts first |
| Forget | Selected knowledge file and related organization results | Undo batch cannot restore the file; other history remains |
| Modify | Specified rule, memory or other file | Verify actual source and save; a recoverable version is not guaranteed |
| Undo batch | Latest active organization batch | Does not restore forgotten source files |
| Reset to upstream | Eligible agent repository | May discard local changes; not full data erasure |

:::tip Use actual version records
For content in an agent repository with version history, inspect the versions and target files first, then choose an appropriate restoration method if necessary. Files, memories and chat history have different history scopes; do not assume every learning operation can be recovered through the same version history.
:::

:::info Finished Learning the Teaching Section?
Go to [Delegating Tasks](../04-delegation/01-giving-tasks.md) to learn how to assign work to the agent.
:::
