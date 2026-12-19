---
title: Data and Privacy
description: Understand how DesireCore stores data and how to export, import, and clear it.
keywords: [data, privacy, backup, export, import, clear, local storage]
---

# Data and Privacy

DesireCore is local-first. Agents, skills, conversations, configuration, audit records, and caches are stored on your device by default. Cloud inference and other connected features send the data needed to the relevant service.

## Data Location

| OS | Path |
|----|------|
| macOS | `~/.desirecore/` |
| Windows | `%USERPROFILE%\.desirecore\` |
| Linux | `~/.desirecore/` |

| Directory | Content |
|-----------|---------|
| `agents/` | Agent repositories, persona, principles, memory, skills, workflows |
| `users/` | User profile, preferences, relationship memory |
| `skills/` | Global skills, including built-in and imported skills |
| `config/` | User settings, compute configuration, provider references |
| `runs/` | Conversations, execution records, receipts, audit data |
| `market/` | Marketplace cache |
| `cache/` | Rebuildable cache |
| `logs/` | Local logs and troubleshooting data |

## Usage Statistics

**Settings → Data & Privacy → Send Usage Statistics** is the single switch for installation and product-usage statistics. It is enabled by default in the current version. You may turn it off at any time without affecting core functionality.

To turn it off:

1. Open **Settings → Data & Privacy** and find **Send Usage Statistics**.
2. Turn the switch off. Reopen the settings page to check that it stays off.
3. **Send performance and error diagnostics** is also unavailable while usage statistics are off.

![Data & Privacy with usage statistics off and the diagnostics switch unavailable](/img/user-guide/settings/data-privacy/privacy-controls-en.png)

When usage statistics are enabled, DesireCore sends two categories of pseudonymous statistics:

| Category | Sent | Never sent |
|----------|------|------------|
| Installation statistics | A device identifier derived from hardware identifiers with SHA-256, version, operating system, and CPU architecture; after success, it is not sent again during the same UTC day | Name, email address, conversations, prompts, or files |
| Product-usage statistics | A hardware-independent random UUID, UTC date, version, platform, and daily numeric counts for tasks, outcomes, and delivery signals | Conversations or prompts, outputs, Agent names or identifiers, task titles, usernames, email addresses, filenames, or paths |

The two identifiers are not derived from one another and never appear in the same request. Product statistics are aggregated locally by day and sent on the following day or when connectivity returns. The unsent queue is retained for no more than 30 days. Agent identifiers used to calculate the number of distinct Agents remain local; only the count is transmitted. The statistics implementation does not read or send user identity profiles, conversations, prompts, model outputs, file contents, Agent names, or task titles.

Turning the switch off immediately stops both reports and local product-usage counting, and deletes the local random statistics identifier and pending queue. Re-enabling it creates a new random identifier. Turning it off does not automatically delete data already transmitted. Server-side deduplication records may be retained for up to 400 days; numeric aggregates with device-level identifiers removed may be used for long-term trend analysis.

When connected to a remote instance, the settings page reads both this machine and the connected instance. A disagreement is shown as a mixed state; if the remote value cannot be read, the UI explicitly reports that its state is unknown. Turning the switch off attempts to apply the choice to both sides. A remote write failure does not roll back the setting on this machine.

### Performance and Error Diagnostics

**Send performance and error diagnostics** is a separate switch. It is off by default and requires **Send Usage Statistics**. It sends performance timings and aggregate counts to Tencent Cloud. Error reports may also contain sanitized stack traces, related logs, and up to the 10 most recent user or assistant messages, which may include conversation content. Long content may be truncated. Thinking and file attachments are excluded. Tencent also processes the connection IP and inferred region.

Read the description beside the switch before enabling it. Turning either switch off stops new diagnostic reports. These reports differ from installation and product-usage statistics, which exclude conversation content.

## Agreement Versions and Re-consent

The Privacy Policy and Terms of Service have independent version numbers. DesireCore records the version and acceptance time for each agreement locally. On first use, when a record is missing, or whenever either agreement publishes a new version, the app presents the current versions and requires explicit agreement again before opening the main interface. The app and website show only the currently effective versions and provide no historical-version viewer.

## Exporting Data

### Export a Regular Backup

1. Open **Settings → Data & Privacy → Export Data**. Wait for the categories and estimated sizes to load.
2. Keep the categories you need. To back up conversations only, click **Deselect All**, then select **Conversations**. The button becomes **Export (1)**; the number is the selected category count.
3. Click **Export (1)**. Choose a location and filename in the system save window, then save.
4. Wait for the export to finish and check that the ZIP file exists at the chosen location. Canceling the save window does not complete the export.

![Regular backup export with only Conversations selected and Export (1) available](/img/user-guide/settings/data-privacy/privacy-export-selection-en.png)

The close button at the top right keeps your unfinished category selection. **Cancel and discard selection** discards it. Backups contain private content, so store them in a location you trust.

### Backup vs. Device Migration

**Export Data** and **Migrate to New Device** have different semantics:

| | Regular backup | Migrate to New Device |
|---|---|---|
| Primary purpose | Create a restore point for this device and identity | Carry identity and data to another device |
| Identity handling | Does not replace or remap the user identity | The target can replace its identity or merge into its current identity |
| Required content | Categories are selectable | Agents and system configuration are required; other categories are optional |
| API keys | Not included | Eligible user-managed compute Provider API keys can be included explicitly and encrypted |
| Conflicts | Handled by imported category | Merge mode resolves user data, Agents, Teams, and keys as semantic units |

Use a regular backup as a same-device restore point. For another device, use the migration wizard so the package contains source identity and version metadata. That metadata lets the target correctly handle identity-scoped profiles, preferences, private memory, and related data.

Available categories depend on the data on this device. Use the scan results as your guide. Common categories include:

| Category | Includes |
|----------|----------|
| Agent Configs | AgentFS repositories, persona, principles, memory, skills, workflows, team definitions, and relationship memory |
| Skills | Global and custom skills |
| Conversations | Session messages, receipts, history |
| System Config | Compute, storage, and code repository settings |
| Tasks and Workflows | Task boards, workflows, and portable system state |
| Media | Media resources created or referenced in conversations and tools |
| Mail | Local mail data and rules |
| Workspace Files | Selected work directory files |
| Audit Logs | API audit, tool-call audit, and related metrics |

Exports exclude or separately handle runtime directories, caches, device identifiers, and the original local secrets store.

:::tip Backup Advice
Before upgrading or bulk-editing Agents, create a regular backup. When migrating onto a device that already contains data, the import flow also requires a restore point unless you explicitly accept the risk and skip it.
:::

### Optional Compute API Key Migration

API keys never follow a regular backup automatically. The device-migration wizard can optionally carry only keys that you entered for a compute Provider, manage yourself, and that can be explicitly bound to that Provider configuration.

It excludes:

- DesireCore account sessions and official cloud-compute credentials
- Credentials managed by OAuth, a CLI, or another external sign-in flow
- Sign-in state managed by subscription or command-line tools such as Claude or Codex
- Object storage, code hosting, mail, and other non-compute-Provider credentials

When you opt in, DesireCore still never archives the original `config/secrets.json`. Eligible keys are deduplicated into a separate encrypted payload. The migration passphrase is processed with scrypt (`N=2^17`, `r=8`, `p=1`) and the payload is protected with AES-256-GCM authentication and encryption. The passphrase must contain at least 12 characters. DesireCore neither saves it nor can recover it if lost.

On import, you may skip keys without affecting any other migrated data. To import them, unlock the payload with the migration passphrase. An incorrect passphrase, tampered package, or damaged payload prevents key import. If the target already has a key for the same Provider, choose per key whether to keep the local value or use the imported value. Replace mode defaults to the imported value; merge mode defaults to the local value. Imported keys are marked unverified, so verify connectivity and permissions again on the new device.

:::warning An encrypted migration package is still sensitive
Encryption reduces exposure if the package leaks; it does not replace careful handling. Store the package separately from its passphrase, do not import an untrusted or suspicious package, and securely remove copies you no longer need. Copying the entire data root manually instead of using in-app export may also copy the local secrets store, so treat that copy as credential-bearing data.
:::

## Importing Data

DesireCore reads the package marker and distinguishes a regular backup from a migration package. A backup lets you choose categories to restore. A migration package enters the identity-migration flow. It checks structure, duplicate Agents, skill or Team conflicts, large workspace files, and path accessibility.

### Restore a Regular Backup

1. Back up your current data and finish any running tasks first.
2. Open **Settings → Data & Privacy → Import Data**. Select the backup ZIP in the system file window and click Open.
3. Review the categories and estimated size, keeping only what you want to restore. To restore conversations only, check **Conversations**, then click **Import (1)**.
4. Wait for the service to recover and the page to refresh automatically. Return to the conversation list and check the history. Keep the app open during processing.

Before confirming, **Cancel and discard selection** exits without restoring data. If no preview appears after selecting a file, check that you clicked Open in the system file window. If it still fails, check that the file is a complete backup exported by DesireCore.

### Device Migration

For a migration package from a different identity, choose one of two modes:

- **Use as this device's new identity**: use the package identity and data; data under the current identity is no longer accessed as the active identity
- **Merge into current identity**: retain the local identity, remap imported user data to it, and resolve conflicts item by item

When the target already has user-created Agents, the flow requires a regular backup as a rollback point unless you explicitly accept the risk and skip it. Import stops the Agent service and interrupts running tasks. A regular backup refreshes the page automatically after restoration. For device migration, follow the wizard’s restart instructions.

## Clearing Local Data

You can clear local data by category:

| Category | Includes |
|----------|----------|
| Conversations | Chat messages, session history, receipts |
| Agents | Agent configuration, persona, memory, and skills |
| Skills | Global skills; built-in skills reinstall automatically |
| Compute | LLM providers, model lists, compute nodes |
| Storage | S3 or object storage connection settings |
| Code Hosting | GitHub, Gitee, Gitea connection settings |
| User Profile | Identity, avatar, memory library, approval preferences |
| Market Data | Marketplace repository cache |
| Cache and Logs | Usage indexes, relation graph cache, logs, rebuildable data |

:::danger
Clearing data is irreversible. For troubleshooting, clear cache and logs first instead of deleting agents or user profiles.
:::

## Privacy Guarantees

- **Local-first**: Core data is stored on your device by default. See the [Privacy Policy](../../privacy.md) for the data sent by online features and optional reporting.
- **Key protection**: in-app export always excludes the original local secrets store; eligible compute API keys enter a migration package only as a separate encrypted payload after explicit opt-in
- **Transparent calls**: AI requests, tool calls, and external service interactions can be audited
- **Minimal telemetry**: installation and product-usage statistics contain only device/random identifiers, version, platform, and numeric counts; they exclude conversations, prompts, outputs, Agent names, task titles, and file paths, and can be disabled with one switch
- **Exportable audit**: audit logs can be exported as an independent category

## Sensitive Scenario Advice

- Use local models or trusted private model services for highly sensitive content
- Review API Audit in Activity to confirm which provider receives data
- Keep confirmation enabled for command execution, file writes, and external sends
- Use a regular backup for same-device recovery and the migration wizard for moving devices
- Create a rollback point first, and keep a key-bearing migration package separate from its passphrase
