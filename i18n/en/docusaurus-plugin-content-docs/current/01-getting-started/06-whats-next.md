---
title: What's Next
description: Recommended reading paths based on your needs to help you quickly find what interests you.
keywords: [next steps, guide, learning path, recommendations]
---

# What's Next

If your first conversation succeeded, you can now ask your AI companion to do one small thing. You do not need to learn every feature at once or provide your name, personal background, or other unrelated details. Choose a reading path based on what you want to accomplish.

:::tip Not sure where to begin?
Start with a sample task that contains no real personal information: “Turn these three fictional updates into a weekly report draft: process testing is complete; interface feedback is pending; the documentation update is planned for Friday. Put conclusions first and action items next. Return the draft in this conversation only; do not send it to anyone.” Review the output, point out what should change, then ask the companion to try another sample.
:::

## Choose a Path

### Want to learn the interface

If you'd like a deeper understanding of DesireCore's interface and functional areas:

- [Interface Navigation](../02-user-guide/01-interface/01-layout-overview.md) — Detailed overview of every panel, button, and interaction

In official v10.0.235, open the app launcher from Apps in the main navigation or New Tab in the app tab bar to find entries without a mouse. When the launcher search box is visible, no visible menu or modal is open, and focus is not in a text-entry control, press `/` to focus search. Use the up/down arrow keys from the search box to move to available launcher controls or results, and the arrow keys within the results to move focus; left/right arrows in the search box still edit text. When focus is within the launcher, `Esc` clears search text first. In the library layout, when there is no search text, it steps out of initial-letter and category filters; in New Tab selection mode, it can then cancel the selection. Note that `/` in the chat composer works differently. See [Apps, Plugins, and Services](../02-user-guide/09-capabilities/09-app-service-catalog.md) for what search covers and how apps open.

### Want to teach your agent

Explain the rules and preferences you want your companion to follow through conversation. If you want a preference to be used again in the future, say so explicitly, then check [Learning Feedback](../02-user-guide/03-teaching/05-learning-feedback.md) or [Memory Management](../02-user-guide/07-memory/03-view-manage.md) for what was actually saved. Understanding your instruction in the current conversation does not guarantee it was written to long-term memory. Even after saving, check whether it is retrieved and used correctly in a later task.

- [Teach Your Agent](../02-user-guide/03-teaching/01-delegation-interaction.md) — Learn how to train your AI companion through conversation
- [Delegate Tasks](../02-user-guide/04-delegation/01-giving-tasks.md) — Learn how task goals, planning, execution, and acceptance fit together

### Want to accomplish specific tasks

Start with a task whose outcome is easy to verify and revise. For example, ask your companion to draft something from sample materials, review it, then gradually assign more work. Explore these use cases:

- [Use Cases](/use-cases) — Rich real-world examples covering daily office work, writing, analysis, and more

### Want to manage and customize agents

If you'd like to create new specialized agents or manage your existing companions:

- [Agent Management](../02-user-guide/06-agents/01-agent-types.md) — Create, configure, and manage your AI companions
- [Capabilities & Tools](../02-user-guide/09-capabilities/01-tool-system.md) — Explore the tools and skills available to agents

### Want to understand the philosophy

If you're interested in DesireCore's design philosophy and core concepts:

- [Concepts](../04-concepts/index.md) — Deep dive into AgentFS, delegation-based interaction, the receipt system, and other core concepts

### Want to adjust settings

If you want to customize the appearance, manage data, or configure more AI providers, start in Settings. For actions with real effects, such as sending email or modifying or deleting files, check [Permissions and Approval](../02-user-guide/11-security/05-ai-approval.md) first; do not rely only on a verbal agreement in chat.

- [Settings](../02-user-guide/10-settings/01-appearance.md) — Application settings, compute services, data management

## Core Features at a Glance

| Feature | One-liner | Recommended Reading |
|---------|-----------|-------------------|
| Conversations | Chat naturally with your AI companion | [Conversations](../02-user-guide/02-conversations/01-sending-messages.md) |
| Teaching System | Explain rules and preferences, then check actual learning feedback | [Teach Your Agent](../02-user-guide/03-teaching/01-delegation-interaction.md) |
| Delegation | Define the goal, then check progress and actual results | [Delegate Tasks](../02-user-guide/04-delegation/01-giving-tasks.md) |
| Super Document | Review AI-written documents like a code review | [Super Document](../02-user-guide/05-super-document/01-overview.md) |
| Memory System | Selectively retain memory and retrieve it as needed later | [Memory System](../02-user-guide/07-memory/01-how-memory-works.md) |
| Heartbeat Monitor | When enabled, use the configured checklist to decide whether to notify you | [Automation](../02-user-guide/08-automation/01-heartbeat.md) |

:::tip Don't Forget
After each task, review the actual output. Confirm the applicable permissions and approval when tools are involved. For delegation and automation, accepting a task, starting it, completing it, and receiving a notification are different states. Check [Execution Receipts](../02-user-guide/04-delegation/05-receipts.md) and the corresponding results rather than treating a completion message as proof that an external action succeeded. Gradually improve your working rules instead of handing over all your information at once, so problems are easier to identify.
:::
