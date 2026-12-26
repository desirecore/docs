---
title: Node.js SDK and team deployment
description: Export a tested DesireCore team, load it on a dedicated customer instance, and use Node.js or TypeScript to continue conversations, check results and cancel requests.
slug: /api/node-sdk
sidebar_position: 15
keywords: [Node.js, TypeScript, SDK, team deployment, conversation, delegation]
---

# Node.js SDK and team deployment

Test a team in DesireCore, then call the same configuration from a customer's backend. For example, a help desk can ask the supervisor to read a quote from the shared workspace, delegate a check to a reviewer and write back changes after approval. The application can reuse the team's rules, roles and delegation behavior.

## Choose an integration {#choose}

Use Node.js 22 or newer on a trusted backend. This example targets the closed-source public preview SDK marked `UNLICENSED`. Actual versions and installability depend on current official npm results. Package versions, HTTP contract revisions and desktop client versions are numbered independently.

Check the npm distribution tags and package availability before installing. `@preview` follows preview releases. `@latest` is the default tag and is normally used when you omit a tag. Tags can change. This example pins SDK `0.0.0-preview.5` and v1 contract `1.0.0-preview.3` associated with formal v10.0.228, without asserting which version is currently latest on npm. Pin the version below and retain the lockfile to reproduce this example.

```bash
npm view @desirecore/sdk dist-tags
npm install --save-exact @desirecore/sdk@0.0.0-preview.5
```

| Goal | Grant and request |
| --- | --- |
| Independent text requests | Use a regular application grant with `requests.prepare({ agentId, input })` from `@desirecore/sdk/v1`. Each request runs independently without tools. |
| Native conversations with an individual Agent | Use an explicit native grant on a dedicated customer instance. Pass `agentId`, `conversationRef` and `input` to use the Agent's memory, tools, files and delegation capabilities. |
| Native conversations with an exported team | Use a dedicated team grant. Load the deployment ZIP, then include the team, supervisor and topic on every turn. |

All three use an application token and the primary HTTPS origin of a standalone Agent Service, such as `https://agent.example.com`. Leave off `/api`. The embedded desktop service and the plain HTTP companion port do not expose these endpoints. The root entry point `@desirecore/sdk` is for deployment owners with [instance credentials](./01-connection-and-auth.md). Give the application only its own token and use `@desirecore/sdk/v1`.

## Export a team in the UI {#export}

1. Select a fixed model for the supervisor and each member. Configure skills and workspaces, approve the roster and shared rules, and run a representative task in team chat.
2. In the team export dialog, select **Export SDK team deployment package**. Review global skills, private member memory, shared files, member workspaces and registered external directories. Remove any sensitive data and keys that should stay on the source. Save the ZIP and transfer it securely to the customer. Regular backups cannot be used for this operation.
3. The package carries the configuration and working files at export time. The developer's chat history, instance credentials and machine approvals stay on the source. The first request starts a new business topic.

Each member must belong to this team alone. Parent teams, additional user-level instructions and global user work directories are unsupported. Dynamic model routing, enabled external MCP servers or webhooks, machine-bound credentials and marketplace skill collections can also prevent complete migration. Resolve any reported dependency, test again and export a fresh bundle. The ZIP limit is 64 MiB, with at most 256 MiB expanded and 10,000 files. The exporter reserves room for compression overhead.

## Authorize the deployment as the owner {#grant}

Use a fresh dedicated standalone instance per customer with a separate OS account or container. Configure equivalent model endpoints, tools, data and permissions. Keep only one SDK grant on the instance. Review every member's capabilities and all executable content, as the supervisor can delegate. A topic reference provides no customer isolation.

In the deployment environment that provides `sdk:grants`, set `DESIRECORE_HOME` to the absolute path of the target data directory. After checking the manifest, the owner can issue a grant. The example team is `support` and its supervisor is `lead`.

```bash
npm run --silent sdk:grants -- issue --app helpdesk --agents lead \
  --operations submit,read,cancel --dedicated-native-conversation \
  --team support --approve-team-archive ./support.zip \
  --provider-map source_id=customer_id
```

- Substitute your IDs and file path. Map different provider configuration IDs explicitly and separate multiple mappings with commas. Omit `--provider-map` when the IDs match. The provider type and model must match and be enabled on the target.
- The grant binds one team, one supervisor and the exact ZIP SHA-256. It approves the packaged roster and rules. Do not edit or recompress the ZIP. A new archive requires a fresh review and authorization. Deployment preserves conflicting resources. Tool approvals still follow the customer's policy.
- Deliver only the application token to the trusted backend. Use a secret manager to set `DESIRECORE_APP_TOKEN` and set `DESIRECORE_URL` to the HTTPS origin. For a private CA, set `NODE_EXTRA_CA_CERTS` before starting Node.js.
- From a host that can reach the primary listener, wait for `GET /health` to report `fullReady: true` so initial skill installation has finished. The default reverse proxy may not expose this probe. While it only reports `status: ok`, load and new submissions may still return `SDK_TEAM_STARTING`.

## Run a ticket {#example}

Download [sdk-team.mjs](pathname:///api-examples/sdk-team.mjs) into the directory where you installed the SDK. Put a question in a UTF-8 file named `question.txt`, for example “Ask the reviewer to check the shared quote and tell me what needs changing.” The script reads the question from standard input. The file tools work on the instance, so the quote must be in the package or the target workspace.

```bash
node sdk-team.mjs load ./support.zip
node sdk-team.mjs send ./event-1.json ticket_42 < question.txt
node sdk-team.mjs status ./event-1.json
```

`load` returns `teamId`, the supervisor's `agentId`, the other `memberIds` and `sha256`. Loading the same original ZIP again verifies the deployment while preserving memory and files created at runtime. A successful load does not mean a ticket has actually run; subsequent dispatch still depends on current authorization and runtime dependencies. The script exclusively creates a state file before submitting. It stores the original reference with the input text removed. Use a protected persistent directory. An existing file prevents another submission.

- For `awaiting_approval`, an authorized person approves or rejects the request in DesireCore. After a timeout or restart, use `status` with the original file. A timeout stops only local waiting.
- Once the turn ends, use `node sdk-team.mjs send ./event-2.json ticket_42 < followup.txt` to continue. Reuse the topic with a new state file for each turn. Use a different topic for another ticket.
- To cancel a turn, first stop unsent submissions in your own queue, then run `node sdk-team.mjs cancel ./event-1.json` and check the status again. The cancellation result can be `requested`, `already_terminal`, or `unconfirmed`; these do not specify the original turn's exact final outcome. Read that turn's result separately. Completed actions remain in effect.

## Integrate with TypeScript {#typescript}

```ts
import { readFile } from 'node:fs/promises'
import { createSdkClient, type SdkRequest } from '@desirecore/sdk/v1'

export async function openTeam(baseUrl: string, token: string, zipPath: string) {
  const client = await createSdkClient({ baseUrl, token })
  const { agentId, teamId } = await client.teams.load(await readFile(zipPath))
  const { requests } = client
  return {
    prepare(conversationRef: string, input: string) {
      return requests.prepare({ teamId, agentId, conversationRef, input })
    },
    async sendSaved(request: SdkRequest) {
      await requests.submit(request)
      return requests.wait(request, { timeoutMs: 60_000, maxReplays: 0 })
    },
    status: requests.get,
    cancel: requests.cancel,
  }
}
```

Load the team with `const team = await openTeam(baseUrl, token, './support.zip')`. Prepare a request with `team.prepare('ticket_42', input)`. Insert it atomically in your database using a unique business event key. Call `team.sendSaved(request)` only on the first successful insert. For a duplicate event, first compare the input text, Agent, team and topic with the complete saved request. If any differs, determine whether it is a new business intent; do not overwrite the old record or attribute its outcome to a new task. For duplicates with unchanged content, a lost response or a process restart, retrieve the stored reference and call `team.status(request)`. Preserve the original preparation time. Lookup and cancellation can use a copy with only `input` removed; that copy cannot be submitted again. Use 1–96 ASCII letters, digits, underscores or hyphens for the conversation reference.

The example's `maxReplays: 0` disables automatic replay while waiting. If submit or wait fails, first query using the original reference; a wait timeout has not sent a cancellation command. Reading or cancelling existing requests still requires the current corresponding permissions, but does not require the team's runtime dependencies to remain available. If members, skills or models become unavailable, reconcile existing requests before restoring new dispatch. Do not reload or resubmit just to determine whether an earlier turn completed.

Display `result.text` only if `admission === 'committed'`, `execution === 'completed'` and `result.status === 'available'`. If the result is unknown or expired, keep the original record and ask the owner to reconcile it. Do not resubmit a potentially completed action under a new ID.

## Upgrade and roll back {#upgrade}

Check which entry point and protocol you use. A default npm install can still select a preview. The table covers tested previews. Stable support and deprecation dates have yet to be announced.

| Application client | Bundled v1 contract | Coverage |
| --- | --- | --- |
| `0.0.0-preview.3` | `1.0.0-preview.1` | Independent text requests and recovery of those requests |
| `0.0.0-preview.5` | `1.0.0-preview.3` | Independent text requests. Native conversations, files, tools, delegation and team loading also require a compatible service, grants and target environment |

1. Save the current `package.json`, lockfile and pending request records. Keep the complete reference for each intent, including the original instance, protocol, subject, request ID, preparation time and any conversation and team identifiers. Store credentials separately.
2. Pin the target package in an isolated environment. Use application credentials to check `client.capabilities`, `await client.agents()`, required permissions and recovery of existing requests. Native conversations require `nativeConversation`. For teams, also verify the identifiers and digest in `team`. If a capability is missing or authentication fails, stop and investigate. Never switch to an owner token.
3. Pause new submissions if recovery fails, side effects repeat or permissions change. Restore the old manifest and lockfile and run `npm ci`. Use preview.3 only for independent text requests. Keep preview.5 and a compatible service available for existing native conversations and team requests. Rolling back the client leaves service data unchanged.
4. Look up earlier requests with their original entry point and intact references. Keep using the original protocol for requests from the root entry point. If a response is lost or the outcome is unknown, check service receipts for side effects before retrying. Avoid resubmitting with a new ID. If an older service cannot read new grants, restore the compatible service and configuration and keep all grant fields intact.

## Troubleshoot {#errors}

| Symptom | What to check |
| --- | --- |
| `UNSUPPORTED_CAPABILITY`, `SDK_FORBIDDEN` | Check the granted operations and target, `client.capabilities.nativeConversation` and `client.capabilities.team`. Older grants need to be reissued. |
| `SDK_TEAM_INVALID`, `SDK_TEAM_MISMATCH` | Check the approved original ZIP, supervisor, team, grant digest and request reference. |
| `SDK_TEAM_CONFLICT` | A resource already exists or an import is in progress. Wait for the operation to finish and check the deployment. Use a fresh instance if needed. |
| `SDK_TEAM_NOT_READY` | Check model availability, membership, approved rules, skills and directory bindings. Reloading cannot restore revoked approvals. |
| `REQUEST_BODY_MISMATCH`, `TARGET_MISMATCH` | Check the original request, instance, application subject and topic. Never switch to another team or an individual Agent to retry. |

The SDK and the UI share the native team execution path. To reproduce a test, compare effective permissions, model versions, external data and initial files. Live model sampling can change wording and tool choices. For direct HTTP integration see the [SDK v1 OpenAPI document](pathname:///openapi/sdk-v1.json).
