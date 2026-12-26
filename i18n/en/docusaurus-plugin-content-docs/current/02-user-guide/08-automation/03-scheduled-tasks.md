---
title: Scheduled Tasks
description: Learn how to create and manage scheduled tasks so agents can run clear instructions at specific times.
keywords: [scheduled task, scheduling, automation, timed reminder, periodic task, templates, missed fire]
---

# Scheduled Tasks

Scheduled tasks run a clear instruction or a registered script later or on a repeating schedule. They are useful for reminders, periodic summaries, recurring checks, automated reports, and other repeatable work that should run independently in the background.

Scheduled tasks are different from heartbeat monitoring and short waits:

| Capability | Best For | Execution Model |
|------------|----------|-----------------|
| Scheduled task | Run a prompt or script at a time | Independent agent run or direct script execution |
| Heartbeat monitoring | Inspect whether something needs attention | OK stays quiet; Alert notifies |
| Sleep | Wait briefly and continue the current task chain | Continues in the current conversation |

Use scheduled tasks for "generate a report every day at 9 AM" or "check email every 30 minutes." Use [Heartbeat Monitoring](./01-heartbeat.md) for lightweight checks of existing state that do not need additional tools. Use `Sleep` when the agent should wait a few seconds and continue the same task.

:::info Current context is not carried forward
The create action of `ManageSchedule` registers an asynchronous schedule. A promise alone is not creation: check the creation receipt, schedule ID, rule, and next trigger time. A query opens an independent agent run and should not depend on temporary context in the current conversation. A script action does not start an LLM.
:::

## Creation Methods

### Create Through Conversation

The most natural way is to tell the agent what to do and when:

```text
You: Give me a daily briefing of today's todos and schedule every morning at 8 AM.

Agent: I will create a daily briefing schedule:
       Name: Daily briefing
       Time: Every day at 08:00
       Action: Send a prompt to this agent
       Prompt: Summarize today's todos, schedule, and priorities.

You: Confirm.

Agent: The schedule has been created. It will run automatically at the scheduled time.
```

You do not need to memorize Cron or Duration syntax. The agent recognizes time-related intent in natural language and calls the create action of `ManageSchedule`. Creating, editing, or triggering a schedule follows the current approval rules.

Common trigger phrases include:

- "Remind me", "in X minutes", "every day", "every week", "every month"
- "Alarm", "countdown", "regularly", "schedule"
- Specific dates, exact times, or Cron-like periods

:::info Conversation is mainly for creation
You can change an existing task directly: select it in the Automation panel, click **Edit**, review the target and changes, and save. You can also ask the agent to list schedules, confirm the schedule ID, and use the ManageSchedule update action. Ordinary edits do not implicitly pause, resume, or expand the original authorization. Resource-bound or other restricted schedules may expose only some editable fields.
:::

### Create From The Automation Panel

Open the **Automation** panel from Explorer or an agent detail view, then click **Create**:

1. Choose the **target agent**, which will run the task at trigger time.
2. Enter a **schedule name** and optional **description**.
3. Choose a **trigger type**: interval, Cron expression, exact time, or delay.
4. Fill the trigger value, such as `PT1H`, `0 9 * * 1-5`, or `2026-05-04T15:00:00+08:00`.
5. For Cron, optionally set a **timezone**, such as `Asia/Shanghai`; for an exact time, use an ISO timestamp with its offset.
6. Choose a prompt action or **Run script**. Enter the full prompt, or select an existing bundle or register a local entry file and dependencies.
7. Set **result reporting** and tags as needed, then confirm and save.

The form is useful when you need precise Cron, timezone, action, or result-reporting control. Configure heartbeat monitoring from [Heartbeat Monitoring](./01-heartbeat.md) instead.

### Create From Templates

The Automation panel includes a **Templates** entry. A template pre-fills the name, description, and a common Cron expression. You choose the target agent, review the prompt, and confirm.

| Category | Description | Example Templates |
|----------|-------------|-------------------|
| Code quality | Automated code review and defect detection | Commit defect scan |
| Release | Release workflow automation | Weekly release notes, pre-tag check |
| Reports | Recurring work summaries | Standup Git summary, weekly update, PR team summary, skill suggestions |
| CI / testing | Continuous integration and test monitoring | CI failure summary, coverage gaps, CI root-cause grouping |
| Performance | Performance metric tracking | Performance regression detection |
| Dependencies | Dependency version and security maintenance | Dependency drift, dependency security upgrades |
| Documentation | Documentation maintenance | Documentation auto-update |
| Project management | Task and issue operations | Issue triage |
| Creative experiments | Creative or experimental automation | Classic mini-game |

Some templates do not include a default Cron expression because they are better suited to one-shot or on-demand work. Add the trigger rule in the creation form when using them.

![Template browser](./img/schedule-templates.png)

## Trigger Types

The regular creation paths expose four time rules:

| Type | Use Case | Example |
|------|----------|---------|
| `at` | Trigger once at an exact time | `2026-05-04T15:00:00+08:00` |
| `delay` | Trigger once after a delay | `PT30M`, `30m` |
| `interval` | Repeat at a fixed interval | `PT1H`, `1h30m` |
| `cron` | Trigger on a calendar schedule | `0 9 * * 1-5` |

### Time Formats

- `at` uses an ISO 8601 date-time. Prefer including a timezone offset, such as `2026-05-04T15:00:00+08:00`.
- `delay` and `interval` accept ISO 8601 durations, such as `PT30M`, `PT1H`, and `P1D`, plus short forms such as `30s`, `5m`, `1h30m`, and `2d`.
- `cron` supports the common 5-field format: minute, hour, day, month, weekday. For example, `0 9 * * 1-5` means 9 AM on weekdays.

:::tip Selection advice
Use `at` or `delay` for one-shot tasks. Use `interval` for fixed spacing. Use `cron` for a fixed time of day, week, or month. If you are unsure, describe the schedule in natural language and let the agent choose the rule.
:::

### Advanced File/API Definitions

The AgentFS schedule definition can also represent advanced fields such as `starts_at`, `expires_at`, `max_fires`, `no_overlap`, and advanced recurrence rules through `rrule`. These are mainly for file-level or API-level configuration. Normal chat creation and the creation form should use the four trigger types above.

## Action

A normal scheduled task can run a prompt or a registered script.

| Action Type | Current Use | Notes |
|-------------|-------------|-------|
| `query` | Agent work | Opens an independent agent run to understand the prompt, use tools, or generate reports |
| `script` | Direct script execution | Runs a registered Node.js or Python bundle without starting an LLM or fabricating an agent run |
| `heartbeat` | Low-level compatibility or specialized path | The schedule schema still keeps this action type; the recommended path is to manage heartbeat through heartbeat settings and `HEARTBEAT.md`, not to treat a normal scheduled task as a heartbeat substitute |

For a script, choose an immutable registered bundle, runtime, and authorized working directory, or register the local entry file and dependencies. Select **Freeze and review script** before saving. Registration does not execute the script; changing source files, runtime, or working directory requires registration and review again. Scripts run with current host permissions, without an operating-system sandbox. Review the actual code, data scope, arguments, timeout, and authorized working directory. Enable structured JSON results for change-based reporting; if disabled, settlement is based on exit code only.

Write enough context into a query prompt:

```text
Summarize GitHub notifications, important mail, and calendar conflicts added before 08:00 today.
If there is nothing that needs my action, return a short conclusion.
```

Scheduled tasks are best for independent work. When the work depends on temporary state in the current conversation, keep it in the current conversation or use `Sleep` for a short wait. A creation receipt only proves registration. Check execution history for the actual trigger and this run’s success, failure, or skip. ManageSchedule latest_result reads the most recent submitted script receipt, including quiet runs; no receipt does not prove execution.

## Typical Scenarios

### Daily Briefing

```text
Summarize today's schedule and todos every morning at 8 AM.
```

At the scheduled time, the agent can inspect calendar events, organize todos, review important email, and generate a structured briefing.

### Recurring Checks And Summaries

```text
Check GitHub notifications and email every 30 minutes, then summarize new items that need my attention.
```

A schedule fires according to its rule; individual runs may fail. Use a query or suitable script for checks involving email, websites, or other tools, and configure result-reporting conditions rather than relying on a prompt promise to stay quiet.

### Delayed Reminder

```text
Remind me to join the meeting in 30 minutes.
```

This creates a one-shot `delay` task. After it fires, the task completes and does not repeat.

### Weekly Report

```text
Every Friday at 5 PM, remind me to write the weekly report and summarize this week's work.
```

The agent can review the week's conversations, tasks, pull requests, and decisions, then produce editable report material.

### Pre-Release Check

```text
Every Friday at 16:00, check the release branch tests, release notes, and migrations, then list blockers.
```

This is a good fit for Cron because it aligns to a fixed work rhythm. Put the review scope and output format directly in the prompt.

## Automation Panel

All scheduled tasks are managed in the **Automation** panel.

![Automation panel](./img/schedule-manager.png)

### Layout

- The header shows automation status, active count, paused count, and **Create** and **Templates** entries.
- The left list shows status dot, task name, schedule ID, agent, schedule rule, and next trigger time.
- The right detail panel shows configuration, trigger target, run statistics, execution history, tags, and associated agent.
- On narrow layouts, the detail area collapses and opens after you select a task.

### Filtering And Sorting

The panel provides status filters:

| Filter | Description |
|--------|-------------|
| All | Show every schedule |
| Active | Show tasks that are currently scheduling |
| Paused | Show tasks whose configuration is kept but will not fire |
| Completed | Show one-shot tasks that ended or tasks that reached max fire count |

The list is sorted by next trigger time in ascending order. Tasks with a next trigger time appear first, and sooner tasks appear higher.

## Task Details

Click a task in the list to view its full details:

| Area | Contents |
|------|----------|
| Basic info | Agent avatar, task name, current status, enable/pause toggle, schedule ID |
| Description | Purpose text entered when the task was created |
| Schedule config | Trigger type, readable rule, raw Cron or Interval value, timezone, missed-fire policy |
| Trigger target | Action type, prompt or script details, and configured result-reporting conditions |
| Run stats | Next trigger, last trigger, total run count, missed count |
| Execution history | Recent fire records with pagination |
| Tags | Labels for grouping |
| Associated agent | Agent that will actually run the task |

![Task detail](./img/schedule-detail.png)

## Managing Tasks

### Pause And Resume

Pause a task when you want it to stop firing without deleting its configuration or history.

| Action | Description |
|--------|-------------|
| Pause | Stop future scheduling while keeping the task file |
| Resume | Continue scheduling with the same rule |

Only `active` and `paused` tasks can be toggled directly.

### Trigger Now

Click **Trigger Now** to run the current task once without waiting for the next scheduled time. Manual triggers do not change the schedule rule, and the run is still written to execution history.

If a task is already running, Trigger Now may show a conflict:

1. Inspect the existing run to check whether it is still working.
2. If you need another run, explicitly choose to trigger anyway. Both runs execute concurrently and may duplicate writes, messages, or submissions.

Pausing a schedule stops future triggers. To stop an existing run, inspect and stop that run separately.

### Delete

Delete tasks you no longer need. The detail panel uses two-step confirmation: click delete once to enter confirmation state, then click again within 5 seconds to delete. Deleting removes the corresponding `schedules/*.json` file.

## Lifecycle

Schedule definitions contain `enabled` and `status`. Common statuses are:

| Status | Description |
|--------|-------------|
| `pending` | Created but not yet inside its active window |
| `active` | Scheduling normally |
| `paused` | Paused and will not fire |
| `completed` | One-shot task ended or max fire count reached |
| `cancelled` | Cancelled or deleted |

Finer lifecycle control is available through files or the API:

| Control | Description |
|---------|-------------|
| `starts_at` | Do not fire before this time even if the rule matches |
| `expires_at` | Stop automatically after this time |
| `max_fires` | Complete automatically after this many fires |
| `no_overlap` | Skip a fire if the previous execution is still running |

## Timezones

Cron supports IANA timezones, such as `Asia/Shanghai` or `America/New_York`, and uses local wall-clock time. The regular form uses the offset in the ISO timestamp for an exact-time trigger, not a separate timezone field.

If no timezone is set, DesireCore uses the operating system timezone. For cross-timezone work, write the timezone explicitly in the prompt or form so "9 AM" is not interpreted differently on another machine.

## Missed Fires

When the app is closed, the computer sleeps, or the scheduler is not running, expected trigger times can be missed. On startup, the scheduler detects missed `interval` tasks and uses `missed_fire_policy` to decide whether to compensate.

| Policy | Description | Best For |
|--------|-------------|----------|
| `skip` | Ignore missed fires and wait for the next one | Checks or reminders that only care about the latest state |
| `fire_once` | Run one compensation for the most recent missed fire | Daily reports or syncs that should not be fully missed |
| `fire_all` | Queue compensation runs for missed fires, with safety limits | Tasks where each fire represents a separate work item |

Compensation runs are written to execution history so you can distinguish them from normal triggers. `fire_once` is rate-limited during startup, and `fire_all` limits both the number of compensation tasks per schedule and how many agents can compensate concurrently.

Set `missed_fire_policy` explicitly when the missed-fire behavior matters. If it is not set, the scheduler uses its default handling.

## Execution Records

Each trigger writes a history record. Records usually include:

- Scheduled time and actual fired time
- Whether it was a missed-fire compensation, and which policy applied
- Result: success, failure, or skipped
- Error reason
- Duration
- Fire count

Execution history is paginated in task details. The API returns 20 records by default and at most 100 per page; the UI displays 5 records per page for compact browsing in the detail panel.

![Execution history](./img/schedule-history.png)

If execution fails, DesireCore records the error. A periodic schedule keeps its configuration after a single failure; transient errors enter backoff, while persistent or unrecoverable failures may pause the schedule to avoid repeated failures.

## Scheduling And Notifications

Treat **running the task, the owning agent processing its result, and extra user delivery** as separate steps:

1. When due, a query opens an independent agent run, while a script directly runs its registered bundle.
2. The execution result is recorded. If result reporting is configured, choose events such as completed, failed, changed, attention, or recovered.
3. The owning agent has three processing modes: inbox only (no immediate processing run), background processing (independently process the result), or report in a conversation (process the result in a selected existing conversation). The third mode handles the result; it does not move the original scheduled execution into the foreground. A busy conversation queues the result durably without interrupting a human turn. An unavailable target holds the result for that target, rather than rerouting it to another chat or background. Switching windows does not change the binding.
4. Extra user delivery conditions and channel (notification or message) are configured separately. Selecting no events for a channel disables reporting in that channel; authorized foreground reporting and replies still appear in the selected chat even if extra user delivery is disabled.

A query without explicit result reporting retains its legacy delivery. A new script defaults to background processing by its owning agent on failure or attention, with no extra user delivery. For change detection, select specific structured result fields such as `/data/status`. The first successful result establishes a baseline by default, not a change; failures do not overwrite the successful baseline.

For example, sample a status every 30 minutes and notify the user only if it changes: enable structured result comparison, select the relevant field, and choose Changed under extra user delivery; also select Failed if needed. Set the owning agent’s conditions and processing mode separately if it should handle results. Check execution records: no notification proves neither absence of execution nor success.

## File Location

Each schedule is stored as a JSON file in the agent repository:

```text
~/.desirecore/agents/<agent_id>/schedules/<schedule_id>.json
```

These files are part of AgentFS. You can inspect them in the file explorer, and their changes are tracked through the agent's Git history. After editing a file directly, reload that agent's schedule configuration.
