---
title: Data and Privacy Issues
description: Learn about DesireCore's data storage locations, security measures, and privacy protection
keywords: [data security, privacy protection, data storage, backup, delete data, API Key security]
---

# Data and Privacy Issues

## Where is data stored?

DesireCore uses a local-first architecture. Core data, such as Agent configurations, conversation history, and generated files, is stored on your device by default. Common local locations include:

| Data Type | Storage Location | Description |
|---------|---------|------|
| Companion Data | `~/.desirecore/agents/` | Configuration, skills, memory, etc. |
| Skill Files | `~/.desirecore/skills/` | Global skills |
| User Configuration | `~/.desirecore/config/` | User profile, avatar |
| Marketplace Cache | `~/.desirecore/market/` | Local copy of marketplace repository |
| App Cache | System app data directory | Temporary cache, can be safely deleted |

## Is API Key storage secure?

DesireCore keeps the API keys it manages in a protected local secrets store. Compute Provider configuration contains references rather than key values. Agent file tools and commands are restricted from directly reading that secrets file, and platforms with POSIX permissions limit it to the current user. Configuring a compute Provider does not upload the key to DesireCore servers.

OAuth, CLI, or subscription sign-in credentials may be managed by the corresponding external tool or operating-system mechanism. They are outside the API-key migration scope.

:::warning
Local protection does not make the data root safe to share. Copying all of `~/.desirecore/` may also copy `config/secrets.json`. Protect your OS account, enable full-disk encryption, and treat a raw directory copy as credential-bearing data.
:::

## Where is conversation content sent?

When you use DesireCore Cloud or an online model with your own key, the messages and context needed to generate a reply are sent to the selected compute service. Depending on the task, that context may include attachments, file excerpts, or tool results. Other online features, such as remote connections and third-party integrations, may also send the data needed for the operation to the relevant service. How that data is handled depends on the service. See the [Privacy Policy](../privacy.md).

:::tip
A local model such as Ollama keeps model inference on your device. It does not turn off sign-in, update checks, usage statistics, or other online features, which have their own data flows.
:::

## How to back up data?

Create a regular backup from **Settings > Data & Privacy > Export Data**. This is the recommended restore point for the same device and identity. It supports category selection and excludes caches, device identifiers, and the original local secrets store.

Other backup methods:

1. **System backup** — Protect the data directory with tools such as Time Machine or Windows Backup
2. **Manual copy** — Quit DesireCore, then copy `~/.desirecore/` to a controlled location
3. **Version control** — Companion repositories use Git; push only content you have explicitly determined is safe to share

:::warning
A system backup or raw directory copy is different from in-app export and may contain `config/secrets.json`, account sessions, logs, and caches. Encrypt the backup medium, restrict access, and never commit or send the entire data directory.
:::

## How to migrate data to another computer?

1. On the old computer, open **Settings > Data & Privacy > Migrate to New Device**
2. Choose the migration categories; Agents and system configuration are required
3. To carry eligible keys, explicitly select API-key migration and set a migration passphrase of at least 12 characters
4. Install DesireCore on the new computer and preferably update it to the same or a newer version than the exporter
5. Open **Import Data**, select the migration package, and choose whether to use the package identity or merge into the local identity
6. If importing keys, enter the migration passphrase and resolve same-Provider conflicts by keeping the local or imported value
7. Restart DesireCore, then verify connectivity and permissions for each imported key

A regular backup and a device migration have different semantics. A backup is for same-device recovery and never carries API keys. A migration package contains identity metadata and carries only eligible user-managed compute Provider API keys after explicit opt-in. The original `config/secrets.json` is never placed in an in-app package.

The key payload uses a migration passphrase processed with scrypt and is encrypted with AES-256-GCM. DesireCore does not save or recover the passphrase. Account sessions, official cloud compute, OAuth- or CLI-managed credentials, and other non-compute credentials are excluded and must be authorized again.

:::warning
If the target already has important data, create the regular backup required by the import flow. Migration stops the Agent service, interrupts running tasks, and may replace identity or configuration. Never import a migration package from an untrusted source.
:::

## How to completely delete all data?

To thoroughly clear all local data from DesireCore:

1. Close the DesireCore application
2. Delete the `~/.desirecore/` directory
3. If you used a sign-in managed by OAuth, a CLI, or a subscription tool, sign out and clear its credentials according to that tool's instructions
4. Uninstall the application
5. Clear application cache directory (optional)

## How can I protect data when using third-party APIs?

Use trusted HTTPS endpoints. Before sending, check the message, attachments, and context that tools may supply. Keep passwords and other unnecessary sensitive data out of the task. Third-party services handle the data they receive under their own privacy policies and terms.

## What data does DesireCore itself collect?

**Send Usage Statistics** is enabled by default and can be turned off at any time under **Settings → Data & Privacy**. While enabled, DesireCore sends two categories of pseudonymous statistics: installation statistics containing a device hash identifier, version, operating system, and CPU architecture; and product statistics containing a random statistics identifier, date, version, platform, and aggregate numeric counts such as task outcomes.

The statistics do not involve the user's own data. DesireCore does not read or send usernames, email addresses, account profiles, conversations, prompts, model outputs, artifacts, filenames, file contents, paths, Agent names or identifiers, or task titles for this purpose. Turning the switch off stops transmission and local product counting and deletes the local random statistics identifier and pending queue. See the [Privacy Policy](../privacy.md) and [Data & Privacy settings](../02-user-guide/10-settings/06-data-privacy.md).
