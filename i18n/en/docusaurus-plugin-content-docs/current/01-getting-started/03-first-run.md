---
title: First Run
description: What to expect after launching DesireCore for the first time — the welcome flow and main interface overview.
keywords: [first run, welcome, onboarding, interface, main window, permissions, three-column layout, navigation bar]
---

# First Run

After installing the desktop app, open DesireCore and follow the startup prompts to complete necessary setup before starting your first conversation. If you use the web interface, the connected instance may be on another device; the interface and entry points can differ.

## Startup

On first launch, the app needs to prepare the current instance's data directory, built-in agent, and required local configuration and resources. Bundled content depends on the edition, and subsequent remote marketplace or skill synchronization also depends on connectivity and actual status.

Initialization time varies with your device, data state, and environment. There is no guaranteed completion within a few seconds. Seeing the main interface does not mean all background resources are ready.

- If the first-run welcome appears, read the current Terms of Service and Privacy Policy. If you agree, select **Agree & Get Started**. Existing users may also need to accept current versions after an agreement update.
- If you see **Can't read your profile right now**, check the service connection, network, and connection settings, then select **Retry**. This is not a request to accept the agreements again and should not change existing acceptance records.
- If a startup failure page appears, follow the guidance for the actual error and export diagnostics when the option is available. Review their contents before sharing; do not delete the data directory just to resolve a startup issue.

## Permissions

Permissions and available features depend on the device, edition, and task. You do not need to grant every permission on first run.

| Permission or Condition | Platform | Purpose | Required? |
|-----------|----------|---------|-----------|
| **Accessibility** | macOS | Use an available local computer-control component to operate apps | Grant following system prompts when this type of operation is needed |
| **Screen Recording** | macOS | Read screen content when needed | Grant when screen awareness is needed |
| **Network Connection** | All platforms | Sign-in, remote instances, online compute, remote synchronization, etc. | Required for the applicable online operation, not every local operation |
| **File Access** | All platforms | Read or modify files needed for a task | Depends on the task, current instance, working directory, and authorized scope |

:::info macOS Users
If you need local computer control, check the relevant permissions under **System Settings** → **Privacy & Security**, following system prompts. Standard DesireCore uses the bundled CUA Driver; some other editions use HostAgent. Check the actual interface and available component. System permission does not authorize an agent to operate arbitrary apps.
:::

:::tip Principle of Least Privilege
You do not need to pre-grant Accessibility and Screen Recording permissions for an ordinary text conversation. Select a working model, confirm the actual connection, and address permissions as the task requires.
:::

## Main Interface Overview

The desktop conversation view typically consists of left navigation, a conversation list, and the chat area. Layout, visible sections, and entry points may vary by version, edition, connected instance, and screen size.

<details>
<summary>Historical interface layout and screenshot</summary>

These existing historical figures illustrate the layout. They do not establish the current version's exact buttons, order, or appearance. This revision does not include a new client screenshot.

![Main Interface Layout](/img/getting-started/main-layout-en.svg)

![DesireCore Main Interface](/img/getting-started/main-interface-clean.png)

</details>

### Navigation Bar (Left)

Look for these common entry points in the actual navigation bar; their order and availability are not fixed:

- **Chat**: Open conversations with agents.
- **Resource Manager**: View available resources, files, and related tools.
- **Market**: Discover available agents, skills, and other resources.
- **Apps**: View available apps and plugins.
- **Operations**: View background task activity and states needing attention.
- **Settings and Account**: Open desktop settings with the settings button; sign-in state and the web interface's **More** menu may provide different entry points.

:::info More Entries
The navigation bar may also display pinned apps or other features. Check the actual environment. Hover over icons to see feature names.
:::

### Conversation List (Center)

View existing conversations and select agents within the scope of the connected instance and current identity. Standard DesireCore generally provides a built-in core agent; names and availability may differ in other editions. After first installation or when starting a new conversation, use the list that actually loads.

### Chat Area (Right)

This is the main area for interacting with agents:

- **Top**: View information about the current conversation and agent.
- **Center**: Read messages and execution feedback in the current conversation.
- **Bottom Input Box**: Enter a message. Sending and newlines follow the current shortcut settings and interface hints; attachment and model entries depend on the available features.
- **Status Hints**: Check connection, model, permission, or execution feedback; if an error appears, a local interface change alone does not prove a request was sent or an operation was completed.

:::tip Tip
For detailed descriptions of each interface area, see [Interface Navigation](../02-user-guide/01-interface/01-layout-overview.md).
:::

## Next Step

[Connect a model](./04-configure-api-key.md) next. Sign in under **Settings → Account** to use available official cloud compute without your own API key, or configure a provider key under **Settings → Compute Services**. When using DesireCore Cloud, DesireCore commits not to persist ordinary model-inference request or response content on its servers; required billing metadata is the exception. This does not mean data stays on the device; see [Data & Privacy FAQ](../06-faq/05-data-privacy.md).

If you already have a working model, go straight to [First Conversation](./05-first-conversation.md).
