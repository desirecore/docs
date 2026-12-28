---
title: Prompt Center and Content Ownership
description: Manage global, team, and agent prompts, distinguish layered prompts from full-body standing instructions, and preview their composition.
keywords: [Prompt Center, system prompt, global prompt, team prompt, Persona, Principles, instructions.md, L0, L1, L2]
---

# Prompt Center and Content Ownership

:::info Effective version
`v10.0.179+` (standing instructions in `instructions.md`).
:::

Prompt Center brings prompt sources stored across user, team, and agent directories into one management surface. Open **Explorer → Prompt Center**, select a scope on the left, and edit or preview it on the right.

## Three Scopes

| Scope | Applies To | Content |
|---|---|---|
| **Global** | Runs of the current user's agents where that user's context applies | User preferences, working style, and cross-agent rules |
| **Team** | Eligible members and supervisors of affiliated teams; multiple memberships can produce multiple sections | Collaboration rules, shared terminology, and delivery standards |
| **Agent** | One agent | `persona.md` for role and expression, `principles.md` for boundaries and priorities, and optional `instructions.md` for stable responsibilities and delivery requirements |

Editable sections are combined in this order: **global → team → agent persona → agent principles → agent standing instructions**. Runtime context such as team identity, tools, skills, memory, and conversation is then added. A team prompt cannot forge or replace real team identity; membership and relationships come from team configuration. Keep project rules in files such as `AGENTS.md` in the project working directory. This ordering does not define permission levels. Runs originating from untrusted external input omit the owner's global and team prompts; do not assume every entry point loads the same context.

Joining a team alone does not guarantee its rules will load. When rule approval checks are enabled, teams with an approval record are checked against the approved rule version and, when an approved recipient roster exists, against whether the agent is covered by that roster. The body is omitted when the digest differs, the recipient is not approved, or an existing record cannot be read. Released v10.0.228 retains compatibility loading for legacy teams that genuinely have no approval record; this is different from a damaged record.

## Global Prompts Use Ordinary Markdown

:::info Effective version
`v10.0.181+` (plain Markdown loading for the global prompt).
:::

The global prompt has one editor for the complete Markdown file, saved as the current user's `prompt.md`. Its nonempty body enters the system prompt in full in runs permitted to load that user's context. Headings such as `## L0`, `## L1`, and `## L2` are ordinary headings and do not control loading. Keep long material needed only for particular tasks in separate skills or reference files.

:::warning Upgrading from an earlier version
Versions before `v10.0.181` show the global prompt as an L0/L1/L2 form, and its L2 content is not injected by default. After the upgrade, the same `prompt.md` takes effect as a whole, so long material under `## L2` that was meant only for particular tasks also enters applicable runs. Review your global prompt and move such material to skills or reference files.
:::

## L0 / L1 / L2 in Team and Agent Files

The team editor supports form and Markdown source modes. Persona and principles also support layered Markdown. Layered content must use exact second-level headings:

```md
## L0
One-sentence core summary

## L1
- Key points needed in every normal run

## L2
Longer background, examples, and exceptions
```

| Level | Runtime Behavior |
|---|---|
| **L0** | Injected when the source is allowed to load |
| **L1** | Injected by default when the source is allowed to load |
| **L2** | Read on demand by default; selected content can be prefetched conditionally when prefetch is enabled |

L0/L1/L2 describes loading granularity, not permission or safety levels. A layered file without recognized headings is loaded as one complete prompt section. The team editor may report a format warning.

In released v10.0.228, individual L2 sections also support loading modes: on demand (`on_demand`) by default, or explicitly `auto` or `disabled`. To have a section considered automatically during assembly, declare automatic mode, enable L2 prefetch for that agent (`prompt.l2.l2PrefetchEnabled` in `agent.json`, off by default), satisfy configured keyword, tool, or entry-point conditions, and have sufficient budget. Not meeting automatic prefetch conditions does not prevent on-demand access to enabled sections; disabling a section does not revoke access permissions to its original file.

When switching the team editor between form and source, watch for text outside recognized layers and format warnings. Saving from the form can discard text outside those layers. If you need to preserve it, edit and save in source mode rather than switching directly to the form and saving.

## Standing Instructions Use Ordinary Markdown

`instructions.md` does not use these loading tiers and does not require or parse frontmatter. It stores this agent's stable responsibilities, default work strategies, and delivery standards. Even content under `## L2` is part of the body: when the source is allowed, the entire body is loaded as a separate section without summarization or truncation. If it exceeds the context budget, the operation fails explicitly. Put detailed methods, long SOPs, and reference material in skills instead of creating summary tiers for standing instructions.

Saved changes are reread when new input, explicit continuation, or restoration is accepted. The same execution turn keeps its snapshot. Normal heartbeats load the full body; lightweight heartbeats with `lightContext=true` skip it. See [File Format Reference](../../05-more/06-file-formats.md) for the full format and tool update contract.

## Edit and Preview

1. Select **Global Prompt**, a team, or expand an agent.
2. Edit the complete Markdown body for the global prompt. Use the form or source view for layered team files, and the relevant editor for agent files.
3. Save the content. Saving team rules updates the rule approval baseline but does not automatically expand the recipient roster. If the editor reports that the body was saved but approval persistence failed, check disk or permissions and inspect approval status in [Team Version Management](./10-team-version-management.md). Saving content is not proof of a version commit or successful approval.
4. Select the agent's **Prompt Preview** to inspect global, team, agent, and system groups.

Starting with the official v10.0.232 release, the prompt center and agent configuration use the same editor page. In v10.0.235, click the agent name or expand it and choose Persona, Principles, or Instructions to open the corresponding configuration. After returning to the prompt center, reopen the same agent and item within the current Resources page to continue an unsaved draft. If switching global or team editing items or leaving Resources prompts you to discard changes, cancel to keep your draft; confirming discard loses the corresponding unsaved content. Returning or switching pages does not save changes.

When saving an agent file, if a file version conflict is reported, the editor keeps your draft. Keep a separate copy of your changes first, then inspect the latest file, compare and merge the differences before saving again; do not overwrite other changes directly. Text entered while a save is in progress remains unsaved and needs to be checked and saved again.

Preview shows sources and character counts so you can spot duplication, conflicts, and oversized content. You can also choose the chat, scheduled-task, or webhook entry point and enter an example task to simulate the L2 catalog, prefetch candidates, and conditions. Simulated assembly does not have the live session or final model tool list and does not send a model request. It cannot prove a prompt reached a model or that a tool ran. A live request may add inbox, handoff, voice, tools, or newer team state.

To diagnose a particular run, open **Operations → Diagnostics → Proxy Audit → Model requests** and find the corresponding record as described in [Audit Trail](../11-security/03-audit-trail.md), taking body-recording settings, truncation, and unknown states into account. MCP server instruction evidence in released v10.0.228 distinguishes assembly input, prepared protocol objects, and transport submission status. The first two do not establish actual transmission; pre-submission cancellation, submission, and unknown status are distinct. Submission also does not establish receipt by the provider or reading by the model. Redaction information refers only to the relevant copy and detection coverage; no detected change does not guarantee the absence of sensitive information. Inspect audit material before sharing it.

Standing instructions are one source for the dynamic system prompt; they do not store or replace the complete `systemPrompt`.

## Writing Guidance

- Put the user's general requirements in the global scope and collaboration conventions in the team scope. Keep personal and project content out of the shareable agent body.
- Put role and expression in persona, boundaries and priorities in principles, and stable responsibilities, default strategies, and delivery standards in standing instructions.
- In layered team, persona, and principles files, keep content needed on each applicable run in L0/L1. Global prompts and standing instructions load in full when allowed; detailed methods belong in skills and reference material.
- Do not use prompt text as a substitute for permissions or approval policies.

## Example

A documentation engineer can keep each requirement in its own scope instead of putting everything in persona:

| Location | Example |
|----------|---------|
| User global prompt | The user prefers Chinese replies with technical terms in their original English form. |
| Team prompt | The documentation team uses shared terminology and document formats. |
| `persona.md` | A technical documentation engineer who writes concisely and accurately for developers. |
| `principles.md` | Do not describe unverified capabilities as implemented or invent sources. |
| `instructions.md` | Deliver actionable explanations, necessary examples, and validation results. Identify verified and unresolved boundaries. |
| Skills and reference material | Detailed build, link-checking, image-location, and publishing procedures. |

## Common Questions

| Question | Cause and Resolution |
|----------|----------------------|
| Key content in a layered team or agent file does not take effect | L2 is on demand by default; put always-needed rules in L0/L1. If using automatic prefetch, check mode, switch, conditions, and budget. |
| The current task still uses old standing instructions after saving | The current execution turn keeps its snapshot. New content is read when new input, explicit continuation, or restoration is accepted. |
| Preview shows duplicate content | The same requirement is stored in multiple scopes. Keep it in the scope that owns it. |
| A team prompt does not take effect | Confirm membership and inspect rule approval, recipient scope, and preview warnings. Check the corresponding source when the agent belongs to multiple teams. |
| Preview contains content, but actual submission is uncertain | Preview is a simulation. Inspect the actual model-request record, MCP server instruction submission evidence, and body-recording settings. |
| Team layered source reports a format issue | Check for exact `## L0`, `## L1`, and `## L2` headings; global prompts and standing instructions need none. |
| Standing Instructions is unavailable | Check your version under **Settings → About**, update to `v10.0.179+`, and try again. |
| Standing instructions exceed the budget | Shorten the body and move detailed steps into skills. Execution does not proceed by truncating it or hiding an L2 section. |

:::caution Prompts Are Not Permissions
Editing prompts does not change tool permissions, file access, or approval policy. Use the relevant permission settings to change permissions.
:::

## Next Steps

- [Edit Persona](./04-edit-persona.md)
- [Edit Principles](./05-edit-principles.md)
- [Agent Files](./06-agent-files.md)
