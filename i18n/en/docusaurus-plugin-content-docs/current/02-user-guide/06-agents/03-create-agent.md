---
title: Create Custom Agent
description: Learn how to create custom Agents in DesireCore—through conversation creation and manual creation.
keywords: [Create Agent, Custom Agent, Conversation Creation, Template]
---

# Create Custom Agent

:::info Effective version
`v10.0.179+` (standing instructions in `instructions.md`).
:::

When the Marketplace has no assistant that fits your needs, create your own. Select **+ → New Agent** in the conversation list, then choose creation with an existing assistant or set up its details directly. The interface and workflow below are based on the released v10.0.228.

## Create Through Conversation (Recommended)

Describe the assistant you need to the DesireCore Core Agent, or another existing assistant with the required capability and permissions.

### Operation Steps

1. In the New Agent dialog choose **Create with an existing assistant**, then select the assistant that will create it. You can also open your existing Core Agent conversation.
2. Describe the Agent you want, for example:

   > Create a financial analysis assistant named Lin Qiao, with the job title Financial Analyst. Before analysing data, verify its definitions; provide key metrics and calculation evidence in a table. Flag uncertainties rather than making up data.

3. Review the information actually needed with the creating assistant: name, job title, role and style, behavioral boundaries, skill requirements and standing responsibilities. Leave business details open for later if you have not decided them.
4. If approval is requested, follow the prompt. After an actual successful ManageAgent creation, the assistant reports the new Agent’s name and ID, with a creation receipt and an opening action. Submitting the creation request or opening the original assistant conversation does not mean the Agent has been created.
5. Open the new Agent from the receipt or conversation list. Check its name, responsibilities and saved files, then select appropriate compute and verify actual execution with a nonsensitive test task.

:::tip Why Recommend Conversation Creation?
Conversational creation is useful for designing responsibilities, workflows and behavior boundaries step by step. Continue refining them afterward in conversation, but check that the intended conventions were saved. An ordinary chat is not automatically a standing rule.
:::

## Manual Creation (Advanced Users)

If you want to create an assistant quickly, set up its details directly. You do not need to write AgentFS files first.

### Operation Steps

1. In the conversation list, select **+ → New Agent → Set up an assistant**.
2. Fill in three fields:
   - **Name (required)**: at least one visible character, for example Lin Qiao.
   - **Job title (optional)**: a short single-line role such as Financial Analyst; do not squeeze all responsibilities into the title.
   - **Standing responsibilities (optional)**: the ongoing work it should own and expected deliverables; nonempty content is saved to `instructions.md`.
3. Select **Create and open chat**. DesireCore creates the basic configuration, default persona and principles. If creation has succeeded but opening the chat fails, select **Open the new agent** to retry opening, rather than creating a duplicate.
4. After creation, customize the avatar, persona (`persona.md`), principles (`principles.md`) and needed [Skills](./07-skills-management.md) separately, and check compute, tool permissions, approvals and connections.

### Add Standing Instructions (Optional)

Describe stable responsibilities in conversational creation, enter them in the Standing responsibilities field, or add them afterward. For example:

> “Save standing instructions for this financial assistant: check the data period and definitions before each analysis, and deliver conclusions, key metrics, calculation evidence, and open questions. Keep detailed analysis procedures in a skill.”

The content is stored in `instructions.md`. Edit it after creation through [File Explorer](./06-agent-files.md) or [Prompt Center](./12-prompt-center.md). It does not require L0/L1/L2 headings. Keep role and style in persona, boundaries in principles, and user, team, or project conventions in their own scopes. See [File Format Reference](../../05-more/06-file-formats.md) for the full contract.

### AgentFS Directory Structure

Agent files are under `agents/<agent_id>/` in the connected instance’s data root (standard edition local default: `~/.desirecore/agents/<agent_id>/`). A display name is distinct from a stable Agent ID; the system normally generates a unique ID from the name. A typical directory is:

```
<agent_id>/
├── agent.json        # Entry configuration (name, description, version, etc.)
├── persona.md        # Persona
├── principles.md     # Principles
├── instructions.md   # Optional stable responsibilities, work strategies, and delivery standards
├── memory/           # Memory directory
├── skills/           # Skills added when needed
├── tools/            # Custom tools added when needed
└── .git/             # Version control after initialization succeeds
```

Creation writes the basic configuration, persona, principles, optional standing instructions, and initial memory files. Add skills and custom tools later as needed. Git initialization is attempted but a failure does not stop Agent creation; if Version Control is unavailable, check Git state rather than assuming creation established a version history.

## Creation Process Steps

The original diagram illustrates the overall process of creating and developing an assistant, not a required step-by-step creation wizard. Follow the actual interface steps above.

![Seven steps to create a custom agent](/img/user-guide/agents/create-flow-en.svg)

Creation uses Smart compute routing by default, storing routing preferences rather than a selected concrete model. Available and authorized compute and models are resolved before actual execution. A created Agent does not automatically have external credentials or all skills. Avatar generation is normally queued separately after successful creation; it can use configured image compute and incur applicable charges. A failed avatar does not undo Agent creation, so do not create a duplicate. In conversational creation, explicitly request no automatic avatar generation or an existing image if desired.

## Best Practices

:::tip Creating Useful Agents
1. **Start small**: Create a simple Agent first and gradually improve it through use. You don't need to configure everything at the beginning.
2. **Clear role**: Give the Agent a clear positioning, such as "Legal assistant focused on contract review," rather than "All-purpose assistant that can do everything."
3. **Set boundaries**: Clearly tell the Agent what it should and shouldn't do. Agents with clear boundaries are more reliable than "universal" Agents.
4. **Leverage teaching**: State which preferences should persist and check that they have been saved; start with small representative tasks and expand the scope gradually.
:::

## Next Steps

- [Edit Persona](./04-edit-persona.md) — Deep dive into how to adjust the Agent's personality
- [Edit Principles](./05-edit-principles.md) — Set behavioral boundaries for the Agent
