---
title: Apps, Plugins, and Services
description: Distinguish app usage, plugin contribution management, marketplace acquisition, and service diagnostics.
keywords: [apps, plugins, services, activation, configuration, approvals, MCP, marketplace]
---

# Apps, Plugins, and Services

Apps provide standalone software or workspaces. Plugins are an app subtype that extends the DesireCore platform. Services provide MCP, HTTP, and other connection or execution interfaces. They are related, but their user-facing actions differ.

## Where to Go

| Goal | Entry and action |
|---|---|
| Use an installed app | **Apps** on the primary rail → **Apps** tab; select and open an application |
| Turn your project into an app | See [Build and publish an app](./11-app-development.md) for installation, previews, and marketplace review |
| Debug a service you developed | Check the listen address, container mapping, and identity response in [App ports and startup troubleshooting](./12-app-runtime.md) |
| Configure platform plugins | **Apps** → **Plugins** tab; inspect activation, enable or disable contributions, and configure them |
| Acquire apps or plugins | Marketplace → Apps; filter **Product type: Plugin** for plugins |
| Manage connections and runtime problems | Resources → Services; inspect connections, configuration, and diagnostics |

**App launcher (v10.0.235)**: open the **Apps** tab on the primary rail, or create a **New tab** from the app tab bar to use the shared launcher. For a larger library, browse using the shortcuts, categories, initials, recent apps, or open tabs shown by the interface. The search field can find apps by name or installation device, agents, loaded, unarchived manual conversation titles (excluding local-only topics), tabs in the current workspace, and available settings and resource entries. Conversation search here covers loaded manual conversation titles, not the full text of all historical messages.

To visit a URL, enter the address in the search field and select **Open …**. When you type ordinary search words, an empty local result does not automatically send them to a search engine; explicitly select **Search … for …** to open the corresponding web search. If several results appear, check the destination and choose a result rather than relying on Enter to open it automatically. Web actions indicate where they open: in the current conversation workspace if one is available; otherwise, an action labelled **System browser** attempts to open the page in your system browser.

To use terminal, file, browser, review, or side-chat tools in a conversation, search for the tool and check the displayed workspace. If no current workspace is available, follow the prompt to select a local agent conversation in the main window first. If the workspace has changed, choose again. A new tab is a selection entry; closing it returns to the original tab or source when it is still available. Opening an entry or finding an app or tool does not establish application installation, permission to execute tools, or a successful operation.

Apps and Plugins are peer tabs in one workspace. Switching tabs preserves visited views while keeping **Open** separate from **Enable**, **Configure**, and **Disable**. Plugin settings opened from another panel keep a return path to the original source.

Installation is an installation fact, not proof of activation. Configuration, compatibility, dependencies, and access permissions determine whether a plugin can contribute. The Plugins tab reports the activation outcome; an enabled setting is not current runtime evidence. With no installed plugins, use **Discover plugins** from the empty state to open the marketplace filter.

## What It Contains

| Entry | Description |
|-------|-------------|
| Apps | Standalone software or workspaces that users can open and use |
| Plugins | An app subtype that contributes platform capabilities, configured and managed in the Plugins tab |
| Services | Independently configured service connections, or MCP, HTTP, and other services declared and registered by certain apps |
| Pending approvals | Requests for service registration, invocation, privilege elevation, or test connections that require your confirmation |
| Install records | States including Installed, Failed, Running, Stopped, and Update available |

## Installation Flow

1. Choose an app or plugin in Marketplace
2. Check the source, version, and target device. Some local non-plugin apps with a fixed release support direct installation. Plugins, remote installs, and other entries that do not qualify for direct installation are generally delegated to an Agent. Use the action actually offered by the page.
3. For direct installation, check progress and results on the page; for delegated installation, check the corresponding conversation or task. If direct installation encounters a problem, retry or ask the Agent to check. A recoverable failure is handed off automatically only if you selected automatic handoff. A registered app that failed to start may still be installed; check the installation and verification records before reinstalling.
4. Open applications from the Apps tab; inspect plugin contributions and activation conditions in the Plugins tab
5. Configure and authorize MCP or HTTP services separately through their service integration flow
6. Current configuration, compatibility, and access permissions determine whether a plugin or service is usable

App opening and maintenance, plugin contribution activation, and service connections/runtime status remain separate. Installing one does not automatically authorize another. If a task is cancelled, fails to send, or is interrupted, check the actual target and installation record before retrying. Some compatibility installations provide declared services, but not every app has a service; verify service connections and access in their resource entries.

After installing, open the details to find available actions such as start, stop, restart, or update. The last observation reflects a check at a particular time, not the current runtime state. Distinguish passed functional checks, incomplete work, failed checks, and functions not yet checked.

:::info Installation Failed?
If installation fails, open the details to read the reason and logs. Select **Retry** if you want to try again.
:::

### Why Is an Enabled Plugin Not Yet Usable?

Some plugins need engines or models that are not ready just because the plugin is installed. For example, X-ASR (local speech recognition) and Piper (local speech synthesis) need the engine and selected model downloaded after enabling. If the plugin details offer a **Downloads** section, check downloading, pausing, resuming, verification, and failure states. Download jobs belong to the corresponding service instance; recheck the target when switching devices or connections.

| State | What to check |
|---|---|
| Installed | An app or plugin has an installation record; check functional verification and activation too |
| Enabled | The plugin may attempt activation; configuration, dependencies, or compatibility can still prevent it |
| Resources installed or ready | Required file-integrity checks have completed; confirm all required resources if there are several |
| Active or service running | The contribution has activated or the service has started; this does not establish that the current Agent has invocation permission or that an individual call succeeded |

To confirm that a capability really works, first check the current Agent, target device, available tools, and permissions. Where appropriate, perform a test with non-sensitive material and inspect the actual result. Visible tools or ready resources do not substitute for that result; confirm data scope and charges before testing a networked or billed service.

## Service Approvals

When the current permissions and approval mode require confirmation, a service request for access or an operation creates a pending approval. Check its source, destination, and requested permissions before deciding whether to approve. Do not assign risk solely by the operation name; consider the actual action, data, environment, and risk indication.

| Request | What to check |
|---------------|---------|
| Register a service | Its source, runtime location, launch command, and access scope |
| Call an external API | Third-party destination, data sent, and any writes or charges |
| Access local files or ports | Which resources may be read or changed, and whether this exceeds the task scope |
| Request higher privileges | Why extra permission is needed and what it affects |
| Health check | What it actually checks, including external connections or data exposure |

Operations follow the current approval mode and permissions. When confirmation is required, you can approve, reject, or inspect details. Installation, activation, and actual invocation each check authorization. Installations or services that execute local commands may run with your account permissions; install only trusted sources. See [Risk Levels](../11-security/02-risk-levels.md) and [Audit Trail](../11-security/03-audit-trail.md).

:::tip Authorization and Associations
App associations, plugin activation, and service connections do not replace actual access permissions. The shared workspace changes navigation and layout, not the capabilities an Agent is allowed to invoke. A shared process is separate: for example, instances in the same environment can share HostAgent. Turning off this instance’s switch does not stop the shared process; stopping the process can affect other instances.
:::

## Status and Troubleshooting

| Status | Meaning | Next step |
|--------|---------|-----------|
| Installed | Installed but not necessarily running | Open details for available actions |
| Running | The service reports that it is running; this is not proof of successful invocation | If unavailable, check connections, tool availability, permissions, and health |
| Stopped | Not running | Check the start action in details when needed |
| Failed | Installation or startup failed | Read the error and logs before retrying |
| Update available | A newer version is available | Open details and select **Update** |
| Pending approval | Awaiting your approval | Inspect and handle the request in the approval panel |

## FAQ

**Q: I installed an app but cannot find it in the catalog?**

Check the Apps or Plugins tab, target device, and connected instance. If an app is missing, review the original task’s installation and registration results and check the device before reinstalling.

**Q: The service shows Running but the agent says it cannot call it?**

Check the service connection, plugin activation, and required resources, then review the current Agent’s tools and approvals. Follow the prompts for pending approvals. Check actual outcomes in [Execution Receipts](../04-delegation/05-receipts.md).

**Q: Why are there multiple installation records for the same app?**

Records are managed separately by source and target device. Check the source, target device, installation instance, and current connection before updating or uninstalling.

**Q: How do I update an installed app?**

Request an update on the app’s management page. The agent checks the installed version, configuration, and data to retain before updating. If the update fails, check the installed version and your data. Some apps cannot roll back automatically.

**Q: Will uninstalling an app delete existing data?**

Uninstall the exact installation after checking shared users and contribution dependencies. If impact information is incomplete, an empty list does not prove there are no affected users. Uninstalling an app independently does not delete associated Agents or their data. Built-in features generally retain configuration by default; check the uninstall confirmation for the exact cleanup scope. Disabling a plugin withdraws its contributions; it is not equivalent to uninstalling, deleting configuration, or revoking third-party authorization.

If an app declared derived services, check Resources after uninstall completes to confirm those services have been removed; an uninstalling status does not establish cleanup. To fully revoke external access, check the relevant connection or third-party service and revoke the authorization there. For example, turning off GitHub PR Automation does not cancel auto-merge already enabled on GitHub.
