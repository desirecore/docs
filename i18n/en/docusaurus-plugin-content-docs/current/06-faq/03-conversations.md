---
title: Conversation Issues
description: Resolve common issues with message sending, reply speed, and conversation history in DesireCore
keywords: [conversation issues, message sending failure, slow replies, lost history, context length]
---

# Conversation Issues

## What to do if message sending fails?

When message sending fails, an error prompt will appear next to the message. Common causes and solutions:

1. **Network interruption** — Check the network banner in chat. If it says DesireCore is waiting for recovery or confirming task status, wait for the status check instead of resending immediately; this does not guarantee that the original run can resume
2. **API service unavailable** — The model provider may be under maintenance; try again later
3. **Token limit exceeded** — The request exceeds the model limit. First shorten the message or compact current context while keeping visible history
4. **Insufficient balance or invalid credentials** — Follow the error message to check balance, model access, and connection settings in Compute Center or your provider account

:::tip
Check the original conversation and the queued messages above the input box. A queued item that has not been dispatched is not a sent message. If the status is unknown or sending failed, first check the original run and its results, then follow the current queue controls instead of sending another copy. With an empty text input, press `Up` to preview existing user-message text in the current conversation. It cannot guarantee recovery of failed or unsent content and does not automatically restore old attachments. Check text and attachments before sending.

In official v10.0.235, if a queued message had an uncertain submission result and its original user message is later confirmed in the original conversation history but is still missing from the interface, the client tries to read it back by its original message ID. A confirmed, saved history-recovery record can also be processed after an application restart, window handoff, or network reconnection, even if the original queued message has already left the queue. Temporary read failures may trigger another lookup. This only reads back the existing message to restore its display; it is not a resend and does not establish that the task completed.

If the original message is still missing after restart, return to the original instance, agent, and conversation. If a history branch was selected, return to that branch; account-scoped records must match the original account. Wait for the original conversation history to load before checking again; there is no need to create another conversation to trigger recovery. Recovery has prerequisites: the history-recovery record must have been saved and remain valid, and the original history must be readable. Corresponding conversation history that has been successfully cleared will not reappear through this recovery. If the message remains missing or recovery fails, follow the duplicate-run precautions below and check the original task rather than assuming the request was never executed.
:::

:::warning Avoid duplicate runs
During a network interruption, the reply may still be running on the service. After connectivity returns, first check whether the original session reconnects and the run resumes or explicitly fails. Do not resend while status is still being confirmed. Failure, interruption, or no response does not prove the request was never sent, the service did not process it, or tools had no effect. Even after a confirmed failure, check potentially executed actions and their results before deciding whether to retry.
:::

In the official v10.0.235 release, if the chat shows an automatic-retry waiting card, click the time display to switch between the scheduled retry time and time remaining. This only changes how time is displayed; it does not immediately send another retry request. **Retry sent** does not establish that a reply has been received, so continue checking the actual state of the original conversation.

Starting with the official v10.0.231 release, long chats distinguish ordinary **Retry** from **Full retry**. First check the original run as described above, then inspect the action bar on the original user message. When the corresponding button is available, ordinary retry keeps the conversation and latest turn while trimming older tool details; full retry keeps more tool details and may use more tokens. Trimming tool details for retry does not delete saved chat history, and full retry does not guarantee that the model receives all historical content. Before running again, still check the original task's actions and results; retry is not the same as restoring the display without side effects.

## What if the local service has stopped?

If the local service crashes repeatedly in a short period, the app stops restarting it automatically and displays the reason. Use **Restart service** when offered. If it still cannot start, use **Restart application** and record the error for troubleshooting. Sending the same task repeatedly cannot restart the service.

## What if a fixed model becomes unavailable?

Read the reason in the system message and use **Select another model**, the Compute Center, or the sign-in action to repair the setting. An unavailable fixed model does not automatically switch to Smart routing. Select an available model before continuing the task.

## Companion replies too slowly?

Reply speed is affected by multiple factors:

| Factor | Description | Optimization Suggestion |
|------|------|---------|
| Model selection | Latency varies with model, reasoning tier, and service load | Use a suitable lightweight model for simple tasks |
| Message length | Long text input/output requires more processing time | Break questions into steps when necessary |
| Context length | More context sent to the model generally means more processing | Compact when needed and keep visible history first |
| Network latency | API server is geographically distant | Choose a Provider closer to your location |
| Tool calls | Using tools adds extra time | If tools aren't needed, explicitly tell the Companion |

## Conversation history lost?

First confirm whether the history is actually lost:

1. **Check the correct agent, instance, and session** — One agent can have multiple independent sessions; check your current selection and data location
2. **Scroll up to load more** — History messages are loaded on demand; scroll up to trigger loading
3. **Use conversation history search** — Open the conversation history panel to search for keywords

If history is confirmed lost, possible causes:

- Manually cleared conversation history
- The current instance’s data directory was moved, deleted, or became inaccessible
- Data migration or instance switching may show a different set of records; keep original directories and error information rather than immediately overwriting or deleting files

:::warning
Regularly back up the current instance’s data and external working files, especially before major version updates. In versions with this entry, switch to the intended instance and check Data Location under **Settings → Data & Privacy → Storage Space → Technical Details**. Locations may differ by edition, instance and deployment. For a remote instance or unknown location, do not guess paths, move or delete files. See [Data and Privacy Issues](./05-data-privacy.md).
:::

## Context too long causing errors?

When conversations accumulate large amounts of context, they may exceed the model's context window limit. Solutions:

1. **Compact current context** — Use `/compact` to request compaction. On success, visible history remains; a generated summary or a finished request does not establish that compaction took effect, so check the actual result. Check what you need to retain before clearing conversation history
2. **Switch to a model supporting longer context** — Check its actual context window and availability in the model details
3. **Streamline questions** — Avoid including too much content in a single message

## Why does the Companion seem to forget what was said before?

This may be related to the context actually received by the model: earlier messages may be compacted or no longer included in full. Long-term memory can preserve information that has actually been written across conversations, subject to memory scope, settings, permissions, and retrieval conditions. It does not automatically remember every sentence or guarantee that all memories are loaded each time. For an important agreement, explicitly ask the agent to remember it, inspect the memory write card, and verify in a new conversation if needed.

## How to make the Companion forget certain content?

If the Companion has learned incorrect rules or knowledge, you can tell it in conversation:

- "Forget the rules about XX"
- "Undo what you just learned"
- "Delete the memory about XX"

This is a request to delete or undo information. Check the actual result or memory card in the relevant memory scope; if the card offers Undo, use it to revert that write. Undo may fail if the record has expired, permission is missing, or the content has changed. Deleting a memory does not erase the original conversation, other copies, or information already sent outside the instance. A textual reply alone is not proof of deletion.

## Companion didn't analyze the image after sending it?

Confirm the following:

1. **Check that the image was uploaded and sent** — A file reference may only provide a path; the current running instance must be able and authorized to read it. Check that the attachment has finished uploading and was submitted with the message. A thumbnail, path, or successful upload does not establish that the model received image pixels.
2. **The current model supports visual understanding** — Check the model’s visual capability and actual availability; not every model supports image input. Distinguish tool-returned text, image references, direct pixels, and delegated visual analysis
3. **Image format is correct** — Supports JPEG, PNG, WebP, GIF

## Abnormal behavior when typing Chinese?

DesireCore's input box has special handling for Chinese input methods (IME Composition). If you still encounter issues:

- Ensure you're using the system native input method
- Try disabling candidate word preview in input method settings
- If using third-party input methods, try switching to the system built-in input method
