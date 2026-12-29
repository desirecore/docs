---
title: Integration Capabilities Overview
description: An overview of DesireCore's open integration architecture, from email and code repositories to desktop control and object storage.
keywords: [integration, open interface, API, Email, code repository, object storage, MCP, observability]
---

# Integration Capabilities Overview

## Open Integration Architecture

DesireCore connects to external systems through several layers: **built-in tools** provide core capability, **MCP** connects external services, **CUA Driver / HostAgent** serve different device-automation scenarios, and **skills** package specialized workflows.

If a suitable MCP service exists, you can access the system through its tools. An API alone does not make it an MCP service; it may need an adapter or another integration route. Computer Use covers selected applications without a suitable API, subject to device, accessibility, permission, and UI limits.

Check the current instance and edition, then confirm that the capability is installed and enabled and that the required account and permissions are available. A connected service, a discovered tool, a tool available in the current turn, and a successful invocation are different states.

Installed apps and plugins share the Apps entry, with peer tabs for use and configuration. Discover new products in Marketplace and manage service connections and runtime diagnostics in Resources. See [Apps, Plugins, and Services](./app-service-catalog).

If you mainly use the keyboard to browse resources, in the official v10.0.235 release press `Tab` to focus a category card in the resource overview and `Enter` to open it. Focus moves to the category heading as the page loads, and you can continue pressing `Tab` to navigate available controls. Use the category page's back control to return to the overview; focus returns to the corresponding card, scrolling it into view for keyboard navigation, or to the overview heading if that card is no longer shown. If you have already moved on to another control, later page loading will not force focus back to the heading.

## Capability Map

| Integration | Description | Documentation |
|-------------|-------------|---------------|
| **Built-in tools** | Files, search, command execution, network requests, user questions, and workflows | [Built-in Tools](./builtin-tools) |
| **MCP services** | Connect external APIs and services through Model Context Protocol | [MCP Integration](./mcp-integration) |
| **Skills** | Package tools and instructions into reusable workflows | [Skill Packs](./skill-packs) |
| **Computer Use** | CUA Driver on standard macOS and Windows; HostAgent in some macOS editions, subject to device and authorization | [GUI Desktop Automation](./computer-use) |
| **1Password** | Read linked credentials from a dedicated vault on demand | [Connect 1Password](./10-1password.md) |
| **Email** | Manage Gmail, Outlook, and IMAP/SMTP accounts supported by this edition | [Email Management](../email/overview) |
| **Workflows** | Compose triggers, code, LLM, Agent, and human-confirmation nodes | [Task Orchestration](../../concepts/task-orchestration) |
| **Apps, Plugins, and Services** | Distinguish app use, plugin contribution management, and service connection diagnostics | [Apps, Plugins, and Services](./app-service-catalog) |
| **Instance API and Webhooks** | Verify instance access from an external program or send a trigger to a configured event | [Integrations and API](../../07-api/index.md) |

## Email Integration

When the email capability is enabled, you can add Gmail, Outlook, or IMAP/SMTP accounts supported by the current edition. If the edition omits the Gmail or Outlook components, existing accounts may still show cached email but cannot necessarily sync, send, or receive. Check the edition, account authorization, and connection first.

The unified inbox, AI-assisted classification, summaries, drafting and replies, rules, and incremental sync are available within their respective limits. Some rule actions in formal v10.0.228 are not implemented; an existing rule or execution record does not prove the remote mailbox changed. Offline access is limited to previously saved mail, and not every remote operation can be queued. Check supported operations and errors, and verify actual service results after reconnecting before retrying. See [Email Management](../email/overview), [Email Rules](../email/rules), and [Sync and Offline](../email/sync-offline).

## Code Repository Integration

With a suitable installed and connected MCP service, and when the Agent is authorized to use its tools, Agents can participate in repository workflows such as pull requests, issues, and code search. Available operations depend on the actual tools and the account's target repository permissions; not every connection offers write access.

For example, first ask: “Read the five latest commits on `main` and draft a comment linking commit three to Issue #42. Do not send it.” Confirm the repository, commit, and comment before deciding whether to authorize submission. A tool declaration or approval is not proof the comment was sent; check the actual comment link returned by the platform or the reported failure. Review external effects before writes, merges, or releases. See [MCP Integration](./mcp-integration).

## Object Storage Integration

There are two different routes: the installed and enabled object storage application using configured instance connections, or a separately connected MCP service. S3-compatible and other object-storage MCP services may provide upload, download, listing, search, deletion, or batch operations; availability depends on actual tools and provider permissions. For example, uploading an email attachment requires permission to read the attachment and a suitable authorized upload tool, the right destination connection, and the object key. Reading and uploading are separate operations; a local file does not prove the upload completed.

External programs can also use configured S3-compatible connections through the [Object Storage Read API](../../07-api/12-object-storage.md) for connection summaries, paginated listings, and downloads. That guide covers read interfaces, not general permission for uploads or deletions. A saved connection status is not a live probe; check the connection ID, prefix, object key, and provider permissions. Signed download links can grant access; do not forward them casually.

## Desktop and Mobile Devices

When no suitable API or tool exists, consider Computer Use for supported local graphical interfaces on **macOS and Windows**. The following describes the local components in formal v10.0.228:

- **Local macOS applications**: standard DesireCore uses the bundled macOS CUA Driver and does not need HostAgent; other editions that use HostAgent still require the companion app. The two local paths are mutually exclusive, and both require applicable system permissions.
- **Local Windows applications**: standard DesireCore bundles the corresponding x64 or ARM64 CUA Driver. Other editions may omit it; an appropriately installed driver on PATH can also be used.
- **Linux, other desktops, and mobile devices**: not supported by these local native GUI paths. Paired devices are a separate route, not a guarantee that every remote device can be controlled.
- **Screen awareness**: screenshots and accessible UI text may enter model context; check that they do not include sensitive content you do not want processed or transmitted.

Check the Computer Use plugin and driver or companion status first, then grant the platform and application permissions required. A detected driver or enabled feature is not proof that reading or clicking succeeded. Verify actual reads in a test window without sensitive content. Custom-drawn controls, the UAC secure desktop, locked screens, elevated applications, and protected content may be unavailable. Follow the actual approval policy and verify results for external effects such as sending, payment, deletion, or publication. See [GUI Desktop Automation](./computer-use).

## Observability and Audit

Use Activity in the Operations Center to review tool calls and actual results, and Diagnostics → Interface Audit to inspect supported model requests and conversation messages. This is not a full network capture.

In formal v10.0.228, MCP server instruction evidence distinguishes prompt assembly, protocol-object preparation, submission to the provider transport interface, and observed responses. A tool definition in the prompt manifest is not an invocation; submission does not prove the provider received it or the model read the instruction. Mark evidence that is not covered or retained as unknown; redaction detection does not guarantee all sensitive content was removed. Review logs and screenshots before sharing. See [Audit Trail](../security/audit-trail).

## Custom Integrations

To connect your program to a DesireCore instance or trigger a configured Agent Webhook from an external event, see [Integrations and API](../../07-api/index.md). A successful Webhook response only confirms receipt of the trigger; its guide explains how results can be delivered.

Choose the extension path that matches the task:

1. **Build an MCP service** for a stable internal or external API.
2. **Create a skill** for reusable instructions, scripts, and workflows.
3. **Use Computer Use** for selected UI tasks without a suitable API, within supported devices, interfaces, and authorization.
4. **Create a workflow** for repeatable sequences of supported triggers, code, models, Agents, and human confirmation.

Start with a small test that has no external side effects. Verify the actual connection, permissions, invocation, and result before expanding the scope.

## Next Steps

- [Tool System Overview](./tool-system)
- [MCP Integration](./mcp-integration)
- [Audit Trail](../security/audit-trail)
