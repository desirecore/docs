---
title: Agent Marketplace
description: Learn how to browse, search, install, update, and uninstall Agents in the DesireCore Agent Marketplace.
keywords: [Agent Marketplace, Agent Market, Install, Update, Uninstall]
---

# Agent Marketplace

Use the Agent Marketplace to find and install Agents, teams, Skills, and apps from official and community listings. Open an item's details to review its source, maintainer, version, and available actions.

## Entering the Marketplace

Click **Marketplace** in the main navigation. Browse items by type, or use search and filters:

| Type | Content |
|---|---|
| **Agents** | Agents you can install and use |
| **Teams** | Collaboration setups with a supervisor and members |
| **Skills** | Skills that can be installed globally or assigned to one or more selected Agents |
| **Apps and services** | Installable integrations and services that an app may provide |

## Browsing and Searching

### Category Browsing

Categories depend on the item type and publisher-provided information, and may change with catalog contents. Common categories include:

| Category | Description |
|---|---|
| Productivity | Tool-type Agents that improve work efficiency |
| Development | Software development assistance |
| Communication | Language and communication related |
| Learning | Knowledge and learning assistance |
| Creative | Creativity and design related |

### Search and Filter

- **Keyword Search**: Search in names, descriptions, and tags
- **Filter Conditions**: Filter by category, installation status, and source repository
- **Sort Options**: Sort by update time, name, or popularity

### Item Cards

Click a card to view the full introduction, features, and changelog. Cards show the name, summary, maintainer, content source, version, and category. Icon badges and a separate text hint explain acquisition status.

| Item status | Card action |
|---|---|
| Available to install | **Install** |
| Eligible update available | **Update** |
| Installed | **Manage**, or **Open** when available |
| Installation in progress | The install button becomes a progress ring in place, showing progress or actions available at the current stage |
| Catalog-only or temporarily unavailable | View details |

For installed items, **More actions** provides the currently available management, details, and uninstallation actions. Manage Agents, teams, and Skills directly in the marketplace. App and service management opens the resource center.

Team cards preview the supervisor separately from the remaining members, without repeating the supervisor. The total member count is separate from the avatar overflow count. A maintainer verification badge does not guarantee a license or safe installation.

## Where Installation Content Comes From

The marketplace catalog stores descriptions, sources, versions, verification information, and installation entries. Some items keep their actual content in the publisher's repository and download it during installation. The catalog also provides source, verification, and license notices.

:::info Catalog terminology
Technical documentation calls the marketplace catalog a metadata registry and a record pointing to actual content a pointer.
:::

## Installing Items

### Installation Steps

1. Search or browse items, open the Agent or team details, and review its purpose, source, and version.
2. Select **Install** and confirm the requested options.
3. Wait for download and configuration to complete, then review dependency results.
4. Switch to the new Agent on the conversation page. If dependencies are incomplete, use the next section to install the required Skills first. Test actual tools, connections and output with a nonsensitive example. Download, installation, environment readiness, and actual execution are separate states.

### Where can I find what I installed?

| Task | Where to look |
|---|---|
| Find an agent’s configuration | AgentFS stores configuration files in the currently connected instance. |
| Manage skills | Select global scope separately, or search for and select individuals and teams; then open [Skills Management](./07-skills-management.md). |
| Install an app | Choose a device and follow the core agent’s progress. Check the result by source and device in the [App and Service Catalog](../09-capabilities/09-app-service-catalog.md). |
| Configure apps or plugins | Open **Apps** and select the corresponding tab. |
| Check a service connection | If the app offers a service, open **Resources** for connection details and diagnostics. |

In the published v10.0.235, you can assign a Skill or collection that offers batch assignment to multiple Agents: select a whole team (including its supervisor), then exclude individuals who do not need it. An Agent selected through several teams is counted only once; a team with missing member identities cannot be selected as a whole. Global installation is a separate choice. For a collection, review which child Skills to add; existing child Skills that are not selected are not uninstalled by this action. For an official release, follow its on-screen license and authorization requirements; a catalog entry alone does not mean direct installation is available.

### High-Risk Skill Confirmation

A risk level in Marketplace details explains usage boundaries; it is not a fixed approval rule or a guarantee that all high-risk items show the same installation confirmation dialog. Even an item marked low risk may write files, access the network or handle data. Before installing, review its full instructions, source, dependencies and potential data flows. Verify installation, authorization, and actual execution separately; operations during execution still follow the current authorization and approval policies.

### Dependency Check

After installing or updating an Agent, open its details to check required Skills. **Agent installed, dependencies incomplete** means the Agent is installed but the listed Skills still need attention.

1. Review missing Skills and their reasons.
2. Select **Install missing dependencies** for retryable items.
3. Select **Refresh dependency status** to check again.

A failed repair retains completed dependencies and displays the failure reason. Tool and connection setup still follows their own requirements.

### Adjust Download and Extraction Limits

1. Open marketplace settings to manage source repositories.
2. Select **Source download and extraction settings**.
3. Adjust the limits and save. Settings apply to new requests; adjust the budget and retry if a limit is exceeded.

| Setting | Available adjustment |
|---|---|
| ZIP and web / Markdown downloads | Separate size limits, or unlimited download size |
| Total extracted size, individual file size, ZIP entry count | Separate limits that still apply when downloads are unlimited |

### View Progress or Cancel Acquisition

In v10.0.235, an install or update button on the marketplace card becomes a progress ring in place. Press the ring to stop queued or cancellable downloads; wait during writing and other non-cancellable stages. When it shows delegation to the core Agent, press the ring to view the conversation rather than treat delegation as installation completion.

Open **Installations** at the top of the marketplace and expand **View targets** to review the result of each Skill or collection assignment. It shows installation status for the current source, not a permanent audit log. Closing the panel does not cancel work.

| Status or action | What to do |
|---|---|
| **Stop queued** | Stop only assignment targets that have not started; this does not undo work underway or completed |
| **Retry failed (N)** | After the batch ends, retry only targets known to have failed, retaining other results |
| **Review required** or result unconfirmed | Check actual installation targets and the reason first; do not retry an unconfirmed result as a definite failure |

## Importing Agents

Instead of Marketplace installation, choose **Import Agent** or **Import from URL** from the **+** menu in the conversation list:

| Method | Description |
|--------|-------------|
| Folder import | For a new import, a desktop client with access to host paths can select an AgentFS folder |
| ZIP import | Select an Agent archive and review the preview and available import contents |
| URL import | Enter a reachable Git repository address; select a connection and name when needed |

DesireCore checks `agent.json` and the import structure. For a name conflict on ZIP or folder import, use the available rename, overwrite or cancel options rather than assuming automatic overwrite. Overwrite may replace Agent content; importing an update over an Agent associated with existing conversations may also clear its conversation history after attempting a backup; check the actual backup/clear result. Review the actual effects and back up before confirming. URL import attempts a Fork or Clone depending on the repository and connection; an arbitrary web page is not an Agent repository.

Installed apps and plugins share the **Apps** entry and use peer tabs for opening applications or configuring platform contributions. Service connections and runtime diagnostics remain in Resources. See [Apps, Plugins, and Services](../capabilities/app-service-catalog).

## Updating and Uninstalling

### Updating

Marketplace cards hint at available updates. For centralized checking, open **Marketplace → Installed → Check for updates**:

1. Review the Updates available, Needs review and Installed groups, and filter by type or keyword. If the connected service version does not support the full list, upgrade the service before checking all installed items; an incomplete list does not mean there are no updates.
2. For one item, select **Update** or **View / Resolve**. Follow the item’s guidance for local edits, source, missing installation records or client version requirements; not every update prompts for confirmation.
3. In the Updates available group of a complete list, choose **Update all**. Skills and digital employees eligible for direct updates are queued; teams and MCP services are reviewed first. Check team changes and any required data directories in the confirmation screen. Services whose required folder is not selected are skipped for this batch.
4. The queue processes items one at a time. One failure does not stop the remaining items. **Stop** prevents not-yet-started items from starting; it does not undo work underway or completed, and services already dispatched to the core agent can continue updating in its conversation.
5. Review the summary: updated, dispatched to the core agent, needs attention, failed and not started are distinct outcomes. A dispatched service is not a completed update; check approval and execution results in its conversation, then select **Check for updates** to verify installed state. A team update with incomplete member updates or an Agent update with incomplete dependencies also needs follow-up.

:::info When You Have Local Edits
Updates check local changes. Review any differences or conflicts shown before choosing to keep local content, use the remote version, or merge manually. For important configurations, first review history or export a backup using [Version Control](./08-version-control.md).
:::

If local changes conflict with an update, use the conflict resolution flow described in [Version Control](./08-version-control.md).

### Why Updates Are Paused

Marketplace-installed Agents whose content comes from a publisher's repository update to the currently approved marketplace version. New repository commits must be reviewed and listed by the marketplace before they become available as updates.

If the catalog is unavailable, acquisition is blocked, or version validation fails, the interface shows **Updates are paused** and explains why. A paused update does not mean the Agent is up to date. Restore source access or upgrade the client as prompted, then check again.

### Uninstalling

1. Find the installed Agent under the correct Marketplace source, open **More actions**, and select **Uninstall**.
2. Review the actual uninstall mode in the confirmation dialog. The released v10.0.228 service supports archive-based uninstall: the Agent and current user’s data move into the connected instance’s archive, retaining local commits, uncommitted changes, `.env`, and conversation history. Worktrees and branches are retained and unbound. This is not a checkbox to keep configuration files at your discretion.
3. If associated apps are listed, review whether to uninstall them too. Restoring the Agent will not undo associated app uninstallation. After confirmation, wait for the archive receipt; if the receipt is incomplete, inspect the archive rather than assume success. Active runs or changed installation ownership can prevent uninstall; system-managed Agents cannot be uninstalled from the marketplace.
4. Open **Settings → Data & Privacy → Archive** to view, restore or permanently delete the record. Archived content still occupies disk space and is excluded from subsequent ordinary backups. After restoration, review team memberships, schedules, authorization and worktrees. On a connected service without archive-based marketplace uninstall, the dialog instead warns that the directory will be deleted and cannot be restored; local changes or credential-bearing files may require additional confirmation. Back up before deciding.

## Next Steps

- [Create Custom Agent](./03-create-agent.md) - If the marketplace doesn't have an Agent that meets your needs, create one yourself
- [Skills Management](./07-skills-management.md) - Learn how to add and manage skills for Agents
