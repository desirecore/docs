---
title: Interaction Cards Explained
description: Comprehensive guide to interaction cards in DesireCore conversations, their status meanings, and how to use them
keywords: [interaction cards, workflow cards, action receipts, teaching cards, learned cards, delegation cards, card types]
---

# Interaction Cards Explained

DesireCore conversations are not just simple text exchanges. When Digital Companions work, they generate structured content such as cards, overlays, and standalone previews. This page is your quick reference manual for understanding these cards.

## Card Overview

Interactive content may be a message card, overlay, or standalone preview. Styles and placement can vary. Check the title, status, and available actions rather than relying on color alone.

| Card Type | Primary Color | Appearance Scenario | Meaning |
|---------|--------|---------|------|
| [Workflow Card](#workflow-execution-card) | Green | Digital Companion executes multi-step tasks according to plan | "I'm doing this step by step" |
| [Action Receipt](#action-receipt-card) | Green/Orange/Blue | Shows recorded operation status or results | "What I did and the results" |
| [Question Card](#question-card) | Blue | The agent needs more information | "I need your answer" |
| [Approval Card](#approval-card) | Orange/Red | An operation needs approval | "Please confirm whether to allow it" |
| [Task Board](#task-board) | Green/Blue | Tasks are split or tracked | "Here is the current progress" |
| [Teaching Card](#teaching-card) | Purple | When you teach the Digital Companion new rules | "You taught me this" |
| [Learned Card](#learned-card) | Purple-Green Mix | Digital Companion confirms new knowledge learned | "I learned it" |
| [Delegation Card](#delegation-card) | Blue | Task is handed over to another Digital Companion | "I handed it over to a professional colleague" |

In v10.0.235, when the current conversation has navigable cards among its loaded messages, select **Chat cards** near the lower-right of the message area. The list shows the newest items first. Use **Filter by card type** to choose Questions, Approval, Tool activity, Delivery, or another available type, then select an item to jump to its card or tool group. **Show earlier cards** displays more entries from the loaded range; to locate a card in history that has not been loaded, scroll up to load earlier messages and open the list again. Navigation only moves the reading position. It does not submit an answer, approve an operation, rerun a tool or automatically expand a card. Check the actual card status and result after locating it.

---

## Question Card

When an agent needs more information, it may ask you to choose an option or enter an answer. Click **Submit Answer** to submit your response. Moving to the next question does not establish that an answer was delivered. If you see **Answer not delivered. Your draft is kept locally, please retry.** and the question is still pending, check your input and retry.

- **Pending** means your response is still needed; **Answered** means the question was completed.
- **Ended early** means the answers you gave were submitted; **Skipped** means you skipped the question.
- **Interrupted** means the task stopped and the question was not completed, not that you skipped it. If the interface says the wait was exceeded but still offers submit, skip, or keep waiting, choose the appropriate action. If the question has ended, do not treat unsent text as a delivered answer.

An MCP server may also prompt you to fill in a form or complete an action in a browser. Check the service's source and purpose. Do not enter passwords, API keys, tokens, or payment information in such a prompt. The service's returned result, which goes to the model, may include submitted values.

## Approval Card

Review the operation, its scope, and the parameters shown before approving or declining it. An approval request may appear in the notification center. Approval authorizes the operation; it does not establish that it executed or succeeded. Check the actual result afterward.

## Task Board

For a long-running task using the task board, inspect the individual tasks, owners, dependencies, and current status where available. An assigned or listed task has not necessarily started, let alone finished. Use `/steer` to redirect a running agent or Rewind to return to an applicable earlier checkpoint; separately check any external effects that already occurred.

## Workflow Execution Card

**Primary Color: Green (#34C759)**

When a workflow runs, its cards can show the steps and results.

**Visual Characteristics:**

- Light green background + green thin border
- Pulse line icon and title displayed at the top
- Steps arranged horizontally, each step contains:
  - Circular status icon (completed/in-progress/pending)
  - Step name
  - Step description
- Steps are connected by light green lines
- "Completed" status pill label may appear in the upper right corner

**What You Can Do:**

- View the execution status of each step
- Wait for the entire process to complete and view the final result
- If a step requires your confirmation, the card will prompt you to operate

:::info
Workflow cards show recorded steps and states. Not every ordinary conversation creates a workflow card; check the actual state and results.
:::

---

## Action Receipt Card

**Primary Color: Changes based on result status**

Operations that support receipts show recorded execution evidence. Distinguish a request, ongoing execution, and actual results. Not every operation produces the same kind of receipt.

### Three States

| Status | Color | Label | Meaning |
|------|------|------|------|
| Success | Green (#34C759) | Completed | Operation completed successfully |
| Attention | Orange (#FF9500) | Attention | Operation completed but with items needing attention |
| Pending | Blue (#007AFF) | Pending | Operation in progress or waiting for your confirmation |

**Visual Characteristics:**

- Background and border colors change with status
- File icon + title
- Contains white semi-transparent sub-cards internally, each representing a specific operation item:
  - Left: Number pill + operation title + description
  - Right: Status pill label
- Summary area at the bottom, separated from the content above by a divider line

**What You Can Do:**

- View what was specifically done
- Check recorded status, parameters, and results; confirm the actual outcome in the file or destination service when needed
- Provide follow-up instructions for items with attention status

:::tip Value of Receipts
Receipts are the "black box" for understanding Digital Companion behavior. When you have questions about results, first check the detailed records in the receipt.
:::

---

## Teaching Card

**Primary Color: Purple (#AF52DE)**

When you teach the Digital Companion new rules, preferences, or knowledge, a teaching card may show your guidance. Receiving guidance does not establish that it was saved.

**Visual Characteristics:**

- Light purple background + purple thin border
- Title format: `TEACH + Rule Type` (e.g., "TEACH Customer Communication Rules")
- Rule content is in a white semi-transparent box, displayed in italic text wrapped in quotes
- Appears below **your message** (because teaching is initiated by you)

**Trigger Method:**

Naturally tell the Digital Companion rules in the conversation, for example:

- "When replying to customers in the future, use a more formal tone"
- "When encountering contract clauses with amounts exceeding 100,000, mark them in red to remind me"
- "Our team's code standard is to use 2-space indentation"

No mode switch is required. Tell the agent explicitly what you want it to remember and check the actual memory-write result.

---

## Learned Card

**Primary Color: Purple + Green Mix**

When the agent saves guidance, check the learned card or memory-write receipt.

**Visual Characteristics:**

- Light purple background + purple thin border
- Title: `LEARNED`, with green checkmark icon (indicating successful learning)
- Upper right corner: Purple pill label displaying Playbook name and version number
- Appears below **Digital Companion's message** (because learning outcomes are produced by the Digital Companion)

**What This Represents:**

Check the actual memory-write receipt or related record to confirm the guidance was saved. Storage location, retrieval scope, and subsequent use depend on the agent and task. Not every instruction is written to a Playbook or automatically applied to every future task.

:::warning Reversible
If the agent learned an incorrect rule, ask it to undo or delete the corresponding memory. If the card offers Undo, follow the prompt and verify the result.
:::

---

## Delegation Card

**Primary Color: Blue (#007AFF)**

When the General Digital Companion (DesireCore) determines that a task needs to be handled by a domain expert, a delegation card is displayed.

**Visual Characteristics:**

- Light blue background + blue thin border
- Bidirectional arrow icon
- Title format: `Delegate + Target Digital Companion Name` (e.g., "Delegate to Legal Assistant")
- Status pill label displays "Handed Over"
- Body shows the reason for delegation

**What You Can Do:**

- Understand why the task was delegated
- Check the delegation type and actual state; a handoff or accepted subtask is not proof of completion
- If a corresponding conversation or execution-details view is available, check the target agent's progress and results

---

## Card Color Quick Reference

| Color | Semantic | Corresponding Cards |
|------|------|---------|
| Green (#34C759) | Action, Success, Brand | Workflow cards, Success receipts |
| Blue (#007AFF) | System, General, Pending | Delegation cards, Pending receipts |
| Purple (#AF52DE) | Teaching, Learning, Knowledge | Teaching cards, Learned cards |
| Orange (#FF9500) | Warning, Attention Needed | Attention receipts |

Color is a visual cue. Check the card's text and actual execution results for status and available actions.

---

## Next Steps

- Learn how to [Select AI Model](./04-model-selection.md) for different response experiences
- Check [Chat History](./05-chat-history.md) to review past interaction cards
