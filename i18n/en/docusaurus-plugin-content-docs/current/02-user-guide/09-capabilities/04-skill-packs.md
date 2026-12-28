---
title: Skill Packs
description: Understand skill packs - how they differ from tools, how to install and manage them, and how to create custom skills.
keywords: [Skill Pack, Skill, skill installation, custom skill, skill marketplace]
---

# Skill Packs

If tools are the agent's "hands," skill packs are the agent's method. Tools answer "can the agent perform this action?" Skill packs answer "how should the agent handle this class of task?" They package judgment criteria, steps, references, and tool usage rules into auditable instructions.

## Tools vs. Skills

| Dimension | Tool | Skill |
|-----------|------|-------|
| Essence | Atomic capability | Task method |
| Granularity | Single call | Multi-step workflow |
| Example | Read, Grep, PowerShell, WebFetch | Contract review, PDF form filling, web research |
| Risk | Determined by tool and parameters | Depends on instructions, scripts, tools and accessed data |
| Analogy | A hammer or pen | An operating manual |

For example, Read only reads files. A "Data Analysis Report" skill tells the agent how to read data, clean it, analyze it, visualize it, and write the report. A skill does not create new permissions; it tells the agent how to combine available tools, in what order, and what to do when the flow hits an exception.

## What a Skill Pack Contains

The core file is `SKILL.md`; a complete skill can also include scripts, references, templates, and evals:

```text
my-skill/
+-- SKILL.md
+-- scripts/
+-- references/
+-- assets/
+-- evals/
```

`SKILL.md` usually defines:

- Usage and non-usage criteria
- Required inputs and execution steps
- Available tools and permission boundaries
- Output format and completion criteria
- Failure handling and escalation paths
- Metadata such as version, author, provider, or model preference

:::info What Skills Are
Technically, a skill pack is structured instruction plus related resources. When the agent loads a skill, its steps, constraints, and completion criteria become task context, so the behavior is reviewable and reusable.
:::

## How Skills Become Active

| Method | Description | Best For |
|--------|-------------|----------|
| Explicit invocation | The user selects a skill or enters `/skill:skill-id` | You know exactly which skill to use |
| On-demand loading | The agent uses the skill catalog and the Skill tool to load suitable instructions | You describe the goal, not the implementation |
| Project discovery | Skills are found in `.agents/skills` or `.claude/skills` inside configured working directories | Project standards, scripts and templates |
| Automatic injection | The skill explicitly permits its full instructions to be included during context assembly | Lightweight guidance or instructions needed up front |

Skills can declare the following settings:

- `disable-model-invocation` defaults to `true`: the instructions load on demand, not that the model is prohibited from calling the Skill tool. Only explicit `false` permits automatic full-body injection; `disable_model_invocation` is an alias.
- `user-invocable` defaults to `true`. Setting it to `false` excludes the skill from direct user-command candidates; it does not guarantee automatic loading.
- `allowed-tools` narrows the tools for the turn when a skill is selected or triggered at the start. If several selected skills declare tool lists, the lists are combined and remain subject to agent and request permissions and delegation ceilings. It is not an independent security sandbox.
- `context: fork` can change how skill instructions are placed in the prompt; it does not establish a separate conversation or isolated execution environment.

### Explicit Invocation

If you know which skill to use, choose it from the target agent’s skill list or enter `/skill:skill-id` (for example, `/skill:contract-review`; use the actual installed ID), add the task and send. Check the working directory and skill source first. If you instead ask in natural language to use the contract review skill, the agent may need to find it in the catalog and then call Skill to load its instructions.

### Automatic Matching

Catalog names and descriptions support discovery and selection; they are not evidence that full instructions have entered the context. Skills are loaded on demand by default. Even those opted into automatic loading depend on the current context, source and runtime conditions.

Disabled skills are excluded from normal loading candidates and a direct load returns a disabled notice. An enabled skill still needs the job’s runtime and permissions. If a skill declares `provides.tools`, loading it may make its already authorized tools available in subsequent model requests of the same turn. It cannot add tools outside permissions or raise a delegated conversation’s tool ceiling.

## Skill Sources

| Source | Location | Notes |
|--------|----------|-------|
| Global Skills | Standard edition default: `~/.desirecore/skills/`; the actual location is `skills/` under the connected instance’s data root, which can vary by edition or instance | Shared by agents in this instance, subject to individual agent restrictions |
| Agent Skills | `skills/` inside the agent repository | Available only to that agent and can be published with it |
| Project Skills | `.agents/skills/` or `.claude/skills/` in a work directory | Discovered in effective and configured working directories |
| Plugin Skills | Contributions from enabled plugins | Subject to plugin, current account and runtime conditions |

Ordinary local skills with the same ID are normally selected in project, agent, then global order. Earlier effective working directories win; within one directory, `.agents/skills` takes precedence over `.claude/skills`. Disabling a higher-priority copy does not imply fallback to a lower-priority copy. Skills that define critical safety workflows prefer the official global copy; loading a nonofficial source goes through approval.

To exclude a global skill for one agent, use **Permissions & security → Skill Permissions** in that agent’s settings. This does not also block private or project copies with the same ID. MCP servers can provide separate skills; see [MCP Server Integration](./03-mcp-integration.md).

:::tip Global Skills vs. Agent Skills
Global skills are best for general capabilities such as file handling, search optimization, and web access. Agent skills are best for a specific agent's professional workflow, project release process, or team convention.
:::

## Installing and Importing Skills

Install skills from the Marketplace or use **Resources → Skills** and **Import Skill** to have an agent install or create a skill.

Marketplace details usually show what the skill does, required tools and permissions, author, source, version and runtime requirements.

1. In the Marketplace, review the skill source, version and compatibility, then install globally or to a specified digital employee. For a collection, select only the needed members. With **Ask Agent to install**, wait for the task result after submission.
2. To import a skill, choose **Import Skill**, select the agent that will perform the work, and in chat provide the `SKILL.md`, complete folder, or repository link and the skill path. A single Markdown file omits scripts and templates. Check a ZIP package’s structure and provide the extracted complete skill folder for folder import.
3. Confirm the installation scope: global or the specified agent. The agent performing the install and the final target are not necessarily the same. For a local full folder, an agent can use ImportLocalSkill with `check` (no writes), then `import` to submit for approval and publish. The folder must contain a regular `SKILL.md` at its root; the system checks read permissions and structure. Symlinks, runtime environment and sensitive files can be skipped; inspect the receipt. An existing target returns a conflict rather than being merged or overwritten. Installation itself should not run the skill.
4. After actual installation succeeds, return to **Resources → Skills** and check location, source, version and enabled state. Use a small task without sensitive data to verify loading, dependencies and actual tool execution. Installation is not execution.

When a skill or collection in official v10.0.235 offers an install-scope picker, searching by employee or team name or ID and choosing Select matches selects only eligible employees in the current filtered results. If a team name or ID matches and the team can be selected as a group, its eligible members are included even when their individual names do not match the search; if the team cannot be selected as a group, select individuals instead. Changing the search term does not automatically clear previous selections; Deselect all applies only to the currently eligible results. In the single-skill picker, remove unwanted people individually in Selected employees or choose Clear to start over. In a narrow window, select the “N selected” button at the bottom to open that list. For a collection in a narrow window, select child skills first, then choose Next to select the installation scope. Pressing `Esc` on the second page returns to the child-skill page first. Review the scope, selected employees and child skills before deciding whether to confirm. Searching, selecting, going back or closing the picker alone does not start installation. After confirming submission, check the actual installation records.

Provider and model preferences do not grant a credential or access. Provider preferences may affect the order of automatically triggered candidates; model settings remain subject to configured and available compute.

Dependency checks surface problems before you rely on a skill:

- **Declared dependencies match**: still verify the current device, model, connections and actual tool calls.
- **Missing tools, connections or external commands**: use details to resolve the environment. Declaring an external command does not mean the system installs it automatically.
- **Incomplete local-folder import**: check the receipt for `checked` (inspection only), `imported` (published), `conflict` (duplicate target), or `rejected` (with reason). Submission or a successful check is not installation.

Installing a skill does not grant system permissions by itself. High-risk actions still go through tool permissions, user confirmation, and approval flows.

## Built-in Global Skills

DesireCore includes global skills for skill creation, Word / Excel / PowerPoint document processing, PDF reading and forms, web access, frontend design, and mail operations. Available skills depend on edition, instance and actual sync state. Official default skills sync into the global directory from managed marketplace sources. To customize a workflow, copy it to your own version; do not assume an official critical skill can be overridden by a same-ID copy.

### Project-level Skills

For a project workflow, place the skill at `<project>/.agents/skills/<skill_id>/SKILL.md`; the legacy `.claude/skills/` path is also supported. Project skills follow the project working-directory context rather than a single agent.

### Resource Directory Placeholder

In a local skill, `${SKILL_DIR}/templates/report.docx` can identify a template inside that skill directory. When the local skill loads, `${SKILL_DIR}` resolves to the actual skill directory; automatic loading only substitutes directory placeholders and does not run dynamic commands.

## Managing Installed Skills

Open **Resources → Skills** to filter by scope and status. Details show source, version, dependencies and content.

- **Enable or disable**: change a global or private agent copy’s status; changing the global copy affects agents that use it.
- **Review details**: check source, description, version and dependencies; project and plugin sources cannot be directly edited or deleted here.
- **Copy to Agent / Export**: where available, copy to a target agent or export global and private agent skill packages for backup. Check whether the target has a matching skill.
- **Uninstall or remove**: review the installation scope and local changes first. Remove marketplace skills in the Marketplace, manage project skills in the project, and manage the source plugin for plugin skills.

An enabled or listed skill is not necessarily loaded. If a skill is missing, check the current agent, working directory, same-ID sources and skill permissions before reviewing dependencies or invocation errors.

## Creating Custom Skills

Before writing a skill, answer:

1. When should this skill be used?
2. What steps should it follow?
3. What output counts as done?

Good skills are clear to trigger, executable, bounded, verifiable, and focused. Put long background material in `references/`.

### Basic Creation Flow

1. Create a skill directory or a single Markdown skill file
2. Write `SKILL.md` with the name, purpose, triggers, and execution steps
3. Put long references in `references/` and reusable scripts in `scripts/`
4. Declare tool boundaries, provider preferences, or context settings when needed
5. Specify the scope in the import conversation; finish installation or creation and check the enabled state
6. In a new turn with the target agent, verify actual loading, tool execution and output format using a simple example

### Writing Tips

Skill instructions should be clear, specific, and unambiguous:

- **Clear steps**: what each step does, what it takes as input, and what it returns
- **Branches**: when to take each path
- **Error handling**: whether to retry, skip, or ask the user for confirmation
- **Completion criteria**: what counts as done and where deliverables should go
- **Permission boundaries**: which actions must ask the user first and which tools are off limits

:::warning Test First
Custom skills influence agent behavior. Test them on simple examples before using them for important work.
:::

## Skill Updates

When reviewing updates for installed skills in the Marketplace, check the scope, source and version. Matching version numbers alone do not prove identical content; source revisions and content also affect this decision. If a new marketplace source requires a newer client version, installation or update is rejected and an installed compatible version is kept.

Managed official defaults can sync automatically when their source and content checks pass. Locally modified, unverified or incompatible copies are not silently overwritten. If the UI offers **Force Update**, it may overwrite local changes; export a backup or copy to an independent ID before deciding. After an update, check that the intended scope and version are still used, and verify them again with a small example.
