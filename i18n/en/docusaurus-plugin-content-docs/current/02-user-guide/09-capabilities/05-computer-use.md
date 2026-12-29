---
title: GUI Desktop Automation
description: Learn how DesireCore supports local macOS and Windows GUI automation, with edition-specific drivers and permissions.
keywords: [Computer Use, CUA Driver, GUI, Windows, macOS, desktop automation, HostAgent]
---

# GUI Desktop Automation

## Current Availability

Computer Control can inspect windows, click controls, type text and capture interface state on eligible local macOS or Windows computers. Paired devices use a separate control path. This chapter covers local native applications, not universal control of any remote device or operating system.

- **macOS**: Standard DesireCore uses the bundled macOS CUA Driver. Some other editions use the HostAgent companion app. Both paths require the applicable system permissions.
- **Windows**: An available CUA Driver operates local application interfaces; standard DesireCore bundles it, and no separate HostAgent is required.

Standard DesireCore does not require a separate HostAgent installation or connection for local macOS control. Editions using the companion app follow its connection prompts. The two local components are not used together in one edition; editions without a local component may still support paired devices.

Standard DesireCore for Windows supplies [CUA Driver](https://github.com/trycua/cua) for the corresponding x64 or ARM64 architecture. Some editions may omit it. Check the Computer Control details for its runtime status. No separate HostAgent is needed.

| Scenario | Current status | Component |
|----------|----------------|-----------|
| Local macOS GUI automation | Depends on edition and permissions | macOS CUA Driver or HostAgent; applicable system permissions are required |
| Local Windows GUI automation | Supported | Available CUA Driver (bundled or appropriately installed) |
| Local native GUI automation on Linux, other desktop systems, Android, iOS, and HarmonyOS (not paired-remote capability) | Not yet available | — |

:::info Effective version
`v10.0.228+` (the standard DesireCore macOS embedded-driver entry described here).
:::

## How It Works

### macOS: local computer use {#macos-hostagent-path}

1. When using an edition with the embedded driver, open a chat in the main window of this Mac through its local connection and describe the task. If the task actually needs computer use but access is not ready, the Agent can request access under the current approval policy.
2. Confirm the local connection in Settings → Instances & Connections. Then check the Computer Control plugin and Local control status in Settings → Computer use and grant Accessibility and Screen Recording as prompted. If you want to keep local control enabled, follow the prompts in Settings; enabling it does not authorize every application.
3. Authorize the specific app for this conversation or choose revocable Always allow when the option is offered. Authorize the entire desktop only when necessary (this task only). App permissions are specific to the local instance, user and agent. Ask the agent to operate within the granted scope and inspect the interface again after important steps. If denied, expired or stopped, follow the prompt rather than trying to bypass it.

Starting with v10.0.235, standard DesireCore's embedded macOS driver supports temporary access limited to the current turn. When local computer control is not ready, the Agent requests access according to the approval policy in an attended interactive chat on the local computer only when the task actually needs computer control, not for a consultation alone. Always Ask still uses a persistent enablement card confirmed by the user. Full access and External Tools Only can attempt turn-scoped access directly. Full AI Approval and Timed AI Approval can permit this turn based on a valid AI or human decision. AI Advice Only and Allowlist still require a human decision for this access request. If the request is not validly approved or fails, follow the prompt; it is not automatically repeated in the same turn or bypassed through another route.

Turn-scoped access does not save a persistent enablement choice. It belongs to the original user turn and is released when that turn ends or is aborted. Other conversations, later turns, or unattended tasks cannot reuse it. Previously enabled persistent local control is not automatically disabled when the turn ends. If system permissions are missing, the driver is unavailable, or another turn is using computer control, follow the actual prompt. An old approval cannot be reused after approval settings change or the original request becomes invalid.

Connecting to local computer control is not the same as performing a desktop action. Even after policy-approved turn-scoped access, system permissions, tool scope, and independent authorization for the target application or entire desktop still apply; actual operations follow the current approval mode. When new authorization is needed, the user decides; AI approval for turn-scoped access or choosing Full access does not automatically authorize any particular app or the entire desktop. A message saying this Mac is ready reports access and tool preparation for this turn, not a click, a read, or a completed desktop operation.

Editions using HostAgent retain the companion connection and system permission flow.

### Windows: CUA Driver path

1. Describe the task, for example: “Open Notepad and type the meeting summary.”
2. The agent uses the available desktop tools to read windows, click controls, type text, and take screenshots.
3. Ask the agent to inspect the interface after important steps and check the result.

A usable separately installed `cua-driver` on `PATH` is preferred; otherwise the bundled driver for the edition and architecture is checked. Editions that omit it do not use older leftover bundled files. If neither is available, this local control path cannot operate.

## Supported Operations

| Operation | Examples |
|-----------|----------|
| Windows and apps | List windows, launch an app, switch or focus a window |
| Interface inspection | Capture a window, inspect its accessibility tree, read control names and values |
| Pointer input | Click, double-click, right-click, drag, and scroll |
| Keyboard input | Type text and send individual or combined keys |
| Control operations | Read or set a value when the target app supports the required platform accessibility pattern |

Example requests:

> “List the main windows currently open on this desktop.”

> “Open the system text editor, enter this text, then inspect the window again to confirm it. Ask me before saving.”

## Check Availability

### macOS

- Embedded driver: In Settings → Computer use, check Local control, plugin status and system permissions. A remote connection cannot use this Mac’s local permission. Control pauses during lock or sleep; the enabled choice can persist across restarts. Revoke long-term permission for a specific app under Always allowed apps. Full access does not automatically save a persistent enablement choice or replace app authorization; see turn-scoped access above.
- HostAgent path: Check the companion card in Computer Control details or Explorer → Compute → Devices. It can install and start automatically when bundled. Multiple instances in the same environment may share the companion process. Disabling this instance’s Computer Control preserves pairing; stopping the shared process affects those instances.
- For either path, inspect required permissions under **System Settings → Privacy & Security** and restart the applicable application when prompted. Verify actual interface reading in a test window without sensitive information. An enabled feature or granted permission alone is not sufficient to confirm operation.

### Windows

Open **Explorer** → **Compute** → **Runtime Environment**, refresh detection, and check **CUA Driver**:

- A version and path show the driver was detected, not that a real application was successfully operated. Confirm Computer Control is enabled and verify actual interface reading and results in a harmless test window.
- If unavailable, check that a usable driver is present with the correct architecture and executable path, then refresh detection. If the interface reports incomplete shutdown, local control remains unavailable. Use the recheck action and wait for the system to confirm the previous driver exited before resuming.

Bundling depends on the edition; builds carrying the component support x64 and ARM64. Refer to the CUA project's official installation instructions only when the bundled file is missing or quarantined, or when you deliberately need to test a newer upstream version. Do not download executables from untrusted sources.

## Known Boundaries

GUI automation depends on the accessibility, window, and input capabilities exposed by the platform and target app. Results vary by system, app, permissions, and current UI state:

- Some modern, legacy, or custom-drawn interfaces expose insufficient platform accessibility capability. The Agent may need to click and type instead, or may be unable to complete the action reliably.
- Background actions are not reliable in every app. Raising a window, opening a dialog, or creating a new window may interrupt your current work.
- On macOS, the corresponding local reads or actions cannot operate without applicable Accessibility or Screen Recording permissions. On Windows, elevated applications, the UAC secure desktop, locked screens, and protected content may also be inaccessible. Do not broaden system permissions merely to bypass a restriction.
- Display scaling, app updates, loading delays, and overlapping windows can invalidate element locations. Important actions should be followed by another interface inspection.
- Payments, publishing, deletion, messages, and system changes have real external effects. Rewinding local state generally cannot reverse them.

## Privacy and Safety

Window titles, accessibility text, screenshots, and text you ask the agent to enter may contain personal, account, or business information. To complete the task, this material may be sent in conversation context to your selected model or related service. Before use, make sure the target window does not expose information you do not want processed or transmitted, and follow your organization's security requirements.

On Windows, DesireCore disables the bundled CUA Driver’s own telemetry and startup update checks when launching it. Separately installed versions run under their own settings. DesireCore’s current permissions and approvals still govern operations. This does not mean model requests never transmit interface information.

Recommended practices:

- Require the agent to pause for your confirmation before sending, paying, deleting, authorizing, or publishing.
- Do not expose plaintext passwords, recovery codes, private keys, or one-time codes in captured windows.
- Retain control of the device and stop the task immediately if the target window or step is wrong.
- Test business-critical workflows with a test account or copied data first.

:::warning Third-party component
The CUA Driver used on macOS and Windows is an independent third-party program supplied under its own license. It is not a DesireCore-owned component or HostAgent. Its version, compatibility, and upstream support may change. See the notices supplied with the software and [Third-Party Software and Licenses](../../05-more/10-third-party-software.md).
:::

## Next Steps

- Review [Detailed System Requirements](../../05-more/08-system-requirements-detail.md)
- Learn about the [Tool System](./01-tool-system.md)
- Learn about [MCP Integration](./03-mcp-integration.md)
- Read [Data Security](../11-security/04-data-security.md)
