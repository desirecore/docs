---
title: Data Security
description: Learn how DesireCore protects your data security, including local storage, encryption, and API call data flow.
keywords: [data security, encryption, local storage, API Key, privacy, third-party]
---

# Data Security

Data security was a core consideration from the beginning of DesireCore's design. This page helps you understand how your data is protected.

## Local-First Architecture

DesireCore is **local-first**. Agent configurations, chats, skills, and settings are saved on your device by default. You can revisit past chats, organize your files, or export a backup on the device. View, export, or delete local data as needed.

:::info Why local-first?
Keeping a local copy means you can revisit yesterday’s chat without reconnecting to the model. For material you’d rather not send to an online model, consider a downloaded model running on your device, such as an Ollama local model. A local endpoint alone does not prove that inference or other connected features stay on the device. When you use cloud models, remote connections, or third-party integrations, check what the feature needs to send.
:::

## API Key Secure Storage

When you configure a provider using your own API key, enter the corresponding key. The following protection measures and boundaries are based on released `v10.0.228`:

- **Centralized local store**: Keys managed by DesireCore are kept in `config/secrets.json` under the current instance's data root; compute Provider configuration uses `apiKeyRef` to reference the key. Current writes encrypt this secrets file. Normal reads of older plaintext files attempt migration to encrypted storage, retaining the existing content if migration fails
- **File permissions**: When writing the secrets file, the app attempts to restrict it to owner-only read and write on platforms supporting POSIX permissions. Other platforms rely on OS account and directory access controls
- **Agent access controls**: Built-in file reads and content search have separate path checks for protected runtime secrets files. Command execution has denial rules and approval checks. These are distinct protection layers, not operating-system sandbox isolation for arbitrary command processes
- **Constrained purpose**: A BYOK value is not uploaded to DesireCore servers as configuration merely because a compute Provider is configured. When an online request uses your own key, the key authenticates the applicable Provider request endpoint. Inspect actual API Audit evidence to investigate a particular request destination

OAuth, CLI, or subscription sign-in may be managed by the corresponding external tool or operating-system mechanism. These credentials are different from API keys managed by DesireCore and are excluded from optional API-key migration.

## Online Models and Other Connected Features

Say you ask an online model to summarize a document. The model service may receive your question and the document content used for the task:

```mermaid
flowchart LR
    accTitle: Data flow when an online model summarizes a document
    A["On your device<br/>Your question and<br/>the relevant document"]:::info --> B["Selected<br/>online model"]:::special
    B --> C["Reply returns<br/>to your device"]:::info
```

A request can also include system instructions, attachments, file excerpts, or tool results. Your own API key authenticates the request to the endpoint you configured. Remote connections and third-party integrations may send the data they need to carry out the operation. Each third-party service handles the data it receives under its own policies. See the [Privacy Policy](../../privacy.md).

:::tip Want to check where a request went?
Find the matching historical request under **Operations → Diagnostics → Proxy Audit → Model requests**. Inspect the available request information and evidence. For **MCP server instruction evidence** in released `v10.0.228`, open the **Prompt** section of the audit detail:

- **Assembly**: candidate instructions selected into context do not establish that a protocol payload was prepared or submitted.
- **Protocol payload prepared**: the request object was prepared; this does not establish actual submission.
- **Submitted**: the final serialized request was handed to the underlying transport. This does not establish supplier receipt, completed response or model reading. An attempt cancelled before submission is not counted as sent. Unknown submission or incomplete transport coverage must remain unknown for the corresponding submission facts.
- **Response status**: response headers received or no response observed, for example, are observations for individual attempts. Response headers do not establish receipt of the complete model reply. Without an observed response, supplier receipt remains unknown. Inspect available response content and actual tool-call records to determine outcomes.

A missing body does not prove a request was never submitted. Detected model-copy transformations, omission of marked instruction bodies when copying for sharing, and local body-recording settings are separate. No detected change does not guarantee that sensitive information is absent; the shared copy does not prove outbound redaction. Inspect bodies and attachments before sharing. See [Audit Trail](./03-audit-trail.md) for the full evidence fields and their interpretation.
:::

### How do I change what API Audit saves?

Open **Operations → Diagnostics → Proxy Audit → Model requests → Recording**. Released `v10.0.228` defaults to recording request and response bodies, skipping raw streaming chunks, and retaining records for 30 days including the current UTC day. Some switches may be locked by environment variables. Check the settings for your current instance.

Turning off the corresponding body or stream-chunk recording flag affects only subsequent requests. It does not block model requests or immediately delete previous records. Turning it back on does not backfill older bodies. After you shorten retention, the app attempts to remove expired records by UTC date on subsequent successful writes.


## Data Encryption

- **Transmission encryption**: Supported online services use HTTPS/TLS by default. The final security of a custom Provider depends on the user-configured endpoint; do not use plaintext HTTP in production
- **Local secrets protection**: Encryption of the secrets file still requires OS account, file permission, and device protection. Do not assume the whole data directory is encrypted or that the secrets file is safe to share. Enable FileVault, BitLocker, or equivalent full-disk encryption
- **Migration encryption**: A regular backup excludes the original secrets file. Only after explicit opt-in are eligible compute API keys processed with scrypt and placed in a separate AES-256-GCM migration payload
- **Local data**: Other local files primarily rely on operating-system permissions. Do not assume that the whole data directory or a regular backup is encrypted by DesireCore

:::warning Responsibility when migrating keys
DesireCore does not save the migration passphrase. Store it separately from the migration package and never import an untrusted package. Imported keys are reset to an unverified state; verify their permissions, billing ownership, and connectivity on the new device. A raw copy of the whole data directory may contain the local secrets file and has a different risk profile from an in-app regular backup.
:::

## Usage Statistics and Optional Diagnostics

Send Usage Statistics is on by default. You can turn it off under **Settings → Data & Privacy**. It controls two kinds of pseudonymous statistics:

- **Installation statistics**: A hashed device identifier, client version, operating-system platform, and CPU architecture. After a successful report, the same installation does not report again on the same UTC day.
- **Product usage statistics**: Aggregate counts such as task outcomes, tagged with a separate random statistics identifier. Counts are aggregated locally by UTC day and sent the next day or after connectivity returns. Neither kind of statistics sends conversations, prompts, model output, or file contents.

If you want to help troubleshoot slowdowns or failures, look for **Send performance and error diagnostics** on the same settings page. It is available only in some clients, is off by default, and requires Send Usage Statistics to be on.

When enabled, it sends timing data and aggregate counts to Tencent Cloud. Error reports can also include sanitized stack traces, related logs, and up to 10 recent user or assistant messages. File attachments are not included. Leave diagnostics off if you do not want to send those reports. Turning either switch off stops new reports.

That switch does not control local API Audit body capture or diagnostic bundles you export yourself. See [Data & Privacy settings](../10-settings/06-data-privacy.md) and the [Privacy Policy](../../privacy.md).

## Update Security

DesireCore's automatic updates ensure security through:

- Update packages are downloaded from the official server (`download.desirecore.net`)
- macOS versions are notarized by Apple
- You can manually control update timing on the "About" page

## Security Recommendations

To maximize protection of your data security, we recommend:

1. **Enable Disk Encryption**: Turn on the operating system's full-disk encryption feature
2. **Regular Backup**: Use **Export Data** for same-device recovery, and use **Migrate to New Device** with a rollback point when changing devices
3. **Review API Calls**: Regularly check API Audit in Operations and use observed transport and response evidence to verify data flow. Do not assert an outcome where coverage is unknown
4. **Use Local Models**: For highly sensitive tasks, consider using locally deployed models like Ollama
5. **Manage API Key Permissions**: Set minimum necessary permissions for API Keys in AI provider backends
