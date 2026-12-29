---
title: Exporting Conversations
description: Export DesireCore conversations as Markdown or PDF with control over scope and detail.
keywords: [conversation export, Markdown export, PDF export, multi-select, chat history]
---

# Exporting Conversations

You can save conversations as Markdown or PDF for archiving, sharing, reports, or further editing.

## Entry Points

In official v10.0.235, open More (three dots) in the target chat header and choose Export Chat in the chat actions at the top of the menu. This opens the conversation export settings. Do not choose Export Agent under Agent management or Export Team under Team management; those are not chat-history export actions. Even without an active run, you can try exporting accessible history; the panel indicates when there are no records to export.

The redesigned More menu adapts its layout to the window width. Click the intended action, or press and hold More, slide to a highlighted available action, then release (it triggers only if the same available action remains under the pointer at release; release over an empty area to cancel). With a keyboard, use the arrow keys to move focus between buttons, then Enter or Space to select. Merely opening More or the export settings does not generate or send a file. For multi-select export, choose Multi-select in a conversation containing messages. The menu does not show this action on an empty timeline or while multi-select is active.

Before exporting, choose:

- **Format:** Markdown or PDF (PDF is available only in the desktop app).
- **Export scope:** when opened from a manual topic, choose Current topic or All conversations. In multi-select mode, the selected message rounds determine the scope.
- **Date range:** All, Last 7 days, Last 30 days, or Custom, using your local calendar to filter messages. Multi-select export does not show the date filter.
- **Speakers:** Me, Agent, and Other agents are selected by default; deselect any you do not need.
- **Include:** Message text, Image attachments, Tool calls, and File references are selected by default. Thinking process and System messages are not selected by default. Keep at least one speaker and one content type selected.
- **Tool call detail:** when Tool calls is selected, the default is Summary (name and brief result). You can choose Full (expand inputs and outputs); long results may still be truncated. To omit tools, deselect Tool calls.

The count at the bottom estimates how many sessions and messages will be exported. The message count does not apply the speaker or content-type filters. This is not a preview of the exported text; the actual file may differ.

:::info Multi-select scope
Multi-select export groups selected messages by their run (a request and response round), then applies the speaker and content filters. Selecting one reply may also export its question and the enabled content from that round, not just the checked line.
:::

## Markdown vs PDF

Markdown is best when you want to keep editing. PDF is best for sharing with people who do not need the source structure.

Desktop PDF export uses the unified document rendering pipeline and aims to preserve common Markdown structures such as headings, tables, code blocks, images, and formulas. It attempts to embed available images. Deselecting Image attachments does not necessarily remove images already embedded in message text.

:::caution Check the exported file before sharing
Some sensitive tool results are masked, but that does not mean the entire export is redacted. Message text, inline images, file references, tool inputs, and other content may still contain sensitive information. Open the actual Markdown or PDF, remove sensitive material if needed, and only then share it. Do not rely on the message count or default selections alone.
:::

## Step-by-Step Instructions

### Export a Full Conversation

1. Open the target Companion's chat.
2. Click the "More" button (three dots) on the right side of the chat header.
3. Choose "Export Chat" at the top of the menu.
4. Select a format (Markdown / PDF). If Export scope is shown, choose Current topic or All conversations, then check the date range, speakers, and content options.
5. Confirm the export to initiate a file download. Check the actual download location or downloads list for the saved file, then open it to inspect its contents. A success notice does not establish that file saving, content completeness, or sharing has been verified.

### Export Selected Messages

1. Choose "Multi-select" from the chat header's "More" menu to enter multi-select mode.
2. Check the messages you want to export using the checkboxes on their left.
3. Click "Export" in the bottom action bar.
4. Choose a format and content options, then confirm.

:::tip Export Scope
Multi-select export groups selected messages by run (a complete request-response cycle). For example, selecting a Companion reply may also export the corresponding user question and tool calls, depending on your speaker and content-type choices. Check the actual exported file.
:::

## Next Steps

- Learn about searching and locating messages in [Chat History](./05-chat-history.md).
- Use [Context Control](./09-context-control.md) to manage long conversations.
