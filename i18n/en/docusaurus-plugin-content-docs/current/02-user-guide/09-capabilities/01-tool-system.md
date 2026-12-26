---
title: Tool System Overview
description: Learn about DesireCore's three-layer capability system - how built-in tools, MCP tools, and custom tools give agents rich execution capabilities.
keywords: [tool system, capability system, built-in tools, MCP, custom tools, tool permissions]
---

# Tool System Overview

Agents can accomplish tasks because they have **Tools**. Tools are the agent's "hands and feet" - conversation capabilities let agents understand your needs, while tools let them take action.

## What is a Tool

A tool is a capability unit for agents to execute specific operations. Each tool does one thing:

- "Read file" is a tool
- "Search web" is a tool
- "Send email" is also a tool

When you tell an agent "help me check the content of this document," the agent will:

1. Understand your intent
2. Select the "read file" tool from available tools
3. Call the tool to execute the operation
4. Tell you the result in natural language

You normally do not need to select a tool manually. When the task ends, check what the agent actually read and what the tool returned. If the tool was unavailable, failed, or the agent only proposed a plan, a written reply is not proof of completion.

## Three-Layer Capability System

DesireCore's tool system is divided into three layers, from inner to outer, with capabilities gradually expanding:

![Built-in, MCP, and custom tools from the inside out](/img/user-guide/capabilities/tool-layers-en.svg)

### Layer 1: Built-in Tools

DesireCore includes file read/write, directory browsing, content search, command execution, web fetching, PDF reading, user questions, agent collaboration, workflows, scheduling, document export, media generation, and task management. Actual availability depends on the platform, runtime, required resources, and permissions.

For example, PowerShell is a Windows command tool. A tool may be unavailable in the current environment or not yet loaded for this turn. Check the tool catalog and its current status.

Some advanced tools require an enabled skill and on-demand loading. For example, try static fetching for a public article before preparing browser controls for forms and bookmarks. See [Web Access](./web-access). Installed skills do not make every associated tool immediately callable.

### Preparing tools when needed

The agent inspects and loads tools as the task requires. You usually do not need to do this manually.

1. The agent can use `ToolCatalog` to inspect tools and parameters authorized for the current turn. With `load=false`, it only inspects; if omitted, it may automatically load a single exact MCP match.
2. When loading is needed, use `LoadTools` with exact names and check declaration status. The tool can be invoked once it appears in the current callable declarations.
3. Check the actual result after invocation. Finding instructions, loading declarations, and successful execution are distinct steps; loading does not increase permissions.

If a tool is not found, check its name, the current agent's tool scope, skill state, and runtime. `notFound` does not prove the tool is uninstalled globally or unavailable in another session; delegated agents have their own tool permissions.

### Layer 2: MCP Tools

Connect to external services such as GitHub, file systems, databases, and Slack, or extend local capabilities through MCP (Model Context Protocol). After adding a connection, inspect its status. If prompted for OAuth or other authentication, authorize as needed, then verify tool discovery, permissions, and actual invocation. MCP is an open connection standard; it neither guarantees trust in service content nor grants additional execution authority.

For example, if a GitHub service is connected but the agent cannot find a repository tool, check the authenticated account, tool permissions, and current declarations. Installation or connection status is not proof that a repository operation completed.

### Layer 3: Custom Tools

When built-in tools and MCP can't meet your needs, you can create custom tools for agents:

- **HTTP Tools** - Call your own API services
- **Script Tools** - Run a configured local script or executable. Even governed file snapshot input/output is not an OS sandbox; check the script source, execution permissions, inputs and outputs, and what it may modify.

## Tool Security System

Tool risk levels and approval rules describe which effects to inspect and when confirmation is required.

### Risk levels and approval

Risk levels describe impact. Whether confirmation is required also depends on the current approval mode and the operation.

| Level | What to inspect |
|---|---|
| Low | Read scope and whether the result fits the task |
| Medium | Written content, destination, and recovery options |
| High | External effects, irreversible outcomes, and execution scope |

External actions such as sending messages cannot be undone through local restoration. See [Tool and command approval modes](../11-security/05-ai-approval.md) for approval rules.

### Permission Hierarchy

The diagram illustrates permission layers conceptually. Actual tool availability also depends on the platform, user capability, the agent's tool scope, runtime, current session or skill restrictions, and whether the tool is loaded. For example, the background heartbeat entry point declares only its result tool `HeartbeatRespond`, not the full chat tool set.

![Conceptual relationship between global, user, and session permissions](/img/user-guide/capabilities/permission-layers-en.svg)

You can configure the following:

| Configuration | Description |
|---------------|-------------|
| Agent tool scope | Use allowlists or denylists to restrict tools; matching tool families or MCP services may also be restricted |
| Session or skill restrictions | Narrow the current execution scope; loading a tool does not lift restrictions |
| Approval mode | The actual operation and current approval mode determine whether confirmation is needed |
| File and network security | Check paths, access scope, and connection targets separately; loading alone does not authorize them |

If you manually configure `tool_permissions.allowed` or `tool_permissions.denied` in an agent's `agent.json`, note that `allowed: []` sets no additional allowlist restriction; denylists still apply. To explicitly disable all tools, use `allowed: ["none"]`. Request- and skill-level allowlists have stricter rules. Initial MCP OAuth may expose a dedicated authentication tool, but it cannot bypass deny-all, denylists, or actual authorization.

### Usage Records

Inspect recorded tool operations in Activity and the relevant execution details, including call time, parameters, results, and errors. Displayed information may be limited by capture settings, redaction, source, or version; full bodies are not guaranteed for every operation. To establish whether a network request was submitted or a response observed, check the interface audit evidence in [Data Security](../11-security/04-data-security.md). A tool description or model reply alone is not proof of a successful call.

:::tip Smart Expansion
When a tool is missing, first check the agent's current tool scope, relevant skills, and MCP connection status. If a new capability is needed, check its source, permissions, and risks, then follow the prompts to connect or authorize it. Verify the actual tool call and result before considering the task complete.
:::
