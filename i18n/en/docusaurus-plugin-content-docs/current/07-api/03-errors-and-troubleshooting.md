---
title: Errors and Troubleshooting
description: Distinguish connection, authentication, request validation, and background execution failures when connecting to standalone instances and calling Agent Webhooks.
slug: /api/errors-and-troubleshooting
sidebar_position: 3
keywords: [API, errors, troubleshooting, Webhook, 401, 403, 503]
---

# Errors and Troubleshooting

When a call fails, check its HTTP status, `Content-Type`, and response body first. Instance authentication, startup status, Webhook handling, and reverse proxies use different error formats. Preserve the actual response instead of assuming that every error has the same `code` field.

First identify where the failure occurred: connection or authentication failed, the request was explicitly rejected, the outcome after possible acceptance is unknown, execution was interrupted, or a tool was not approved. No response does not mean the service never received the request. For operations with side effects, such as data writes or message delivery, check existing records and the actual business state before deciding whether to retry.

## Connection Failures or HTML Responses

| Symptom | What to check and do |
|---|---|
| DNS failure, connection refused, or timeout | Confirm the public HTTPS address and actual port; check the instance process, network, and reverse proxy |
| TLS certificate verification failure | Check the domain and certificate trust chain; the calling environment must trust local test certificates. Do not bypass the error by disabling TLS certificate verification |
| `200` with an HTML body | Check the address and path. Request `${BASE_URL}/api/client-handshake` and confirm that the JSON `service` is `desirecore-agent-service` |
| HTML from `/health` on the public address | The default standalone deployment does not expose `/health` as an external API; use the authenticated handshake |
| `404` from an ordinary API request | Check the method, path, and deployment's supported scope; use the public address and avoid connecting to another internal listener |

Opening an instance page in a browser and requesting its API with curl check different things. Even when the page loads, API calls can fail because of proxy configuration, credentials, or service startup status.

## Instance Authentication and Startup Errors

These errors apply to the authenticated handshake in [Connect to an Instance and Authenticate](./01-connection-and-auth.md).

| HTTP status | Identifier in the body | Meaning and action |
|---|---|---|
| `401` | `error: "unauthorized"` | `X-Agent-Service-Token` is missing or invalid. Confirm that the token belongs to the target instance and that the caller is not using a value from before token rotation |
| `403` | `error: "origin_not_allowed"` | The deployment does not allow the calling page's origin. Have the deployment owner check the exact origin in `AGENT_SERVICE_CORS_ORIGIN`; an allowed origin does not replace a token |
| `503` | `code: "service_not_ready"` | The service is starting. Wait as directed by `Retry-After`, then retry the read-only handshake; inspect startup logs if the failure persists |
| `503` | `error: "instance_token_uninitialized"` | The instance access token is not initialized. The deployment owner should check `AGENT_SERVICE_TOKEN` in the startup configuration; normal standalone startup requires it |
| `500` | Message indicating that the instance identity file cannot be read | The deployment owner should check data directory permissions and structure; preserve existing instance data and do not attempt recovery by deleting its identity file |

Example instance authentication failure:

```json
{
  "error": "unauthorized",
  "message": "缺少或无效的实例访问令牌，请在请求头 X-Agent-Service-Token 中提供。"
}
```

Example startup response:

```json
{
  "status": "starting",
  "service": "agent-service",
  "code": "service_not_ready"
}
```

Treat startup and authentication separately. An invalid token can return `401` even while the service is starting. Wait for startup only when the response is `service_not_ready`. Browser cross-origin restrictions can also prevent a script from reading the response; inspect the request and preflight result in the browser's network panel.

## Webhook Request Errors

An external [Agent Webhook](./02-agent-webhook.md) uses the target Agent's secret supplied by an administrator in `Authorization: Bearer <secret>`. The administrator must have configured and verified the event before you call it. Do not use a provider API key or another Agent's secret for this endpoint.

| HTTP status | `error` in the body or symptom | Meaning and action |
|---|---|---|
| `401` | `Invalid webhook secret` | The secret is missing or does not match. Check the target Agent and `Authorization`, preserving the exact capitalization and spacing of `Bearer <secret>` |
| `403` | `webhook_secret_required` | The target standalone Webhook has no valid configured secret. Ask the administrator to check and configure the Agent's dedicated secret |
| `404` | `Agent not found` | The specified Agent does not exist; check the target instance and Agent ID |
| `404` | `Webhook not enabled for this agent` | The target Agent's Webhook is disabled; ask the administrator to confirm that the event is enabled before sending |
| `400` | `Invalid request body` | The request does not meet field requirements. Correct it using the response `details` and endpoint parameter documentation |
| `400` | `Unknown event type: ...` | No configuration matches `event`; use the exact event name delivered by the administrator |
| `400` | JSON parsing error | Fix JSON syntax, such as comments, trailing commas, or unescaped characters |
| `413` | Request body too large | The Webhook body exceeds `1 MiB`; reduce the entire encoded body in bytes, including `event` and `payload` |
| `415` | Unsupported request media type | Use `Content-Type: application/json` as shown in the endpoint example |
| `500` | `Failed to parse agent.json` | The target Agent configuration cannot be parsed; ask the administrator to correct its JSON errors |

Example Webhook secret validation error:

```json
{
  "error": "Invalid webhook secret"
}
```

For a field validation failure, the `Invalid request body` response includes validation information in `details`. The request framework handles JSON parsing, media types, and body size limits, so those errors may use fields such as `statusCode`, `error`, and `message`. A reverse proxy may also return plain text or HTML. Check the response type before reading its body.

## A Trigger Was Accepted but No Result Arrived

A Webhook `200` with `accepted: true` means the trigger was accepted. The response contains no Run ID or final result. Background execution failures do not change that HTTP response.

Ask the administrator to check that the event matched the intended prompt, has execution permissions, and includes a result delivery step. An ordinary final answer does not automatically appear in chat or become the Webhook HTTP response. For chat notifications, the administrator must arrange and authorize a message delivery step; successfully delivered messages appear in the target Agent's conversation. Receiving no message does not establish whether the event ran, failed, or completed. See [Agent Webhook](./02-agent-webhook.md) for observation methods. The administrator must inspect instance execution logs to investigate background failures.

After a timeout or lost connection, the sender may not know whether the service accepted the request. The current Webhook has no public idempotency key, so resending can start another execution. Check delivered messages and ask the administrator to check execution logs before deciding to resend; do not configure unconditional automatic retries. A read-only handshake can be retried as directed by its startup `Retry-After` header.

## Collect Troubleshooting Information

When requesting help, record the request time, HTTP method and path, status, response type, redacted body, the handshake's `serverVersion` and `instanceId`, and whether the issue appeared after updating a token. Before sharing log excerpts, remove instance tokens, Webhook secrets, provider API keys, cookies, signed download links, and unnecessary business or personal data. Do not share complete request headers, bodies, configuration files, or log bundles directly. Check what you actually share even if diagnostic information is labeled redacted.

## Webhook configuration conflicts and permissions

Configuration management requires instance owner access and `capabilities.webhookManagement: true` in the handshake. Management requests use the instance token; trigger requests use the Webhook secret. Follow the [configuration steps](./02-agent-webhook.md).

`409 webhook_configuration_changed` means the Agent's permissions or other configuration changed during setup. Reload available tools and existing events, review permissions, and save again. `400 webhook_tool_unavailable` means a tool ID is absent or ambiguous; select from the latest management GET's `availableTools`. `409 webhook_configuration_invalid` requires the administrator to repair malformed existing configuration.

Execution permission and approval are different. A tool outside the effective permission scope, an explicit user denial, an approval timeout, an unavailable approval service or channel, and an interrupted run should be handled according to the reported reason. If a tool result explicitly says the operation was not executed, do not record it as success; this does not establish that other operations in the same run never occurred. If fresh approval is needed, return to the source conversation for the user to review the current request. Do not reuse old approval or loosen permissions just to resolve an error.

## Conversations, proxy and workflow troubleshooting

After a conversation timeout, use the example's `--recover` to read admission records. Preserve request IDs, digest and state files; an unknown outcome does not prove execution never started. See [conversations and Runs](./04-conversations-and-runs.md). For model calls, check the local Base URL and provider binding of the safe token. For workflows, check the independent address and `X-Workflow-Service-Token`, then follow the [workflow guide](./06-workflow-integration.md) to inspect the `runId` and terminal status.

## A history read succeeds but output is incomplete {#history-projection-troubleshooting}

HTTP `200` confirms the read, not availability of every tool-result body. Sensitive results or results whose call identity cannot be verified may contain only placeholders with body references omitted. This does not by itself establish execution failure, damaged history, or a need to rerun work. Preserve actual `status` and `isError` facts and follow [history-result read boundaries](./08-session-history-and-messages.md#history-result-privacy); do not infer success or retry automatically from placeholder text.

A per-Run message's `offset` is a byte position, whereas the pagination request's `offset` is a source-row position. Advance by the requested window, not the number of returned messages. History can change while being read; see [session history and messages](./08-session-history-and-messages.md).

## A connected client cannot reach upstream services

A connected Socket.IO client does not establish that the instance can reach a model provider. Read [upstream network health](./10-observability.md#network-health) and inspect `reason`, `since` and provider scope. `unknown` is not offline, and a historical `online` does not prove the current request succeeded. Recent calls and usage are observations, not instructions to replay work.

For model calls, formal v10.0.228 can distinguish local admission failures, connection or request transport failures, provider error responses, and interrupted response streams when sufficient failure evidence is available. When evidence is incomplete, keep the outcome unknown rather than inferring from a timeout or dropped stream that the provider never received the request. Even partial streaming output does not establish that the full result arrived; failure also does not establish zero usage.

For rate limits, distinguish congestion in the instance's local concurrency queue from a provider rate-limit response. If the provider supplies valid wait guidance, such as `Retry-After`, wait as directed. A local queue timeout is not proof that the provider is offline and is not a reason to repeatedly submit new business requests. Check the current connection, actual request status, and provider bill; an error is not evidence of a zero charge.


## TaskBoard and object-storage reads

A successful authenticated handshake does not enable optional applications or validate a storage connection. For `403 capabilityDisabled`, check the corresponding application in My Apps; do not keep retrying the same disabled capability. TaskBoard access also depends on the readable resource scope, and a missing or inaccessible board may return `403`. Read the [TaskBoard error and paging rules](./11-taskboards.md) before treating a missing task or a pagination conflict as an empty successful query.

S3 link and binary modes have different response and error contracts. A link-mode `404 NOT_FOUND` means the instance could not confirm the object is readable; check the key, provider permissions and connection. Binary mode can report the same provider failure as `500 DOWNLOAD_FAILED`. Follow [object-storage reads](./12-object-storage.md), preserve the HTTP status, and keep signed download links out of shared logs.


## Recovery references and management errors {#recovery-management-errors}

A `runtimeSession: null` response from `GET /api/sessions/:runId/runtime-state` means no current recovery reference. `500 SESSION_RESTORE_FAILED` means local restoration failed after ownership was verified. Keep safe diagnostics for the administrator; do not convert the error into null, delete history or replay input. See [session recovery references](./08-session-history-and-messages.md#session-runtime-reference).

Compute preparation `503 SERVICE_PREPARATION_FAILED` differs from startup `503 service_not_ready`. A deployment owner can explicitly request [preparation retry](./10-observability.md#compute-preparation) without query parameters or a request body. Do not resend the original business request.

For team archives, `403 renderer_origin_required` means the embedded client source requirement was not met; use the official UI. Remote management uses the deployment owner credential. After a team restore timeout, inspect current state first. For Workflow version or idempotency conflicts, retain the original request and check the resource rather than automatically replacing the key. See [instance management](./14-instance-management.md).
