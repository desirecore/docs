---
title: First Conversation
description: Send your first message to your AI companion and learn the basics of conversations and reply formats.
keywords: [conversation, chat, message, agent, getting started]
---

# First Conversation

First confirm that you are connected to the intended instance and have configured available compute and a model. Official cloud compute requires an eligible account; if you use your own API key, first check that the provider is configured and verified. If you do not have a working model yet, [connect one first](./04-configure-api-key.md).

For your first conversation, a plain text message is enough. You do not need to upload a file or grant additional operation permissions. Online model requests may incur usage fees, so start with a short example that contains no personal or sensitive information.

## Select an Agent

In standard DesireCore, you can usually select the pre-installed core Agent **DesireCore** from the conversation list for everyday tasks. Editions and instances may have different Agent lists; select an available Agent shown in your client.

Select the Agent to enter the chat area, then confirm the selected Agent and current model. Selecting an Agent does not mean a request has been submitted or necessarily create a separate conversation.

<!-- Screenshot placeholder: Select agent (select-agent.png) -->

:::info About the DesireCore Core Agent
The standard edition’s core Agent can handle everyday tasks directly and may delegate to other Agents when the necessary permissions and conditions are met. Avatar, installation, and available delegation targets depend on the current instance.
:::

## Send Your First Message

1. Click the input box at the bottom
2. Type what you'd like to say, for example:

   > Hello! Can you briefly introduce yourself?

3. Click the send button in the input area or use the currently configured send shortcut. Check the content and the selected model before sending.

<!-- Screenshot placeholder: Send message (send-first-message.png) -->

:::tip Quick Actions
- Default **Enter**: Send message
- Default **Shift + Enter**: New line (without sending)
- If you customized shortcuts, follow the input-area hints and shortcut settings.
:::

## Waiting for a Reply

After sending, the message may be submitting, queued, or waiting for the model to respond. A plain text request typically shows its reply in the message list as it arrives, but wait time depends on the instance connection, model, and request. There is no fixed response time of a few seconds.

If no reply appears, check the status or error shown in the input area or beside the message, along with the actual connection, selected model, and available quota. Consider retrying only after confirming the original request was not successful or failed; avoid repeating the same submission while its outcome is uncertain.

The chat area distinguishes your messages from Agent replies. For the first plain text conversation, you generally only need to read its reply. When you later ask an Agent to act, you may see approval, receipt, or delegation cards. A running indicator or a card appearing does not prove the task has completed.

## Understanding Reply Formats

DesireCore's agents don't just reply with text — they may also display different types of content cards:

| Card Type | Appearance | Meaning |
|-----------|-----------|---------|
| Regular Reply | Message bubble or text content | The Agent’s text reply, not necessarily evidence of an action |
| Action Receipt | Receipt card and status | Check recorded actions and success, failure, or partial completion |
| Teaching Feedback | Memory feedback card | Check whether memory was saved, updated, or unchanged; it is not guaranteed to be loaded or followed every time |
| Delegation Notification (Delegate) | Delegation card and status | Check delegation progress; acceptance does not mean completion |

Start with regular text replies. If an operation requires approval, review the requested action according to the current permissions and approval settings. Approval or a verbal promise does not replace an actual execution result. Card appearance varies with theme and status.

## Try More Conversations

Here are some useful things you can try with DesireCore:

- **Draft an email**: "Draft a meeting invitation email for a Friday afternoon project retrospective; don’t send it yet"
- **Analyze a problem**: "I'm considering changing jobs — please help me create a pros and cons analysis"
- **Learn something**: "Explain what RAG (Retrieval-Augmented Generation) is in simple terms"
- **Translate content**: "Translate this into French: The weather is lovely today, perfect for a walk outside"

## Complete Flow Recap

```mermaid
flowchart TD
    accTitle: Starting and continuing your first conversation
    A["Select an agent"]:::info --> B["Type in the input box"]
    B --> C["Send using current settings"]
    C --> D["Wait for a reply"]
    D --> E["Continue the conversation"]:::accent
```

Start with a text conversation to see whether the Agent understands your request, then clarify the task and what completion means. Later, you can teach it your preferences, rules, and ways of working.

:::tip Conversation tips
- Continue asking questions in the same conversation. Available context depends on the session and context settings; remind the Agent of important requirements.
- If the reply is not what you wanted, explain what to adjust.
- To ask the Agent to remember a preference, say "Remember: I prefer…" and check the actual memory feedback rather than assuming a verbal acknowledgment means it was saved.
:::

Ready to explore more? Check out [What's Next](./06-whats-next.md).
