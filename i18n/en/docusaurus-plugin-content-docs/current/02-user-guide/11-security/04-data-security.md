---
title: Data Security
description: Learn how DesireCore protects your data security, including local storage, encryption, and API call data flow.
keywords: [data security, encryption, local storage, API Key, privacy, third-party]
---

# Data Security

Data security was a core consideration from the beginning of DesireCore's design. This page helps you understand how your data is protected.

## Local-First Architecture

Agent configurations, conversation history, skills, and settings are kept on your device by default. You can view, export, or delete them as needed. A local model can keep inference on the device. Online features such as cloud inference, remote connections, and third-party integrations still send the data needed for the operation to the relevant service. See the [Privacy Policy](../../privacy.md).

## API Key Secure Storage

When you configure AI providers, you need to enter an API Key. DesireCore's protection measures for API Keys:

- **Centralized local store**: Keys managed by DesireCore are kept in `config/secrets.json`; compute Provider configuration stores only an `apiKeyRef`
- **File permissions**: Platforms with POSIX permissions restrict the secrets file to the current user; other platforms rely on OS account and directory access controls
- **Agent access controls**: Built-in file tools, content search, and command approval block Agents from directly reading the protected secrets file
- **Constrained destination**: A BYOK value is not uploaded to DesireCore servers as configuration. When a model request is made, it is used only as authentication for the endpoint configured for that Provider

OAuth, CLI, or subscription sign-in may be managed by the corresponding external tool or operating-system mechanism. These credentials are different from API keys managed by DesireCore and are excluded from optional API-key migration.

## Online Models and Other Connected Features

When you use DesireCore Cloud or an online model with your own key, the request goes to the selected compute service. It may include messages, system instructions, attachments, file excerpts, and tool results. Your own key authenticates the request to the configured endpoint. Other connected features may send the data needed for the operation to the relevant service; third parties handle what they receive under their own policies.

You can inspect call records under API Audit in Activity. Whether request or response bodies are visible depends on your local capture settings.

## Data Encryption

- **Transmission encryption**: Supported online services use HTTPS/TLS by default. The final security of a custom Provider depends on the user-configured endpoint; do not use plaintext HTTP in production
- **Local secrets protection**: The secrets file relies on the OS account, file permissions, and device security. Enable FileVault, BitLocker, or equivalent full-disk encryption
- **Migration encryption**: A regular backup excludes the original secrets file. Only after explicit opt-in are eligible compute API keys processed with scrypt and placed in a separate AES-256-GCM migration payload
- **Local data**: Other local files primarily rely on operating-system permissions. Do not assume that the whole data directory or a regular backup is encrypted by DesireCore

:::warning Responsibility when migrating keys
DesireCore does not save the migration passphrase. Store it separately from the migration package and never import an untrusted package. Imported keys are reset to an unverified state; verify their permissions, billing ownership, and connectivity on the new device. A raw copy of the whole data directory may contain the local secrets file and has a different risk profile from an in-app regular backup.
:::

## Usage Statistics and Optional Diagnostics

Send Usage Statistics is on by default. You can turn it off under **Settings → Data & Privacy**. It controls two kinds of pseudonymous statistics:

- **Installation statistics**: A hashed device identifier, client version, operating-system platform, and CPU architecture. After a successful report, the same installation does not report again on the same UTC day.
- **Product usage statistics**: Aggregate counts such as task outcomes, tagged with a separate random statistics identifier. Counts are aggregated locally by UTC day and sent the next day or after connectivity returns. Neither kind of statistics sends conversations, prompts, model output, or file contents.

If your client offers Send performance and error diagnostics, it is off by default and available only while Send Usage Statistics is on. If enabled, it sends performance timings and aggregate counts to Tencent Cloud. Error reports can also include sanitized stack traces, related logs, and up to 10 recent user or assistant messages. File attachments are not included. Turning either switch off stops new diagnostics reports. This is separate from local API audit body capture and diagnostic bundles you export locally. See [Data & Privacy settings](../10-settings/06-data-privacy.md) and the [Privacy Policy](../../privacy.md).

## Update Security

DesireCore's automatic updates ensure security through:

- Update packages are downloaded from the official server (`download.desirecore.net`)
- macOS versions are notarized by Apple
- You can manually control update timing on the "About" page

## Security Recommendations

To maximize protection of your data security, we recommend:

1. **Enable Disk Encryption**: Turn on the operating system's full-disk encryption feature
2. **Regular Backup**: Use **Export Data** for same-device recovery, and use **Migrate to New Device** with a rollback point when changing devices
3. **Review API Calls**: Regularly check API audits in activity records to confirm data flow meets expectations
4. **Use Local Models**: For highly sensitive tasks, consider using locally deployed models like Ollama
5. **Manage API Key Permissions**: Set minimum necessary permissions for API Keys in AI provider backends
