---
title: Context Control
description: Use /new, /compact, and automatic compaction to manage long conversations.
keywords: [context, compaction, /new, /compact, CompactSession, long conversations]
---

# Context Control

History retained in the chat interface is not the same as the context used for a particular model request. Each model has a finite context window. New context boundaries and compaction help long conversations continue without requiring visible history to be cleared.

![Context lifecycle diagram](/img/user-guide/conversations/context-lifecycle-en.svg)

This diagram illustrates a simplified successful case, not a complete list of inputs to every request. Summaries, recent messages, pinned content, and other context sources depend on the actual run.

## `/new`

After the current task finishes, enter `/new`. When successful, it creates a new context boundary in the same conversation and disconnects the previous model runtime session so subsequent messages start with the new context. DesireCore also attempts to close the active topic, which may trigger memory storage.

- Visible history is retained; the command does not delete older messages.
- When context is assembled for future model calls, earlier history and summaries are no longer included by default, although pinned messages or tool results may still be retained.
- Useful for switching topics, starting a fresh task, or reducing the influence of earlier discussion.

To reset context without closing the current topic, enter `/reset reason` (for example, `/reset Start from the new assumptions`). The reason appears on the context divider. Entering only `/reset` without a reason does not execute it. Running tasks or pending submissions may block the reset; wait for the task to finish or stop it as prompted, then confirm the boundary was established. Follow the interface if the connection does not support the command.

To refer back to an older topic, use `/recall` and select an available topic so the agent can attempt to read its archive. This is an explicit new request; it does not undo a reset boundary.

## `/compact`

During the same long task, enter `/compact` to request a summary of earlier messages. After successful compaction, the summary and retained recent messages participate in future context.

- Compaction itself does not delete original chat records; you can review retained history you are authorized to access.
- Summarizing older messages is lossy; it does not guarantee preservation of every figure, parameter, or original detail.
- Useful for long tasks, writing sessions, and multi-step reviews.

You can request manual compaction before reaching the context limit. However, it may be unnecessary when there is no new content to compact. Summary-generation failure, deferred compaction, or failure to write a generated summary does not establish that a new boundary took effect. Seeing summary text is not proof of successful compaction; check the operation result and the compaction divider in chat.

## Automatic Compaction

When eligible conversations exceed the estimated context-compaction threshold, DesireCore can attempt automatic compaction. It aims to reduce context-limit failures, preserve important goals and progress, and reduce the overhead of carrying older messages. Eligibility, throttling, or a pause after repeated failures can defer it; it cannot prevent every context-limit failure. Compaction does not actively clear chat records or files; generating a summary itself requires model processing, with actual cost depending on the corresponding call.

When switching to a substantially larger effective context window, eligible automatic compaction boundaries may temporarily stop applying, and earlier original messages may enter context again. This does not automatically undo manual compaction or reset boundaries. Do not rely on automatic compaction to permanently exclude older content.

## CompactSession

Agents with the tool and independent session history can call `CompactSession` to organize their own conversation; temporary Workers cannot call it within their temporary runs. It can help organize long tasks with many tool calls and file outputs.

A tool result saying there is nothing to compact is different from establishing a new compaction boundary. Check the result rather than only whether the call completed.

## Difference from Clearing History

| Operation | Visible history | Context effect | Recovery |
|-----------|-----------------|----------------|----------|
| `/new` | Retained | Starts a new context boundary and disconnects the previous runtime session on success | Still-retained older messages can be viewed |
| `/reset reason` | Retained | Establishes a reset boundary without old summaries on success | Still-retained older messages can be viewed |
| `/compact` | Retained | Replaces some older message content with summaries on success | Still-retained original history can be viewed |
| Automatic compaction | Retained | Compacts older context when eligible | Still-retained original history can be viewed |
| Clear chat history | Deleted within confirmed scope | Clears corresponding history | Check the scope and backup before confirming |

## Practical Recommendations

| Scenario | Recommended Action | Reason |
|----------|--------------------|--------|
| Switching topics, such as from coding to the weather | `/new` | Reduce interference from the old task context |
| Working on a long task, such as writing a 20-page document | `/compact` during a pause | Try to free context space and check the result |
| The conversation is long but still about the same task | Check automatic compaction results | If it did not take effect or failed, try manual compaction at an appropriate time |
| The agent went in the wrong direction and you want to try again | Rewind | Preview the available checkpoint and recovery scope first |
| You no longer need the conversation | Clear chat history | Confirm scope, backup, and risks; does not clear all data |

:::info Choosing Between `/new` and `/compact`
- **`/new`**: Establishes a boundary for a new topic so earlier conversation content is no longer included by default. It is not data deletion or permission isolation.
- **`/compact`**: Continues the task using a summary when successful. Use it when you are continuing the same task but the conversation has become too long.

To continue the same task, try `/compact` first. If it succeeds, check the summary for key figures, file paths, and unfinished work before proceeding.
:::

:::tip Memory and Context Are Separate Sources
Long-term memory and current chat context are separate sources. `/new`, `/reset`, or `/compact` do not automatically delete an agent's long-term memory, learned rules, or work files; later tasks may still read these according to rules, permissions, and actual needs. If material must not reach certain models or services, check the actual compute route, tool permissions, and data scope rather than relying only on context commands.
:::
