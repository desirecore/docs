---
title: Integration & API
description: Connect an instance, run conversations, configure Agent Webhooks, and use model and workflow services.
slug: /api
sidebar_position: 0
keywords: [API, integration, Webhook, Agent Service, authentication]
---

# Integration & API

Your business system can call DesireCore, and DesireCore can connect to your business system. For example, a help desk can call a deployed Agent team, or an external event can trigger an administrator-configured workflow. First decide what you want to call and which service to use, then obtain its address and credentials.

## Choose a guide

| Goal | Requirements | Guide |
|---|---|---|
| Let users open your site or service in My Apps | A static site or an app with an HTTP server | [Build and publish an app](../02-user-guide/09-capabilities/11-app-development.md) · [Ports and startup troubleshooting](../02-user-guide/09-capabilities/12-app-runtime.md) |
| Submit independent text, native conversations, or run a team exported from the UI on your backend | Node.js 22+ and an application grant; native conversations and teams require a dedicated standalone customer instance and corresponding grant | [Node.js SDK and team deployment](./15-node-sdk.md) |
| Connect an instance | Administrator-provided HTTPS address and instance token | [Connection and authentication](./01-connection-and-auth.md) |
| Submit conversations directly as the deployment owner and follow results (HTTP / Socket.IO) | Instance owner access, Agent ID, Node.js 22+ for the example | [Conversations and Runs](./04-conversations-and-runs.md) |
| Read history, page through messages, and search | Instance owner access and a known Agent or Run | [Session history and messages](./08-session-history-and-messages.md) |
| Upload attachments, submit file references, or access media | Instance owner access; media playback uses short-lived signed URLs | [Attachments and media](./09-attachments-and-media.md) |
| Trigger an Agent from external events | Enabled event and Agent-level Webhook secret; owner configuration requires the `webhookManagement` capability | [Agent Webhook](./02-agent-webhook.md) |
| Call model protocols through the local proxy | Running local proxy and provider-bound safe token; a local proxy entry point does not imply local inference | [Model proxy](./05-model-proxy.md) |
| Trigger an existing workflow | Separate Workflow Service address, service token, and administrator-provided definition | [Workflow integration](./06-workflow-integration.md) |
| Import HTTP contracts into a tool | Select the spec for your service | [OpenAPI downloads](./07-openapi.md) |
| Let DesireCore call your business service | MCP server, tools or skills | [MCP integration](../02-user-guide/09-capabilities/03-mcp-integration.md) and [integration overview](../02-user-guide/09-capabilities/06-integrations-overview.md) |
| Diagnose upstream connectivity and observe recent tool calls and recorded usage | Instance-owner access | [Instance Diagnostics and Usage](./10-observability.md) |
| Read task boards, task details and activity | Instance owner access and the TaskBoard capability | [TaskBoard reads](./11-taskboards.md) |
| List objects or download from configured storage | Instance owner access, Object Storage capability and a configured connection | [S3 object reads](./12-object-storage.md) |
| Read temporary Worker records | Parent Run ownership | [Worker records](./13-subagent-records.md) |
| Restore team archives or bind an exact Workflow definition | Deployment-owner management credential and configured services | [Instance management](./14-instance-management.md) |

## Credentials and results

SDK business applications use `X-DesireCore-App-Token` and receive only the granted operations and target scope. Agent Service owner APIs use `X-Agent-Service-Token`; give it only to trusted deployment-owner programs, not as a substitute for the application token. External Agent Webhooks use `Authorization: Bearer <Webhook secret>`. Workflow Service uses its separate address and `X-Workflow-Service-Token`. The model proxy uses a provider-bound safe token; a provider API Key does not substitute for an instance credential.

A handshake `200` confirms the authenticated request; still verify the actual instance identity, capabilities, and required authorization. Successful receipt has different meanings below, none of which proves business delivery:

- **SDK applications**: query the original request's `admission`, `execution`, and `result`. Display its text only when `admission: committed`, `execution: completed`, and `result.status: available`.
- **Direct owner conversations**: HTTP submission `202` indicates admission (it may also be a duplicate response for the original submission). Reconcile the original request and observe Socket.IO events, then verify its execution receipt and result.
- **Agent Webhook**: HTTP `200` with `accepted: true` means the trigger was received, not that the turn completed.
- **Workflow Webhook**: HTTP `200` with `status: "started"` means asynchronous execution was scheduled. Use the returned Run ID to observe SSE and history. Verify terminal events and actual delivery separately.

## Compatibility and stability {#api-compatibility}

Verify the handshake and required capabilities before integrating, then follow each endpoint's status codes, fields, and asynchronous results. A successful connection does not establish every capability. Addresses, credentials and protocols for different services and integration methods are not interchangeable.

- Send requests according to their own Schema. Do not apply one endpoint's extra fields or response wrapper to another.
- Where a response permits extensions, ignore new optional fields you do not use while validating instance identity, required fields, and known states. Treat unknown states and absent fields as unknown rather than silently substituting `idle` or success.
- OpenAPI `info.version` identifies a revision of the interface description. It is neither a compatibility guarantee shared by every service nor an effective client version. Follow each guide and the actual instance response for support conditions.
- History is a display view that may contain privacy placeholders and omit body references. See [history-result read boundaries](./08-session-history-and-messages.md#history-result-privacy). For timeouts, disconnects, and unknown outcomes, use [admission reconciliation](./04-conversations-and-runs.md#request-reconciliation) for direct owner conversations. Follow the corresponding SDK, Agent Webhook, or Workflow guide for recovery or lookup rather than creating a new execution immediately.

## Start integrating

1. Obtain the actual service address and its credential. Use verified HTTPS for remote access.
2. Complete the connection check or the selected guide's minimal example.
3. Check the actual response and result delivery. See [errors and troubleshooting](./03-errors-and-troubleshooting.md) for failures.

:::tip Documentation and instance addresses
`https://docs.desirecore.com/api` is a documentation page. Send API requests to your own instance address, such as `https://agent.example.com`.
:::
