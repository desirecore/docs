---
title: Notification Management
description: Learn about DesireCore's notification center, desktop notifications, approval notifications, and notification settings.
keywords: [notification, alert, notification center, desktop notification, approval notification]
---

# Notification Management

If you only want to be interrupted when something matters, separate three questions: did the agent finish the work, was the result recorded in a notification or conversation, and did your device display an alert? These are different states. This page describes the official v10.0.228 release.

## Notification Sources

| Source | Description | Common Presentation |
|--------|-------------|---------------------|
| **Agent Messages** | Messages sent to you by agents | Conversation message and unread badge |
| **Heartbeat Alert** | Available information suggests something needs attention | Alert card when delivery conditions are met |
| **Scheduled Task Result** | A scheduled task completed or failed | Execution history; notification or message based on reporting conditions and channels |
| **Approval Request** | An operation requires confirmation under the applicable approval rules | In-session approval card; additional notification or alert when eligible |
| **System Error** | Service, tool, or connector failure | Applicable system notification or Activity record |

A completed silent heartbeat receipt is available in heartbeat history without a push alert. Alerts are also subject to suppression, deduplication, and delivery conditions. Receiving no alert does not prove the heartbeat ran successfully or that external data was checked.

A conversation's new message and a message record in the notification center are different states. Open the source conversation to read the content; seeing a short device alert does not mean the full message was read.

System notifications can report certain background failures, connection problems, or configured scheduled-task results. Not every error produces a notification; check the relevant run record when needed.

For a scheduled task, first check execution history, then the conditions and channels under result reporting. Extra user delivery can use a notification or message. A channel record is produced only when a selected event matches and its delivery succeeds. The owning agent's handling policy is configured separately. A query without result reporting retains its existing delivery behavior; a consecutive-failure alert may also create a separate task notification.

See [Heartbeat Monitoring](./01-heartbeat.md) for reminders based on the information already available, and [Scheduled Tasks](./03-scheduled-tasks.md) for conditional queries and reporting.

## Notification Center

Open the **bell icon** at the bottom of the left navigation rail. The panel opens beside the bell, with **All / Pending / Unread** status filters. Pending approvals are prioritized, and more history can be loaded. Unread does not mean pending.

Select a notification to open its details first. Use the available source or conversation action when needed; after details load successfully, the client attempts to mark the record as read. An unavailable source does not prove the operation completed. Use **More actions** to select notifications, mark all as read, or clear handled records. Cleaning records removes only handled ordinary notifications, retaining pending items and team invitations. It does not cancel a task or approval or delete execution history.

See [Notification Center](../01-interface/06-notifications.md) for detailed controls and how to close the panel.

**Historical interface image (for reference only):** The category tabs and Clear all option below are not current entry points. Follow the status filters and cleaning rules above.

![Notification center panel](./img/notification-center.png)

Desktop notification records are loaded for the current identity and Agent Service. Each recipient can retain up to 200 visible ordinary notifications. Over capacity, the oldest read records are removed first, followed by the oldest remaining records. Reading, clearing, or eviction does not mean the original task or approval is finished.

The web client uses local notification storage. A desktop local connection may read a local fallback copy or migrate eligible legacy records, but an unconfirmed request does not establish a successful server write. Remote connections do not use old local notification copies. Verify the current source after switching connections.

## Desktop Notifications

For eligible alerts, the app can show a system notification when its window is not focused. A desktop notification usually contains only a name and short summary. Clicking it may return you to the relevant place, but the original source may no longer be available.

Enabling desktop notifications on the web requires browser notification support and permission. If permission is denied, enable it manually in browser settings. System permissions, do-not-disturb settings, and device availability can also affect whether a banner appears.

Enabling notifications, saving a server-side record, showing a device banner, and user reading are different states. When no banner appears, check the notification center, source conversation, or execution history. A switch on one client does not prove delivery to all devices.

## App Badge

The left-rail bell badge includes unread notifications and pending team invitations. A dot appears above the display limit. Check conversation unread counts separately from pending notifications; clearing a badge does not complete a business operation.

## Approval Notifications

Operations that need confirmation usually display approval cards in the corresponding conversation. If you are already viewing that conversation, the client can locate the card directly. For eligible requests from other conversations, an additional notification-center record can be written, followed by a floating or system alert according to settings. See [Tool and Command Approval Modes](../11-security/05-ai-approval.md).

Common approval scenarios include:

- Bash or PowerShell commands
- file writes, edits, or deletion
- sending mail, messages, or external requests
- publishing, importing, or overwriting agent repositories
- workflow human-gate nodes

These are examples. Whether human approval is needed depends on the actual action and current approval rules, not merely its name.

Only requests that are still pending, unexpired, have a known source, and permit decisions outside the conversation offer Approve or Reject in notification details. Otherwise return to the source conversation to inspect the full context. Approval notifications can record pending, approved, rejected, timed out, interrupted, and other states. The client attempts to reconcile them with authoritative receipts. An unconfirmed write or a legacy record with unknown origin does not establish a valid approval. Approved does not mean execution succeeded; timeout or interruption is not the same as a user's rejection.

The approval record's risk field has three values. The following are illustrative risk considerations, not fixed classifications of actions:

| Risk Level | Meaning | Examples |
|------------|---------|----------|
| Low | Relatively small scope | Reading information, marking state |
| Medium | May change state or call an external service | Generating report files, API calls |
| High | May involve irreversible effects or sensitive data | Deleting files, publishing, sending external information |

## Muting And Interruption Control

Control the different alerts separately. You do not need to disable approval to reduce popups:

- Heartbeat quiet hours, snooze, focus mode, cooldown, and 24-hour alert deduplication may suppress alerts. An active query can also cause a heartbeat to be skipped.
- Scheduled tasks independently configure result events, the owning agent's handling method, and extra user delivery channels.
- Desktop and approval notification switches govern additional popups or banners, not the applicable approval rules.

Silent, skipped, undelivered, and failed are different states. Check source records. Disabling alerts does not approve, reject, or cancel an operation.

## Notification Settings

In **Settings** -> **Notifications**, you can configure:

| Setting | Description |
|---------|-------------|
| **Desktop Notifications** | Controls additional system alerts; web use also requires browser permission |
| **Approval Notifications** | Together with Desktop Notifications, controls approval system alerts and floating prompts. Turning it off does not change approval rules; eligible approval records can still appear in the notification center. |

This version has no separate Test Notification button here. Check system and browser permissions, then observe an actual notification from normal work. If no alert appears, check whether a source record was generated, the reporting conditions, and window focus. Do not use unrelated or sensitive messages to test delivery.

## Errors And History

Notifications are for attention, not a complete execution or error log. For tool failures, model errors, connector problems, or background service issues, check the relevant records in [Audit Trail](../11-security/03-audit-trail.md).

| Entry Point | Main Purpose |
|-------------|--------------|
| Notification center | Review available notifications, result alerts, and approval entries; distinguish unread from pending |
| Conversation stream | Continue agent messages, heartbeat alerts, and approval cards |
| Activity log | Debug tool calls, model requests, system events, and error details |
| Scheduled-task or heartbeat history | Check actual runs, success, failure, skips, and silence; do not infer these from banners |
