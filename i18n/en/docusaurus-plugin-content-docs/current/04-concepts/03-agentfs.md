---
title: AgentFS Filesystem
description: Understanding AgentFS — file-based agent assets, instance data roots and version boundaries
keywords: [AgentFS, filesystem, data storage, Git, agent repository]
---

# AgentFS Filesystem

:::info Effective version
`v10.0.179+` (standing instructions in `instructions.md`).
:::

## AgentFS is Like Each Agent's "Home"

If DesireCore is like a community, AgentFS is the way it organizes agent and user assets as files. Each agent's "home" stores its persona, principles, standing instructions, shared memory and skill definitions. User-specific material and execution records are stored separately.

For example, after cultivating a contract-review agent, you can inspect its saved review rules, instructions and notes as ordinary text. File-based assets are easy to inspect, compare and back up, but not every runtime state, credential, external service or deliverable lives in the agent repository. Actual reading, writing, invocation and sharing still depend on authorization.

## Design Inspiration

AgentFS's design is inspired by the Linux operating system's file structure:

| Linux Filesystem | AgentFS | Analogy |
|------------------|---------|---------|
| `/usr/share/app/` | `agents/<id>/` | Application core, shareable |
| `/home/user/` | `users/<user_id>/` | User private data |
| `/var/run/` | `runs/` | Execution records (persisted, not just disposable temporary files) |
| `/var/cache/` | `cache/` | Rebuildable cache |
| `/var/log/` | `logs/` | Log records |

## Overall Directory Structure

The following is an illustrative structure for released v10.0.228, not a requirement that every directory or file exist. The standard DesireCore edition defaults to `~/.desirecore`; other editions and custom, development, test or hosted instances may use different roots. Use the actual data root of the running instance, not the standard edition's path for another instance.

```
<actual-instance-data-root>/
├── config/                     # Instance configuration and protected credentials
├── agents/
│   └── <agent_id>/              # Agent asset directory
│       ├── agent.json          # Identity and runtime configuration
│       ├── persona.md          # Persona
│       ├── principles.md       # Behavioral principles
│       ├── instructions.md     # Optional standing instructions
│       ├── memory/             # Shared agent memory
│       ├── skills/             # Bundled or agent-scoped skills
│       ├── workflows/          # Workflows
│       ├── tools/              # Tool definitions
│       ├── heartbeat/          # Heartbeat checklist
│       ├── schedules/          # This instance's schedules
│       ├── schedule-templates/ # Distributable schedule templates
│       ├── resources/          # Reference material
│       ├── assets/             # Static assets
│       └── .git/               # After successful Git initialization
├── users/
│   └── <user_id>/
│       ├── profile.md          # User profile
│       ├── preferences.md      # User preferences
│       ├── privacy.md          # User privacy rules
│       ├── prompt.md           # User global prompt
│       └── agents/
│           └── <agent_id>/
│               ├── relationship.md # Relationship agreement
│               ├── memory/      # User-agent private memory
│               └── preferences/ # User-specific settings
├── skills/                     # Global skills
├── teams/                      # Team settings and shared material
├── runs/
│   └── <run_id>/
│       ├── meta.json           # Conversation metadata
│       ├── messages.jsonl       # Persisted message history
│       └── receipts/            # Receipts and tool invocation records
├── state/                      # Runtime and scheduling state
├── cache/                      # Cache and indexes
└── logs/                       # Logs
```

**A work directory is not the AgentFS asset directory.** When you choose a project folder for a task, the actual reads and writes still depend on that work directory, granted file scope and tool permissions. Project files do not automatically enter the agent's repository just because the task was assigned to that agent.

## Core Directory Analysis

### agents/ — Agent Core

This stores the agent's definition and shared assets. Creating an agent also attempts Git initialization; if files are created but Git initialization fails, the agent may still exist and work. Check the repository's actual status before relying on version management. Common files include:

| File/Directory | Purpose | Analogy |
|----------------|---------|---------|
| `agent.json` | Agent's basic info, version number | ID card |
| `persona.md` | Personality, tone, decision preferences | Character traits |
| `principles.md` | Behavioral guidelines, red lines, baselines | Professional ethics |
| `instructions.md` | Optional stable responsibilities, work strategies, and delivery standards | Working agreement |
| `memory/` | Agent-level shared knowledge and experience | Shared memory |
| `skills/` | Bundled or marketplace-managed scoped skills, with different version ownership | Skill packages |
| `tools/` | Tool definitions, not proof of installation or execution authorization | Toolbox |

### users/ — User Private Data

User profiles, preferences and private memory with an individual agent are stored under user and agent ownership, separately from agent shared memory. When several people use the same agent, changes to its shared definitions and memory may affect others. Do not write private material into shared directories. Separate directories do not mean all content stays offline; for online models and connected services, see [Data and Privacy](../06-faq/05-data-privacy.md).

### runs/ — Execution Records

Execution records are stored by Run under `runs/` in the actual data root. Conversation metadata, message history, receipts and tool invocation events have separate files for restoring conversations and later inspection. These are not the agent repository's commit history or ordinary temporary files that can be deleted indiscriminately; clearing them may lose history and associated evidence. `cache/runs-index/` is a derived index that can be rebuilt from remaining run records, not a substitute for those originals.

## Why Filesystem Instead of Database

This compares two common ways to store agent definitions. It does not mean the product has no need for indexes or other services.

| Feature | AgentFS File-Based Assets | Database Approach |
|---------|-----------|----------|
| **Transparency** | Inspect text files when authorized | Typically use query tools or an app interface |
| **Version Control** | Compare history for files committed to Git | Requires a corresponding versioning solution |
| **Portability** | Use export or migration and verify the copied scope | Requires an appropriate export or migration route |
| **Auditability** | Compare recorded Git versions and inspect run receipts and audit records | Can combine change history and audit logs |
| **AI-Friendly** | Use authorized file tools | Use authorized queries or APIs |
| **Offline Available** | Existing local files may be readable; connected features are separate | Depends on deployment and connectivity |

## Benefits of File-Driven Architecture

### 1. Agents Can "Modify Themselves"

An agent can update its own definitions or memories within allowed tools, scope and approvals. Behavioral boundaries belong in `principles.md`, agent-specific stable responsibilities in `instructions.md`, and detailed methods in skills. Personal preferences stay in the user scope. Editing content does not itself enlarge tool permissions.

### 2. Humans Can Easily Review

For Git-managed files, compare recorded versions and working-tree changes. An ordinary file-tool write does not necessarily create an immediate commit. The platform can collect eligible changes according to ownership rules at applicable startup or idle-update opportunities; unknown untracked files are not automatically committed. When changes are uncommitted, conflicts exist or initialization fails, check repository status and actual files instead of treating a write receipt as a Git commit receipt.

### 3. Distributable Like Software

Agent assets can be distributed using features such as clone, fork, export or marketplace publishing, but verify each operation's scope. User-private memory, instance authorization and active schedules are not default repository publication assets. Untracked instance schedules and marketplace-managed scoped skills are excluded according to ownership rules; previously tracked content still needs review. Schedule templates are declarations that recipients enable in their own instance under their authorization. Distribution does not restore all history and connections on another device.

### 4. Natural Rollback Support

If a definition change is unsuitable, check the working tree and version history, confirm a recoverable version exists for the target files and use the appropriate version operation. Version recovery, conversation checkpoints, and backup or migration are different mechanisms with different scopes. Material without recoverable history may not be restored, and messages sent or external actions already performed are not undone by a local version rollback.

## Tiered Loading

Persona, principles, and layered team prompts can use L0/L1/L2 to control loading granularity. Skills also support on-demand discovery. User global prompts and agent standing instructions use ordinary Markdown loaded in full. Not every AgentFS file uses these tiers:

| Tier | Content | Consumption | Purpose |
|------|---------|-------------|---------|
| **L0** | One-sentence summary | Minimal | Quick filtering, routing |
| **L1** | Core info + applicable scenarios | Low | Planning and decision-making |
| **L2** | Complete content | On-demand | Actual execution |

`instructions.md` uses ordinary Markdown without L0/L1/L2 parsing. When allowed, it enters the corresponding context in full without summarization or truncation. New input, explicit continuation or resume reads updated standing instructions when admitted; a turn already admitted retains its original snapshot. Detailed procedures belong in skills. See the [standing instructions format](../05-more/06-file-formats.md) for content ownership and update behavior.

## Next Steps

- Want to understand the various memory types of agents? Go to the Memory System chapter in the User Guide
- Want to understand specific file formats? Read [File Format Reference](../05-more/06-file-formats.md)
- Want to understand where data is stored? Read [Data Storage Locations](../05-more/07-data-locations.md)
