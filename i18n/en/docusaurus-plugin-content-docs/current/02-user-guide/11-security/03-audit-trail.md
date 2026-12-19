---
title: Audit Trail
description: Use Operations to inspect activity, API audit, and error logs, with the correct filters and execution scope.
keywords: [audit, logs, receipts, operation records, error logs, transparency, traceability]
---

# Audit Trail

Audit records help you review supported operations and their results. The connected instance, record type, filters, and retention affect what is visible. An empty list alone does not prove that an operation never happened.

## Find the Right View

Select **Operations** in the left navigation, then choose a view:

| Entry | Main purpose |
| --- | --- |
| **Activity** | Important actions, token usage, and tool-call records |
| **Diagnostics → Proxy Audit → Model requests** | Targets, status, duration, and usage for model and related managed requests |
| **Diagnostics → Proxy Audit → Session messages** | Conversation events such as opening messages, separately from model requests |
| **Diagnostics → Error Log** | Error level, category, source, Agent, and summary |

API Audit is not a complete network capture of every program or external service. A message appearing in a conversation does not necessarily mean a model was called.

## Inspect Activity and Tool Calls

1. Open **Operations → Activity**.
2. Under **Activity log**, choose **All channels**, or filter by Human direct, Agent, GUI automation, or System.
3. Under **Tool Call Records**, choose All, Success, Warning, or Error.
4. Where a record can be opened, inspect its target, tool, parameter summary, result, and error. Available fields depend on that record.

![Operations Activity showing channel filters, token statistics, and an empty tool-call list](/img/user-guide/security/audit-trail/audit-activity-en.png)

**Approved** does not mean **succeeded**. Check the status, actual output, and error before repeating actions such as sending, paying, or publishing, to avoid duplicates.

## Inspect API Audit

1. Open **Operations → Diagnostics → Proxy Audit** and select **Model requests**.
2. Choose the **7 days** or **30 days** viewing window. Filter by model, Provider, audit source, transport, or call purpose.
3. Click the refresh icon and wait for the list to update. When records exist, inspect status, duration, tokens, and available details.
4. If the list is empty, restore filters to All, widen the viewing window, and refresh.

![Model requests in API Audit, with time and source filters and no model-request records](/img/user-guide/security/audit-trail/audit-requests-en.png)

**Session messages** holds a different record type. An opening message can have a message event without a model request. Request bodies, prompt manifests, and other details depend on the record, body-recording settings, and retained data. A missing body does not prove that a request was never sent.

The 7 days and 30 days buttons change the viewing window, not the log retention period. Recheck the data source after switching instances.

## Investigate Error Logs

1. Open **Operations → Diagnostics → Error Log**.
2. Choose a viewing window and filter with **Level**. Restore **Level: All** when finished.
3. Find the relevant time, then note the source, message, and what you were doing. Compare with Activity and API Audit to investigate the cause.

| Level | Label in the interface |
| --- | --- |
| L1 | Transient |
| L2 | Capability |
| L3 | Config |
| L4 | System |

![Error Log showing two actual system shutdown timeout records, with level and time filters](/img/user-guide/security/audit-trail/audit-errors-en.png)

Log severity and low, medium, or high tool-risk badges are different classifications. If a filter returns nothing, restore all levels first. Clearing logs is not a refresh action.

## Preserve Troubleshooting Context

Note the app version, time, current instance, filters, and necessary error summary. Before sharing screenshots or copying details, check for conversations, file paths, service addresses, personal information, or credentials. Keep only what is needed to investigate.

For backups, follow [Data and Privacy](../10-settings/06-data-privacy.md) and check the categories returned by the scan. A conversation backup does not replace a complete model-audit archive. Do not assume every backup scan offers a separate audit category.

## Related Pages

- [Three-Layer Controllability](./01-controllability.md): Approval and recovery boundaries
- [Tool and Command Approval Modes](./05-ai-approval.md): Check the current mode
- [Data Security](./04-data-security.md): Data protection and transfer
- [Notifications](../08-automation/02-notifications.md): Notifications versus historical logs
