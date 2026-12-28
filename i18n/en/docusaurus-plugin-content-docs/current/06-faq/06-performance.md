---
title: Performance Issues
description: Resolve memory usage, response speed, and performance optimization issues in DesireCore
keywords: [performance, memory usage, response speed, optimization, GPU, lag, disk, fan]
---

# Performance Issues

This page uses the troubleshooting basics from official v10.0.228, with startup and long-conversation improvements from v10.0.235. First distinguish a sluggish interface, slow agent execution, network waiting, and low disk space. Resource usage varies with the device, model, task, and instance; one fixed number is not a reliable measure of abnormal behavior.

Starting with v10.0.235, eligible local desktop startups (such as an initial empty startup, or restoring the previous local conversation) may show an editable Current draft first. You can type while the service loads, but the send button is unavailable until the required profile, connection, terms confirmation, and conversation preparation are complete. Text here is held only in this window and is lost if you close it. An input box does not mean the service is ready or the model has received a message.

If an existing draft is restored or the original conversation cannot be confirmed, text written during startup does not overwrite an existing conversation draft. If you see “Draft kept in this window. Copy to use in chat.”, expand it to retrieve the text, confirm the target agent and conversation, and paste it manually. Check the contents before sending. Even if you do not see that notice or the text has moved to the regular composer, check the actual draft instead of sending a duplicate request.

## Is the app using too much memory?

The DesireCore desktop client is based on Electron. Observe client, renderer, and execution-service resources separately.

1. **Confirm what you are measuring**: In your system's process monitor, record the current device, version, and memory changes while idle and doing actual work. When connected to a remote device, do not infer remote execution-service memory from the local client.
2. **Check actual runs**: Look at conversations in progress, background tasks, browsers, and local tools. Switching or closing a viewing surface you no longer need does not mean its run has stopped.
3. **Compare symptoms**: Record whether the issue occurs when you open a long conversation, browser, or file preview, or whether usage keeps increasing while idle. Agent count alone does not establish a memory leak.
4. **Check versions and recovery**: In **Settings → About**, check the version and available updates. After saving documents and checking active tasks, you can try a normal restart. Measure again; a one-time memory decrease does not establish that the issue is fixed.

## Is AI response speed slow?

A reply may be delayed during queuing, context assembly, model generation, tool execution, approval, network transmission, or retries. A slow model response is different from an unresponsive interface.

1. **See what the run is waiting for**: Check the actual waiting notice, tool process, and [Execution Monitoring](../02-user-guide/04-delegation/03-execution-monitoring.md) in chat. A model request in flight does not mean content is being generated; retries and approval waits are not model generation speed.
2. **Check the connection**: Confirm the connected device, selected compute service, and model. Record network state and errors. First check whether the existing run is still active or waiting for backoff; avoid duplicate sends.
3. **Compare like-for-like tasks**: Compare time to the first visible response and time to complete the entire turn with the same model, input scope, capabilities, and environment. Do not directly compare a longer, multi-tool task with a simple chat.
4. **Check permissions and costs**: Before changing a model or compute connection, confirm capabilities, data destination, authorization, and cost. Changing a model or endpoint is not a guaranteed speed-up for every task.

## Is disk usage too large?

Open **Settings → Data & Privacy → Storage space** to view the connected instance's data usage, disk space, and categories. This measures application-saved data, not the application installation or external work files. When a scan is incomplete, check Technical details and rescan rather than assuming uncounted data is zero.

| Category | What's included | How to manage it |
|------|---------|---------|
| Cache | Full temporary-conversation transcripts and API audit records | Inspect records, select items no longer needed, preview and confirm cleanup |
| Chat records | Regular conversations, session state, and shared attachments | Back up or export needed content before deciding whether to clean up |
| Backups | Managed backups inside the current data directory | Check backup scope and recovery needs; manage external backups separately |
| Other | Agents, configuration, runtimes, and other files | Do not bulk-delete as ordinary cache; determine their purpose first |

1. Confirm the connected instance and its actual data directory. See [Data Storage Locations](../05-more/07-data-locations.md). The client runtime data directory and execution-service data directory may differ.
2. Open cache management in Storage space and select the items to clean. Temporary-conversation transcripts can be viewed or exported first; API audit records are managed by date.
3. Review the cleanup preview and expected space to be released, then confirm. The system skips active, changed, or unsafe-to-read items and reports deleted and skipped results. The preview does not guarantee that all estimated space will be freed.

:::warning
Cleaning temporary conversations and API audit records deletes actual records, not ordinary browser cache that can be automatically restored. Do not bulk-delete data directories or market resources based on fixed system paths. Confirm their purpose and retain the records you need first.
:::

## Is GPU usage high or fans spinning loudly?

Use the system monitor to determine which device and process is consuming resources. Interface rendering, browsers, video, and local models can generate different loads. Fan speed alone does not establish the cause.

1. Record changes when opening a particular interface, previewing a file, running a local tool, or remaining idle.
2. After saving work, you may exit unneeded independent viewing windows or other resource-intensive applications and observe again. Do not infer that background tasks have stopped.
3. Check for operating-system and compatible GPU driver updates. Do not treat unverified launch flags, disabling sandboxes, or disabling security protections as routine performance optimization.

## Does the app slow down after running for a long time?

1. **Capture evidence first**: Record time, version, connected device, symptoms, and resource changes in the system monitor. Check active tasks, approvals, scheduled tasks, and heartbeat activity.
2. **Separate history from the interface**: Chat lists use pagination and virtualized rendering. History size is not the number of messages rendered simultaneously. Do not delete conversation history as a first response to sluggishness; switch the viewing surface and compare whether the issue is limited to a particular conversation.
3. **Choose a recovery method**: If a restart is necessary, save unfinished edits and check active runs and background-service state. After normal exit or restart, compare the same scenario. A weekly restart is not a fixed requirement, nor does restarting guarantee removal of the root cause.

v10.0.235 improves reading position in long conversations: when you scroll up through history, the interface tries to preserve the message and position you are reading while older messages load, a new reply grows, or the chat column changes width. Return to the bottom to follow the latest reply again. Explicit navigation to a card, such as an approval, may also move to your chosen target. This is a display improvement; it does not mean the model receives all history or the background task has paused. If messages still jump or overlap, record whether you were scrolling up, loading history, resizing the window, or receiving a reply, and whether you were at the bottom of the list.

## What's the impact of many Agents online simultaneously?

Registered or online Agents, actual execution, and waiting runs are different concepts. Workload depends on actual runs, models, context size, tools, scheduled triggers, browsers, and device resources.

- Check actual active runs and queues rather than only counting Agents. Top-level execution has concurrency and serial admission limits; these do not establish a recommended number of installed Agents.
- See [Automation Issues](./08-automation.md) to review the scheduled tasks and heartbeat frequency you need to retain. Pausing future triggers does not cancel a run that is already active.
- To determine what a device can actually support, measure specific tasks, concurrency, and hardware, including peak resource usage, waits, and completion. There is no universal capacity threshold independent of device and workload.

:::tip
Deleting Agents is not a routine way to free memory; it may affect their configuration, history, or work. Before intentional deletion, verify data scope and backups instead of deleting Agents just to reduce a list count.
:::

## How do I check resource usage?

- **macOS**: In Activity Monitor, check CPU and memory for DesireCore and related processes. Use system GPU observation features if needed.
- **Windows**: Open Task Manager (Ctrl+Shift+Esc) and check related processes for CPU, memory, disk, and GPU; the available metrics depend on your device.
- **Linux**: Use System Monitor or `htop` to check CPU and memory for related processes. GPU metrics depend on the drivers and monitoring tools.

Distinguish the client main process, renderers, Agent Service, and browser or tool processes. Avoid double-counting shared memory or omitting the load of independently deployed or remote services. When reporting a performance issue, include the actual app version, operating system and hardware, connection method, time, reproduction steps, key states, and like-for-like before-and-after measurements. Review diagnostic materials and remove unnecessary personal information before sending.
