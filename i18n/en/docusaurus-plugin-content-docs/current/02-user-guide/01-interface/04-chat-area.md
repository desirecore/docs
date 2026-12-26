---
title: Chat Area
description: Learn about the header information, message list, input box, and various interaction features in the DesireCore chat area.
keywords: [chat area, message input, message bubble, model selection, ChatArea, slash commands]
---

# Chat Area

The chat area is your main workspace for interacting with Agents, occupying most of the space on the right side of the interface.

## Area Structure

The original interface and operation illustrations are retained for orientation. In v10.0.228, available entries depend on your edition, conversation permissions, and available space; use your current interface as the reference.

![The agent header sits above the messages, query summary, and message input.](/img/user-guide/interface/chat-area-en.svg)

## Header Information Bar

The header contains Agent information, current activity status, and action buttons; its space varies with the layout.

### Left: Agent Information

- **Avatar**: identifies the current Agent; appearance varies with configuration
- **Name**: current Agent name; it may be shortened when space is limited
- **Running Status**: Current status indicator of the Agent

| Status | Meaning | What you can do |
|------|---------|------|
| Online | Current status shows online | Enter a message; actual submission still requires the model and conversation to be ready |
| Working | A run or thinking is in progress | Check current activity, waiting items, or actual run results |
| Using Tools | Current activity shows a tool-related state | Check the specific call and result rather than inferring success from color |
| Offline | Current status shows not started | If a start button is available and you have management permission, try starting it |

- **Description**: Brief introduction text of the Agent

### Right: Action Button Group

Common entries are shown below; some are visible only in supported conversations and with the relevant permissions:

| Button | Function |
|------|------|
| **Immersive Interaction** | Enter immersive interaction for the current conversation; 3D appearance depends on edition and loading state |
| **Agent Profile** | View detailed configuration information of the current Agent |
| **Resource Management** | Manage Agent files and resources |
| **Running Status** | View currently running tasks and historical topics |
| **Publish/API** | Publish Agent or view API access information |
| **More** | Expand more actions (chat history, clear history, delete Agent, etc.) |

:::info Compact Mode
In v10.0.228, when the chat header’s own width is below 480px, some buttons move into “More.” This is not the full window width; use the controls still visible in your interface.
:::

## Message List

The message list shows the current conversation. Scroll up to read earlier messages.

### Message Types

**Agent Messages** (Left):
- Assistant messages have no left avatar or reserved avatar space; the Agent identity remains in the chat header
- The default flat mode displays content directly; classic mode retains the translucent glass bubble
- Can contain rich content such as text, code blocks, function cards, etc.

**User Messages** (Right):
- Neutral rounded bubbles in the default flat mode; green gradient bubbles with white text in classic mode
- Top-right corner is right-angled, other corners rounded
- Supports text, image attachments, and file references; available inputs may differ by conversation

**System Messages** (Center):
- Pill shape
- Semi-transparent glass material
- Used for time separators, status prompts, etc.

### Function Cards

In conversations, Agents may return various function cards:

- **Workflow Cards** (green border): Display task execution steps and progress
- **Action Receipt Cards** (green/orange/blue borders): Display recorded actions and their status; pending or submitted does not mean the external operation succeeded
- **Approval Cards**: Display pending operations when the tool and current approval settings require confirmation
- **Teaching Cards** (purple border): Display teaching-related content; check the actual saved convention for long-term reuse
- **Learned Cards** (purple border): Show actual memory-write content, status, and available actions; this does not guarantee retrieval in future tasks
- **Delegation Cards** (blue border): Display task flow between different Agents

### Message Animation

New messages appear as the conversation updates. Judge progress from messages, activity status, and actual results, rather than entry animations.

## Input Area

Use the input area at the bottom to send text, images, file references, and commands.

### Text Input

- Auto-expanding text box; typed content expands up to 120px and can scroll within the editor beyond that
- Focus the editor to continue typing; appearance depends on theme and current settings
- Supports multi-line input

### Left Buttons

| Button | Function |
|------|------|
| **+** | Add file or folder references or supported resources where available |
| **Image** | Upload an image (JPEG, PNG, GIF, WebP); depends on current input and vision capabilities |
| **Screenshot** | Capture a selected region in a supported environment and add it as an image |

### Send Button

Use the send button or the configured shortcut. If an image is still being processed or uploaded, the conversation is not ready, or another input state blocks submission, the button may be unavailable. File path references normally need a text instruction. During a run, the interface may also offer Stop or Continue. Pressing Send does not mean the task is complete; check that the message entered the intended conversation and follow its run status.

### Keyboard Shortcuts

Shortcuts can be customized in settings; follow the hints in the composer. During input-method composition or when a command candidate list is open, a key may enter text or select a candidate.

| Action | Default Shortcut |
|------|-----------|
| Send Message | `Enter` |
| New Line | `Shift + Enter` |
| Slash Commands | Input `/` to summon command panel |
| History Recall | Use `Up Arrow` when the composer is empty to recall earlier sent text |

### Slash Commands

Typing `/` displays matching command suggestions when available. Selecting a candidate does not mean execution completed. Use skills and built-in commands available in your current session:

- `/skill:skill_name` — Call a specific skill
- `/skill_name` — Direct shortcut syntax to call a skill
- Other built-in commands

Use up/down arrow keys to navigate, Tab or Enter to confirm selection, Esc to close the panel.

### Images and Files

Use the image button when you want the agent to **look at an image**. Use `+` when you want it to **read a file on disk**. Before sending, check the composer: a thumbnail is an image, while a filename is a file reference. They take different paths: selecting an image starts processing and uploading it to the connected instance’s media entry, which can happen before Send; a file reference itself is a path. Upload success does not mean the model has seen the image.

![Add file, upload image, and screenshot buttons in the chat composer](/img/user-guide/chat-attachments/01-toolbar.png)

**Send an image**

1. Choose **Upload image** and pick a JPG, PNG, GIF, or WebP. You can also paste a copied image into the composer or drag the image into the chat.
2. Wait for thumbnail upload to finish without an error. Click it for a closer look; remove or replace any incorrect or failed image. In v10.0.228, the aggregate budget checked before sending uploaded images is 6 MiB (after processing); use fewer or smaller images if it is exceeded.
3. Check your uploaded images, say what to look for, then send. For example: “Look only at the table in this image. List the product names and unit prices.”

![Uploaded image thumbnail above the message draft](/img/user-guide/chat-attachments/02-image-draft.png)

![Image enlarged from the thumbnail before sending](/img/user-guide/chat-attachments/03-image-preview.png)

In a supported environment, use **Screenshot**. Before selecting a region, close account details, notifications, or other content you do not want to share; adding the screenshot to the composer may already start its image upload. Check the thumbnail and intended conversation before sending.

**Reference a file or folder**

1. Click `+` (**Add file or folder**) and pick the file or folder. Depending on your system, you may first see **Select Files** or **Select Folder**. On clients that support local file paths, you can drag items from your file manager; remote or text-only conversations may not offer this entry.
2. Check the filename in the composer and say what you want done. For example: “Read the procurement requirements file. List only the deliverables and deadlines; do not edit the original.”

![A file reference appears by name, separate from the image thumbnail](/img/user-guide/chat-attachments/04-file-draft.png)

A reference points to the file's original location; it does not upload a copy. The computer or service running the Agent must be able to access that location and have read permission. If the file moved, was deleted, or lives on your computer while the Agent runs remotely, put it in a location the instance can access and is allowed to use, then select it again. Referencing a file does not automatically authorize edits; if you only want reading, state that requirement.

When the Agent is waiting for an answer to a follow-up question, the composer may be answering that question instead of creating a normal chat message. That text answer does not accept images, file references, or other resources. Resolve the pending question first, then use a regular message that supports attachments.

**If something goes wrong**

- **The image and screenshot buttons are unavailable:** check the tooltip. If the current model cannot see images, switch to an available vision model; smart routing also needs available vision service. Some deployments or conversation permissions do not allow local attachments. Image reading for scanned PDFs also depends on the available document tools.
- **An image fails to upload or is too large:** remove the failed thumbnail and try a smaller image, or add one image at a time. Do not treat a failed thumbnail as a submitted attachment.
- **The filename appears, but the agent cannot read it:** check whether the current instance is local or remote, whether the file is still there, and whether the instance can read it. If a path-selection entry is absent, this conversation may not support such references.

## Message Action Bar

Hover over a message to show its action bar. On narrow layouts, labels collapse into icons to keep the controls on one line.

Message times use a compact display by default. Hover over a time to see the full local date and time including seconds, which is useful when checking cross-day or closely spaced execution records.

Common actions include:

- Copy plain text or Markdown
- Retry the previous response
- Edit a user message, including image attachments and deleting or reselecting document references already attached to that message
- Read a message aloud
- Select multiple messages and export them
- Rewind to the checkpoint before a user message
