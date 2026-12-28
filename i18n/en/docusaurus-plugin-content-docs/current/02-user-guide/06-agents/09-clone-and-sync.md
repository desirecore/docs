---
title: Clone and Sync
description: Clone agents, choose private data scope, and resolve remote sync conflicts.
keywords: [Clone, agent clone, sync, conflicts, Agent Git]
---

# Clone and Sync

:::info Effective version
`v10.0.179+` (standing instructions in `instructions.md`).
:::

Clone creates a new copy based on an existing agent. It is useful for experiments, preparing variants for different projects, or customizing a marketplace agent into your own version.

## When to Clone

| Scenario | Description |
|----------|-------------|
| **Experimental overhaul** | You want to make major changes to an agent's persona or skills but are unsure of the result — clone a "sandbox" first |
| **Project variants** | The same base agent needs to adapt to different projects (e.g., different client review standards) |
| **Marketplace localization** | You installed an agent from the marketplace and want a separate variant with its own verified remote source |
| **Team collaboration template** | Create a standardized team agent template; members clone it and customize individually |

## Clone Steps

1. Open the target agent's conversation. In official v10.0.235, open **More** at the top, check the current agent's name under **Agent management**, then choose **Clone Agent**. The menu may use one or two columns depending on available width; locate actions by their group and label.
2. Enter a new name. Under **Also copy the following data**, verify **Private Memories, Preferences, Relationship**. The current manual clone dialog selects all three by default. Deselect private data if preparing a template for another person or team.
3. Check whether this operation may access the network and create a remote repository. Manual cloning has no Keep Remote / Fork / Local Only switch. The actual method depends on the source declaration and existing code-repository connections:

   | Source agent | System behavior |
   |---|---|
   | No declared remote repository URL | Copy the agent body locally and initialize a new Git repository |
   | Declared remote URL and an available connected code-hosting account | Attempt to fork the remote repository under that account and clone it; if the fork fails, the system may fall back to a clone without repository write authorization |
   | Declared remote URL but no available connection or no successful fork | Attempt to clone the remote content; success does not establish push permission or ongoing updates |

4. Select **Clone**. On success, the list refreshes and switches to the new agent. Check its name, actual files, private data, permissions, and publish source. If cloning fails, also check whether the hosting account already contains a newly created fork; local failure does not prove no remote repository was created.

An online clone fetches remote repository contents, not necessarily the source agent's unpushed local edits. To request a local-only copy, use a conversation with an agent that has agent-management capabilities and request "Clone this agent locally only without copying private data." The ManageAgent clone path forces local copying and defaults to no user-private data; applicable permissions and approvals still apply.

:::caution
The core DesireCore agent has no Clone entry in the More menu, and the agent-management tool also rejects cloning it. Do not bypass that protection through other entry points.
:::

### Standing Instructions Travel with the Agent Body

Optional `instructions.md` belongs to the agent body alongside definitions such as persona and principles, not a private-data option. Check the actual source contents when cloning, importing, exporting, or updating; a remote clone does not automatically include unpushed local changes. Keep only the agent's own stable responsibilities and delivery requirements in it. User, team, and project content should stay in the relevant scope to avoid sharing it with the agent body.

Review the standing-instructions diff before updating, and decide how to merge local and upstream requirements. Meet the content package's minimum client version before using it. See [File Format Reference](../../05-more/06-file-formats.md) for format and ownership.

## Private Data Options

The three manual-clone checkboxes cover private data between the current user and the agent; missing or unsafe-to-read or invalid source content may be skipped. A checked box does not prove the data was copied:

| Data Type | Description | Recommendation |
|-----------|-------------|----------------|
| Memory (`memory/`) | Facts, preferences, and experience the agent learned during conversations | Keep for personal clones; uncheck when sharing with others |
| Preferences (`preferences/`, `preferences.json`) | Some personalization settings, excluding authorization preferences and the source default work directory | Copy if useful; configure authorization again |
| Relationship contract (`relationship.md`) | Collaboration agreements between you and the agent | Usually needs to be re-established; not recommended to copy |

**Rule of thumb**: a personal clone may retain selected memory and preferences; for others or a team, deselect all three private-data options. These checkboxes do not migrate working-directory files, complete chat history, or credentials. If those are needed, review the actual export and authorization flow separately.

:::warning Trust permissions must be granted separately
In the released v10.0.228, copying preferences excludes command approval and work-directory authorization files and removes the source default work directory from the root preferences. Even if the released dialog’s Preferences description mentions approval rules and work dirs, those authorizations are not inherited through this option. Check the clone's file scope, approval mode, and compute or external-service credentials separately. Trust in the source is not authorization for the clone.
:::

## Syncing Updates

Whether a clone can receive updates depends on its actual declared remote, code-hosting authorization, and repository association. A source URL alone does not establish sync access.

1. Open the clone's top **Publish / API** panel to check its associated repository, branch, visibility, and permissions. Anonymous cloning and local copying remove the declared remote used by the application for updates; preserved provenance or Git origin alone does not establish update or push access.
2. When you want to update, choose **Check for Updates** under **More → Agent management** in official v10.0.235. When direct update conditions are met, this entry can immediately apply an update; it is not only a read-only version comparison. If the More menu shows “Checking...” or “Updating...” when reopened, wait for the current result instead of clicking again.
3. If the repository diverged, has uncommitted changes, or other risks, review the displayed reason and decide whether to save local changes before continuing. Address any failed check, pause, block, or broken remote association first.
4. Check the local version, changes, and remote status afterward. If you only need to compare, do not treat Check for Agent Updates as a non-writing operation. See [Version Control](./08-version-control.md) for version and sync behavior.

:::info Update Strategy
- Definition and dependency changes: review persona, principles, standing instructions, skills, and required dependencies.
- Deletions or renames: a valid upstream merge may change or remove tracked files. Back up important local changes first; not every file change has an individual confirmation.
:::

### What to Do When Updates Are Paused

Marketplace-installed Agents whose content comes from a publisher's repository synchronize to the currently approved marketplace version. If checking updates reports **Updates are paused**, review the reason, restore catalog access or upgrade the client as prompted, and retry. A paused update does not mean no update exists.

## Conflict Resolution

When Git actually encounters a merge conflict, DesireCore provides a conflict resolver; two sides editing the same file does not always cause a conflict. Use the actions available for the current file:

1. **View conflict file list** — check each conflict file’s pending or resolved status
2. **Open Diff view** — side-by-side comparison of local and remote versions
3. **Choose a resolution strategy**:
   - **Keep Local**: discard remote changes, use your version
   - **Use Remote**: accept upstream update, overwrite local changes
   - **Manual Edit**: decide line by line in the editor which content to keep
   - **Keep Both**: for certain Markdown or text files, put both versions into the same custom merge draft; review it and apply the manual edit. This does not automatically create a second file.
4. Verify the actual result for each file, finish the merge as prompted, and inspect the commit. If conflicts remain or completion fails, preserve the current state and continue or abort as appropriate. Resolving one file is not proof that syncing completed.

:::tip Long-term Customization
If you plan to significantly modify a marketplace agent long-term, consider forking to your own remote repository. This way:
- Verify your own repository declaration and its upstream relation rather than confusing source updates with pushes to your repository
- Conflict scope is more controllable, since you know exactly what you changed
- Other team members can create their own versions based on your fork
:::

## FAQ

| Problem | Solution |
|---------|----------|
| Cloned agent behaves differently from the original | Check the actual agent-body version, private data, skills, and permissions configured separately for the clone |
| Sync shows "cannot merge" | Inspect the precise conflict, divergence, uncommitted changes, remote association, or client-version issue and follow the prompt |
| Want to restore pre-clone state | The clone has a new identity. Inspect the source, the current clone, and any remote fork created, then manage each through its own entry |
| Can a clone join a team? | Yes. After cloning, it is an independent agent and can join teams like any other agent |

---

:::info Next Steps
- [Version Control](./08-version-control.md): learn about the agent's Git version management
- [Team Version Management](./10-team-version-management.md): share and sync agent configurations within a team
:::
