---
title: Digital Companion
description: Learn how an agent can use your preferences, carry out tasks, and report results for review.
keywords: [Digital Companion, Digital Companion, Agent, Agent, product philosophy]
---

# Digital Companion

In DesireCore, a **digital companion** is an agent that can use work preferences, call authorized tools and follow up on tasks. For example, ask it to draft a weekly report using an approved team template, flag missing figures and wait for your corrections. The following uses the released v10.0.228 as an example.

## Working with an agent

### Step 1. Describe your preferences

Specify the audience, length, and priorities. For example, “Write for the project lead. Start with the conclusion and put schedule risks on the first page.”

First clarify whether the preference is only for this task or should be reused. Long-term retention requires actual write permission. Verbal agreement does not prove a write, and saving does not guarantee the preference will actually load in every turn. Preferences specific to working with you belong in your private relationship memory, not shared knowledge for all users.

### Step 2. Give examples

Use natural language to describe how you want it to handle tasks. For example:
- "When reviewing contracts, check breach clauses first, then have legal counsel review."
- "Use a formal tone when drafting emails to clients; do not send them yet."
- "Under this internal agreement, pause and ask me to confirm operations over 100,000 yuan."

The amount is an illustrative internal business agreement, not a built-in DesireCore approval threshold or authorization to execute. If you explicitly request long-term retention and permit writing, verify the actual location, content and applicable scope. See [Teaching Rules](../02-user-guide/03-teaching/03-teach-rules.md).

### Step 3. Review a trial run

Try an authorized, nonsensitive sample first, without external sending, payment or similar actions. Compare the output with the example and identify changes. If you want to reuse it long-term, verify whether a later task actually retrieves and follows the saved rules; check with a different sample instead of relying on an Agent's claim to have learned it. See [How Memory Works](../02-user-guide/07-memory/01-how-memory-works.md).

## How can I limit what an agent does?

Set tool permissions and approval requirements for actions such as sending mail, making payments, or deleting files. Specify the actual files, services and actions allowed. Chat instructions or proposal confirmation cannot replace permission settings; approval does not mean an action has been executed or succeeded.

Inspect actual available receipts and results, distinguishing acceptance, start, completion and failure. A receipt does not automatically prove that an external recipient received a message or that a business action succeeded; verify the actual external result where necessary. Recovery depends on the coverage evidence of available checkpoints. External actions such as sending an email may be irreversible.

## Next Steps

After understanding the "Digital Companion" concept, you might want to know:

- How specifically do you interact with a companion? Read [Delegation Model](./delegation-model)
- Where are a companion's capabilities and memories stored? Read [AgentFS Filesystem](./agentfs)
- How do I manage permissions and approvals? See [Three Layers of Control](./three-layer-control).
