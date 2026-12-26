---
title: Edit Principles
description: Learn about the Agent Principles system—L0/L1/L2 three-layer structure, and methods for adding and modifying principles.
keywords: [Principles, L0, L1, L2, Safety Rules, Priority]
---

# Edit Principles

:::info Effective version
`v10.0.179+` (standing instructions in `instructions.md`).
:::

Principles guide the Agent on what to do, what not to do, and which goals to prioritize when they conflict. They are editable prompts provided to the model, not a guarantee that the model will follow them every time. Actual tool, file, command, and approval boundaries are controlled independently by runtime permissions and approval settings.

## What are Principles

Principles are saved in `principles.md` in the Agent directory. This belongs to the Agent itself, so a change may affect other people using that Agent. Unlike Persona, principles focus on what to do and not do rather than how to express an answer. Save preferences that belong only to you in the appropriate user preferences instead of a shareable Agent file.

These are examples of work rules you can write, not permission or approval modes that the system enables by default:

| Persona | Principles |
|---|---|
| "Answers should be concise" | "Must not leak user privacy information" |
| "Tone should be friendly" | "Must confirm before involving paid operations" |
| "Give conclusion first, then reasons" | "Safety > Correctness > Efficiency" |

## L0/L1/L2 Content Levels

DesireCore uses L0/L1/L2 to control how much prompt content is loaded. These are **content levels**, not system permission levels.

### L0 — Core Summary

L0 is a one-sentence summary of the most important behavioral boundaries, normally injected when this Principles file is included in the current context. For example, write:

> Report results honestly, protect user privacy, and do not perform unauthorized external operations.

Do not rely on L0 alone to replace code-level safety mechanisms.

### L1 — Key Behavioral Guidelines

L1 contains key points the Agent should regularly see while doing work, normally injected along with L0. Organize the text under these third-level headings for structured recognition:

- `### Must Do`: list behavior to follow, such as explaining uncertainty before offering a verification method.
- `### Must Not`: list prohibited behavior, such as fabricating sources or sending an external message without authorization.
- `### Priority`: describe which work goals take priority when they conflict, for example safety before accuracy, accuracy before efficiency.

If you want the Agent to ask before a particular kind of operation, specify the condition and request explicitly; the actual approval workflow still depends on its settings.

### L2 — Full Detail

L2 contains longer explanations, exceptions, examples, and operating detail. It is not normally inserted wholesale as standing content. It can be read on demand, or relevant portions can be prefetched when conditional loading is enabled and the conditions and budget permit. Examples:

- Explanations and decision examples for a boundary
- Exceptions and their confirmation requirements
- Conflict-handling examples; keep priorities needed on every turn in L1, rather than only in L2 where they might not be loaded

| Level | Default Loading | Recommended Content | Editable |
|---|---|---|---|
| **L0** | Normally injected when the file applies | One-sentence core summary | Yes |
| **L1** | Injected by default | Key rules and operating points | Yes |
| **L2** | Read on demand or conditional prefetch | Full explanations, examples, and exceptions | Yes |

:::warning Prompts are not permissions
Putting a rule in L0 does not grant tool, file, command, or external-service permission, and cannot override DesireCore's code-level security and approval policies. Conversely, an editable L0 should not be described as an immutable system safety boundary. To restrict an operation, change the actual approval workflow, or edit file scope, check [Tool and Command Approval Modes](../11-security/05-ai-approval.md) and Agent permissions rather than relying on prompt edits.
:::

## Adding and Modifying Principles

### Editing Through Interface

1. Open **Resources → Prompt Center**.
2. Check the intended Agent and service instance, expand the Agent, and choose Principles.
3. Edit the complete `principles.md` Markdown file. Use exact `## L0`, `## L1`, and `## L2` headings for layered files, placing key points needed on each turn in L1.
4. Click Save and wait for the write receipt, then address any subsequent format validation notices. A successful write is not the same as passing validation. New input during a save may remain unsaved; check the draft before switching nodes.
5. Open Prompt Preview to inspect the combined global, applicable team, Agent persona and principles sections. Preview cannot prove that a request was actually sent or all L2 conditions matched; use [Audit Trail](../11-security/03-audit-trail.md) to check actual execution.

### Teaching Through Conversation

In conversation with the Agent, explain the rules you want it to follow, for example:

> "When replying with any investment advice in the future, always add a risk warning."

> "Don't send emails proactively, ask me every time."

For a lasting change, specify whether it belongs to your own user preferences or the Agent principles that apply to everyone using it. When asking to change principles, check the target Agent, existing text, and proposed edits; follow the actual approval mode when prompted. When the Agent uses the management tool to edit another Agent or the Core Agent, the change enters the ordinary approval gate, but a human confirmation dialog depends on the actual approval mode and does not by itself establish activation.

A conversational “I’ll remember” does not prove that a file was written. Reopen the corresponding file to confirm the text or check an actual successful receipt. Saving principles does not configure approval modes, expand permissions, or revoke existing grants.

### Direct File Editing

Advanced users with appropriate permission can edit `principles.md` under the Agent directory in the current service instance’s data root. Different instances or editions may use different roots; do not edit a remote Agent using an assumed local path. Layered files must use exact second-level `## L0`, `## L1`, and `## L2` headings. Without recognized layer headings, the runtime may inject the whole text rather than loading it as intended.

Reopen Principles to verify the write and formatting. Saved L2 content can be read on demand in its new version; the catalog updates on the next execution turn and other standing content follows its existing activation lifecycle. Saving does not rewrite requests and messages already sent.

## Relationship to Other Prompt Layers

Eligible editable sections are combined in this order: **global → applicable, approved team rules → Agent persona → Agent principles → Agent standing instructions**, then runtime context such as team identity, tools, and memory is added. This is the assembly order, not a mechanism for later text to override permissions; unapproved team content should not be treated as active rules in this turn. L0/L1/L2 controls layered files only. `instructions.md` is ordinary Markdown and loads in full when allowed.

Keep boundaries and priorities in principles, stable responsibilities and delivery requirements in standing instructions, and role and expression in persona. User, team, and project requirements remain in their own scopes; detailed SOPs belong in skills. See [File Format Reference](../../05-more/06-file-formats.md), and use Prompt Preview to check duplication and conflicts. Then verify actual behavior with a nonsensitive test; do not treat a model’s verbal acknowledgment, an assembled preview, or missing request body as evidence of actual execution or transmission.

:::tip Principle Writing Suggestions
- **Specific beats vague**: "Must confirm before operations involving amounts over 1000 yuan" is better than "Confirm for large amounts"
- **Testable**: Good principles should let you tell whether they were violated; observe actual results in a test rather than assume compliance
- **No overlap**: Avoid defining the same content in both principles and persona
:::

## Next Steps

- [File Explorer](./06-agent-files.md) — Browse the Agent's file structure
- [Edit Persona](./04-edit-persona.md) — Adjust the Agent's tone and style
- [Prompt Center and Content Ownership](./12-prompt-center.md) — Understand global, team, and Agent prompt composition
