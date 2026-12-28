---
title: Version Control
description: Learn about Git version management for Agents - viewing modification history, rolling back to historical versions, publishing and sharing Agents.
keywords: [Version Control, Git, Version History, Rollback, Publish, Share]
---

# Version Control

DesireCore can use Git to manage an Agent package’s configuration, skills, and other files. You can review committed changes, compare versions, and record new versions when needed. A saved file, a local Git commit, remote synchronization, and a released version are separate states. Not every modification has Git history, and not all content can be recovered through Git.

## Git Version Management for Agents

### What Gets Recorded

When the Agent package has a Git repository, supported writes attempt to create commits. These are examples of changes and illustrative commit messages; check the actual records:

| Operation | Commit Message Example |
|---|---|
| Modify Persona | "Update persona.md: Adjust response style to concise mode" |
| Add Principles | "Update principles.md: Add sensitive operation confirmation rule" |
| Write general memory in the Agent package | "Add business knowledge: Project terminology" |
| Install/Remove skills | "Install skill: contract-review v1.2.0" |
| Write and commit an Agent package resource | "Add resource: Company Contract Template.docx" |

### What Doesn't Get Recorded

- The current user’s private preferences, relationship memory, and user-scoped workspace are not part of Agent package Git history
- Conversation records and runtime artifacts (such as the `runs/` directory) have their own storage and lifecycles, not Agent package Git versioning
- Cache data (`cache/` directory), ignored files, and uncommitted content are not recorded versions

Personal information written directly into Agent-package files can be committed and shared. Do not assume the system automatically identifies and excludes it based on its content.

## Viewing Modification History

There are two different entry points:

1. Open **Publish / API** at the top of the Agent conversation. When a remote repository is connected, the panel shows recent commit summaries, times, local and remote release versions, and sync status. It loads only the latest five commits, not the complete Git log.
2. Open **Resources** → **Agents**, select the target Agent, and choose a Markdown file. If a remote repository is configured and the file is not a virtual preference or private-memory path, **Version History** displays this file’s commit times, summaries, and version differences. This is not a history panel for the entire Agent.

If you need the full repository history, review pushed records in the code repository you are authorized to access, or check the local Git repository on the service instance actually running the Agent. These may not be synchronized.

## Rolling Back to Historical Versions

First identify which file, skill, or memory is involved. Restoring an older file, resetting the whole Git working tree, and undoing private user data are separate operations.

### Rollback Steps

1. Compare versions in the target file’s history panel and identify what actually needs restoring. The Agent resource details history panel supports viewing and comparing, not one-click rollback of the entire Agent.
2. An eligible document in SuperDoc may offer version restoration. Selecting a historical version first loads its content into the editor. Check the document and current content, then explicitly save to write the file. Loading a version does not mean the file is restored.
3. After saving, check the file and local commit records. If synchronization is needed, check the remote state separately.
4. If you need to reset the entire Agent to a confirmed upstream version, back up uncommitted content first and review the available reset action and confirmation. Do not treat it as an arbitrary historical-commit rollback.

### Common Rollback Scenarios

| Scenario | Description |
|---|---|
| **Persona Drift** | Compare and restore the affected persona configuration; save and check with new input |
| **Incorrect Teaching** | Identify whether the change is in package memory or private user memory, then use the appropriate edit or undo action |
| **Skill Conflict** | Check skill status, version, and dependencies in skill management; one file’s history does not prove the entire skill was restored |
| **Failed Experiment** | Compare principles and restore the necessary content without blindly resetting the entire Agent |

:::tip Check the scope before restoring
Resetting to upstream can discard local-only commits, changes to tracked files, and newly staged content. The system attempts to create a backup reference for the previous HEAD, but this does not back up all uncommitted files. Purely untracked files are not all erased by this operation either. Arbitrary history and private data are not guaranteed recoverable. Verify the target, backup, and actual result before continuing.
:::

## Publishing and Sharing Agents

When your Agent is well-tuned, you can share it with others.

### Publishing to a code repository {#publishing-to-marketplace}

1. Open **Publish / API** at the top of the conversation. When connecting code hosting for the first time, choose an authorized connection, repository name, and visibility; confirm creating or connecting the repository and pushing. A private repository is a safer starting choice.
2. With a remote configured, check local/remote release versions and sync state. Open the release wizard if local changes and release eligibility allow it.
3. Check the proposed next version (normally 0.1.0 for the first release, then a patch increment from the last tag) and the commits to release. Fill in the changelog and confirm.
4. The system attempts to record the version, changelog, and Git tag, then push the branch and tag. If it reports local-only completion or push failure, check whether the remote branch and tag actually exist rather than releasing again blindly.

This is a code repository release, not proof that marketplace review was submitted or a listing is live. System-managed built-in Agents are versioned by their upstream repositories and have client release restrictions.

### Publication Content

A code repository release pushes commits and tags from the Agent package Git repository; it is not a new archive built from a fixed file list. It may include configuration, persona, principles, standing instructions, general memory, skills, tools, and resources. User-scoped data, runtime logs, and caches are normally stored outside that repository and do not migrate just because the Agent repository is pushed.

If personal information, confidential material, or credentials were committed to package files, deleting a current file does not prove the historical commits are cleared. Before sharing, check the actual repository, branch, history, and visibility. A local ZIP export and a code repository release have different scopes.

### Local Export

If you just want to backup or migrate, you can export the Agent as a zip file:

1. In the official v10.0.235 release, open **More** in the Agent conversation, find **Agent management**, and select **Export Agent**. Wait for the scan result; if scanning fails, first check the selected agent, then follow the notice.
2. Review the scanned categories and select what needs migrating. An export can include user-scoped private memory, preferences, conversation records, and workspace files; external working directories require separate selection. Do not assume selecting package-related categories has automatically removed all private data.
3. Distinguish **Archive saved** from **Download requested. Check your downloads to confirm the save result.** The latter does not establish that the ZIP has been written to the device; check your downloads and the actual file first. If files could not be read and were omitted, check the count and file examples in the notice. Even a saved ZIP is not a complete backup in that case. Check the actual archive contents before sharing or migrating it.

A ZIP export normally excludes the `.git/` repository history; it is not a full Git-history backup. After importing on another device, check categories, versions, and authorization. Importing a public repository by URL is a different path from importing a ZIP.

## Synchronization and Conflicts

Agents installed from the marketplace or a remote repository can check for updates. Marketplace-installed Agents whose content comes from a publisher repository target the currently approved catalog revision. If **Updates are paused**, address the source or client version issue shown before retrying.

When an update is available, DesireCore checks the local Git state. An unchanged copy can update directly when conditions allow. With uncommitted changes or a diverged history, review the risk and confirm whether to save local changes and merge. A pull or push can still fail. Editing the same file does not always create a Git conflict.

For actual conflicts, compare local and remote versions and choose supported actions: keep local, use remote, or edit manually. **Keep Both** is available for some Markdown or text files; it combines both sides into a custom merge draft, not a second file. Confirm the content before applying it. Review deletion or binary-file limitations, and verify that the whole merge and any subsequent synchronization actually finish. One resolved or staged file does not prove the merge is complete. If an operation fails, retain the existing state and follow the prompt to continue or abort. See [Clone and Sync](./09-clone-and-sync.md) for the workflow.

## Next Steps

- [Team Version Management](./10-team-version-management.md) - Manage an entire Agent team as a single versioned unit
- [Agent Types](./01-agent-types.md) - Review Agent types and positioning
- [Create Custom Agent](./03-create-agent.md) - Create your own Agent
