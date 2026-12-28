---
title: File Format Reference
description: Format and structure reference for core AgentFS files
keywords: [file format, AgentFS, agent.json, instructions.md, SKILL.md, memory, principles]
---

# File Format Reference

:::info Effective version
`v10.0.179+` (standing instructions in `instructions.md`).
:::

AgentFS stores agent identity, behavior, memory, skills, and runtime policy as ordinary files. You can edit them through the UI or directly when you understand the fields.

**Checking JSON / YAML file structure**: If the agent can use `StructuredFileValidate`, ask it to check one authorized JSON or YAML file against your JSON Schema, for example: “Only validate `sample.yaml` against `sample.schema.json`; do not modify the files.” This uses a bounded local Draft-07 validation profile (`bounded-local-draft7-v1`), with a document size limit of 512 KiB and schema size limit of 64 KiB. Both files must be within the authorized read scope. The schema must be a separate strict JSON file. Only local JSON Pointer references starting with `#/` are supported; network references are not downloaded, default values are not filled in, types are not coerced, and multiple files are not combined. This is not a test of whether a server or external app actually loads the configuration.

v10.0.235 corrects YAML version handling and numeric precision checks in this structural validator. Suppose a sample YAML document contains `flag: yes` and `qty: 012`: with an explicit `%YAML 1.1` directive, these mean the Boolean `true` and the octal value 10; with `%YAML 1.2` or no directive, this validator reads them as the string `yes` and the number 12. If text is intended, quote it (for example, `"yes"` or `"012"`) and check the types required by the schema. This validator rejects multiple documents, duplicate keys, anchors, aliases, merge keys, and explicit tags. Inputs that would lose numeric precision are also rejected rather than silently validated using approximate values.

After an actual validation, check the returned `valid` field: `true` means the original file passed the supported rules of this schema; `false` / `SCHEMA_MISMATCH` means validation ran but found a mismatch, distinct from the tool failing to complete validation. If the document or schema is not valid UTF-8, v10.0.235 reports `STRUCTURED_VALIDATION_DOCUMENT_UTF8` or `STRUCTURED_VALIDATION_SCHEMA_UTF8` respectively. Check and correct the relevant file encoding before retrying. When a mismatch location is available, check the returned `pointer`; use the SHA-256 digests of the document and schema to confirm the version you intended to check, and revalidate if file contents change. A structural match does not establish business data accuracy, effective configuration, or successful execution of an actual task.

## agent.json -- Agent Entry Configuration

Every agent has an `agent.json` at its root. It defines identity, default model, permissions, and runtime environment injection. The examples below illustrate the released v10.0.228 schema, not recommended settings. Use the UI to manage the current instance; do not copy credentials or assume a model is available.

```json
{
  "$schema": "https://desirecore.net/schemas/agentfs/v1/agent-config.json",
  "name": "Legal Advisor",
  "version": "1.2.0",
  "description": "Contract review and legal risk analysis",
  "avatar": {
    "char": "L",
    "color": "blue"
  },
  "llm": {
    "routingMode": "smart",
    "smart": {
      "profile": {"tier": "balanced"}
    },
    "maxRetryDelayMs": 32000
  },
  "env": {
    "enabled": true,
    "includeWeekday": true,
    "includeLocalTime": true,
    "includeSessionStart": true
  },
  "heartbeat": {
    "enabled": false
  },
  "tool_permissions": {
    "denied": ["PowerShell"]
  },
  "mcp_servers": {},
  "accepts_handoff": true,
  "accepts_messages": true,
  "max_concurrent_sessions": 3
}
```

| Field | Description |
|-------|-------------|
| `name` | Agent display name, required |
| `version` | Agent content version, semver |
| `description` | One-line description |
| `avatar` | Avatar character and color |
| `llm` | Agent-level default model configuration |
| `env` | Date, time, timezone, and session-start injection policy |
| `heartbeat` | Heartbeat capability switch; inspection content lives in `heartbeat/HEARTBEAT.md` |
| `tool_permissions` | An absent or empty `allowed` list adds no allowlist; `["none"]` denies all, and `denied` further narrows access |
| `mcp_servers` | Agent-specific MCP server configuration |
| `webhooks` | External webhook triggers |
| `agents` | Sub-agent definitions |
| `capabilities` | Capability labels |
| `trigger_patterns` | Simple trigger patterns |
| `repository` | Remote repository, branch, and publishing connection |

### `mcp_servers` External Capabilities

Each key is a server ID and each value configures one server. MCP tool names follow `{serverId}__{toolName}`.

| Field | Meaning |
|-------|---------|
| `transport` | `stdio`, `streamable-http`, or legacy `sse` |
| `enabled` | Whether the connection is enabled; omission defaults on in non-strict mode and off in strict mode |
| `command`, `args`, `env` | stdio executable, argument array, and environment variables |
| `cwd` | Explicit stdio working directory, defaulting to the Agent Service process working directory, not the agent or conversation working directory |
| `url`, `headers` | HTTP or SSE endpoint and request headers |
| `oauth` | OAuth client overrides for a remote server |
| `version_negotiation` | `auto`, `legacy`, or `modern` for stdio and Streamable HTTP, defaulting to `auto` |
| `sampling` | Explicit Sampling authorization and quotas, disabled by default |
| `server_instructions` | `include` (default) or `ignore`; only applies when the current tool pool includes that server’s tools, resources or prompts |
| `skills` | `include` (default) or `ignore`; does not disable the server’s tools, resources or prompts |
| `elicitation` | Form and URL modes enabled by default; background runs without interactive support cancel interactive requests |

:::info Effective version
`v10.0.202+` (dual-era `version_negotiation` behavior and turn-bound Sampling quotas).
:::

```json
{
  "requiredClientVersion": "10.0.202",
  "mcp_servers": {
    "docs": {
      "transport": "streamable-http",
      "url": "https://mcp.example.com/mcp",
      "enabled": false,
      "version_negotiation": "auto"
    }
  }
}
```

When publishing an agent with a non-default protocol strategy, set `requiredClientVersion` to at least `10.0.202`. SSE configurations do not accept `version_negotiation`.

`sampling` requires `enabled: true`, `max_tokens` (1–32768), and `max_requests_per_query` (1–32). Quotas apply to each initiating request and server. Every embedded request counts, including failed, rejected, and cancelled requests. Reconnection preserves the current turn's consumed quota.

This is a partial configuration example with an illustrative endpoint and the connection disabled. Use `{{secrets.<key>}}` references rather than plaintext secrets in `env` or `headers`. Sampling can invoke an inference model and incur charges. With `server_instructions` and `skills`, use a `requiredClientVersion` of at least `10.0.204` when publishing a package that relies on these policies. Server instructions identify their source and are limited to 4,000 characters per server and 12,000 total; appearing in the assembled prompt does not prove they were sent.

### `llm` Model Configuration

`llm` is the current agent-level model configuration. Legacy `runtime` model fields are accepted for compatibility, but new files should use `llm`.

| Field | Description |
|-------|-------------|
| `routingMode` | `smart` for automatic selection or `fixed` for a fixed model |
| `smart.profile.tier` | Required for smart mode: `flagship`, `balanced` or `lightweight` |
| `smart.providerPolicy` | Optional provider order and allowed provider IDs; an explicit allowlist limits selection |
| `provider` | Provider protocol or type, such as `anthropic`, `openai`, or `deepseek` |
| `providerId` | Concrete provider instance ID, used to bind the correct Base URL and API Key |
| `model` | Actual model ID for the selected provider instance |
| `reasoning` | Reasoning preference from `auto` or `off` through supported levels up to `max` |
| `thinkingBudgets` | Optional overrides for `minimal`, `low`, `medium`, `high`, and `xhigh`; omit to use the defaults |
| `maxRetryDelayMs` | Maximum retry delay for failed API calls |

### `env` Environment Injection

`env` controls whether the agent receives current date, local time, timezone, and session start time in the system prompt. When a continued session crosses into a new day, DesireCore appends a reminder so the agent does not keep using the old date.

| Field | Default | Description |
|-------|---------|-------------|
| `enabled` | `true` | Enable environment injection and date rollover detection |
| `includeWeekday` | `true` | Include weekday in the date |
| `includeLocalTime` | `true` | Include local time and timezone |
| `includeSessionStart` | `true` | Include session start time |
| `template` | none | Custom template using `{date}`, `{weekday}`, `{localTime}`, `{tz}`, `{sessionStart}` |

### `heartbeat` Heartbeat Switch

`heartbeat.enabled` is the agent-level heartbeat switch. The inspection checklist lives in `heartbeat/HEARTBEAT.md`; user-level preferences such as frequency, quiet hours, Snooze, and cooldown are saved by heartbeat settings.

| Field | Default | Description |
|-------|---------|-------------|
| `enabled` | `false` | Whether this agent may run heartbeat inspections |

## persona.md -- Persona

`persona.md` defines how the agent communicates and structures answers.

```markdown
## How I Want You to Respond
- Start with the conclusion, then give the reasoning.
- Ask the one blocking question when ambiguity matters; otherwise state assumptions and continue.

## What I Do Not Want
- Template-like empathy or generic encouragement
- Analysis with no decision or next action

## When Uncertain
- State what is uncertain and give a verification path. Escalate to the user when the uncertainty affects risk.
```

`persona.md` stores role, expression style, and communication preferences. Put safety boundaries and confirmation rules in `principles.md`, and stable responsibilities and delivery requirements in `instructions.md`, so each requirement has one home. The example uses ordinary Markdown; without detected layers the loader uses the full body and reports a warning. Use `## L0`, `## L1` and `## L2` headings when configuring layered prompts.

## principles.md -- Behavioral Rules

`principles.md` defines hard rules, safety boundaries, and escalation paths.

```markdown
## Must Do
- Confirm before any money-moving operation
- Explain the file change scope before editing files
- Generate a receipt after task completion

## Never Do
- Do not send external messages without confirmation
- Do not delete user files unless the user explicitly asks and confirms

## Escalation Path
- Escalate uncertain legal-risk judgments to the user
- Escalate operations above USD 10,000
```

`Never Do` rules and safety boundaries should stay concise and unambiguous. These constraints affect long-running agent behavior, so avoid writing them as vague preferences. The unlayered example follows the same full-body compatibility behavior as `persona.md`; prose alone does not grant tools or change runtime approval.

## instructions.md -- Agent Standing Instructions

`instructions.md` is an optional file at the agent root. It stores stable responsibilities, default work strategies, and delivery standards. For example, it can define what a legal advisor should deliver in every contract review:

```markdown
# Contract Review Responsibilities

Before reviewing, establish the transaction goal, contract version, and priority clauses.

Deliver a risk summary, itemized comments, suggested revisions, and questions for the user.
Include the source location for each comment. State uncertainty when evidence is missing;
do not invent clauses or facts.
```

### Where Content Belongs

| Content | Location |
|---------|----------|
| Role, tone, and expression style | `persona.md` |
| Behavioral boundaries, prohibited actions, and priorities | `principles.md` |
| This agent's stable responsibilities, default work strategies, and delivery standards | `instructions.md` |
| Detailed procedures, long SOPs, templates, and reference material | `skills/*/SKILL.md` and its `references/` |
| User preferences, team conventions, and project rules | `prompt.md`, `rules.md`, or `AGENTS.md` in the relevant scope; do not copy them into the shareable agent body |

### File and Update Contract

- Use ordinary UTF-8 Markdown. Frontmatter is not required or parsed, and L0/L1/L2 headings have no loading semantics. Content under `## L2` is still part of the full body.
- When the current runtime context allows this source, its nonempty body is loaded in full as a separate prompt section. It is never automatically summarized or truncated. If it cannot fit the context budget, the operation fails explicitly; shorten the instructions and move detailed methods into skills.
- Saved content is reread when new input, explicit continuation, or restoration is accepted. Tool loops, retries, and fallback models within the same execution turn retain the accepted snapshot.
- Normal heartbeats also load the full instructions. Lightweight heartbeats with `lightContext=true` skip them.
- The `ManageAgent` `instructions` parameter is a string: omission preserves the file, a string replaces the whole body, and an empty string clears it. Omitting it during creation does not require the file to be generated. The body must not contain NUL characters.

This file is one source for the dynamically assembled system prompt; it does not store or replace the complete `systemPrompt`. Editing it grants no tools, file access, or approval authority. See [File Explorer](../02-user-guide/06-agents/06-agent-files.md) and [Prompt Center](../02-user-guide/06-agents/12-prompt-center.md) for editing.

## SKILL.md -- Skill Definition

Each skill pack must include `SKILL.md`. Use a top-level `name` (skill identifier), `description`, and optional `version`; `metadata` is for metadata, not a replacement for required top-level fields. The example illustrates the format, not legal advice or a required workflow.

```markdown
---
name: contract-review
description: Review contract clauses, identify risks, and suggest edits
version: "1.0.0"
metadata:
  author: Example author
allowed-tools: [Read, Write, Edit]
user-invocable: true
risk_level: medium
---

# Contract Review

## When to Use
Use when the user asks for contract review, clause risk analysis, or suggested edits.

## Execution Steps
1. File parsing (deterministic step): read the contract, parse document structure, and identify sections and clause numbers.
2. Clause analysis (adaptive step): review payment, breach, intellectual property, confidentiality, and dispute-resolution clauses.
3. Risk labeling (adaptive step): group findings by high, medium, and low risk, with reasoning.
4. Report generation (deterministic step): produce risk summary, itemized comments, and revision suggestions from a fixed template.
5. User confirmation (human gate): ask for confirmation before external sending, rewriting source files, running commands, or issuing final formal advice.

## References
- Legal templates and examples under `references/`
```

Skill bodies can mark deterministic steps, adaptive steps, and human gates in prose. Workflow DSL uses `human_gate` nodes to formally block until the user responds; similar labels inside a skill help the agent and auditors understand process boundaries.

| Field | Description |
|-------|-------------|
| `name` | Top-level skill identifier; the display label can be localized via `metadata.i18n` |
| `description` | Required top-level matching description |
| `version` | Optional skill version (`major.minor.patch`) |
| `metadata.author` | Author |
| `tags` | Search and marketplace tags |
| `requires.tools` | Required tool list |
| `requires.optional_tools` | Optional tool list |
| `requires.connections` | Required external connections or accounts |
| `risk_level` | Risk level: `low`, `medium`, or `high` |
| `status` | Skill status: `enabled` or `disabled` |
| `allowed-tools` | Restricts tools available to the skill; does not independently grant access |
| `provider` | Preferred provider slug |
| `model` | Requested model override, subject to actual availability and authorization |
| `user-invocable` | Whether users can call it directly |
| `disable-model-invocation` | Defaults to `true` (on-demand loading); `false` allows automatic full-body prompt injection. Explicit invocation remains separate; `disable_model_invocation` is also accepted |
| `context` | Execution context mode, such as `default` or `fork` |
| `agent` | Child-agent role description when `context=fork` |
| `argument-hint` | Argument hint for command completion or explicit invocation |
| `market` | Marketplace metadata, such as category, maintainer, and minimum client version |
| `json_output` | `enabled: true` enables JSON output repair; `shape` selects `object` or `array`, not semantic validation |

## schedules/*.json -- Scheduled Task Definition

Each scheduled task is stored as `schedules/<schedule_id>.json`. It describes the trigger rule, action, status, and lifecycle controls. The example is paused and disabled; use the current instance’s UI to establish and authorize a real schedule.

```json
{
  "id": "daily-briefing",
  "display_name": "Daily Briefing",
  "enabled": false,
  "status": "paused",
  "schedule": {
    "kind": "cron",
    "cron": "0 8 * * 1-5",
    "timezone": "Asia/Shanghai",
    "missed_fire_policy": "fire_once",
    "no_overlap": true
  },
  "action": {
    "type": "query",
    "prompt": "Summarize today's calendar, todos, and important mail."
  },
  "tags": ["report"]
}
```

| Field | Description |
|-------|-------------|
| `id` | Schedule ID, unique inside the agent |
| `display_name` | Name shown in the Automation panel |
| `enabled` | Whether the schedule is enabled |
| `status` | `pending`, `active`, `paused`, `completed`, `failed`, or `cancelled` |
| `schedule.kind` | Trigger type, commonly `at`, `delay`, `interval`, or `cron` |
| `schedule.at` / `delay` / `interval` / `cron` | Time parameter for the selected trigger type |
| `schedule.timezone` | IANA timezone, commonly used by `at` and `cron` |
| `schedule.starts_at` / `expires_at` | Active and expiry windows |
| `schedule.max_fires` | Maximum number of fires |
| `schedule.missed_fire_policy` | Missed-fire policy: `skip`, `fire_once`, or `fire_all` |
| `schedule.no_overlap` | Whether to skip a fire while the previous execution is still running |
| `action.type` | Usually `query`, meaning the scheduler sends a prompt to the agent; the schema also keeps `heartbeat` as a compatibility action type, while heartbeat monitoring should be managed through heartbeat settings |
| `action.prompt` | Instruction sent at trigger time |
| `retry` | Optional retry configuration |
| `failureAlert` | Optional consecutive-failure alert configuration |

The regular UI and `CreateSchedule` tool mainly create `at`, `delay`, `interval`, and `cron` schedules. The lower-level schedule definition also includes `rrule` for iCalendar rules; the schema alone does not prove that every rule can be scheduled. The `script` action can execute a registered runtime script directly without asking a model; it is not an arbitrary shell command.

## memory/_policy.json -- Memory Policy

`memory/_policy.json` controls conversation memory compression and retention.

```json
{
  "compression": {
    "enabled": true,
    "max_recent_matters": 20,
    "strategy": "summarize"
  },
  "retention": {
    "pinned": "forever",
    "topics": "forever",
    "timeline": {
      "recent": "90d",
      "archive_after": "180d"
    }
  }
}
```

| Field | Description |
|-------|-------------|
| `compression.enabled` | Enables automatic compression; manual compression can still be called |
| `compression.max_recent_matters` | Maximum recent topics before older ones are archived |
| `compression.strategy` | Compression strategy, currently `summarize` |
| `retention.pinned` | Retention for pinned memories |
| `retention.topics` | Retention for topic summaries |
| `retention.timeline` | Recent/archive windows for timelines |

Legacy `threshold_days` is read compatibly as `max_recent_matters`; new files should use `max_recent_matters`.

## Memory Files

Memory records use Markdown under the applicable `memory/` scope with a typed frontmatter. The example is a made-up preference, not actual user data or a legal standard. Older records may lack frontmatter; schema checks are observational and do not reject or discard them. Scope is determined by the actual file path.

```markdown
---
type: preference
importance: 0.8
created_at: "2026-01-15T10:30:00Z"
source: user_explicit
confidence: 1
---

# User Preference: Contract Review

The user prefers seeing payment terms and breach liability first, then confidentiality, intellectual property, and dispute resolution.
Mark penalties above 30% of contract value in red.
Call out confidentiality periods shorter than 2 years.
Preferred report format: summary first, then details.
```

| Frontmatter Field | Description |
|-------------------|-------------|
| `type` | Required type: `fact`, `preference`, `decision`, `commitment`, `milestone`, or `lesson` |
| `importance` | Numeric importance from 0 to 1 |
| `created_at` | ISO creation timestamp |
| `source` | `user_explicit`, `agent_inferred`, or `auto_deposit` |
| `confidence` | Numeric confidence from 0 to 1 |

## Receipts

The runtime writes receipts to `runs/<run_id>/receipts/receipts.jsonl`, one JSON object per line; detailed tool invocations are recorded separately in `tool-invocations.jsonl`. This fictional receipt is formatted over multiple lines only for readability.

```json
{
  "receipt_id": "example-receipt",
  "run_id": "example-run",
  "goal": "Answer a question about a supplied clause",
  "input": "What payment deadline does this clause state?",
  "output": "Example: 30 days.",
  "tool_calls": [],
  "outcome": {
    "status": "success",
    "auto_completed": true
  },
  "started_at": "2026-01-15T14:30:22Z",
  "completed_at": "2026-01-15T14:30:23Z",
  "duration_ms": 1000
}
```

A receipt records the goal, input, output, tool calls, outcome and start/end times. `outcome.status` is `success`, `partial`, or `failed`; a success status alone does not prove an external effect. Fields such as duration and usage may also appear. Receipts are generated audit material, not hand-written settings.

## Directory Conventions

| Path | Management | Description |
|------|------------|-------------|
| `agents/<id>/` | Git-managed when repository initialization succeeds | Agent body; shareable and publishable subject to authorization |
| `users/<id>/` | Private to the applicable runtime/user scope | User profile, preferences, relationship memory |
| `runs/` | Persisted runtime records | Sessions, receipts, audit records |
| `cache/` | Some derived caches are rebuildable; some local records must be retained | Includes indexes and market caches; do not assume temporary conversations or compute-audit records are rebuildable |
| `logs/` | Local logs | App and service logs |
