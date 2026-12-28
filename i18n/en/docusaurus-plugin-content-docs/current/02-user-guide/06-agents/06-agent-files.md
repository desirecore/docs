---
title: File Explorer
description: Learn about the AgentFS file system structure and how to browse and manage Agent files in the file explorer.
keywords: [AgentFS, File System, File Explorer, Agent Files, File Structure]
---

# File Explorer

:::info Effective version
`v10.0.179+` (standing instructions in `instructions.md`).
:::

An Agent package’s configuration, memory, and skills are stored in AgentFS (Agent File System). The resource explorer lets you browse these files and edit supported content. It may also display your preferences and private memory for that Agent; it is not a complete listing of the Agent’s files or a general disk file manager.

## AgentFS File Structure Overview

Under the standard edition’s default data root, the Agent package is located at `~/.desirecore/agents/<agent_id>/`. Other editions, custom data roots, and remote connections may use different directories. Check the service instance actually running the Agent. The following is a typical structure, not a required set of files for every Agent:

```
<agent_id>/
+-- agent.json        # Entry configuration
+-- persona.md        # Persona
+-- principles.md     # Principles
+-- instructions.md   # Optional stable responsibilities, strategies, and delivery standards
+-- memory/           # Memory files
|   +-- *.md          # One file per memory
+-- skills/           # Skills directory
|   +-- <skill_id>/   # One directory per skill
|       +-- SKILL.md  # Skill documentation
+-- tools/            # Tool registration
+-- workflows/        # Workflow definitions
+-- schedules/        # Scheduled task definitions
+-- heartbeat/        # Heartbeat configuration
+-- resources/        # Resource files
+-- assets/           # Static resources
+-- .git/             # Git version management
```

:::info Why Use File System?
DesireCore's design philosophy is "everything is files." Files are more transparent than databases - you can directly view, edit, back up, and version manage them. The Agent package can use Git for version management. Saving a file and creating a Git commit are separate steps; personal preferences and private memory are not part of the Agent package’s Git history. Check their separate scopes when backing up, publishing, or syncing.
:::

## Browsing Agent Files

### Opening the File Explorer

1. Open **Resources** → **Agents** and select the Agent.
2. Expand its file tree on the left of the details page. On a narrow screen, select **Agent Configuration** to open the tree. Common files show friendly names alongside their original names; use the actual path.
3. Select a file to view it on the right. The tree excludes hidden entries and limits expansion depth. **Preferences** (`preferences/`) and **Private Memory** (`user-memory/`) are virtual groups in the current user scope, not directories of the Agent package. A missing group does not prove that no such data exists.

Official v10.0.235 also provides a direct route: in the main window, open the target Agent's Agent profile, select All features at the top, then Resources at the bottom of the menu to open that Agent's resource details without finding it again in the Agent list. If a confirmation appears while leaving the original page, deal with anything you need to keep first; canceling the confirmation leaves you in the original location. A standalone conversation window does not offer this entry, so use the steps above in the main window. Once in the resource details, still select the target file from the tree. Navigating to this page does not itself edit or save a file.

### File Preview

Select a supported file to preview its content on the right:

- **Markdown files** (`.md`): Rendered rich text preview
- **JSON files** (`.json`): Syntax-highlighted JSON view; `agent.json` defaults to a configuration form and can switch to raw JSON while editing
- **YAML files** (`.yaml`, `.yml`): Syntax-highlighted YAML view

Ordinary AgentFS file reads are limited to 5 MiB. Binary files are not guaranteed to preview here. If a read fails, check the message, file type and size, current Agent, and connection instance.

### File Editing

Select a Markdown or configuration file and click **Edit**, then **Save** when you finish. Keep any unsaved draft before switching files or leaving edit mode.

| What you see | What to do |
|---|---|
| File saved successfully | Check the content read back. If the Agent package has a Git repository, a commit is attempted in the background; saving does not establish that a commit or remote sync succeeded |
| File was changed elsewhere; save was not applied | Copy your draft, reopen the file to read the latest content, merge your changes, and save; do not overwrite someone else's changes blindly |
| Content written but refresh failed | Reopen the file to confirm the actual content before editing again, avoiding duplicate writes |
| You keep typing during a save | New input may still be an unsaved draft; check the edit state again |

Supported Markdown files show a version history entry when a remote repository is configured; private memory and preferences do not use this entry. After saving persona, principles, or standing instructions, review validation messages. Validation issues do not necessarily prevent the content from being written.

:::warning Edit Configuration Files with Caution
Directly editing core configuration files like `agent.json` may affect the Agent's normal operation. If you're unsure about the meaning of a field, it's recommended to modify through the interface or conversation.
:::

### Edit Standing Instructions

Open an existing `instructions.md` in the file tree and edit it like other Markdown files, or select the agent's **Standing Instructions** in [Prompt Center](./12-prompt-center.md). If the file does not exist yet, ask the agent through conversation to save its stable responsibilities, then edit the body.

This file has no L0/L1/L2 loading tiers. Saved changes are read when the next input, explicit continuation, or restoration is accepted; the current execution turn keeps its original snapshot. Put detailed SOPs in skills and personal preferences in the user scope. See [File Format Reference](../../05-more/06-file-formats.md) for full-body loading, budget, and update behavior.

## Uploading and Managing Resource Files

Reference documents and templates can be Agent resources, but this details page mainly browses and edits configuration. It is not a general workspace for uploading, renaming, or moving files. Before adding resources to the Agent package, check whether they should be shared; personal or project material can remain in an authorized working directory.

### Uploading Files

1. If the material actually belongs in the Agent package, confirm the target Agent and resource path.
2. Use a supported file operation or ask the Agent in a conversation to place the specified material there. Check access permissions and the sharing scope.
3. Reopen the file tree afterward to verify the resulting content. If Git history matters, check it separately.

### Managing Files

To rename, move, or delete files, use the corresponding supported file operation, for example by asking the Agent to act on authorized files in chat. Do not mistake the **Delete** button on the details page for deleting an individual file: it targets the Agent itself. Check the confirmation for the exact deletion or archive scope. Check the scope, backups, and actual version records before deletion; Git is not guaranteed to recover uncommitted files or private user data.

## File Type Reference

| File | Format | Description |
|---|---|---|
| `agent.json` | JSON | Entry configuration: name, version, description, default model, environment injection, heartbeat switch, permissions, and repository settings |
| `persona.md` | Markdown | Persona: tone, style, response strategy |
| `principles.md` | Markdown | Principles: rules, forbidden zones, priorities |
| `instructions.md` | Ordinary Markdown | Optional agent-specific stable responsibilities, default work strategies, and delivery standards; loaded in full when allowed |
| `memory/_policy.json` | JSON | Memory compression and retention policy |
| `memory/*.md` | Markdown | Memory entries: learned knowledge and preferences |
| `skills/*/SKILL.md` | Markdown | Skill documentation: skill description and execution instructions |
| `tools/*.json` | JSON | Tool registration: parameter definitions for callable tools |
| `heartbeat/HEARTBEAT.md` | Markdown | Heartbeat inspection content: what the agent monitors and how it reports |
| `workflows/*.yaml` | YAML | Visual workflow DSL |
| `schedules/*.json` | JSON | Scheduled task definitions: trigger rule, target prompt, status, and lifecycle controls |
| `resources/*` | Any | Reference resources: documents, templates, data files |

:::tip Editing Configuration Directly
Use `agent.json.llm` for default models, `agent.json.env` for date/time injection and date rollover reminders, heartbeat settings or `agent.json.heartbeat.enabled` for the heartbeat switch, and `memory/_policy.json` for automatic memory compression.
:::

## Next Steps

- [Skills Management](./07-skills-management.md) - Learn how to add and manage skills for Agents
- [Version Control](./08-version-control.md) - Learn about Git version control for Agents
