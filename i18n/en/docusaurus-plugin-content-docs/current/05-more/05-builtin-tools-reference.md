---
title: Built-in Tools Reference
description: Reference for DesireCore built-in tools, including function, risk level, and use cases.
keywords: [tools, built-in tools, reference]
---

# Built-in Tools Reference

DesireCore built-in tools evolve with the client. This page groups common tools by capability area; the exact tools available to an agent depend on the agent, enabled skills, permissions, and platform. Risk and confirmation values in the tables are references rather than fixed approval outcomes; registered and model-facing tool names may differ.

## Files and Search

| Tool | Function | Risk | Confirmation |
|------|----------|------|--------------|
| `Read` | Read text, images, PDFs, and large file ranges | Low | No |
| `Write` | Create or overwrite files | Medium | Usually |
| `Edit` | Replace precise text ranges | Medium | Usually |
| `NotebookEdit` | Edit Jupyter Notebook cells | Medium | Usually |
| `Ls` | List directory contents | Low | No |
| `Glob` | Search by filename pattern | Low | No |
| `Grep` | Search file contents | Low | No |
| `ToolCatalog` / `LoadTools` | Inspect tools and parameters authorized for this session / load declarations by exact name | Low | No |

`ToolCatalog` with `load=false` only inspects; omitting this parameter may automatically load a single exact MCP match. `LoadTools` loads exact tool names from the current session's authorized pool, not the actual business operation. Availability, loaded declarations, invocation, and results must be checked separately.

`Read` chooses a strategy by file type. PDFs may be read as text, rendered page by page for vision models, or loaded by range for large files.

## System and Workspace

| Tool | Function | Risk | Confirmation |
|------|----------|------|--------------|
| `Bash` | Run shell commands | High | Effective approval mode |
| `PowerShell` | Run PowerShell commands on Windows | High | Effective approval mode |
| `Which` | Check command availability | Low | No |
| `ManageWorkDirs` | Manage working directories | Medium | Usually |
| `GenerateUUID` | Generate UUIDs | Low | No |
| `JsonRepair` | Repair common JSON formatting problems | Low | No |

When no approval mode is explicitly set, the v10.0.228 tagged and current development source default to AI automatic approval (`ai-auto`): a valid AI decision can settle approval, while a human can act first before it arrives. This does not require human confirmation for every command. Whether an approval card appears depends on the effective mode, operation, and execution scope; unattended runs may use a different effective mode. Even Allow All remains subject to hard boundaries such as built-in deny rules, sensitive paths, and execution scope. Work directories provide default operating context; if you enable "restrict to work directories", that configuration and actual permissions still apply.

## Web and Browser

| Tool | Function | Risk | Confirmation |
|------|----------|------|--------------|
| `WebFetch` | Fetch a webpage as Markdown | Low | No |
| `WebSearch` | Search the web | Low | No |
| `HttpRequest` | Send HTTP requests across platforms, subject to external-operation approval | Medium | Depends |
| `BrowserAct` | Navigation, input, waiting, screenshots, and browsing interactions | Low-Medium | Depends |
| `BrowserDevtools` | Network, site storage, console, performance, and raw CDP | Low-High | Depends |
| `BrowserResume` | Resume a user-paused built-in browser session without replaying the original command | Low | No new user turn required; session and authority still checked |
| `SitePattern*` | Read or write site usage patterns | Low-Medium | May be needed |
| `LocalBookmarks` | Search local browser bookmarks/history hints | Low | No |

Opening a URL, reading it without opening a browser, and using a named external browser are different operations. The Web Access skill provides richer browser controls, site patterns, and bookmarks as needed. Developer tools depend on platform and permissions. After pausing agent browser operations, you can ask it to continue. In versions with this behavior, unless you explicitly ask it to wait, the agent may also resume when the task requires it without waiting for a new message. It should re-read the page you may have changed: resuming neither replays the interrupted operation nor grants new permissions. `BrowserResume` does not require loading the Web Access skill. See [Web Access](../user-guide/capabilities/web-access) for choosing a browser.

## Collaboration and Tasks

| Tool | Function | Risk | Confirmation |
|------|----------|------|--------------|
| `Delegate` | Delegate work to another agent or temporary sub-agent | Medium | Depends |
| `DelegateControl` | Control an existing delegated or active run (such as resuming your own failed delegated run or interrupting an active run within authority) | Medium | Depends |
| `InspectRuns` | Inspect delegated runs and their records within scope (deep summaries may call a model and incur charges) | Low | Depends on query |
| `SendMessage` / `SendUserMessage` | Communicate between agents or proactively message the user | Low | No |
| `AskUserQuestion` | Ask the user a structured question | Low | No |
| `ManageTeam` | Create or adjust an agent team | Medium | Depends |
| `TaskBoardCreate` | Create a team task board in the current trusted team context and choose its review/responsibility policy | Low | No |
| `TaskCreate` / `TaskUpdate` | Register and maintain tasks; check origin, run context, and authority | Low | Authority checks |
| `TaskResponsibility` | Assignment, claim, handoff, and staged review, subject to server-authorized actions | Medium | Authority checks |
| `TaskRead` | Query tasks and task boards, including currently available actions | Low | Authority checks |

Task registration, acceptance of delegation, actual execution, and completion are distinct. `TaskBoardCreate` creates a team task board only when trusted team context is available. The agent uses the returned board ID when it creates tasks. An ordinary `TaskCreate` without a board ID still uses the basic policy board.

Task tool sequence:

1. Register the task with `TaskCreate` and obtain its `taskRef`. This does not claim or start the task.
2. When dispatching work, follow board assignment rules and pass `taskRef` and the applicable context selection through `Delegate`; basic-policy boards do not require multi-person responsibility actions first.
3. After server admission checks pass, the executor can claim the task, advance its dispatched state, or submit it for review. An ordinary self-created task never claimed or submitted for review may also have its actual progress updated in a normal conversation when task origin and permissions permit.

Use `TaskRead(action="get")` to inspect currently available actions and rejection reasons. Plan files may reference tasks but do not establish execution authority or task state.

## Context, Memory, and Skills

| Tool | Function | Risk | Confirmation |
|------|----------|------|--------------|
| `RecallConversation` | Retrieve conversation history | Low | No |
| `ManageContext` | Pin/discard conversation content, clear history, adjust context budget | Medium | Depends |
| `CompactSession` | Compact long conversation context | Low | No |
| `Skill` | Load or invoke a skill | Depends | Depends |

`ManageContext` lets an agent actively curate its own conversation context: pin key content it wants to keep around, discard tool results it no longer needs, collapse subsequent context to the current turn, system layer, and pinned content, or temporarily adjust how much context budget the current session is allowed to use. Context curation itself does not physically delete original records; permissions and confirmation for individual operations follow the effective rules.

## Automation

| Tool | Function | Risk | Confirmation |
|------|----------|------|--------------|
| `ManageSchedule` | Create, inspect, and manage delay, at, interval, or cron schedules | Depends | Depends |
| `HeartbeatRespond` | Submit heartbeat outcome, notifications, and file links | Low | No |
| `WorkflowCreate` | Create workflow definitions | Medium | Usually |
| `WorkflowValidate` / `WorkflowTest` | Validate or test workflow definitions | Low | No |
| `WorkflowRun` | Run workflows | Medium | Usually |
| `WorkflowView` | Open the workflow canvas for inspection | Low | No |

The heartbeat entry point declares only the internal result tool `HeartbeatRespond` and suits lightweight checks that do not need other tools. Use schedules for timed work requiring data collection, browser calls, or commands. Query schedules run prompts in new conversations, and script schedules directly execute registered frozen scripts without calling a model; scripts run with host permissions, so registration is not an OS sandbox. Schedules do not inherit temporary input-box content.

## Documents and Media

| Tool | Function | Risk | Confirmation |
|------|----------|------|--------------|
| `ExportDocument` | Export PDF, DOCX, or related formats | Low-Medium | Depends |
| `GenerateImage` | Generate or edit images | Medium | Depends on provider/cost |
| `GenerateVideo` | Generate videos | Medium | Depends on provider/cost |
| `BeautifyImage` | Improve, crop, center, or optimize images | Medium | Depends |
| `UnderstandImage` | Use a vision provider | Low-Medium | Depends |
| `MathCalc` | Deterministic high-precision calculation | Low | No |

Media generation tools require a configured `image_gen`, `video_gen`, or image processing provider. See [Media Generation](../user-guide/capabilities/media-generation).

**Mathematical optimization (solvers)**: When optimization is enabled on the connected instance and the agent has the necessary tool permissions, ask it to use `OptimizationEngineCatalog` to check engines, capabilities, and health first. For an existing linear MPS or MPS.gz model, check the returned `native_mps`, which may list local SCIP (`bundled-scip`), local HiGHS (`bundled-highs`), and configured HTTPS solvers. A catalog lookup does not submit your model. Starting with v10.0.235, the first local HiGHS capability probe has a separate 120-second timeout, not part of the actual solve budget. HiGHS is listed only if the probe succeeds; do not assume it is unavailable merely because the initial load is slow.

For example, given a fictional scheduling model `example.mps`, you could ask the agent: “Use only local HiGHS to analyze this model, with a 60-second solve limit. Do not upload it to a remote solver; tell me if the engine is unavailable.” If the connected instance supports the chosen engine, `OptimizationSolve` accepts `mps_path` directly with `engine_id` and `time_limit_seconds`. Local native MPS solving accepts a solve budget of 1 to 300 seconds without first rewriting the model as JSON. An explicitly selected local engine does not silently fall back to another engine if unavailable. Here, “do not upload” means that the local solver tool does not send the model file to a solver gateway, not that the entire chat or model inference is offline. When a configured HTTPS solver is selected, the full authorized MPS file (including comments) is sent to that gateway; check the data destination and approval first.

Afterwards, ask the agent to use `OptimizationValidate` with the original `mps_path` and the `result_ref` from this `OptimizationSolve` call to independently check the candidate. The result must correspond to the same original model; modified file bytes prevent validation of the old solve result against that file. When there is no candidate (for example, a timeout with no feasible solution found), validation does not return a passing verdict. Passing feasibility and objective-value checks is not an independent proof of optimality, nor does it mean the scheduling plan has been approved or implemented.

## MCP Resources

| Tool | Function | Risk | Confirmation |
|------|----------|------|--------------|
| `McpListResources` / `McpReadResource` | List and read MCP resources | Low | No |
| `McpListPrompts` / `McpGetPrompt` | List and expand MCP prompts | Low | No |

MCP tools come from connected external services. Their permissions, risks, and approval behavior depend on the service declaration and DesireCore local permission policy.
