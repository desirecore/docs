---
title: Team Version Management
description: Record team organization changes, check member sources and versions, and sync, release, install, and archive teams safely.
keywords: [Team Version Management, Team Collaboration, Team Publishing, Team Install, Cross-Device Sync, Team Git]
---

# Team Version Management

Preserving a well-developed team lets you retain its organization and shared rules and reuse them on another device. This guide uses the released v10.0.228 version-management basics, with the team management menu updates from v10.0.235. The team's Git repository, each member's own repository, local approvals, and the shared work directory are separate. A team repository is not a backup of the entire device or all member data.

## Why Teams Need Version Management

| Your situation | How team version management helps |
|---|---|
| You built a team on a laptop and want to keep using it on your desktop | Push the team commits, install the team on the other device, and check its members and local settings |
| Two people are tuning a customer-support team at work | Share committed changes via push and pull, and check conflicts and the final roster |
| You want to share a carefully built sales team with the community | Provide an accessible team repository and available member sources, then check installation outcomes |
| You accidentally replaced a key leader | Consult commit records and check the members and supervisor before deciding how to recover |
| You see someone published a great ops team | Install an independent local team from the repository, and review and approve the necessary content |

## Two Layers: Team and Member

DesireCore manages teams in two layers:

| Layer | What it tracks | Who maintains it |
|---|---|---|
| **The team itself** | Team configuration, member declarations and lock records, and shared resources under version control | Team version management (this chapter) |
| **Each member Agent** | Its persona, principles, memory, skills and other content under version control in its own repository | Each Agent's own version management ([previous chapter](./08-version-control.md)) |

The team repository references members through declarations and lock records rather than embedding copies of member Agent repositories. A team commit does not automatically back up each member's chats, account credentials, uncommitted content, external shared directories, or the workspace excluded by default.

:::info An analogy
A team repository is like a band's setlist, recording members and versions. Each musician still has their own practice book (the member Agent's repository).
:::

## Four Member Sources

Member declarations support the sources below. Installation depends on the actual source, permissions, and locked version.

| Source | When to use |
|---|---|
| **Local** | Only available locally. A team with local-source members does not meet full remote distribution requirements |
| **Git Repo** | A member has an accessible remote repository; check its URL and revision |
| **Marketplace** | A member has a marketplace source and corresponding version records |
| **Built-in Core** | Built-in core sources in compatibility manifests need no download; this does not mean the core Agent can be added to an ordinary team |

:::tip For a team to be shareable, every member needs a "remote source"
Before sharing, check distributability, missing members, and diverged members in Team Version History. Distributability describes the member-source structure; it does not guarantee that every repository is accessible, every locked version is obtainable, or every member is ready.
:::

## Default Member Display

| Team default | Sidebar behavior |
|---|---|
| Flat, or not declared | Members appear separately |
| Nested under the supervisor | Members start collapsed; expand the supervisor to view them |

When you enable or disable nesting yourself, the sidebar uses your choice before the team default. If one supervisor manages several teams, any team declaring nested display makes that supervisor's members nested by default.

Installing a team, refreshing configuration, or synchronizing updates reloads the defaults but keeps your chosen nesting setting.

In official v10.0.235, More in the chat header separates Agent management from Team management; the layout may differ in a narrower window. When only one team is available, its name and ID appear directly in Team management. When there are several teams, choose the intended team by name and ID; distinguish teams with the same name by their IDs. If the selected team is reported as unavailable, choose again. The selector determines which team the current menu concerns; it does not change membership or the sidebar nesting setting.

## Connecting a Team Remote Repository

For cross-device Git sync, prepare an HTTPS repository you are authorized to access, and check the team files you intend to share.

1. In the supervisor's chat header, open **More**, check the team name and ID in **Team management**, then choose **Connect Remote**.
2. Select an appropriate local account connection (or anonymous if authentication is unnecessary), then enter the HTTPS repository URL and branch, defaulting to `main`.
3. Check the private-repository flag and push destination, then save. Marking a repository private does not change its remote access permissions.

Saving sets the local remote binding and attempts to record a configuration commit. Successful configuration does not guarantee a commit or mean anything has been uploaded. Check the separate connection and destination on another device or for an installed team.

:::tip You can version-manage without a remote
A local Git repository can record versions independently. Initialize it from Team Version History if necessary. A remote repository is not a full backup of the team and all member data.
:::

## Viewing Team Modification History

Open the version history entry in team settings, or select the corresponding team under **More → Team management** in the supervisor's chat and choose **Version History**. This shows actual Git commits, not a complete audit log of all operations.

1. Refresh and check the sync state. Synced, ahead, behind, and diverged describe the commit relationship that can currently be determined. If there is no remote or status is unavailable, do not infer that the two sides are identical.
2. Read the first line of the commit message, short commit ID, author, and time. Inspect the commit in the corresponding repository to see individual file changes.
3. Check distributability, missing and diverged members, and the approvals for team rules and roster separately from Git sync status.

Team operations attempt to record commits. These are possible examples, not a guarantee every operation creates a record:

| Your action | Record example |
|---|---|
| Create a new team | Initialize team repository |
| Add member | Add member: alice |
| Remove member | Remove member: bob |
| Change leader | Change organization |
| Bulk add/remove | Change members |
| Configure / remove remote | Modify remote configuration |
| Resolve members | Update member lock records |
| Publish a new version | Release vX.Y.Z |
| Disband and archive | Attempt archive commit and tag |

## Push and Pull a Team

- **Push**: publish local committed changes to the authorized remote branch. Check the destination, scope, and result; uncommitted changes are not necessarily uploaded.
- **Pull**: sync remote team files locally and attempt member alignment. A successful team pull and successful installation of all members are separate outcomes.

With a remote connected, the version history panel offers Push and Pull, and also Resolve Members. After remote team content changes, if rules or the roster require approval, open the corresponding review entry, inspect the rules, supervisor and members, and approve only the content you reviewed. If content changes before approval, review it again. Do not interpret installation or sync success as approval.

### When conflicts happen

First save, commit, or back up local changes you need to keep. Pull attempts a normal merge. Eligible conflicts may enter a recovery merge that favors the remote. This can overwrite conflicting local changes. The system attempts to create a backup tag and reports overwritten files and available backup information; it may also abort or require manual resolution.

:::warning Check the roster and backup after merging
Member lists are not always merged by taking their union. Even when two people add different members, do not assume both additions survive. Check the final roster, shared rules, member installation results and conflict backup before pushing. A success message is not proof that every local change was preserved.
:::

## Upgrading Team Members to Their Latest Version

Member lock records describe specific sources and versions. They do not guarantee permanent reproducibility or forcibly reset an existing local Agent to the team's locked version.

1. In Team Version History, inspect missing, diverged and locked members. Use **Resolve Members** to update source resolution records.
2. To update an installed member, choose an appropriate Agent Sync operation in that member's own version management and check the result and local changes.
3. Check the team declarations and lock records again. For missing members, use available installation controls in team settings.

:::warning Locally diverged members are not forcibly rolled back
Team member installation and upgrade no longer use forceUpdate to forcibly update existing Agents. Check source adoption, version divergence, source conflicts and installation results separately. Incomplete or failed operations do not mean the earlier version has been replaced.
:::

## Publishing a New Team Version

1. Check the corresponding team under **More → Team management** in the supervisor's chat, then choose **Release Version** and check team identity, member sources, committed content and privacy.
2. The system suggests the next version from formal version tags and drafts release notes that you can edit.
3. For a local release only, uncheck **Push to remote after release**. To publish remotely, confirm that you are authorized to publish to the destination.
4. Click **Release vX.Y.Z**, then check the actual tag, commit and push status shown.

Successful local release writes the version and CHANGELOG and creates a commit and version tag. A successful remote release requires successful pushes of both the branch and tag.

:::warning A successful local release is not a successful remote release
If local version creation fails, the system attempts to restore the relevant files and, if a commit was created, to make a compensating commit; compensation may also fail. If remote publication fails or its outcome is unknown, the created local version remains, and the branch may have been pushed while the tag is unconfirmed. Keep the tag and commit, check the remote branch, tag, and local state, then resolve the same version based on the result. Do not directly create a new version or assume a rollback.
:::

## Installing a Team From Someone Else's Link

1. In the conversation list's **+** menu, select **Install Team from Repository**.
2. Enter the authorized team's Git HTTPS URL, and optionally a new name.
3. To pin the install source, enter a **Source revision** (tag, branch, or full commit SHA); optionally supply an **Expected source commit**. A mismatch prevents installation. Leave the revision empty to use the default branch.
4. Select **Also install member agents** if needed and confirm.
5. Open that team's settings and check the installation receipt, member readiness, rules and roster approvals, and the shared work directory.

:::tip Installed teams are independent copies
A team fork disconnects the original origin remote. Push and pull do not continue syncing with the original author unless you configure a remote yourself. The team repository is independent, but existing local members may still be referenced. If the installation response times out or the outcome is unknown, use **Check installation status**; do not directly install again, as this may create another team.
:::

Members are processed individually. Consult the actual receipt:

| Status | Meaning |
|---|---|
| **Installed** | This operation installed the member; check readiness separately |
| **Already present** | A local member exists; check the actual version and source |
| **Local version is older** | Local and locked versions differ; team installation does not force a rollback or upgrade |
| **Locally diverged** | Check the actual commit and source conflicts; a team lock is not authority to overwrite |
| **Skipped (core Agent)** | Core sources in compatibility manifests need no download |
| **Cannot install** | Possible missing or inaccessible sources, validation failures, or other errors; consult the specific error |

An installed team does not mean its supervisor and all members are ready. Review and approve remote rules and roster as indicated by their actual states, then start team tasks after checking readiness.

## Disbanding a Team Is Reversible

1. In team settings, select **Disband** and confirm the team.
2. Successful disband moves the team directory into its local archive, attempts to record a commit and archive tag, and removes the team from the active list. Record or archive-manifest failures produce warnings. Member repositories and external work directories are not copies made by this archive.
3. Use **Undo** in the success notification or **Settings → Data & Privacy → Archive** to inspect and restore an archive. Restoration may require selecting a new supervisor, addressing ID conflicts, or reconfiguring work directories and approvals.

:::info Archived teams don't clutter the main list
Archives are local and excluded from subsequent ordinary backups. Only an existing archive that meets restoration conditions can be restored; check the actual outcome and warnings. To permanently clean up, use archive management after checking scope and backups. Do not count on Undo for permanent deletion.
:::

## Common Scenarios

### Scenario 1: Same team on laptop and desktop

1. On the laptop, configure an authorized private repository, check the content, and push the commits to be shared.
2. Install the team from the repository on the desktop, then check members, work directories, rules and roster.
3. Installation creates an independent team. If two-way collaboration is needed, configure the same authorized remote and branch separately on the desktop.
4. Commit, pull, check conflicts and roster, then push. Sync is not a full-device backup.

### Scenario 2: A friend sent me a team link — how do I install it?

1. Get the link (such as `https://github.com/xxx/team-xxx.git`) and confirm the source and access.
2. Install the team from the repository, optionally selecting a revision and expected commit, and choose whether to install members.
3. Check the receipt, supervisor and members; complete any rules and roster review before using the team.

### Scenario 3: Publish a team for the community

1. Check the member sources and versions that need to be distributed and the recipients' access rights.
2. Inspect the team commits and shared resources to be shared and configure the appropriate remote.
3. Release the new version, fill in the notes, and verify the local version and remote branch and tag.
4. Share only repositories and related version information authorized for publication.

### Scenario 4: Two people changed the team at the same time — how to merge?

A added carol, B added dave. If a push is rejected:

1. Preserve local changes, pull and check the actual merge result, backup tag and roster.
2. Resolve any necessary conflicts or restore missing members manually, and check rules and roster approvals.
3. Push again only once the outcome has been checked.

### Scenario 5: The new release has a bug — how do I revert?

A version tag identifies an earlier commit. Team commit history is not a one-click restore interface and provides no button to roll back all member Agents together.

1. Check the target tag and commit, and protect current team and member changes first.
2. If the old version is on an accessible remote, use Install Team from Repository with the source revision and expected commit to install another independent team for checking the old configuration.
3. Existing local members may still use their current versions. Adjust their versions individually if needed. Installing an older team is not a rollback of the original team or all of its members.

## Next Steps

- [Version Control](./08-version-control.md) — Version management for an individual Agent
- [Cross-Agent Collaboration](../04-delegation/06-cross-agent.md) — How multiple Agents work together
- [Intelligent Task Orchestration](../../04-concepts/10-task-orchestration.md) — Team mode vs. swarm mode explained
