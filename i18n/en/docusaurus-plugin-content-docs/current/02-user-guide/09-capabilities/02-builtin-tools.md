---
title: Built-in Tools Overview
description: Reference for common DesireCore built-in tools, purposes, usage scenarios, and risk levels.
keywords: [built-in tools, tool list, file operations, search, command execution, web fetch]
---

# Built-in Tools Overview

Built-in tools ship with DesireCore without installing each tool separately, but some capabilities still require relevant skills, services, platform support, and authorization. Agents see only the tools available in the current platform, permission policy, runtime environment, and task context.

This reference describes common tools in released v10.0.228. The table’s risk and confirmation fields describe tool or action rules, not a guarantee that every call shows a confirmation dialog. Actual approval depends on the permissions, approval mode, and operation. Some tool families are declared as a single model-facing tool with an action parameter; registered member names remain relevant for permissions and audit. Use current declarations instead of copying old names.

## File Operations

### Read - Read Files

Reads text, code, configuration files, images, and notebook content. It supports ranged reads, pagination, image preview, and notebook cell reads.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low |
| Requires Confirmation | No |
| Typical Use Cases | Inspect code, read documents, check configuration, preview images |

### Write - Write Files

Creates a new file or fully overwrites an existing file. Missing directories are created automatically.

| Attribute | Value |
|-----------|-------|
| Risk Level | Medium |
| Requires Confirmation | Yes |
| Typical Use Cases | Create documents, save reports, generate configuration files |

### Edit - Edit Files

Performs precise text replacement. It is better for small patches than rewriting an entire file.

| Attribute | Value |
|-----------|-------|
| Risk Level | Medium |
| Requires Confirmation | Yes |
| Typical Use Cases | Patch code, update configuration, fix a section of a document |

### NotebookEdit - Edit Jupyter Notebooks

Replaces, inserts, or deletes a specific Jupyter Notebook cell.

| Attribute | Value |
|-----------|-------|
| Risk Level | Medium |
| Requires Confirmation | Yes |
| Typical Use Cases | Adjust analysis notebooks, update experiments, organize computation steps |

## Search and Discovery

### Glob - Search File Names

Finds files with glob patterns such as `**/*.ts`.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low |
| Requires Confirmation | No |
| Typical Use Cases | Find config files, locate tests, inspect project structure |

### Grep - Search File Contents

Searches text or regular expressions in files with context lines, type filters, case control, and multiple output modes.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low |
| Requires Confirmation | No |
| Typical Use Cases | Find function calls, locate error messages, search documentation |

### Ls - List Directory

Lists files and subdirectories, with optional recursion.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low |
| Requires Confirmation | No |
| Typical Use Cases | Browse workspaces, confirm paths, inspect folders |

### ToolSearch - Search Available Tools

This heading retains the old documentation link. The current discovery interface is ToolCatalog and named loading uses LoadTools.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low |
| Requires Confirmation | No |
| Typical Use Cases | Find GitHub, browser debugging, or documentation lookup tools |

`ToolCatalog(query="…", load=false)` only inspects tools and documentation authorized in this session. Omitting load can automatically load a unique exact MCP tool match. Use `LoadTools(names=["ExactToolName"])` for named loading and call only when tools appear in current declarations. Old DiscoverTools search parameters are retired. Finding, loading, and executing a tool are separate, and loading does not expand permissions.

## Command Execution

### Bash - Execute Shell Commands

Runs shell commands. It supports timeouts, background execution, and output truncation.

| Attribute | Value |
|-----------|-------|
| Risk Level | High |
| Requires Confirmation | Yes |
| Typical Use Cases | Run tests, build projects, install dependencies, execute scripts |

:::warning High-Risk Operation
Command execution can modify system state or access external networks. Review the command, working directory, and intent before approving.
:::

### PowerShell - Execute Windows PowerShell Commands

Available on Windows. Runs PowerShell commands and scripts with version-aware guidance, timeouts, background execution, and large-output handling.

| Attribute | Value |
|-----------|-------|
| Risk Level | High |
| Requires Confirmation | Yes |
| Typical Use Cases | Windows administration, PowerShell scripts, local environment checks |

### Which - Check Command Availability

Checks whether one or more command-line tools are installed and returns executable paths.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low |
| Requires Confirmation | No |
| Typical Use Cases | Verify dependencies before running commands |

### Sleep - Wait in the Current Session

Waits from 0.1 to 300 seconds, then continues the same task chain. It does not occupy a shell process and can be interrupted.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low |
| Requires Confirmation | No |
| Typical Use Cases | Wait for builds, poll deployment status, rate-limit requests |

:::tip Sleep vs. ManageSchedule
Use `Sleep` for a short wait before continuing the current task. Use `ManageSchedule(action="create")` to register background reminders, reports, and recurring tasks. Execution depends on the schedule type; successful registration does not mean it has run.
:::

## Network

### WebFetch - Fetch Web Pages

Fetches a web page and converts it to Markdown, with main-content extraction, caching, and timeout controls.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low |
| Requires Confirmation | No |
| Typical Use Cases | Read online docs, inspect API references, extract article text |

### WebSearch - Search the Web

Searches the internet with result limits and domain filters.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low |
| Requires Confirmation | No |
| Typical Use Cases | Find current information, public references, troubleshooting material |

### HttpRequest - Send HTTP Requests

Registered primarily on Windows for environments where common command-line network tools are unavailable.

| Attribute | Value |
|-----------|-------|
| Risk Level | Medium |
| Requires Confirmation | Depends on request content |
| Typical Use Cases | Call APIs, check service status, retrieve structured data |

## Agent Collaboration

### Delegate - Delegate Tasks

Delegates work to another agent, a team, or a preset such as Explore. Supports sync, async, and handoff-style flows.

| Attribute | Value |
|-----------|-------|
| Risk Level | Medium |
| Requires Confirmation | Depends on permissions and task content |
| Typical Use Cases | Cross-domain collaboration, parallel research, read-only Explore analysis |

### SendMessage - Agent-to-Agent Message

Sends a message to another agent with context, intent, and delivery mode: request asynchronously, wait for a response, or deliver without waking. Delivery does not prove the other agent has read or completed the work. Use Delegate for a complete task.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low |
| Requires Confirmation | No |
| Typical Use Cases | Multi-agent collaboration, result handoff, team communication |

### SendUserMessage - Send Message to User

The current model-facing declaration is SendAudienceMessage. It delivers messages and attachments to the actual audience of the run: an ordinary user chat or handoff delivers to the user; parent-governed delegation, worker, and subtask outputs go to the delegator for review instead. Check the receipt for actual audience and attachment warnings. Delivery does not prove the recipient read it.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low |
| Requires Confirmation | No |
| Typical Use Cases | Report progress, send attached material, proactively surface important context |

### AskUserQuestion - Ask the User

Displays structured question cards in the current conversation.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low |
| Requires Confirmation | No |
| Typical Use Cases | Clarify requirements, confirm choices, gather multiple fields |

### ManageTeam - Manage Team

Creates and adjusts agent teams, supervisors, members, and team tasks.

| Attribute | Value |
|-----------|-------|
| Risk Level | Medium |
| Requires Confirmation | Depends on operation |
| Typical Use Cases | Form specialist teams, assign team-level work |

## Context Management

### ManageContext - Manage Conversation Context

Lets an agent actively curate its own conversation context: pin key content it wants to keep around, discard tool results it no longer needs, or collapse history down to just the system layer plus whatever is pinned when things get too cluttered. It can also temporarily adjust how much context budget the current session is allowed to use. None of this physically deletes the original record - the full history remains available to look back on.

| Attribute | Value |
|-----------|-------|
| Risk Level | Medium |
| Requires Confirmation | Depends on the operation (actions with information loss, such as clearing history or discarding a tool result, require confirmation; other operations do not) |
| Typical Use Cases | Protect key conclusions from automatic pruning in long conversations, clean up oversized tool results, temporarily adjust the conversation's context budget |

### CompactSession - Compress Session History

Lets an agent proactively compress earlier conversation history into a summary, freeing up context space while preserving the important information.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low |
| Requires Confirmation | No |
| Typical Use Cases | Trim down a long-running conversation once it has accumulated significant history |

## Workspace and Data

### ManageWorkDirs - Manage Work Directories

Lists, adds, removes, and sets primary work directories, and manages Projects (named groups of directories).

v10.0.233 verifies that the target agent exists before accessing its directories or projects. If individual members in a team roster are no longer valid, it reports those members separately and continues processing valid members; check each result rather than treating a batch receipt as complete success. A project's preferred directory must belong to its directory list. When clearing the list, do not specify a nonempty preferred path: conflicting input is rejected before project configuration is written.

| Attribute | Value |
|-----------|-------|
| Risk Level | Medium |
| Requires Confirmation | Viewing own or global directories and own projects does not require confirmation. Reads across agents or teams and modifications follow applicable permissions and approval rules. |
| Typical Use Cases | Add project folders, switch primary workspace, remove paths |

### GenerateUUID - Generate Unique IDs

Generates one or more UUID v4 identifiers.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low |
| Requires Confirmation | No |
| Typical Use Cases | Create IDs, generate test data, name resources |

### RecallConversation - Retrieve Conversation History

Retrieves historical conversations by keyword and time range.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low |
| Requires Confirmation | No |
| Typical Use Cases | Review prior discussions, find past decisions, restore context |

### JsonRepair - Repair JSON

Repairs common JSON formatting issues and can shape output toward an expected structure.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low |
| Requires Confirmation | No |
| Typical Use Cases | Fix model-generated JSON, clean configuration snippets |

## Skills and Scheduling

### Skill - Load Skill

Loads and executes an installed skill pack. Skills may declare tools, trigger behavior, context mode, model, and provider preferences.

| Attribute | Value |
|-----------|-------|
| Risk Level | Inherited from skill configuration |
| Requires Confirmation | Inherited from skill and invoked tools |
| Typical Use Cases | Run professional workflows, invoke custom capabilities |

### CreateSchedule - Create Scheduled Task

The current creation interface is ManageSchedule(action="create"); this heading retains the old documentation link. It supports specific times, delays, intervals, and cron rules. A verbal promise alone does not register a schedule: check the creation receipt and actual status.

| Attribute | Value |
|-----------|-------|
| Risk Level | Medium |
| Requires Confirmation | Depends on approval policy |
| Typical Use Cases | Set reminders, generate periodic reports, schedule independent prompt checks |

## Task Board Tools

`TaskBoardCreate` creates a board from an authorized team conversation. `TaskCreate` registers a task; it does not automatically start execution or make the current conversation its executor. The model-facing TaskRead family exposes query members such as TaskList and TaskGet via board_detail and get; use query for filtered pagination or boards to discover boards. `TaskUpdate` and `TaskResponsibility` manage task content, state, assignment, ownership, and review under permission checks.

Registration alone does not start execution or authorize state changes. Check the actual notification, claim and execution records instead of inferring work from the assignment. See [Long-running tasks](../04-delegation/07-long-running-tasks.md).

## MCP Resources

### McpListResources / McpReadResource

Lists or reads resources exposed by MCP servers. The model-facing McpResources family uses list_resources/read_resource for the registered members; reading a resource is not calling an external MCP tool.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low |
| Requires Confirmation | No |

### McpListPrompts / McpGetPrompt

Lists or expands prompt templates provided by MCP servers through `McpResources(action="list_prompts")` or `McpResources(action="get_prompt")`. Expanded text does not demonstrate actual execution of the actions it describes.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low |
| Requires Confirmation | No |

## Workflows

### WorkflowCreate / WorkflowValidate / WorkflowTest / WorkflowRun / WorkflowView

The model-facing WorkflowDefinition family exposes create, validate, simulate and request_view. Workflows can orchestrate triggers, code, LLM nodes, agents, and human gates.

- create validates and saves an immutable revision without overwriting an existing definition. The exact_ref identifies the fixed version for WorkflowRun.
- validate checks YAML, schema, graph, and references without running the workflow.
- simulate uses mock values in topological order to check node data references; it does not call an LLM or execute node code. Simulation success is not real execution success. The old test action is retired.
- request_view requests read-only presentation of the existing DSL canvas; a successful tool result does not prove the client has opened it. The old view action is retired.

WorkflowRun starts a new run every time, even with the same exact_ref. It returns node status and output for that run. A wait timeout stops waiting and returns runId; it does not cancel the workflow. Query real status by runId instead of starting a duplicate.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low to Medium |
| Requires Confirmation | Create and Run require approval; validation, simulation and read-only view are read-only actions |
| Typical Use Cases | Build reusable automations, validate workflows, run structured processes |

## Terminal Control

### TerminalControl - Interactive Terminal

Creates and manages interactive PTY sessions. Unlike Bash, TerminalControl supports waiting for prompts, handling `(y/n)` confirmations, and password input.

| Attribute | Value |
|-----------|-------|
| Risk Level | High |
| Requires Confirmation | Yes |
| Typical Use Cases | Long-running dev servers, interactive installers, collaborative terminal work |

## Document and Media

### ExportDocument - Export Document

Converts Markdown or editor content to PDF, DOCX, etc., preserving headings, tables, code blocks, images, and formulas.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low to Medium |
| Requires Confirmation | Depends on target path |

### GenerateImage / GenerateVideo - Generate Images and Videos

Invokes configured media providers for text-to-image, image-to-image, text-to-video, reference material, and first/last-frame generation. See [Media Generation](./media-generation).

| Attribute | Value |
|-----------|-------|
| Risk Level | Medium |
| Requires Confirmation | Depends on provider and cost |

### BeautifyImage - Beautify Image

Crops, centers, removes borders, and enhances existing images with output-size protection.

| Attribute | Value |
|-----------|-------|
| Risk Level | Medium |
| Requires Confirmation | Depends on provider and cost |

### GenerateDiagram - Generate Diagram

Renders draw.io XML into architecture diagrams, flowcharts, UML, mind maps, and more, displayed as editable diagram cards in the conversation.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low |
| Requires Confirmation | No |

### UnderstandImage - Image Understanding

Returns a visual model's description or answer about an image given its URL. Used as a fallback when the primary model lacks vision support.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low |
| Requires Confirmation | No |

### Canvas - Browser Window Control

Controls Electron BrowserWindow for web page display, JS execution, screenshots, and A2UI message pushing.

| Attribute | Value |
|-----------|-------|
| Risk Level | Medium |
| Requires Confirmation | Depends on operation |

### EnterWorktree / ExitWorktree - Isolated Workspace

Creates or reuses a separate Git linked worktree and switches the current session's default working directory to that checkout, where relative paths resolve. A worktree is not a new file-access boundary: the source checkout and other paths remain subject to existing agent grants and delegation limits. An explicit write to an authorized, writable file in the source checkout modifies the original file. For file access, exiting releases the worktree binding and revokes its derived temporary directory grants; independent grants that existed before entry and are still valid are retained.

| Attribute | Value |
|-----------|-------|
| Risk Level | Medium |
| Requires Confirmation | Yes |

### MailOperations - Email Operations

Calls the local Mail Service REST API for account listing, email send/receive/search, labels, and automation rules. See [Email Management](../email/overview).

| Attribute | Value |
|-----------|-------|
| Risk Level | Medium |
| Requires Confirmation | Depends on operation |

### ManageSchedule - Manage Scheduled Tasks

Creates and manages the current agent’s own schedules. A query schedule starts an independent Agent Run to execute its prompt when due, and its results are handled according to the configured reporting policy; a script schedule runs a frozen Node/Python package without an LLM. Scripts run with host permissions, not in an operating-system sandbox; registration reviews code and scope. Check get or latest_result for actual status and the latest submitted script receipt; absence of a receipt does not prove execution. Updating does not implicitly pause, resume, or enlarge the original authorization ceiling. See [Schedule](../08-automation/03-scheduled-tasks.md).

| Attribute | Value |
|-----------|-------|
| Risk Level | Medium |
| Requires Confirmation | Read-only inspection; create, update, delete, pause, resume and run-once use action approval |

### RefreshAgentFS - Refresh Agent State

Triggers an immediate refresh of the frontend UI and tool/skill registry after writing AgentFS files.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low |
| Requires Confirmation | No |

### MathCalc - High-Precision Calculator

Deterministic high-precision math calculations for financial, ratio, statistical, and formula verification tasks.

| Attribute | Value |
|-----------|-------|
| Risk Level | Low |
| Requires Confirmation | No |

### HeartbeatRespond - Heartbeat Response

Submits heartbeat patrol results including outcome, notification text, output files, and next-check suggestions. See [Heartbeat](../08-automation/01-heartbeat.md).

| Attribute | Value |
|-----------|-------|
| Risk Level | Low |
| Requires Confirmation | No |
