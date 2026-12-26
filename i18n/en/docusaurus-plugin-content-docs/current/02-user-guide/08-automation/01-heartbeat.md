---
title: Heartbeat Monitoring
description: Learn how agents periodically assess supplied context and system events and report when attention is needed.
keywords: [heartbeat, inspection, proactive monitoring, notification, data source, mute strategy, HEARTBEAT.md]
---

# Heartbeat Monitoring

Heartbeat lets an agent periodically assess its checklist and the context already supplied to that run, including recent system events. It is a lightweight real model run, not a general-purpose background tool execution.

**Heartbeat is not external data polling.** In released v10.0.228, a heartbeat turn exposes only the result-reporting tool `HeartbeatRespond`. It cannot actively retrieve mail, GitHub, calendar or MCP data, run commands, or read and write files. Use scheduled tasks when you need to fetch external data, execute scripts, or generate reports. Silence does not prove an external source was checked or unchanged.

Heartbeat is not a normal scheduled-task action. It is managed by an independent heartbeat scheduler, does not write `schedules/*.json`, and does not require you to create a recurring scheduled task. You enable, pause, configure, and inspect it from the agent details page.

## What Heartbeat Reads

The core configuration lives in the agent repository:

```text
~/.desirecore/agents/<agent_id>/heartbeat/HEARTBEAT.md
```

This file is the inspection checklist. It should describe:

- which supplied context or system events to assess
- what evidence should prompt attention, and how to report missing information
- which changes should remain OK
- which changes should produce an Alert
- what summary, details, and suggestions should be included

If an agent does not have `HEARTBEAT.md`, DesireCore creates an empty template. If the file is empty or only comments, the heartbeat run is skipped instead of calling the model, and that empty check is not counted as a real inspection.

## Execution Flow

Each heartbeat run:

1. **Loads configuration** from user heartbeat preferences over the system defaults, plus the checklist in `heartbeat/HEARTBEAT.md`.
2. **Checks suppression** such as focus mode and quiet hours, and whether active user queries require skipping.
3. **Builds context** from the checklist, preferences, and recent system events.
4. **Runs the lightweight model query**, with only HeartbeatRespond available; it does not fetch additional data.
5. **Parses the result**, preferring the structured HeartbeatRespond outcome and notify/summary fields, with a text fallback.
6. **Writes a receipt** and decides whether to notify.

If another ordinary user query is actively running, background heartbeat skips that run to avoid competing with the live conversation. It returns consumed system events to the queue and may not write a receipt for that run. Manual triggering bypasses focus/quiet suppression, active-query skipping and automatic deduplication, but still requires an enabled heartbeat, real checklist content, due tasks where configured, and an available model. It does not expand the tools available.

## Two Result Types

Heartbeat uses the `HeartbeatRespond` structure: outcome (no_change, progress, done, blocked, needs_attention), notify, and summary. Outcome is a model classification, not external verification. Notify chiefly controls whether to attempt delivery, subject to suppression, deduplication and delivery state. Optional result fields such as a file path or suggested next check time do not prove a file was generated or the scheduling rule changed. A normal conversation calling HeartbeatRespond is not a real background heartbeat receipt.

| Result | Behavior | Description |
|--------|----------|-------------|
| **OK** | Silent receipt when completed | The model reports nothing in the supplied information needs an alert |
| **Alert** | Conversation-stream card | Something changed, failed, looks risky, or needs review |

Alert covers both "review this" and "a follow-up action may be needed." Move follow-up data retrieval, mail, commands, or file editing into a normal conversation or scheduled task under the actual permissions and approval mode. The heartbeat itself has no such tools.

Check the Heartbeat History for completed quiet receipts. Silence alone does not prove a run completed, or that external systems are normal.

When eligible for delivery, Alert appears as a heartbeat notification card. It usually includes:

- a summary of information supplied to the run and relevant evidence
- the agent's conclusion
- suggested next steps
- a **Snooze** menu, commonly 15 minutes, 1 hour, or 3 hours

The Alert card is only the notification surface; it does not execute follow-up actions or independently establish that an outside source was checked.

## Configuring Heartbeat

Open the heartbeat settings from the agent details page.

**Historical UI example (for locating settings only):** The enabled switch shown here is not the default. The Chinese label in this old screenshot means “Periodically check external data sources for changes”; the same wording may still appear in released v10.0.228, but it does not mean heartbeat can invoke external tools. Follow the capability boundary described above.

![Heartbeat settings panel](./img/heartbeat-settings.png)

### Basic Settings

| Setting | Description |
|---------|-------------|
| **Enable heartbeat** | Turns heartbeat scheduling on or off for the agent |
| **Interval** | Common intervals include 15 minutes, 30 minutes, and 1 hour |
| **Edit checklist** | Opens `HEARTBEAT.md` in AgentFS so you can define the inspection work |

Explicit user-level `heartbeat.json` preferences override system defaults; `HEARTBEAT.md` defines the checklist separately. Heartbeat is opt-in: it is off by default, and DesireCore does not automatically enable a default agent if none are enabled. The system default interval of 30 minutes is not authorization to run. The usual interval options are in the settings panel.

### Quiet Hours

Quiet hours have a start and end time, commonly `23:00` to `08:00`. They support crossing midnight and respect the configured timezone.

Quiet hours are hard suppression: the heartbeat run skips the model call and writes a suppressed receipt. The first heartbeat after quiet hours receives extra context suggesting a combined report based on information supplied to that run; it cannot guarantee recovery of external data that was not collected.

### Notification Control

| Control | Behavior |
|---------|----------|
| **Repeated content** | Automatic duplicate-report suppression within a 24-hour window |
| **Focus mode** | Hard suppression; records only and skips the model call |
| **Snooze** | Defers a notification; do not infer whether a heartbeat executed from this alone |
| **Busy signal** | Delivery may be affected; an active ordinary user query can cause the scheduled heartbeat to skip |

Focus mode and quiet hours skip the model call and write a suppressed receipt. An active user query can cause an early skip without a receipt. Notification control is distinct from actual execution.

## Viewing Results

When heartbeat is enabled, the agent details page shows a status card and history card.

### Status Card

The status card shows:

- active, snoozed, focus mode, quiet hours, or another suppression state
- last check time
- next check time from the heartbeat scheduler
- today's check count
- OK and Alert counts for the day
- a setup hint when `HEARTBEAT.md` has no real checklist

This historical status-card example illustrates the layout only; the times, counts, and status are not evidence of a current heartbeat check or external polling.

![Heartbeat status card](./img/heartbeat-status-card.png)

### History

History shows recent receipts. It displays 5 rows by default and can load up to 50. You can filter by All, OK, or Alert.

Each receipt usually includes:

- execution time
- result level
- conclusion summary
- available conclusion and summary, not a claim that outside sources were inspected
- suppression state and reason
- failure reason, if any

Hard-suppressed runs write a receipt with `suppressed: true`, the reason, and the timestamp. Early skips due to active user queries may have no receipt for that run. Empty checklist, suppressed, failed, and completed are different states. File paths in existing receipts can appear as openable entries, but do not prove that a file exists or was generated by heartbeat.

## Data Sources And Checklist Content

Heartbeat evaluates information supplied to the current run, not data obtained from additional tools or MCP services. A checklist cannot authorize new tools.

Example checklist:

```md
# Heartbeat checklist

## Scope
- Assess recent system-event summaries already supplied to this run
- Flag clearly evidenced items needing a human decision
- Do not infer that outside systems are unchanged if relevant data is missing

## Decision rules
- Stay quiet if the supplied information needs no attention
- Report items needing review and the actual supporting evidence
- If external retrieval is needed, explain that it is unverified and suggest a scheduled task
```

A tasks block can set different intervals for assessments in `HEARTBEAT.md`; those intervals only select due items during a heartbeat and do not authorize more tools or guarantee independent execution times. If an item needs live external data, use a scheduled task with the required capabilities and authorization, and verify its actual execution receipt. If heartbeat itself is not working, check whether it is enabled, has a substantive checklist, was suppressed or skipped, and has an available model.

## Muting, Deduplication, And Recovery

Heartbeat is designed to be restrained:

- quiet hours and focus mode skip model checks and write suppressed receipts
- notification snoozing is distinct from a completed model check
- an active ordinary user query can skip the entire background heartbeat
- 24-hour deduplication suppresses repeated Alerts with the same content
- after restart, the scheduler restores the last heartbeat time from receipts
- if no agent has heartbeat explicitly enabled, DesireCore does not start a default heartbeat

## Transient Errors

The model call can fail because of rate limits, timeouts, configuration or service availability. Check Heartbeat History for the actual failure reason. One failure does not remove the recurring configuration. Result-delivery retries and queued concurrent wake requests are different from repeating the model inspection; do not assume a fixed number of model retries or retry intervals.

## Heartbeat vs. Scheduled Tasks

| Capability | Best For | Output |
|------------|----------|--------|
| Heartbeat | Assess supplied information for matters needing attention | Actual receipt and conditional alert |
| Scheduled Task | Running a prompt or registered script at a specific time, with authorized data access | Task result in history, conversation, or notification |
| Sleep | Waiting briefly and continuing the same task chain | Continues in the current conversation |

Use heartbeat to periodically review system events already supplied to it. Use [Scheduled Tasks](./03-scheduled-tasks.md) to actually check mail, GitHub, or other external data every 30 minutes, or generate a daily report at 9 AM. Verify authorization and the execution receipt, then configure result reporting. Use `Sleep` when the agent only needs to wait a few seconds before continuing current work.
