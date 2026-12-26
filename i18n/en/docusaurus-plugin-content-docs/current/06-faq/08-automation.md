---
title: Automation Issues
description: Resolve common issues with scheduled tasks, heartbeat monitoring, and automation in DesireCore
keywords: [schedule, heartbeat, timed tasks, automation, cron, periodic]
---

# Automation Issues

This page describes the official v10.0.228 release. Successful registration, triggering, actual execution, and result delivery are different states. First identify where a task stopped.

## What's the difference between Schedule and Heartbeat?

| Comparison | Schedule | Heartbeat |
|--------|-----------------|-------------------|
| Trigger | Specific time, delay, fixed interval, or Cron | The agent's independent heartbeat scheduler wakes it according to settings |
| Purpose | Execute a prompt when due, or run a registered script directly | Decide whether information already available in this turn merits an alert |
| Context | A normal query runs independently without automatically continuing the current chat; agent context and relevant memory can be assembled according to configuration. A script does not start a model | Uses a lightweight heartbeat-specific context with only the `HeartbeatRespond` result tool |
| Typical use | Timed reminders, daily reports, actively checking email or build status | Decide whether a supplied failure event or existing status needs attention |
| Management | Automation panel or `ManageSchedule` | Heartbeat settings and checklist in agent details |

To actually query email, websites, or MCP, read or write files, or run commands, use a [scheduled task](../02-user-guide/08-automation/03-scheduled-tasks.md) with the required permission or a normal conversation. In this release, a heartbeat can report only information already available. It cannot independently perform those operations, and silence does not establish that external status is normal. See [Heartbeat Monitoring](../02-user-guide/08-automation/01-heartbeat.md).

## Why didn't my scheduled task trigger?

1. **Confirm registration**: In the Automation panel, check the target agent, schedule ID, enabled state, and next trigger time. The current agent can also use list or get in `ManageSchedule`; list hides completed, failed, and cancelled schedules by default. Include terminal records explicitly when needed (`include_terminal=true`). A verbal promise is not a created schedule.
2. **Check the timing rule**: Use an offset-aware ISO time for `at`, for example, `2027-01-05T09:00:00+08:00`. Use a duration for `interval` and `delay`; specify the time zone separately for a local-time Cron, such as `Asia/Shanghai`.
3. **Check the actual Agent Service**: Closing a desktop window does not necessarily stop an independently deployed service. When the service is not running, the computer is asleep, or the network is unavailable, do not assume an occurrence will execute or notify you on time.
4. **Check runtime conditions**: Pausing, expiration, overlap protection, unavailable capabilities, changed authorization, or failure backoff can prevent a scheduled run. Check actual state, history, and errors rather than creating duplicate schedules just because no notification arrived.

Missed occurrences do not all run automatically. Fixed-interval schedules use their `missed_fire_policy` on service restart (default `skip`); `fire_once` compensates at most the latest missed occurrence, while `fire_all` queues compensation with limits. Other trigger types do not use this compensation policy. For example, an eligible `at` task that has not yet fired may trigger immediately when its timer resumes. Check actual history before manually triggering another run to avoid duplicate sends or writes.

## How do I view schedule execution history?

1. Open the **Automation** panel, select the target task, and inspect its next trigger time, runtime statistics, and **Execution History** in details.
2. Locate the scheduled and actual trigger times. Check the result, duration, and error. A record's existence does not prove a completed execution; reconcile unsettled records against the actual run or execution receipt.
3. An independent query may produce conversation content or messages. A script runs its registered package directly without a model conversation. Eligible script tasks support `ManageSchedule(action="latest_result")` to read the latest committed receipt, including silent runs. An empty result means there is no readable receipt.

Result reporting is separate from task execution. No message or notification may mean no execution, failure, silence, unmatched reporting conditions, or unconfirmed delivery. Check the corresponding execution evidence rather than relying only on chat messages. See [Notification Management](../02-user-guide/08-automation/02-notifications.md).

## Heartbeat notifications are too frequent — how do I adjust?

1. Increase the heartbeat interval as appropriate in the agent's heartbeat settings.
2. Configure quiet hours, focus mode, snooze, and cooldown. Quiet hours and focus mode may skip a model run, and repeated alerts can be deduplicated.
3. Clarify what warrants an alert in the heartbeat checklist. When the information already available does not warrant attention, use `notify=false` in `HeartbeatRespond`. Do not ask a heartbeat to pretend it checked external information it cannot actively access.

:::tip
In heartbeat history, distinguish completed silent receipts, suppression, skips, failures, and alert delivery. No notification does not establish a successful heartbeat run.
:::

## Should I use Sleep or Schedule?

| Scenario | Choice | Reason |
|------|------|------|
| Wait 5 seconds then check build status | Sleep | Wait within the same task and then actively check |
| Remind me to join a meeting in 3 minutes | Schedule | Register an independent task that runs when due |
| Briefly poll waiting for a download to complete | Sleep | Continue checking within the same task chain |
| Generate a report every day at 9 AM | Schedule (cron) | Periodic independent task |

`Sleep` is simply an interruptible wait in the current run. Each actual wait is between 0.1 and 300 seconds; it does not check download or build status itself. For independent, delayed, or recurring work, register a Schedule, then verify the creation receipt and result. A normal query does not automatically continue the current chat, but that does not mean the agent has no available memory or context.

## How do I create a periodic scheduled task?

Describe the time and task so the agent actually calls the create action of `ManageSchedule`, or create the task in the Automation panel.

| Type | Description | Example |
|------|------|------|
| `delay` | Execute once after a delay | ISO Duration: `PT30M` (30 minutes later) |
| `at` | Execute once at a specific time | `2027-01-05T09:00:00+08:00` |
| `interval` | Repeat at a fixed interval | `PT1H` (every hour) |
| `cron` | Repeat on a calendar schedule | `0 9 * * 1-5` (weekdays at 9 AM) |

For example, "Summarize the weekly report every Monday at 9 AM Beijing time; alert me only when I need to act." Specify the target agent, full prompt, time zone `Asia/Shanghai`, Cron `0 9 * * 1`, and appropriate result-reporting events and channels. For a script, review and register the actual package, runtime, and working directory first. Scripts execute with host permissions and no OS sandbox. Verify the schedule ID, rule, and next trigger time after creation. A verbal promise or successful registration does not establish actual execution.

## How do I troubleshoot failed schedule executions?

1. Use execution history and the corresponding run receipt to identify the failure stage: not triggered, execution failed, interrupted, or result committed but not successfully reported.
2. Check prompt scope, input sources, and completion conditions. A normal query does not automatically continue a previous chat; relevant memory may be loaded, but do not depend on temporary input from that chat still being available.
3. Check the model, network, files, script, or API available when triggered. If a specific artifact must be produced, state the artifact and completion criteria. A model finishing normally does not establish that declared criteria were met.
4. Check current authorization and the trusted permission ceiling fixed at creation; a schedule cannot automatically acquire additional permissions. Do not rely on someone answering or approving a request while the task is unattended. Resolve further authorization through the applicable control.
5. After fixing the problem, check whether the original run is still active, its recorded result, and possible external effects. Pausing stops future triggers; stop an active run separately if necessary. Trigger another run only after checking that side effects will not be duplicated.

:::warning
Do not treat a success alert, green status, or the model's verbal conclusion alone as proof that work completed. For important tasks, check the actual terminal receipt, artifact, or external state. Do not blindly repeat work when the result is unconfirmed.
:::
