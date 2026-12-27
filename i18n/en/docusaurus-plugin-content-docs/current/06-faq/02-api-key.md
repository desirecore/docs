---
title: API Key and Connection Issues
description: Resolve common issues related to API Key configuration, model connections, and providers
keywords: [API Key, connection timeout, model unavailable, Provider, vendor, configuration]
---

# API Key and Connection Issues

## Where do I configure the API Key?

1. Select **Settings → Compute** to open **Compute → AI Services**.
2. For a new connection, click **Add connection → Custom API**. Enter the **Display Name**, provider-supplied **Base URL**, **Billing**, **API Protocol**, and **API Key**. Select only services supported by the endpoint, then click **Save**.
3. For an existing connection, select it and open **Connection settings → Edit** to check its address and credentials.

![Linux v10.0.224 Custom API form with an empty key, billing and protocol fields, and Save](/img/faq/api-key/faq-custom-en.png)

If the entry says **Resume connection setup**, click it to return to an unfinished form. See [Compute Services](../02-user-guide/10-settings/04-compute-service.md#adding-and-verifying-providers) for the full walkthrough.

Use the API base address supplied by a trusted provider, rather than its website homepage or a specific request path. Use HTTPS for remote APIs. Verification and calls send the key as a credential to your configured endpoint. Keep real keys out of screenshots, chats, and public issue reports.

## "API Key invalid" prompt?

Read the specific error instead of relying on a color or a generic message:

1. **Match the key to the access method**: check for missing characters, expiry, or revocation. Pay-as-you-go APIs and Coding Plans may require different URLs and keys; a chat subscription does not necessarily include API access.
2. **Check the address, protocol, and model permissions**: use the endpoint for the key’s provider, project, and region, and confirm access to the target model.
3. **Check usage and billing in the provider console**: an empty balance, spending cap, or plan limit is different from an invalid key string.

HTTP status codes help narrow the issue, but the provider’s actual message takes precedence:

| Message | Check first |
| --- | --- |
| **401 / 403** | Credentials, project/model permissions, and account or region restrictions. Do not repeatedly paste or publicly share the key |
| **404** | Base URL, API protocol, request path, or model name. This does not directly prove that the key is invalid |
| **429** with `rate_limit`, request-frequency, or concurrency details | Follow the provider’s retry delay, reduce concurrency and request frequency, and avoid repeatedly clicking Verify |
| **429** with `insufficient_quota`, balance, quota, or spending-limit details | Check the relevant API account’s balance, budget, usage, and plan. Waiting or slowing requests alone may not fix it |

A 429 response does not prove a successful model inference check. When asking for help, share a redacted status code, message, model name, and time; remove keys, authentication headers, and private endpoint details.

## Connection timeout?

If requests to the model API frequently time out:

1. **Check the actual API address**: opening the provider’s website does not prove that the device or running instance can reach its API endpoint. Check the Base URL, DNS, proxy, VPN, and firewall.
2. **Check where the service runs**: for a remote instance, `localhost` refers to that instance’s machine. Do not assume it reaches Ollama on your own computer.
3. **Use only provider-approved endpoints**: before changing region or gateway, confirm the URL, protocol, and key scope. Never send credentials to an unfamiliar address or bypass TLS certificate verification.
4. **Separate timeouts from rate limits**: for 429, follow the specific message as described above. If the task is already recovering, read the network banner below before sending the same task again.

### What do the network banners in chat mean?

:::info Effective version
`v10.0.178+` (layered network banners and recovery in chat).
:::

DesireCore evaluates the local Agent Service, device connectivity, and model-provider reachability separately instead of relying only on whether the operating system reports a Wi-Fi connection:

| Banner | Meaning | What to do |
|------|------|------|
| **Network unreachable. Waiting for recovery** | The public network, DNS, proxy, or route is currently unavailable | Check DNS, proxy, VPN, and system networking. The original run is suspended and resumes automatically; do not repeatedly resend it |
| **Model provider temporarily unreachable. Retrying** | Only the current Provider is degraded; other network access may still work | Wait for automatic retries or switch to another available Provider |
| **Network issue. Confirming task status** | Connectivity just changed and DesireCore is reconciling the original run with the backend | Wait for reconciliation to avoid creating a duplicate run |
| **Connecting to local service** | The desktop app is reconnecting to its local Agent Service; this is independent of public-network status | If it persists, restart DesireCore and check whether local security software is blocking it |

After connectivity returns, DesireCore reconciles the existing session before deciding whether to keep waiting or resume retries. Resend manually only after the UI explicitly marks the run as failed.

## A model shows "unavailable"?

Select the connection and check **Connection settings** and **Models** separately rather than relying on list colors:

| Reason | What to do |
| --- | --- |
| Connection disabled | Check whether you turned it off intentionally and enable it only if needed. Follow the relevant prompts for retired connections or required client updates. |
| Key not configured | A Custom API connection can be saved as disabled with a blank key. Add credentials according to the access method; use the separate key-free setup for local Ollama. Saving the connection does not make a model callable. |
| Connection deleted, or selection points to an old connection | Add an authorized connection again, then select the correct provider and model |
| Model name, protocol, or supported service does not match | Check the provider’s model catalog and capabilities. A chat-only endpoint is not automatically an image or speech service |
| Missing permissions, exhausted quota, or retired model | Read the specific message and check authorization, usage, and available models in the provider console |

## How to add a custom Provider?

**Custom API** accepts the address, protocol, key, and service types supplied by a provider or your own gateway; it is not limited to OpenAI-compatible APIs. Follow the steps at the start of this page, save the connection, then check its models.

Local Ollama has a separate entry:

1. Run Ollama on the machine running DesireCore and prepare the model you want to use.
2. Open **Add connection → One-click Ollama** and check the URL, which defaults to `http://localhost:11434/v1`. **Display Name** is optional.
3. Click **Detect and Configure**. This form does not require an API key. If detection fails, check the service, address, and port; a failure is not a successful configuration.
4. After configuration completes, check the discovered models and select the conversation model you want to use.

![Linux v10.0.224 One-click Ollama form with the loopback URL, no-key explanation, and Detect and Configure](/img/faq/api-key/faq-ollama-en.png)

:::tip How can I use Ollama offline?
Choose a downloaded local model, check its source, and confirm that Ollama runs it on your device. Even with `localhost` and a blank key, Ollama can use a cloud model, send data online, and incur charges. Cloud models may require an account, internet access, and available quota. See [Ollama Cloud](https://docs.ollama.com/cloud).
:::

## Will API calls incur charges?

With your own API key, the corresponding provider bills usage. Official cloud compute uses the applicable subscription allowance or credits. Ollama cloud models follow their service’s billing rules; local models still use your device resources.

- **Save connection** stores your settings without running inference.
- **Detect and Configure** contacts the Ollama service you entered and reads its model information.
- **Model verification** may run inference and incur charges. Check the cost notice before selecting **Verify All Models**.
- Conversations and tool tasks may make several requests. Prices also depend on the model, input/output, context, media, and provider billing rules.

Reference prices in the UI do not replace your bill. Check pricing, balance, and usage in the actual provider or cloud-service console, and set budgets and alerts.

## Multiple Providers configured with similar models, which one is used?

Check the model and connection selected in the current conversation. To set a default, use **Compute → AI Services → Conversation default**. Identical model names can come from different providers, endpoints, and accounts with different permissions and costs. Do not infer the active connection from list order.

If the current model is unavailable, fix that connection or explicitly choose another available model. Do not assume the app will switch to the first provider automatically. See [model selection](../02-user-guide/10-settings/04-compute-service.md#default-model-mapping).

## How to verify if the API Key is configured correctly?

After saving, check Connection settings, then open **Models** to verify a specific model when needed. Read the displayed status; a saved record, automatic detection, or a green card is not complete evidence of a successful model call.

| Status | What it confirms |
| --- | --- |
| **Disabled** | The connection is currently off. If you turned it off intentionally, only enable it if you need it. Follow the relevant prompts for retired connections or if a client update is required. |
| Key **Not configured** | Add credentials only if the provider requires a key. For a local Ollama service, use the key-free setup above. |
| **Configured** | The connection settings are saved. Verify the model you plan to use separately. |
| **Credential or catalog check passed** | The credential check or catalog lookup succeeded. Test inference or media generation separately. |
| **This inference check passed** | The model responded successfully to this test request. |

Confirm the target model, permissions, and cost before verification. Handle failures according to their specific errors. An old result does not replace a new check after a key, URL, or permission change. See [model verification](../02-user-guide/10-settings/04-compute-service.md#verification-results).
