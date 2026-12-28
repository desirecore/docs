---
title: Audit Trail
description: Use Operations to inspect activity, API audit, and error logs, with the correct filters and execution scope.
keywords: [audit, logs, receipts, operation records, error logs, transparency, traceability]
---

# Audit Trail

Audit records help you review supported operations and their results. The connected instance, record type, filters, and retention affect what is visible. An empty list alone does not prove that an operation never happened. The retained interface screenshots are historical references, not screenshots verified on v10.0.235.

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
3. Click the refresh icon and wait for the list to update. When records exist, inspect status, duration, and tokens, then select a record to open its details. In v10.0.235, the detail page occupies the current Operations content area and temporarily hides the list. Select “Back to audit list” at the top to return. You can also move to the previous or next record within the list captured when opening the details.
4. If the list is empty, restore filters to All, widen the viewing window, and refresh.

![Model requests in API Audit, with time and source filters and no model-request records](/img/user-guide/security/audit-trail/audit-requests-en.png)

The earlier screenshot shows an empty model-request list to help identify the entry point and filters; it is not a live screenshot of the individual request details described below. Layout may differ in the released version. **Proxy Audit** is the Diagnostics navigation label; **API Audit** is also used on the audit surface.

**Session messages** holds a different record type. An opening message can have a message event without a model request. Request bodies, prompt manifests, and other details depend on the record, body-recording settings, and retained data. A missing body does not prove that a request was never sent.

The 7 days and 30 days buttons change the viewing window, not the log retention period. Recheck the data source after switching instances.

### Check what was assembled and what was actually submitted

:::info Effective version
The MCP server instruction evidence fields below are based on released `v10.0.228`.
:::

Find the relevant existing model request, then open **Audit Detail → Prompt**. In v10.0.235, the detail page presents the recorded assembly manifest, transport evidence for MCP instructions, and system instructions extracted from the retained request body separately:

- **Prompt manifest**: inspect assembly information including the origin, character counts and trust labels of system sections, skill selection, tool definitions, memory retrieval, and dynamic injections. The manifest does not contain prompt or memory bodies. If only a summary survives, or details are malformed or truncated, use only the readable portion. Tool definitions in the manifest do not establish actual tool calls.
- **MCP server instruction evidence**: collapsed by default; expand the title to inspect assembly, prepared payload, and actual transport observations for MCP server instructions in this record. Historical records or unobserved transport are explicitly unknown. Do not infer submission from a preview, tool list, or the latest Agent snapshot.
- **System Instructions**: if system or developer instructions can be parsed from the retained request body, switch between Compare, Preview, and Source. Compare is the default and displays the Markdown preview and source side by side when space permits. The preview is read-only, does not execute instructions, and does not load the images or linked resources in them. When multiple sections are available, use Browse by source to select all sections, an individual section, or the full text.

System Instructions labels text with its Assembly source only when the assembly manifest in that record can be matched to the text's section boundaries. If the manifest is missing, the detail is truncated, or matching fails, the view falls back to the extracted Request fields and explains that section sources cannot be matched or located. Review the manifest and text separately rather than guessing the source or filling in history from the agent's current configuration. Even a match only locates the displayed text within that record; it does not prove supplier receipt or model reading.

| Evidence shown | What it establishes |
| --- | --- |
| **Assembly input** | Counts of candidate instructions, those in context, ignored, omitted by budget/filter, source truncation, and detected model-copy transformations. Being in context does not establish transmission. |
| **A protocol payload was prepared** | A request object was prepared; this is still preparation. |
| **No supplier request was submitted on this fully observed path** | There were no submission observations on the fully observed path; this conclusion does not apply to records with incomplete coverage. |
| **Transport attempt: cancelled before submission; not counted as sent** | That attempt was cancelled before submission. Evaluate other attempts separately. |
| **Transport attempt: submitted to supplier transport** | The final serialized request was handed to the underlying transport. The same row's included, absent or unknown status and block count describe marked instructions in that submission. This alone does not establish supplier receipt, a response, or model reading. |
| **Incomplete coverage / submission unknown / unknown** | Unobserved SDK or WebSocket paths may exist. Do not treat this as either sent or not sent. |

Each transport attempt also has a separate response status: pending, response headers received, no response observed, or cancelled without an observed response, for example. Response headers do not prove the model read a particular instruction; without an observed response, supplier receipt remains unknown. If the record says details for additional observations were omitted, do not treat the visible attempts as the complete count.

For example (illustrative fields, not a real request), if assembly shows two instruction blocks in context and a fully observed path shows no submission, the evidence establishes assembly without submission on that path. If coverage is incomplete, report actual submission as unknown. If another attempt is submitted and includes two instruction blocks, that establishes handing this request to transport, not model reading. To determine whether the agent called a particular tool, inspect related tool-call records and results rather than assuming a visible instruction or tool definition proves invocation.

### Distinguish redaction from body recording

For submitted attempts that include marked instructions, the evidence reports exact-match transformations, source-truncated blocks, and unknown transformation states for that submitted copy. A matched block with zero transformations means only that the detector found no change, not that there was no sensitive information or that everything was redacted.

- **Model-copy transformations** cover only credentials and paths recognized by the existing detectors and do not guarantee absolute safety. Do not infer the state of every submitted copy from assembly detection counts.
- **Sharing copies**: in the released version, the relevant copy buttons within System Instructions and Raw data omit marked MCP instruction bodies while retaining source markers. In v10.0.235, Copy full text uses all extracted system instructions, not just the currently selected section. The copied text is not the model's actual outbound payload and does not guarantee that other fields contain no sensitive information.
- **Local body recording**: whether original bodies are retained depends on the recording policy when the request occurred. **Recording** lets you separately control request body, response body and stream chunks, and set retention. Environment-locked settings cannot be edited here. Enabling recording now applies only to subsequent requests; existing records cannot be backfilled.

If the detail panel reports “Body not recorded for this request,” inspect the available metadata, prompt manifest summary, and MCP server instruction evidence. Do not infer that the request was not submitted from a missing body. If a body exists but no system prompt was extracted, use the available Raw data view to check that record's request body. An audit body is not independent proof of submission. If the manifest or instruction evidence is missing, malformed or incompletely observed, mark the relevant facts unknown rather than substituting a simulated preview from [Prompt Center](../06-agents/12-prompt-center.md) for historical evidence.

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

Note the app version, time, current instance, filters, and necessary error summary. Before sharing screenshots or copying details, check for conversations, file paths, service addresses, personal information, or credentials. Keep only what is needed to investigate. For MCP instruction troubleshooting, record the assembly counts, per-attempt submission and response status, transformed and unknown-block counts, and coverage. Do not treat an omitted-for-sharing UI copy as complete original audit body content.

For backups, follow [Data and Privacy](../10-settings/06-data-privacy.md) and check the categories returned by the scan. A conversation backup does not replace a complete model-audit archive. Do not assume every backup scan offers a separate audit category.

## Related Pages

- [Three-Layer Controllability](./01-controllability.md): Approval and recovery boundaries
- [Tool and Command Approval Modes](./05-ai-approval.md): Check the current mode
- [Data Security](./04-data-security.md): Data protection and transfer
- [Notifications](../08-automation/02-notifications.md): Notifications versus historical logs
