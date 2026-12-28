---
title: Notification Center
description: Learn about the location, notification types, and management operations of the DesireCore Notification Center.
keywords: [notification center, notifications, unread, message alerts, NotificationCenter]
---

# Notification Center

Open the Notification Center to see whether an agent has sent a message, find items that need your attention, or revisit completed notifications. The interface described here is based on v10.0.228.

## Entry Location

Click the **bell icon** at the bottom of the left navigation rail to open a panel beside the bell.

- The badge counts unread notifications and pending team invitations. A dot appears when the count exceeds its display limit.
- Unread means you have not viewed a notification; it does not necessarily mean an operation awaits approval.

## Panel Layout

The panel is positioned near the left navigation bell and adapts to the available window space. It is not a fixed-width drawer sliding in from the right.

| Area | Purpose |
|---|---|
| All / Needs action / Unread | Filter by handling status |
| More actions | Select notifications, mark all as read, or clear records |
| Notification list and team invitations | View titles, categories and statuses; scroll to load more available records |
| Notification detail | Read the content, then open the related source or handle the item using the available actions |

<details>
<summary>Older interface illustration (historical reference only)</summary>

The Messages, System and Tasks tabs and Clear action in the old illustration are not the current notification panel controls. Use the status filters and record-clearing rules described above.

![The notification center shows bulk actions, category tabs, and a list with dots beside unread items.](/img/user-guide/interface/notifications-en.svg)

</details>

## Notification Types

Ordinary notifications have the following categories. Team invitations can also be viewed and handled in the current panel.

| Category | Description | Example |
|------|------|------|
| **Messages** | Conversation messages from agents | Legal Assistant sent you a contract review result |
| **System** | System-level notifications | Version update or connection status |
| **Tasks** | Task execution notifications | Data analysis report generation completed |
| **Approvals** | Operation requests requiring a decision | A request to confirm before sending an email |

For an approval notification, Approve and Reject appear in its detail only while the request is pending, has not expired, has a verified source, and permits a decision outside the conversation. Otherwise, follow the prompt to the source conversation. A legacy notification without a verified source cannot be approved directly in the Notification Center either.

Approved means the relevant decision was recorded, not that the operation ran or succeeded. Check its execution result or related conversation. Rejected, timed out and interrupted are also distinct from execution success.

In v10.0.233, separate approval requests in the same conversation are registered individually rather than combined into one. In addition to bell notifications, you can review pending items individually through the chat’s pending-items entry or the task overview. Handle an item directly if that action is available; if direct handling is unavailable and a source link is offered, return to its original conversation. If pending items could not be loaded or the list may be incomplete, retry or check the source conversation instead of assuming there are no outstanding approvals just because no notification appeared.

## Notification Management

### Viewing Notifications

1. Click a notification in the list to open its detail first. After an unread detail loads successfully, the system attempts to mark it as read; retry if the operation fails.
2. If the detail offers **Open related content** or **Open conversation to decide**, use that action to locate the source. The conversation may have been deleted, the connection may have changed, or the source may no longer be available. An unavailable source does not establish that an operation completed.
3. Unread and needs-action are independent states. The normal list displays the relevant labels. Viewing a notification does not make an approval decision for you.

### Batch Operations

Open **More actions**:

- **Select notifications**: Select the desired notifications, or use Select loaded notifications, then click **Mark as read**. Selecting does not open notifications or decide approvals.
- **Mark All Read**: Attempts to mark unread items in the currently known notification records as read. After success, the temporary Undo action can restore the read status of the items actually changed by this operation.
- **Clear records**: After confirmation, clears ordinary notifications that no longer need action and retains pending items and team invitations. This clears notification records; it does not cancel tasks or approvals, delete conversations, or retract results. If the connected Agent Service does not support the operation, the panel prompts you to update it. Follow the prompt if the result fails or is not confirmed.

### Category Filtering

The top filter buttons operate on notification status rather than grouping messages, system notices and tasks by category.

- **All**: View currently available notifications.
- **Needs action**: Focus on items still requiring attention, including pending team invitations.
- **Unread**: View unread notifications.

Scroll down or click **Load more** if older records are available. Selecting loaded notifications does not select all historical records that have not yet loaded.

## Closing the Notification Panel

- Click the Close button, the bell, or an area outside the panel.
- **Esc** first exits the clear-confirmation, detail or selection state before closing the panel.
- Opening available related content can close the panel when navigation to its source succeeds.

## Time Display

Dates in the list follow the interface language. Notification details also use relative time.

| Time Range | Detail Display Format |
|---------|---------|
| Less than 1 minute | Just now |
| 1-59 minutes | X minutes ago |
| 1-23 hours | X hours ago |
| 1-29 days | X days ago |
| 30+ days | Date in the interface language |

:::info Notification records and connections
Notification records load according to the current identity and the connected Agent Service's actual storage scope. Changing connections, clearing records or a load failure may affect what is visible. Do not treat the Notification Center as an indefinitely complete execution history. To confirm a task or approval outcome, check its source and actual receipt.
:::
