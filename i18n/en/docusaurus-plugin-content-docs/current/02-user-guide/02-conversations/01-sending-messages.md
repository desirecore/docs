---
title: Sending Messages
description: Learn how to send text, images, files, and use shortcuts and slash commands in DesireCore
keywords: [sending messages, text input, image upload, file reference, screenshot, slash commands, keyboard shortcuts]
last-reviewed: 2026-07-23
---

# Sending Messages

DesireCore's input area supports multiple message sending methods, including text, image upload, file reference, and screenshots. This chapter introduces all the sending methods and shortcuts you can use.

## Text Messages

Type directly in the input box at the bottom of the chat interface to send messages to your Digital Companion.

- The input box automatically expands in height as text increases, up to a maximum of 120px
- Press `Enter` to send message (default shortcut, can be modified in settings)
- Press `Shift + Enter` for a new line

If the agent is currently waiting for an answer, sending text from the input box may answer that question rather than start a new ordinary turn. The question-answer flow does not accept images, file references, or MCP resource attachments. Check the question's status and provide files separately in an ordinary message if needed.

:::tip Custom Shortcuts
Send and newline shortcuts can be customized in "Settings > Keyboard Shortcuts". For example, you can change send to `Ctrl + Enter` and set `Enter` for newline.
:::

### Quick History Recall

When the text input is empty, press the `Up` arrow key to preview available historical user-message text in the current conversation. Continue with `Up` for older messages and `Down` for newer ones; moving past the newest returns you to an empty input box. Adjacent identical text is previewed only once. Previewing does not send a message or automatically restore the old message's attachments.

When the input contains an ordinary text draft, arrow keys edit text and move the cursor rather than replacing your draft with history. Editing a history preview (including inserting a newline) turns it into an ordinary draft and exits history browsing. If an upgrade has left you with an original and edited draft and you see **Switch drafts**, use that button to switch between the two texts. Check the current text and attachments before sending.

In released v10.0.235, the desktop and web clients save ordinary drafts separately for each connection, agent, topic, and input area. To avoid writing to local storage for every keystroke, a save is normally scheduled after about 300 milliseconds of inactivity, or about every 1.5 seconds during continuous typing. Switching conversations, window blur, hiding or leaving the page triggers an attempt to save pending edits. This is not real-time cross-device synchronization and does not guarantee that every write succeeds. A force quit, storage failure, or edits not yet saved may result in data loss. Keep a separate document for important long text.

After reopening the original client, connection, and conversation, check the text and attachments in the original input area. If an image upload was still in progress when you closed the client, recovery keeps only its saved visible information and marks it as failed; remove the failed item and add the original image again if you need to send it. File references are still path and reference information, not backups of the original files. Recovering a draft does not mean the message was sent.

When sending an ordinary message, the composer hands off the submitted draft. Released v10.0.235 clears submitted text, attachment references, and older draft copies instead of writing them back into the next draft. For example, if you start typing the next message, add a picture, or remove and re-add a file from the same path while the first submission is pending, its late send-handoff acknowledgment (not server acceptance or delivery) clears only the captured reference IDs, not file paths, preserving the new draft and re-added reference. Clearing a reference is not deleting the original file. If a submission is rejected, queued, or has an unknown result, first check the message status and available sending records. An empty composer or restored draft does not establish that the message was delivered.

## Image Upload

You can send images to your Digital Companion in the following ways:

1. **Click Image Button** — The image icon on the left side of the input box, clicking opens the system file picker, supports selecting multiple images
2. **Paste Image** — Directly use `Ctrl/Cmd + V` in the input box to paste images from the clipboard
3. **Drag and Drop Image** — Drag image files into the input box area

Images being prepared appear as thumbnails above the input box. You can:

- Click the thumbnail to view a larger preview
- Hover over the thumbnail and click the close button in the upper right corner to remove the image
- View upload progress and compressed file size before sending
- When editing a sent user message, remove existing images or add new ones

Wait for image uploads to finish before sending. Uploads in progress block sending, and failed uploads are not included as ready attachments. Check errors, remove or re-add the images you need, and do not treat a thumbnail as proof of successful sending. If the selected model does not support image understanding, switch to a vision-capable model.

:::info Supported Image Formats
Supported image formats are JPEG, PNG, WebP, and GIF. Images are prepared, compressed, and uploaded as attachments in the composer first. Sending image content for vision requires a vision-capable model. The final transport format can vary by model API. A thumbnail or successful upload does not establish that the image content has been submitted to the model.
:::

## Screenshot

Click the screenshot button on the left side of the input box, or use the screenshot shortcut, to enter area selection screenshot mode. After selecting an area, you can annotate it, and the completed screenshot is automatically added to the image list in the input box.

:::tip
Even if you are not on the chat page (such as on the settings page), after taking a screenshot, it will automatically be added to the input area of the current conversation, and a prompt will pop up informing you that the screenshot has been added.
:::

## File Reference

Click the "+" button on the left side of the input box to open the system file picker to reference files or folders:

- **Select File** — The file path is displayed as a tag above the input box, and the Digital Companion can see which local files you have referenced
- **Select Folder** — The folder can be referenced as a Working Directory. Actual read and write access still depend on the current instance and file permissions.

File reference tags support hovering to view the full path, and can also be removed by clicking the close button.

### Editing References in a Sent Message

For a sent **text + document references** message, hover over the message and select **Edit**. You can edit the text and the reference list together:

- Remove one or every document reference with the close button on its chip
- After removing a reference, use the dashed **+** button to select one or more documents again
- Newly selected files are deduplicated by path; directories are not added as document references
- Confirm an edit even when only the reference list changed and the text did not

DesireCore resends the message with the edited text and authoritative document-reference list. Canceling keeps the original message and references unchanged. This control is available for messages that already contained document references; use the input area to add references to a new message.

:::warning Difference Between File Reference and Image Upload
A file reference associates a path with a message so that the agent may attempt to read it as needed. The path must be accessible to the running instance, and access remains subject to permissions; a remote instance may not see files on your computer. Image Upload prepares an image attachment for a vision-capable model. Attachment preparation, submitting the request, and the model receiving its content are separate steps. For visual analysis, prefer Image Upload and review the content and permissions.
:::

### Dragging into the Chat Area

When you drag local files or folders over the chat area, it becomes highlighted. After you drop them:

- Images are added as image attachments
- Other files are added as file references
- Folders are added as Working Directory references

If the current connection cannot access a local file path, follow the prompt and use a file accessible to the current instance. A reference tag does not establish that the file was read.

## Switching Working Directories

The working-directory pill below the input and the resource panel show agent directories, global directories, and shared directories for teams the current agent belongs to.

- Clicking an agent or global directory makes it the primary directory for normal conversations.
- Clicking a team shared directory activates that team for the specific conversation. The input pill then shows the directory with a Team label, and the resource button in the upper-right shows a team badge. Click the same team again to leave the team scope.
- Team directories are not read-only labels. On the next message, DesireCore sends the corresponding `teamId` for backend validation; only a validated directory becomes the real cwd.
- Directory scope cannot change while the agent is running, which prevents relative paths and file permissions from changing mid-execution.

Team selection is independent for each conversation. In manual multi-conversation mode, different conversations with the same agent can use different team directories.

When an agent supervises exactly one team, a new conversation without a project starts in that team's scope. This default does not apply to project conversations, agents that supervise multiple teams, ordinary team members, or existing conversations. You can still check or change the team directory below the input.

When a team is created, DesireCore automatically establishes one shared-directory binding for the team. The supervisor, initial members, later-added members, and a replacement supervisor all inherit that same directory from team membership; non-members do not see it. If the directory cannot be bound, team creation fails instead of leaving a team without a shared directory.

## Slash Commands

Typing `/` (slash) in the input box pops up the command auto-completion menu. Slash commands let you quickly call system functions and Digital Companion skills.

### Command Navigation

- `Up/Down` arrow keys — Move up and down in the command list
- `Tab` or `Enter` — Select the currently highlighted command
- `Esc` — Close the command menu

### Command Types

| Type | Syntax | Description |
|------|------|------|
| System Commands | `/command_name` | Built-in functions, such as `/help`, `/skill`, `/new`, and `/compact` |
| Skill Invocation | `/skill:skill_name` | Call installed skills |
| Quick Invocation | `/skill_name` | Directly input skill name for quick calling |

After typing `/skill:`, the list of skills available to the current Digital Companion is automatically displayed, and continuing to input filters the matches.

### Built-in System Commands

| Command | Purpose |
|---------|---------|
| `/new` | Start a new context boundary while keeping visible chat history |
| `/compact` | Compact the current model context to free up context space while retaining visible history |
| `/steer` | Give a running agent a direction update without restarting the task |
| `/help` | View the full list of available commands |

If you want the agent to write a Plan without executing, say so naturally—for example, “Write the Plan first; do not execute yet.” Plans are versioned files in the working directory and do not require a mode or special command. See [Plan Files and Natural Collaboration](../04-delegation/02-plan-confirmation.md).

`/steer` only takes effect while the agent is running. It cannot carry incompatible attachments such as images, file references, or MCP resources. If the interface blocks the submission, follow the prompt to handle the attachments, or send the materials in an ordinary message after the task ends.

## Shortcut Quick Reference

| Action | Default Shortcut (macOS) | Default Shortcut (Windows/Linux) |
|------|-------------------|--------------------------|
| Send Message | `Enter` | `Enter` |
| New Line | `Shift + Enter` | `Shift + Enter` |
| Open Command Menu | `/` | `/` |
| Cancel/Close | `Esc` | `Esc` |
| Screenshot | Configurable in settings | Configurable in settings |
| Paste Image | `Cmd + V` | `Ctrl + V` |

The bottom of the input box also displays current shortcut hints for easy reference.

## Next Steps

- Learn about [Message Type Recognition](./02-message-types.md) to distinguish messages from different roles
- Check out [Interaction Cards Explained](./03-cards.md) to understand the various cards in Digital Companion replies
