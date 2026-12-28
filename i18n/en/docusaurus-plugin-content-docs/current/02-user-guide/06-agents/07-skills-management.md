---
title: Skills Management
description: Learn about the Agent Skill system - what skills are, how to view, install, import, and manage them.
keywords: [Skill, Skill Pack, Skills Management, Skill Marketplace]
---

# Skills Management

Skills are capability modules for agents. A skill is usually defined by `SKILL.md`, which describes when to use it, what steps to follow, which tools are available, and what output is expected.

## What Are Skills

A skill is not a single tool call. It is a reusable method for a task type. For example, a "Contract Review" skill may include:

- **Trigger conditions**: when the user submits a contract or asks for clause review
- **Steps**: read the file, split clauses, identify risks, produce suggestions
- **Tools**: Read, Edit, WebFetch, MCP legal references
- **Output format**: risk summary, clause-by-clause comments, suggested edits

| Dimension | Skill | Tool |
|---|---|---|
| Essence | High-level behavior instruction | Low-level capability interface |
| Granularity | A complete task workflow | One concrete operation |
| Example | Contract Review, Web Research, PPT Editing | Read, Grep, PowerShell, WebFetch |
| Contents | Instructions, steps, constraints, references, scripts | Parameters, executor, permission, result |

## Skill Sources

DesireCore discovers skills from several locations:

| Source | Location | Scope |
|--------|----------|-------|
| Global Skills | Standard edition default: `~/.desirecore/skills/`; actually `skills/` under the connected instance data root | Reusable by agents in that instance, subject to individual restrictions |
| Agent Skills | The agent repository's `skills/` directory | Available to that agent |
| Project Skills | `.agents/skills/` or `.claude/skills/` in the work directory | Discovered in effective and configured working directories |
| Plugin Skills | Contributions from enabled plugins | Subject to account, plugin and runtime conditions |

Disabled skills are excluded from normal loading candidates. Enabled, discovered, loaded instruction text, and successful tool invocation are distinct states; tool and compute access still depend on agent and conversation permissions.

## Viewing Skills

1. Open **Resources → Skills** to reach the skills management list.
2. Filter by scope, status and type, search for the skill, and select the intended global, agent or project source.
3. Check version, source, enabled state and dependencies in the details. For updates, use the Marketplace and verify the specific installation location.

Skill details can show name, description, source, version, author, status, tool and connection dependencies, risk and source-trust information, and the saved skill instructions (where shown). Global and private agent skills can be edited; project and plugin sources cannot be directly edited or deleted here. Editing a global copy affects other agents using it, so review the scope before saving. When editing with AI, unsaved edits remain in the editor while AI reads the saved file.

## Adding Skills

**Extract a skill from the current conversation (v10.0.235)**: after completing a task worth reusing, select **Create Skill** in the conversation header's **More** menu, if available, to send the extraction request to the current agent. It sends a request to invoke `skill-creator` in this conversation rather than opening a separate editor. The request asks the agent to retain your corrections, explain the basis for key steps, and omit sensitive information. This entry may not appear in an empty conversation, for an attached agent, or for an agent you cannot manage.

Review the draft in the conversation first: check the use cases, accuracy of key steps, and whether information that should not be retained has been included. The default request asks the agent to wait for your confirmation before saving and to leave the skill disabled. A draft, submitted extraction request, or queued request does not mean the skill has been created. After confirmation, check the actual save result and verify its target scope and enabled state in **Resources → Skills**. Enable it through the available controls when needed. File writes and other actions remain subject to the existing tool permissions and approval policy.

This entry does not send or clear unsent composer drafts or unsubmitted file references as part of this extraction request. The agent still obtains available context through the ordinary conversation path and decides whether to consult history. Do not assume unsent draft content was included in the extraction.

### From the Marketplace

1. Open the Marketplace and search or browse for the needed skill.
2. Review source, version, dependencies, compatibility, data flow and possible costs.
3. Choose **Install** and select global or a specified digital employee; for a collection, select only needed members. With **Ask Agent to install**, submit the task and wait for the outcome.
4. After installation, return to **Resources → Skills** to check location, version and enabled state. Test actual execution in the target agent’s conversation.

Marketplace install targets are global or a specified agent, not a project directory. Project skills are discovered through working directories, suitable for conventions and scripts maintained with the project. After global installation, exclude access for one agent in that agent’s **Permissions & security → Skill Permissions**; this only restricts global sources and does not also block same-ID private or project copies.

### Local Import

Under **Resources → Skills → Import Skill**, select the agent that will perform the work, then provide the source, target scope and name in chat. Common sources and how to handle them:

| Format | Description |
|--------|-------------|
| Single `SKILL.md` | Provide the skill instruction content; extra scripts, templates and resources are not included |
| Folder | Provide an authorized readable full skill directory with a regular `SKILL.md` at its root; accompanying resources allowed for copying can be included |
| ZIP package | Inspect and extract the complete skill folder, then provide the skill path for migration |
| Repository link | Specify the skill path inside the repository to avoid importing just the instructions |

For a complete local folder, ask the agent to use ImportLocalSkill with `check` to verify read access, structure and target without writing, then `import` to submit for approval and publish. An existing same-ID target returns a conflict, not an automatic merge or overwrite. Protected files, symlinks and runtime environment files can be skipped; inspect the receipt. Only `imported` confirms publication of that folder; `checked`, `conflict`, and `rejected` are not completed installations.

## Enable, Disable, Export, Remove

- **Enable / Disable**: change the status of a global or private agent copy without deleting files. Disabling a global copy affects agents that use it; configure individual exclusions separately.
- **Export**: in global or private agent skill details, click **Export** to download a ZIP. Inspect the actual package before backing up or migrating; see Skill Export below.
- **Remove**: deletes the selected global or private agent copy. Credential files or runtime state may be deleted with it; export and inspect the backup and any removal confirmation inventory; an ordinary ZIP is not a complete backup of credentials or runtime state. Git history covers only tracked files. Private marketplace skills are not guaranteed to be tracked in the agent repository, and you should not assume deleted skills can be restored in one click from the skill manager.
- **Update**: check the specific installation location, source and installed version in the Marketplace. Source revisions and content also matter; matching version numbers do not establish matching content. Updates that require a newer client are rejected, keeping the installed compatible version. Ordinary updates do not silently overwrite unverified or modified copies; Force Update may overwrite local changes, so back up first.

:::info Built-in Global Skills
DesireCore includes global skills for skill creation, document processing, PDF, PPT, spreadsheet, web access, frontend design, and mail operations. Available built-in skills depend on edition, instance and sync state. Managed official defaults sync only when source, content and compatibility checks pass; diverged, unverified or incompatible copies are skipped.
:::

For incomplete Agent-declared Skill dependencies, review the missing reasons in the Agent marketplace details, repair retryable items, and refresh the status. See [Agent Marketplace](./02-marketplace.md#dependency-check).

## Skill Risk And Confirmation

A skill is instruction and resources; it does not bypass tool permissions. Runtime risk comes from the tools it calls, the data it touches, and the external effects it produces.

| Risk Level | Meaning | Common Examples |
|---|---|---|
| Low | Mainly reads or organizes information without changing system state | Summarization, information lookup, format checks |
| Medium | Uses network access, writes files, or connects external services | Web research, report generation, API calls |
| High | May modify the system, run commands, send external messages, or handle sensitive data | Command execution, bulk file edits, mail sending, publishing |

These examples explain risks, not fixed approval ratings. Sensitive actions still follow tool permissions, approval policies and human gates. Review the proposed action and its scope when asked to confirm.

To verify a skill, select the correct working directory with the target agent and use a nonsensitive example. Confirm actual skill loading, authorized tool invocation and the execution result. Enabled state, version or usage statistics do not prove this task was completed; check the current turn’s actual results and output.

## Skill Metadata

`SKILL.md` can declare metadata in frontmatter:

| Field | Description |
|-------|-------------|
| `name` / `metadata.name` | Display name |
| `description` / `metadata.description` | Description used for matching |
| `version` / `metadata.version` | Skill version |
| `author` / `metadata.author` | Author |
| `allowed-tools` | Can narrow the turn’s tool pool when selected or triggered at the start, without granting extra permissions |
| `provider` | Provider identifier that may affect automatic candidate order, without granting access or credentials |
| `model` | Model preference when selected or triggered, subject to configured available compute |
| `user-invocable` | Whether users can call it directly |
| `disable-model-invocation` | Defaults to `true` (load the instructions on demand via Skill); explicit `false` permits automatic injection; `disable_model_invocation` is an alias |
| `context` | `fork` can change instruction placement in the prompt; it does not guarantee a separate conversation or isolation |

These fields affect card display, command completion, automatic triggering, tool availability, and provider selection.

## Custom Skill Structure

```text
<skill_id>/
+-- SKILL.md
+-- scripts/
+-- references/
+-- assets/
+-- evals/
```

:::tip Clear Trigger Conditions
The clearer the skill description, the easier it is for the agent to choose it at the right time. State when to use it and when not to use it near the top of `SKILL.md`.
:::

## Skill Source Priority

When several local sources have a skill with the same ID, ordinary skills are selected according to the following source priorities:

| Source | Typical Path | Scope |
|--------|-------------|-------|
| Project-level Skill | `<workdir>/.agents/skills/` | Current project or work directory |
| Claude-compatible Skill | `<workdir>/.claude/skills/` | Compatible with existing Claude project configs |
| Agent Skill | `agents/<agent_id>/skills/` | Current agent |
| Global Skill | Global skills directory of the current instance | Subject to individual agent restrictions |

For project skills, earlier effective working directories win; `.agents/skills` precedes `.claude/skills` only in the same working directory. A disabled higher-priority copy does not imply fallback to another copy. Critical safety-workflow skills prefer the official global copy; loading a nonofficial copy requires approval. Check the actual loaded source when investigating same-ID skills.

## Skill Export

From global or private agent skill details, export a ZIP with ordinary files actually present in the skill directory:

- `SKILL.md`
- Optional scripts, references, templates, and asset files
- Existing metadata, input/output schemas and localized files, if present and included in the export

The export excludes Git history, hidden files and omitted directories such as `node_modules/`. It is not a complete backup of external connections and runtimes. Check the package inventory and avoid sharing skills that contain sensitive material.

## Multi-language and Resource References

Skills can declare localized content. Name, description and body independently prefer the current language, then fall back to the declared default language and original content. Switching UI language does not guarantee every skill has a translation.

Skill documents can use `${SKILL_DIR}` or `{{SKILL_DIR}}` to reference resources within the skill directory, such as templates, scripts, or sample files. For local skills, loading resolves these placeholders to the actual skill directory; automatic loading substitutes directory placeholders only and does not execute dynamic commands. MCP server skills have no local skill directory for these paths.

:::info Auto-injection
A catalog entry does not mean the instruction body has loaded. Skills default to on-demand loading through Skill; skills that permit automatic injection still depend on current context and runtime conditions.
:::

## Next Steps

- [Skill Packs](../09-capabilities/04-skill-packs.md) - Understand skills vs. tools
- [Version Control](./08-version-control.md) - Track skill edits with Git
- [Agent Marketplace](./02-marketplace.md) - Discover more capabilities
