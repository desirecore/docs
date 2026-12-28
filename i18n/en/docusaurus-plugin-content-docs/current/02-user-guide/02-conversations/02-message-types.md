---
title: Message Type Recognition
description: Learn about the visual styles and meanings of different message types in DesireCore conversations
keywords: [message types, user messages, agent replies, system messages, message bubbles, tool calls]
---

# Message Type Recognition

There are multiple message types in DesireCore's conversation interface, each with unique visual styles to help you quickly distinguish the source and nature of messages.

## User Messages

Messages you send are displayed on the **right** side of the conversation, with a green gradient background.

**Visual Characteristics:**

- Green gradient background, white text
- Top-right corner is pointed (4px), other corners are rounded (20px), creating a visual direction pointing to the right
- Maximum width is 70% of the chat area
- Your avatar is displayed on the right

When you send an image, its attachment appears in the message. When you reference a file, its file information appears. A thumbnail or file path does not establish that the model actually read the image or file.

## Agent Replies

Digital Companion replies are displayed on the **left** side of the conversation, with a white semi-transparent glass material background.

**Visual Characteristics:**

- Semi-transparent white background with blur effect
- Top-left corner is pointed (4px), other corners are rounded (20px), pointing to the left avatar
- Maximum width is 78% of the chat area
- Digital Companion's avatar is displayed on the left
- Supports Markdown rich text rendering (headings, lists, code blocks, tables, etc.)

### Rich Text Content

Replies may include formatted Markdown such as headings, lists, code blocks, and tables, as well as diagrams and math. See [Markdown and Chart Rendering](./07-markdown-rendering.md) for the supported formats and operations.

### Thinking Process

When the Digital Companion is processing your request, the header status area displays the current status:

| Status | Display | Meaning |
|------|------|------|
| Thinking | Green wave animation + "Thinking" | Digital Companion is understanding and planning |
| Using Tools | Blue animation + tool name | Check the tool details to distinguish preparation from actual execution |
| Working | Orange indicator + activity description | Currently executing complex multi-step tasks |

### Tool Call Display

Consecutive tool calls in the same run may form a collapsible **Process Group**. Expand it to see the specific operations, related narration, and results. Distinguish a requested call from actual execution:

| State | What it tells you |
|---|---|
| Requested | The model proposed the call, or the call is being prepared or awaiting approval; it has not necessarily executed |
| Executing | Actual execution progress has been recorded |
| Completed, failed, interrupted | Inspect each recorded terminal state and actual result |
| Unknown | Older records may lack evidence about execution phase; a summary is not proof of completion |

Collapsing a process group only changes its presentation. Narration can appear before, between, or after tools. When run identifiers are present, calls are grouped by run boundaries; their visual proximity does not mean they belong to the same run. To determine whether an online request was submitted or a response was observed, check the interface-audit evidence described in [Data Security](../11-security/04-data-security.md).

Images successfully returned by tools may produce image-reading records. **Viewed** indicates recorded pixel input; **Read** can also include image references. File names, paths, or a tool's own description of an image do not by themselves generate image-reading activity. **Analyzed image** and **Delegated visual analysis** describe the respective analysis activities, not proof that the current assistant obtained the original pixels or that the model provider received or understood the image.

If the result contains accessible images, expand the process group's image area and click a thumbnail to preview it. A preview may not open if the media is unavailable or access is restricted. Recorded image reads can appear during the reply and can be viewed again by reopening the group. If timing is recorded for a turn, its corresponding first row shows the duration and the last row its finish time; older records may be incomplete.

## System Messages

In DesireCore v10.0.235, system messages are not just centered status labels. Events such as an unfinished or disabled scheduled backup, a retained worktree after archiving, failed or expired MCP authorization, compute preset updates, and team invitations can appear as system message cards in their corresponding source instance and conversation. These cards show an icon, title, summary, time, and actions applicable to the event. Session separators are distinct from these cards.

For example, View agent on an MCP authorization expired card opens the affected original Agent. View backups, View worktrees, View changes, and View invitation likewise open applicable details or actions rather than automatically repairing, updating, or accepting an invitation. When a detached conversation window or attached instance cannot open certain details directly, the interface tells you to view them in the main window or on the source instance. Related cards in an archived conversation can appear in its archived preview, which does not provide Ask or Remove controls.

In an ordinary conversation, selecting Ask about this attempts to add a reference and template summary for the card to the corresponding conversation draft, not the full raw event details. It does not immediately send a message to the model. Add your question, review the draft, and then send it. If a referenced system message is no longer available, remove the reference or select the still-valid original card again as prompted. Similar text written by an Agent in chat is not itself a trusted system card.

The system attempts to update a card's read receipt only under conditions such as actual foreground visibility and window focus. Pre-rendered, hidden background, or obscured cards are not evidence of being read. A read card other than a team invitation may offer Remove this system message; this is for removing the corresponding source's system message record, not resolving the underlying issue. A read team invitation has not thereby been accepted; the user still decides whether to act on it.

## Error Messages

When message sending fails or the Digital Companion encounters an error, the message contains error information. You can view specific error codes and descriptions to understand the cause of the problem.

## Execution Approval Messages

When an operation requires approval, the current approval mode may display a confirmation card or use an AI suggestion or decision. Review the approval's contents and actual status. Approval does not establish execution or success.

## Structured Question Messages

When the agent needs more information, it may display a question card. Answering a question does not approve a separate operation.

| State | What it tells you |
|---|---|
| Pending | Waiting for you to choose or enter an answer |
| Answered | Your response entered the current task |
| Skipped | You skipped the question |
| Ended early | The answers you gave were submitted |
| Interrupted | The task stopped and the question was not completed |
| Timed out | The question ended; unanswered items remain unknown and defaults are not automatically adopted |

After reconnecting, follow the prompt if the question is still pending. If the interface shows that the wait was exceeded but offers submit, skip, or keep waiting, choose based on the actual state. If the question has ended, do not treat unsent text as a delivered answer.

## Heartbeat Messages

The Digital Companion's Heartbeat system periodically checks status and reports. Results needing your attention may appear in a banner or notification and in heartbeat records; ordinary checks without a change may be recorded without interrupting you.

## Session Separators

When you view historical messages across multiple sessions, different sessions are marked with separators displaying the session timestamp and identifier. This helps you understand the timeline of messages.

## Message Entrance Animation

New messages have a `fadeUp` animation effect sliding in from bottom to top, with each message having a slight delay offset, creating a natural conversation rhythm. Animations are not played when loading historical messages to avoid visual distraction.

## Next Steps

- Deep dive into [Interaction Cards Explained](./03-cards.md) to master the uses of various function cards
- Learn how to [Select AI Model](./04-model-selection.md)
