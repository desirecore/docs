---
title: Agent Issues
description: Resolve common issues with DesireCore Agent installation, configuration, and usage
keywords: [Agent, Companion, installation failure, reset, marketplace, skills, memory]
---

# Agent Issues

This page uses the troubleshooting basics from official v10.0.228, with the Agent Profile panel updates from v10.0.235. Confirm the connected device, agent, and actual issue before choosing a remedy. Deleting or reinstalling is not a general troubleshooting step.

## Failed to install Companion from marketplace?

1. **Confirm the target and source**: In marketplace details, check the current connection, source, version, installation status, and available installation action. A catalog listing or a started download does not establish installation.
2. **Check the failure reason**: Check network connectivity, disk space on the target device, and installation-path permissions. Do not infer remote installation locations from a fixed local directory. If the client version is too old, check the required version and update.
3. **Check dependencies**: If the agent is installed but required skills are incomplete, review the dependencies and reasons, repair items that can be retried, and refresh the result. Do not delete the installed agent just to try again.
4. **Verify the result**: After installation, verify the actual installed agent and dependency status. A chat page failing to open does not establish an installation failure. Verify models, skills, tools, and access permissions separately.

See [Agent Marketplace](../02-user-guide/06-agents/02-marketplace.md).

## How to reset Companion to initial state?

First decide whether you want to restore a particular setting, a memory, or the agent's own files:

1. For unexpected behavior, first check persona, principles, skills, model, and working memory. Correct the corresponding file or memory if only a particular item needs changing.
2. For a marketplace agent with an upstream repository and an available "Reset to upstream" action, select that action in marketplace details. It restores the upstream Git version and may discard local-only commits, tracked changes, and newly staged content. The system attempts to create a backup ref for the old HEAD, not a complete backup. Untracked files are not necessarily removed; it does not clear chat or private memory.
3. If you actually want to remove the agent, ordinary deletion generally archives it first: the agent's own files and the current user's corresponding private data enter the archive, preserving conversation history. Open **Settings → Data & Privacy → Archive** and verify the receipt. Restoration may encounter an occupied ID and does not guarantee automatic recovery of all associations or external work.
4. Permanent deletion is a separate confirmation. Whether history is also deleted depends on the option and ascertainable historical ownership. If an older service does not offer archive semantics, treat removal as irreversible according to the UI warning. System-managed core and built-in agents cannot be deleted; active execution may also block deletion.

:::warning
Resetting the upstream Git version, deleting a private memory, archiving an agent, and permanently deleting it are different actions. Reinstallation does not guarantee restoration of the old identity, configuration, linked apps, or data. Check the actual target, live runs, and backup scope; do not choose permanent deletion just to troubleshoot. See [Version Control](../02-user-guide/06-agents/08-version-control.md).
:::

## Companion doesn't remember previous conversations?

Saved chat history, derived memory, and the context actually loaded for this turn are different states.

| Scope | Ownership or function | How to check |
|---------|--------|------|
| Chat and current context | Current conversation, summaries, and model input scope | Inspect original records in the correct conversation; not all past content is guaranteed to enter this turn |
| User profile | Current user's information and preferences | Explicitly request storage in the appropriate user scope, then verify the result |
| Private memory | Between the current user and current agent | Select private memory in the profile's working-memory panel |
| Shared memory | The agent's own general knowledge (underlying core) | Select shared memory in Working Memory; not shared automatically among all agents in a team |

First check whether earlier content actually survives as original messages or valid memory and whether this turn uses the applicable conversation, user, agent, and work scope. Retrieval depends on the query, budget, and validity, among other conditions; saved memory is not guaranteed to enter every model input.

Tell the agent explicitly which earlier conversation to consult, or ask it to save stable information in the appropriate scope and verify the actual memory record. A verbal promise to remember does not prove a write. A model with a larger context window does not guarantee all memories will load automatically. See [Three Memory Domains](../02-user-guide/07-memory/02-three-domains.md) and [Viewing and Managing Memory](../02-user-guide/07-memory/03-view-manage.md).

## How to add skills to a Companion?

1. **Install from the marketplace**: Choose the skill and installation target (global or a specific agent). If an action such as "Let Agent install" requires execution, wait for the actual completion result rather than treating request acceptance as installation success.
2. **Import locally**: In **Resources → Skills → Import Skill**, or on the current agent profile's skills page, open the conversation-based import entry. Choose an executor and provide the skill source, target scope, and name. A complete local skill directory needs a readable `SKILL.md`. Use the check action of `ImportLocalSkill` for verification first; import requests an actual write. An existing conflicting target ID is not automatically overwritten.
3. **Verify actual availability**: In the resources skills list, verify the correct source, installation location, and enabled status. Actual discovery, loading the content, and authorized execution of required tools are separate states. Installation alone does not guarantee the task can complete without tool permission, environment, or compute.

For a ZIP or project repository, identify the complete skill directory and supporting resources; a piece of instruction text is not a complete skill package. See [Skill Management](../02-user-guide/06-agents/07-skills-management.md).

## What's the difference between global skills and exclusive skills?

| Type | Source location | Scope | How to manage |
|------|---------|---------|---------|
| Global skills | `skills/` under the current instance's data root | Reusable by agents in the current instance | Manage in Resources; global access may be restricted for an agent |
| Agent-specific skills | `skills/` in the corresponding agent repository | Owned by that agent | Manage the corresponding private copy; global state does not substitute for it |
| Project skills | `.agents/skills/` or `.claude/skills/` under a work directory | Discovered in the effective and configured work directories | Maintained with the project |
| Plugin skills | Provided by enabled plugins | According to actual plugin, account, and runtime conditions | Manage via plugins |

Private, global, and project copies with the same ID may differ in content and state. Normally project takes precedence over agent-specific, then global. Policy-critical skills are an exception; a project copy cannot replace the official safety workflow through normal shadowing. Excluding a global skill for an agent does not delete the shared directory or block a same-named project or private copy. Do not assume all global skills automatically sync with client updates.

## What do Companion online/offline statuses mean?

| Status | Meaning |
|------|------|
| Online, idle | The connected agent may wait for work; this does not verify the required model, tools, or capabilities |
| Working (Blue) | There is active execution or a progress wait; not proof of completion |
| Offline (Gray) | Check actual power or availability state; connection unavailability does not mean the user powered off the agent |
| Error, shutting down | Check the error and current state first; do not submit repeatedly or treat a shutdown request as completed termination |

In this release, working uses blue, not orange. The status indicator does not replace a specific execution receipt. A manageable agent that is actually powered off may have a power-on control in the chat header or agent panel; missing configuration, an unmanageable target, or remote limitations can prevent it from appearing.

## How to view Companion profile information?

In a manageable agent's chat header, open the Agent Profile panel (book icon, possibly under More on narrow layouts) to view:

- Name, summary, current status and activity, and background tasks.
- Skills, tools, heartbeat, and working memory by scope.
- The available resource-management entry, which can open the agent's own files for configuration inspection.

The profile is not a comprehensive list of every feature. Check particular skill versions, sources, and enabled states in resource skill details. A displayed skill does not establish actual use in the current run.

In the Agent Profile panel in formal v10.0.235, select All features at the top to switch between Overview, Activity Log, Topics, Working Memory, Skill Management, Available Tools, Chat settings, and other pages. The inbox appears only when the current connection and target allow it to be viewed. The Resource Manager entry is available in the main window, not in a detached conversation window. Use Back to return to the corresponding page. Switching panel features does not start a new conversation, send a message, execute a tool, or change the current agent's authorization.

To find a capability, open Skill Management or Available Tools first. Skill search matches the names, IDs, or descriptions in the current list. Tool search matches names, IDs, or executor types (including their display names). Both are case-insensitive. If loading fails, use the retry action on the page instead of interpreting the error as having no tools. No keyword match does not establish that the capability is absent from the entire system. Check the source, enabled state, and applicable permissions rather than assuming a matching skill or tool has been loaded or invoked in this turn.

To check progress, distinguish the Recent agent activity section in Activity Log from the current conversation's records. If you only open the agent profile without being in the corresponding conversation, you may see just the agent's recent activity. Open the correct conversation to inspect receipts for its current run and recent third-party API calls. Receipts are loaded in pages; use Load Earlier when available. If loading fails, retry as prompted rather than treating the displayed portion as the complete history or as evidence that no other calls occurred. Receipts can contain recorded outcomes, duration, model, or tool-chain information; still check the actual deliverable and external results rather than treating a recent activity summary as task acceptance.

## How to check progress after delegating to a professional Companion?

1. Expand the actual delegation card in the initiating conversation and check the target, delegation mode, run identifier, and state. Select the execution record when an entry is available.
2. The environment status in the upper-right of chat distinguishes delegated agents from subagents, which may include same-identity temporary Workers and subtasks. Open the corresponding process if a record is available. Not every participant has a conversation in the sidebar that you can directly chat with.
3. Check background tasks and final reports for work still being processed. Acceptance of an asynchronous delegation does not establish that it has started or finished. Receipts may return to the initiator, not necessarily all to the target agent's regular chat.

See [Cross-Agent Collaboration](../02-user-guide/04-delegation/06-cross-agent.md) and [Delegation and Collaboration Issues](./07-delegation.md).

## Customize Companion avatar and name?

1. Open **Resources → Agents**, select the target agent in the correct instance, and open the basic information editor of `agent.json`. Change its name, description, or avatar display character and color, then save.
2. Click the avatar at the top of agent details and use the available upload, remove, or regenerate action. Generation is separate from saving configuration and may use image compute; check cost according to the actual setup.
3. Reopen details to verify the save. Restarting the app is not a required step for every change. To adjust the model, use the corresponding model-selection or compute settings entry and check the effective saved configuration.

:::info
Local customizations of marketplace agents can be kept in the agent repository. Upstream updates may introduce differences or conflicts; not every update overwrites local changes. Review changes, back up, and follow the applicable confirmation process. See [Editing Persona](../02-user-guide/06-agents/04-edit-persona.md).
:::
