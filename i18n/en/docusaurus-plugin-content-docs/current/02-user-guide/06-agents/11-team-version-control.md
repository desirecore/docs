---
title: Team Version Management FAQ
description: Frequently asked questions and troubleshooting for team version management — permissions, conflicts, member version divergence, and more.
keywords: [team version, FAQ, troubleshooting, conflicts, member version, permissions]
---

# Team Version Management FAQ

This page covers the team version management basics from released v10.0.228, with name validation and menu updates from v10.0.235. For the full operation guide, see [Team Version Management](./10-team-version-management.md).

## Connection & Push

### Push fails with "rejected - non-fast-forward"

Usually the remote branch has commits missing locally, or the branches have diverged. Do not immediately force-push:

1. Confirm the connection, remote branch and current local branch, and protect local changes you need to keep.
2. Click **Pull** and check the actual merge result. Conflict handling that favors the remote may overwrite conflicting local changes; also check member alignment and approval states.
3. Push again only after checking the final content, roster and backup. If conflicts remain or the outcome is unknown, resolve that first rather than repeatedly retrying.

### Connecting a remote shows "authentication failed"

- In **Connect Remote**, check the actual account connection, HTTPS URL and connection status. When no remote is configured, open this screen from **More → Team management** in the supervisor's chat header. Private repositories generally cannot use anonymous access.
- Check whether authentication for the corresponding code repository account has expired, and reauthorize using a method supported by that account.
- Confirm the account has the necessary read/write permissions for the target repository and branch. Permissions vary by platform; a single token scope name is not sufficient evidence. Do not paste tokens into team chats, shared files, or screenshots.

### Push succeeds but the remote shows no changes

- Check the configured effective remote, current branch and push result, then verify the actual commit on the corresponding remote branch rather than merely refreshing the default branch page.
- Uncommitted worktree content is not uploaded; a successful branch push does not mean a version tag has been published.
- If a team release reports local-only success or an unknown remote outcome, retain its tag and commit, check the remote branch and tag, and resolve the same version rather than immediately creating a new one.

## Members & Versions

**Creating or renaming a team says its name cannot be blank?** Official v10.0.235 rejects an empty name or one consisting only of whitespace, such as spaces, tabs, and line breaks. A valid name is saved as entered, without automatically trimming surrounding whitespace. If one update includes an invalid name and a new description, the entire update fails and the description is not saved. Enter a clear team name and try again. This validation does not automatically clean up historical names. If you only want to edit the description through a conversation, specify that the name should not change; there is no need to submit a name as well. Check the displayed team name and description afterward.

### Installing a team shows "cannot install: missing remote address"

The member declaration may specify a local source, or the member's Git source may be missing a URL. First open the team's settings and check individual member installation results and specific errors:

- For remote installation, ask the team maintainer to provide an authorized accessible source and corresponding version, and update the member declaration and lock record.
- You can also explicitly replace it with an appropriate local member in a team you are authorized to manage, checking the roster and source; merely creating an Agent with the same name does not automatically fix the missing member.
- If the installation outcome is unknown, use **Check installation status** first. An installed team does not mean its supervisor and all members are ready.

### Team member version shows "diverged"

An observed member version differs from the team's lock record. This alone does not establish that local manual edits caused the difference.

- **Check actual status**: inspect the member's current commit, locked version, source, integrity and approval state. Already present does not mean ready to run.
- **Retain the local version**: team installation or upgrade does not use the lock to forcibly roll back or upgrade existing members. Check source adoption and source conflicts separately.
- **To sync**: address Agent Sync and local changes in the member's own version management first, then check **Resolve Members** results and actual lock records in the team. Do not push unknown changes directly.

### After changing the team leader, is the old leader's config still there?

A normal supervisor change does not delete the old supervisor's Agent repository. It normally moves that Agent into the regular members and removes the new supervisor from the regular member list. If the original supervisor is unavailable during archive restoration or the original ID no longer denotes that supervisor, the old membership may not be retained. A commit is attempted; check the roster, shared work directory and approvals afterward.

## Conflict Resolution

### Pulling shows a conflict file list

Pull attempts a normal merge first. Under eligible conditions a recovery merge may favor the remote, and the system attempts to create a backup tag. The table gives actions based on the actual outcome, not four fixed buttons in the Team Version History panel.

| Actual situation | What to do |
|----------|-------------|
| **Before pulling** | Protect local files, commits and staged changes you need to keep |
| **Conflict resolved automatically** | Check overwritten files and available backup tags. Conflicting local changes may already have been overwritten; do not assume lossless merging |
| **Merge aborted or conflicts remain** | Preserve the current state and both versions, inspect the message and resolve conflicts before retrying; do not push unchecked content |
| **Pull succeeded** | Still check the final roster, rules and member installation results, and handle any actual approval requirements |

### Two members each added a new agent — will it conflict?

Possibly. The roster does not have a fixed union merge strategy. If A added carol and B added dave, changes may still conflict in the same roster file; handling that favors the remote can discard one side's change. Check the final roster and available backup after pulling, add any needed members, and push only once checked.

## Publishing & Installation

### Publishing shows "member is missing a remote source"

First distinguish a distributability notice from an actual publication failure:

1. In Team Version History, check each member's declaration (local / Git / marketplace / built-in) and lock record.
2. For members that need remote distribution but lack a source, provide a valid source, recipients' access and corresponding version, then check resolution results again.
3. Distributability does not guarantee every member can be installed. If a local version was created but remote publishing failed, check the existing tag and commit first instead of immediately creating a new one.

### After installing from a link, is there still a connection to the original author?

Successful direct installation from a repository removes the team repository's original origin binding. To sync later, configure an authorized remote yourself. The team repository is independent, but existing local members may still be referenced; source records are not continuous sync. Check the receipt, member status, and rules and roster approvals before use.

### Can I publish an installed team to the marketplace?

You can maintain an independent team repository within your authorization, but Git publication is not marketplace listing. Before publishing, check the original content's license, member sources and access rights, and exclude data you are not permitted to share. Marketplace inclusion, availability and the specific version depend on actual catalog status. Remote sources or a new team name do not automatically confer redistribution rights or mean the team is listed.

## Dissolve & Recovery

### Will dissolving a team lose data?

Normal disband moves the team directory into a local archive rather than permanently deleting it. Note:

- Recording the Git commit, archive tag and archive manifest may fail; check actual archive receipts and warnings after disband.
- The default team workspace is archived with the team directory, but members' own repositories and a bound external work directory are not copies in that team archive.
- Archives are kept on the current instance and excluded from subsequent ordinary backups; Undo cannot be relied on to recover permanently deleted archives.

### How do I restore a dissolved team?

Choose **Undo** in the successful disband notification, or go to **Settings → Data & Privacy → Archive**, select the team archive, inspect its details and restore it. If the original ID is occupied, provide a new name as indicated; if the original supervisor is unavailable, specify an available replacement.

After restoration, check the actual team ID, missing members, supervisor, child-team relationships, shared work directory, approvals and warnings. Do not treat unrecovered data as restored, or overwrite existing data by manually moving the team directory.

## Related Pages

- [Team Version Management Full Guide](./10-team-version-management.md)
- [Single Agent Version Management](./08-version-control.md)
- [Clone and Sync](./09-clone-and-sync.md)
- [Cross-Agent Collaboration](../04-delegation/06-cross-agent.md)
