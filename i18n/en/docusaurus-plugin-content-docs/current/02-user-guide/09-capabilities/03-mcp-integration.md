---
title: MCP Server Integration
description: Learn about the MCP protocol and how to expand agent capabilities by adding MCP servers.
keywords: [MCP, Model Context Protocol, external services, server connection, capability expansion]
---

# MCP Server Integration

If built-in tools can't meet your needs, use MCP (Model Context Protocol) to connect external tools and data sources. An agent might query a GitHub repository, read a database, or use your own service.

## What is MCP

MCP is an open standard protocol that defines how AI applications communicate with external tools and data sources. You can think of it as a "universal socket" between agents and external services—whether the service is GitHub, Slack, a database, or your own API, if it provides a compatible MCP interface and the agent has the necessary connection and usage permissions, the agent can try to use it.

**Advantages of MCP:**

- **Standardization**: Compatible MCP servers use a unified protocol, agents don't need to write specialized integration code for each service
- **Security**: Tool calls are controlled by the permission system, you can finely control what agents can do
- **Rich Ecosystem**: The community already has many ready-made MCP servers covering common scenarios like file systems, Git, databases, and communication tools

## Adding MCP Servers

1. In Resources, choose the agent that will use the service and open its configuration. Expand **Tools & capabilities → MCP Servers**.
2. Add a server entry, give it a unique Server ID, and enable it.
3. Enter the connection details according to the service provider:

| Configuration | Description |
|---------------|-------------|
| **Server ID** | Give this service a unique identifier |
| **Connection Method** | stdio (local command) / Streamable HTTP (remote service); existing SSE entries can retain the legacy protocol |
| **Start Command or Endpoint** | Local command, arguments and required environment variables, or the remote service URL |
| **Authentication Info** | Request headers or OAuth client settings required by the service; prefer the credential store for secrets |

4. Check the command, arguments, directory or remote URL, and click **Save** at the top of the configuration.
5. Expand the entry and click **Test connection** to see the result and connection details. A test can use an unsaved draft; conversations use the saved configuration.
6. Return to a conversation with this agent, select the appropriate working directory, and ask the agent to call a read-only tool that does not use sensitive data (for example, retrieving public information). Check the actual execution result. If authorization is required, complete it first.

For a stdio server bound to a working directory, the ordinary connection test is unavailable. Save the configuration, choose **Open chat** on the entry and select an authorized working directory to verify a tool call. The first run of `npx` or `uvx` may download dependencies. When local launch needs approval, testing runs the command and a successful test trusts the matching saved configuration. Do not test a command you do not recognize.

### Import from other clients

Use **Import from other clients** to search local configuration on desktop, choose a file, or paste Claude Desktop, Claude Code, Cursor, VS Code or Windsurf configuration or an official `server.json`. You can also select an `.mcpb` package. Check the source, compatibility, signature status and commands, fill in missing variables and move secrets to the credential store before importing and saving. An import adds configuration; MCPB packages install on the device and must be imported again on another device. Other clients’ approval preferences and OAuth authorizations are not migrated.

### OAuth for remote services

1. Enable and save the remote server, then choose **Authorize** or **Authorize again** in the entry. Save any changed service URL before authorizing.
2. In your browser, check the authorization server and requested scopes, complete authorization and return to the app to check its status. If the service requires a pre-registered client, enter the supplied `client_id`, use **Save to credential store** for the Client secret, and save the configuration.
3. **Authorized** indicates saved authorization, not a successful tool invocation. Connection tests do not use saved OAuth authorization, so they may report “Needs authorization” even for an authorized server. Check the authorization status and actual conversation tool result.

:::tip Three Connection Methods
- **stdio**: The server runs as a local process and communicates through standard input/output. Suitable for local tools with the required runtime on the device.
- **Streamable HTTP**: Communicates with a remote MCP server over HTTP. Suitable for remote services.
- **SSE**: Legacy Server-Sent Events transport, primarily for existing configurations. For new connections, prefer Streamable HTTP where the server supports it.
:::

## Legacy and Modern Protocols

:::info Effective version
`v10.0.202+` (dual-era negotiation, discovery TTL, and subscription recovery).
:::

stdio and Streamable HTTP use `auto` by default to discover the server's supported protocol before connecting. Legacy servers retain the initialize handshake, while modern servers can use protocol `2026-07-28`. SSE connections use the legacy protocol.

If an older server exits during discovery or fails to connect, set `"version_negotiation": "legacy"` in that server's configuration, save it, and reconnect. `modern` requires the modern protocol and suits services that explicitly require it. This field applies to stdio and Streamable HTTP.

The server's discovery TTL controls refreshes for tools, resources, and prompts. `ttlMs: 0` causes a new request whenever discovery is needed and can increase process or network load. Disconnected list subscriptions retry with backoff and return to the normal retry frequency after a stable recovery.

MCP Tasks and MCP Apps are currently unavailable. Sampling is a deprecated compatibility capability and is disabled by default. When explicitly enabled, quotas apply to each initiating request and server. Every embedded Sampling request counts, including failed, rejected, and cancelled requests. Sampling uses the initiating call's bound model and permissions. When Sampling is enabled, tool calls, resource reads, and prompt requests on the same server connection run serially. A Sampling request must be bound to one of those calls while it is in progress; otherwise it is rejected. Stopping that turn cancels in-flight Sampling.

When publishing an agent with a non-default `version_negotiation` value, set `requiredClientVersion` to at least `10.0.202`.

## Managing MCP Tools

Expand the server’s runtime details to see connection information, negotiated protocol, last check time and tools withheld from the model due to model-facing name conflicts the last time tools were assembled. The registered tool identifier is usually `{server_id}__{tool_name}`, such as `filesystem__read_file`; the model-facing name may differ.

To restrict a tool, use the allowlist or denylist under **Permissions & security → Tool Permissions** in the agent configuration. For example, block `filesystem__write_file` to hide that tool, or `filesystem__*` to block all tools from the service. An empty allowlist means no restriction, not no tools. Enabling a server, discovering its tools, and having tools callable in a particular conversation are different things. Execution also depends on tool permissions, the working directory, authorization and approval settings.

Enabling a plugin that declares agent tools registers its MCP server for the current account; there is no need to add the same connection manually. Only tools declared by the plugin are eligible for the permission pool. An agent can disable the entry or override it with its own entry of the same ID. Launch approval is not tool-call approval, and enabling a plugin does not mean on-demand files are ready or a tool call has succeeded. Disabling, uninstalling or changing a plugin version removes the original registration. An in-progress turn may still hold the previous configuration; use a new conversation turn for verification.

A declared extension is not necessarily used by the client. Server instructions and Skills details are read-only; the instructions detail shows whether they were included in the last prompt assembly, not whether that request was actually sent to the model. Set `server_instructions` to `ignore` to omit the instructions, or set the entry’s **Skills** setting to **Off** to prevent loading its skills without affecting tools, resources or prompts. When publishing an agent with `server_instructions`, `skills` or `elicitation` settings, set `requiredClientVersion` to at least `10.0.204`, the version that introduced these settings.

## Common MCP Servers

These are common types of community MCP services. Available tools, transports, installation and authentication vary by server version; check the provider’s instructions.

### Files and Development

| Server | Function | Example transport |
|--------|----------|-------------------|
| **Filesystem** | Secure file system access | stdio |
| **GitHub** | GitHub repository, Issue, PR management | stdio |
| **Git** | Local Git repository operations | stdio |

### Data and Storage

| Server | Function | Example transport |
|--------|----------|-------------------|
| **SQLite** | SQLite database queries | stdio |
| **PostgreSQL** | PostgreSQL database operations | stdio |

### Communication and Collaboration

| Server | Function | Example transport |
|--------|----------|-------------------|
| **Slack** | Slack message sending and receiving | stdio |
| **Google Drive** | Google Drive file access | stdio |

:::info Find More
The MCP ecosystem is rapidly developing. You can discover more available servers in the MCP official repository and community.
:::

## Connection Management

### Connection Status

The **Runtime status** in a server entry reflects the connection for the saved configuration, not a separate test result:

| Status | Meaning and next step |
|---|---|
| Connected | A conversation is using the connection; still check the actual result of the tool call |
| Not connected | Not used since startup, connection closed, or saved settings changed; connects when next used in a conversation |
| Needs authorization | OAuth was required at last use; save, finish authorization, and return to the conversation |
| Unavailable | Last connection attempt failed; expand details for the reason, error code and any retry time |
| Disabled | Disabled in settings; conversations will not connect. Enable and save to use it |

For services installed from the Marketplace or derived from an app, check the relevant connection, device/instance and diagnostics under **Resources → Services**. See [Apps, Plugins, and Services](./09-app-service-catalog.md).

### Auto Reconnect

Idle connections close automatically, and a service restart can also show Not connected. The next use in a conversation tries to connect using the saved configuration. After consecutive failures, details show when the cooldown ends; where the entry supports testing, use **Test connection** to retry during cooldown. Check the command and runtime, network, secret or OAuth authorization, and protocol before retrying. The test itself does not retry automatically.

If you no longer need a server, disable it and save. For a remote OAuth server, use **Sign out** and confirm: this clears locally saved tokens and related authorization records and closes the connection, and attempts revocation if the authorization server supports it. If revocation fails or is unsupported, check authorization at the service provider as well. The next use requires authorization again.

### Security Notes

- A server’s resource access depends on its configuration, identity and permissions; a local process runs with your account permissions, so app-level tool permissions are not an operating-system sandbox
- Only connect MCP Servers you trust
- For servers accessing sensitive data, recommend using the principle of least privilege
- Regularly review enabled servers, authorization scopes and active connections. Disable or remove unused entries and revoke external authorization as needed. MCPB packages and app instances are managed separately; removing a configuration does not uninstall a program.

:::warning Third-Party Servers
Before installing third-party MCP Servers, please confirm their source is reliable. MCP Servers running as local processes can theoretically access resources on your system. Recommend prioritizing servers widely validated by the community.
:::
