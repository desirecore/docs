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

When you use DesireCore Cloud or an online model with your own key, the messages and context needed to generate a reply are sent to the selected compute service. If you ask it to summarize a document, the relevant passages can go with the request, just as attachments or tool results can. Local conversation storage and model requests are separate. Earlier messages may also be sent as part of the current context; do not assume those messages stay on the device simply because the conversation is stored locally.

**DesireCore Cloud’s zero-retention commitment for inference content:** DesireCore Cloud commits not to persist ordinary model-inference request or response content on its servers. This includes prompts, submitted conversation context, attachment-related content sent with the request, tool results, and model responses. Necessary billing metadata is handled under the current Privacy Policy and is outside this zero-retention commitment for inference content. The zero-retention commitment does not mean data stays on the device or imply the same assurance for every upstream processing practice, asynchronous task, or other connected feature.

Remote connections and third-party integrations can also send data to the services they use. To find out how a service handles or retains data, check its policy, such as OpenAI’s data-use guidance or Anthropic’s privacy policy. For DesireCore itself, see the [Privacy Policy](../privacy.md).

:::tip
For material that may be sent to a cloud service but is unsuitable for third-party online models that retain content, you can use DesireCore Cloud. Verify that you selected the official cloud service and check whether the task uses other connected services. If the material must not leave the device or its required retention conditions cannot be confirmed, use a downloaded model running on your device, such as an Ollama local model. A local endpoint alone does not prove that inference stays on the device. Switching models does not turn off sign-in, update checks, usage statistics, or other connected features; check these as well if you need to work offline.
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

If you no longer need the data of a particular local instance, first check its actual data location. Different editions, development instances, and custom deployments may use different directories.

1. While the app is still running, switch to the local instance you intend to clear. In versions that provide this entry, open **Settings → Data & Privacy → Storage space → Technical details**. Confirm that it says “This computer” and check “Data location.” If it shows a remote device, an unknown location, or you cannot confirm which instance owns the directory, do not guess or delete a directory.
2. Back up any data you need to keep. Check whether the directory is shared with other instances or editions or contains data you still need; do not delete the whole directory until you understand the scope.
3. Quit the target instance completely. Delete only the confirmed local data directory that you no longer need. The unredirected standard edition typically uses `~/.desirecore/` as its default; this is only an example, not the location for every instance. Verify any shared data scope before deleting it; the directory name alone does not establish ownership.
4. If you also want to clear credentials managed by OAuth, a CLI, or a subscription tool, follow that tool’s instructions and first confirm this will not affect other instances or accounts you still use.
5. If you no longer need the application itself, you can uninstall it.

These steps concern local data; they do not erase data already received by third-party services or copies you previously shared.

## How can I protect data when using third-party APIs?

Use an HTTPS endpoint you trust. Before sending the task, check three things:

- **What did I put in the prompt?** Remove passwords, card numbers, and other details the task does not need.
- **What did I attach?** Include only the files needed and consider what the tools might pass to the model.
- **What will the service do with it?** Check the provider’s retention and data-use policies. Consider a model you have confirmed runs locally if the material cannot be sent to that service.

## What data does DesireCore itself collect?

**Send Usage Statistics** is enabled by default and can be turned off at any time under **Settings → Data & Privacy**. While enabled, DesireCore sends two categories of pseudonymous statistics: installation statistics containing a device hash identifier, version, operating system, and CPU architecture; and product statistics containing a random statistics identifier, date, version, platform, and aggregate numeric counts such as task outcomes.

The statistics do not involve the user's own data. DesireCore does not read or send usernames, email addresses, account profiles, conversations, prompts, model outputs, artifacts, filenames, file contents, paths, Agent names or identifiers, or task titles for this purpose. Turning the switch off stops transmission and local product counting and deletes the local random statistics identifier and pending queue. See the [Privacy Policy](../privacy.md) and [Data & Privacy settings](../02-user-guide/10-settings/06-data-privacy.md).

Usage statistics, local API Audit, and optional performance and error diagnostics have separate controls.

## Did the provider receive my request?

Open **Activity → API Audit**, find the request, and check the transmission details if available. An assembled request is ready to send. That status alone cannot confirm submission. Without a recorded response, delivery remains uncertain.

## Will requests still be sent if I turn off body recording?

Yes. **Recording** controls local storage. Earlier records may remain after you turn it off. A request can reach the provider even when its body is missing from the local record.

## What should I check before sharing an audit record?

Review the body and attachments for sensitive information. Redactions in a shared copy apply to that copy alone. They tell you nothing about which details the original request included.
