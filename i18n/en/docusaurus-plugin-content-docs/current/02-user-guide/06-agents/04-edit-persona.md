---
title: Edit Persona
description: Learn what Agent Persona is and how to edit name, avatar, role positioning, and personality traits.
keywords: [Persona, Role Positioning, Personality Traits, Agent Configuration]
---

# Edit Persona

:::info Effective version
`v10.0.179+` (standing instructions in `instructions.md`).
:::

Persona tells the Agent which role to take and how to reach and express conclusions. It guides the model rather than enforcing permissions. Writing "legal specialist" or "cautious" does not grant expertise or tool permissions, or guarantee that every response follows the guidance.

## What is Persona

Persona is saved in the `persona.md` file in the Agent directory. It tells the Agent:

| Aspect | Description | Example |
|---|---|---|
| **Response Strategy** | How to answer questions | "Give conclusion first, then reasons; less formalities" |
| **Tone Style** | What tone to use | "Professional but not rigid, concise but not perfunctory" |
| **Expression Habits** | Which phrases to avoid | "Don't use template clichés, don't avoid giving conclusions" |
| **Uncertainty Handling** | What to do when unsure | "Explain uncertainty and provide verification path" |

`persona.md` is part of the **Agent prompt layer**. At runtime, DesireCore also combines global prompts and applicable, approved team rules according to their actual scope. Open **Explorer -> Prompt Center** to edit these sources together and preview the result. See [Prompt Center and Content Ownership](./12-prompt-center.md).

:::info Persona, Principles, and Standing Instructions
**Persona** defines role and expression style. **Principles** defines boundaries, prohibited actions, and priorities. Optional **`instructions.md`** stores agent-specific stable responsibilities, default work strategies, and delivery standards. Keep user preferences, team conventions, and project rules in their own scopes, and detailed methods in skills. See [File Format Reference](../../05-more/06-file-formats.md).
:::

## Editing Name, Avatar, Description

Open **Resources → Agents**, select the Agent and make sure it belongs to the service instance you intend to edit. In the details view, select `agent.json` from the file tree, click Edit, open Basic information, and click Save after editing. Name and description are fields in this configuration file, not the Persona text. You can also manage the image directly by clicking the avatar at the top of the details view.

### Name

The display name of the Agent. Choose a concise and clear name for easy identification in the conversation list.

In official v10.0.235, if you ask an agent with the relevant management permission to rename an agent through the `ManageAgent` `update` action, the new name must contain 1 to 50 characters and at least one visible character. Names in Chinese or other languages, punctuation, and emoji can be valid, such as “R&D 🌱”. Names consisting only of spaces, zero-width characters, or standalone combining marks are rejected; do not hide an agent's name with invisible characters. This check applies to the name explicitly submitted in the current update, and valid names are preserved as entered.

If one request changes the name, description, and persona together but the name fails this rule, `ManageAgent` rejects that update before writing. Do not assume the description or persona was partially saved. If you only want to change the description, ask the agent to keep the original name and omit the `name` field. A legacy invisible name alone does not block an independent description update, and it can be replaced with a valid name later. Renaming does not apply to the system-governed identity configuration of the core agent; regardless of name validity, verify the intended agent, management permissions, and actual save result.

### Avatar

The visual identifier of the Agent. You can:

- Set the display character and color under Basic information; when unset, the first character of the name and an automatically assigned color are used.
- Click the avatar at the top of the details view to upload a custom image, or remove an existing image.
- For Agents that support avatar regeneration, choose the regeneration option in the avatar menu. Generation is a separate job from saving Persona or changing a name: wait for its result and check any image-model charges under your actual setup.

### Description

A one-sentence introduction to the Agent's purpose. A good description helps you quickly identify the Agent's positioning, for example:

- "Professional assistant focused on contract review and legal consultation"
- "Efficiency manager that helps you plan schedules and track tasks"

## Role Positioning and Personality Traits

Open Persona in Prompt Center to edit the Agent's role and personality. The conversation side panel shows a summary, not a separate trait permission or editing panel.

### Role Positioning

Role positioning guides the Agent's professional direction. A structured Persona normally uses L0 for a one-line summary and the `### Role` subsection in L1 for the specific role. Adapt these examples to your work:

- **Legal Advisor**: Focus on legal domain, rigorous wording, emphasizes risk warnings
- **Technical Assistant**: Focus on programming and technology, good at providing code examples
- **Writing Coach**: Focus on written expression, emphasizes structure and wording

### Personality Traits

Traits guide the Agent's interaction style. List core traits in the L1 `### Personality` subsection, and write specific expression preferences in `### Communication Style`. The conversation side panel's Core Traits summarizes information from Persona and Principles (up to 8 items); it is not a complete list of rules. Examples to write:

| Trait | Intended behavior |
|---|---|
| Rigorous | Answers emphasize accuracy, will mark uncertain areas |
| Concise | Answers are brief and to the point, no nonsense |
| Friendly | Tone is gentle, appropriate use of encouraging expressions |
| Decisive | Tend to give clear conclusions, avoid ambiguity |
| Cautious | Actively remind risks when involving sensitive operations |

## Editing the File

1. Open Resources → Prompt Center, select Persona beneath the intended Agent, and edit the complete `persona.md` Markdown file.
2. Use the exact `## L0`, `## L1`, and `## L2` layer headings. Write a one-line summary in L0, routine role and expression guidance in L1 (use third-level headings for subsections), and detailed references that are only needed in specific situations in L2. The runtime normally injects L0 and L1 and reads L2 on demand or loads relevant parts conditionally. Without recognized layer headings, the entire Persona text may be injected, taking up more context.
3. Click Save, wait for the write confirmation, and address any subsequent format validation notices. A successful save is not the same as validation passing. New input entered while a save is in progress may remain unsaved, so check the draft before switching nodes.
4. Open the Agent's Prompt Preview to inspect the combined global, team, Agent, and system sections. Preview is not evidence of a request sent to a model. To verify behavior, use a test message without sensitive content and look up the corresponding model request in Interface Audit as described in [Audit Trail](../11-security/03-audit-trail.md). Available request details depend on logging settings and actual execution; do not infer transmission from a preview or missing body.

On-demand L2 reads can obtain the saved new version and the catalog updates on the next execution turn; other standing content follows its existing runtime lifecycle. Saving does not rewrite a model request in progress or previously sent messages.

## Greeting Settings

A greeting is the opening message that the system displays when it initializes a new greeting, without requiring a model to generate it. In the intended Agent's conversation side panel, click Edit greeting, enter text, check the preview, and click Save. You can also edit the greeting field in the configuration file.

Restore default clears the custom value. After saving, new greetings use the actual default: the Agent's valid reference greeting when available, otherwise the system's default text. Greetings already recorded in history and existing real conversations are not replaced by the new setting. Do not clear useful history just to see a new greeting. A good greeting should:

- Be short and natural, not overly formal
- Let the user know what this Agent can do
- Guide the user to start the conversation

For example:

> "Hello, I'm your legal advisor. Contract review, legal consultation—what can I help you with?"

:::tip Modify Persona Through Conversation
You can also directly teach the Agent to adjust its style in conversation:

> "Keep replies concise in the future, no more than three paragraphs."

> "Stop using the same 'First... Second... Finally' formula."

Treat this as a conversation instruction first. If you want a lasting change, explicitly ask the Agent to save it in the appropriate user preference or Persona file, then inspect that file or the actual receipt. A promise in a conversation does not prove persistence or modification of the Agent itself.
:::

## Next Steps

- [Edit Principles](./05-edit-principles.md) — Set behavioral boundaries for the Agent
- [Prompt Center and Content Ownership](./12-prompt-center.md) — Manage global, team, and Agent prompts
- [Create Custom Agent](./03-create-agent.md) — Review the creation process
