---
title: Configure API Key
description: Step-by-step guide to obtain and configure API Keys from various AI providers to connect DesireCore to AI services.
keywords: [API Key, configuration, OpenAI, Claude, DeepSeek, Gemini, SiliconFlow, provider]
---

# Configure API Key

Use your own API key for a provider, or connect to a local Ollama service without a key. If official cloud compute is already available to your account, you do not need another key. See [User Profile](../02-user-guide/10-settings/07-user-profile.md) for account and cloud features.

| Connection | Prepare first |
| --- | --- |
| Your own API key | The provider’s API base URL, protocol, and an authorized key; check billing and balance |
| Local Ollama | Run Ollama on this machine and prepare a model; no API key is required |
| Official cloud compute | Sign in and check available models and credits; this page does not walk through sign-in or purchases |

## Page Navigation

- [Configure a connection](#configuring-in-desirecore)
- [Local Ollama without a key](#local-ollama-no-api-key-required)
- [Obtain a provider key](#provider-api-key-guides)
- [Check status and verify](#verifying-the-connection)
- [Troubleshooting](#troubleshooting)

## What is an API Key?

An API Key is like a "key" to access AI services. Each AI provider (such as OpenAI, Anthropic, DeepSeek, etc.) offers API services — you need to register on their website, obtain an API Key, and then enter it in DesireCore so it can call the corresponding AI models.

:::info Cost Information
Calls made with your own API key are billed by the corresponding provider. Official cloud compute consumes the applicable subscription allowance or credits. Pricing and usage multipliers vary by model.
:::

## Configuring in DesireCore

### 1. Open Add connection

1. Select **Settings → Compute** to open **Compute → AI Services**.
2. Click **Add connection** to open **Add Provider**.
3. For your own key, choose **Custom API**. You do not need to find a brand in an older provider-selection list first.

![Linux v10.0.223 AI Services page with the Add connection entry](/img/user-guide/settings/compute/compute-entry-en.png)

The images were captured in the real Linux `v10.0.223` app. Existing connections will change what appears in the list.

### 2. Enter the URL and Key

1. Enter a **Display Name** so you can identify the connection later.
2. In **Base URL**, enter the API base address supplied by the provider, rather than its website homepage. Do not append a request path such as `/chat/completions` yourself.
3. Choose **Billing** and the API protocol for your provider’s access method. **Pay as you go** and **Coding Plan** require their own authorized URLs and credentials. A chat subscription does not necessarily include API access.
4. Enter the **API Key** and select only services supported by that endpoint. For conversations only, keep **Chat** selected.
5. Click **Save**. If a name, URL, or service is missing, complete that field and save again.

![Current Linux v10.0.223 Custom API form with billing, base URL, protocol, and an empty API Key](/img/getting-started/api-key/api-key-custom-en.png)

:::note Credentials and Transport
On the default local instance, your key is kept in permission-protected secret storage, while provider configuration holds a reference. Verification and calls send it as an authentication credential to the connection’s configured endpoint. Use trusted addresses and HTTPS for remote APIs. Never place a real key in chats, screenshots, or public issue reports. Also check that a remote instance is trusted before using it. See [compute configuration and API key security](../02-user-guide/10-settings/04-compute-service.md#api-key-security).
:::

### 3. Check the Saved Connection

Select the saved connection and open **Connection settings** to check the URL and key status. A blank key can be saved, but the connection is **Disabled** and the key is **Not configured**. You can add it later; saving this record does not make a model callable.

![A saved local example remains Disabled with its API key Not Configured](/img/user-guide/settings/compute/compute-saved-disabled-en.png)

The loopback URL in this image is an example with no running service. Use your actual endpoint instead of copying it for a cloud provider. After saving a key, check the model as described below; saving a connection is separate from passing verification.

## Local Ollama: No API Key Required

1. Install and run Ollama on this machine, and prepare the model you want to use.
2. Open **Settings → Compute → AI Services → Add connection** and select **One-click Ollama**.
3. Check the URL, which defaults to `http://localhost:11434/v1`. **Display Name** is optional, and this local loopback connection needs no key.
4. Click **Detect and Configure**. If **Ollama is not running. Please start Ollama first** appears, check the local service, address, and port before retrying.
5. After detection succeeds, inspect the connection and model list. A reachable service with no installed models still needs a model before you can chat.

![Detect and Configure reports that local Ollama is not running; this is not a successful connection](/img/user-guide/settings/compute/compute-ollama-error-en.png)

## Provider API Key Guides

DesireCore supports over 20 AI providers. Below are instructions for the most commonly used ones.

### OpenAI (GPT Series)

OpenAI offers models like GPT-5 and GPT-4, and is one of the world's most well-known AI providers.

| Item | Info |
|------|------|
| Website | [platform.openai.com](https://platform.openai.com) |
| Billing Currency | USD |
| Key Models | GPT-5, GPT-4.1, GPT-4o |
| Key Capabilities | Chat, code, reasoning, vision, voice, image generation |

**Steps to obtain:**

1. Visit [platform.openai.com](https://platform.openai.com) and sign up or log in
2. Click **API keys** in the left navigation
3. Click **Create new secret key**
4. Name your key (e.g., "DesireCore") and click Create
5. Copy the generated key (starts with `sk-`) and store it securely

:::warning Keep Your Key Safe
The API Key is only shown once — copy and save it immediately. If you lose it, you'll need to create a new one.
:::

### Anthropic (Claude Series)

Anthropic offers the Claude series of models, known for safety and long-context processing capabilities.

| Item | Info |
|------|------|
| Website | [console.anthropic.com](https://console.anthropic.com) |
| Billing Currency | USD |
| Key Models | Claude Opus 4.6, Claude Sonnet 4.5 |
| Key Capabilities | Chat, code, reasoning, vision, long-context |

**Steps to obtain:**

1. Visit [console.anthropic.com](https://console.anthropic.com) and sign up or log in
2. Go to **Settings** > **API keys**
3. Click **Create Key**
4. Copy the generated key (starts with `sk-ant-`)

### DeepSeek

DeepSeek is a leading AI company from China, offering high-value conversational and reasoning models.

| Item | Info |
|------|------|
| Website | [platform.deepseek.com](https://platform.deepseek.com) |
| Billing Currency | CNY |
| Key Models | DeepSeek V3.2, DeepSeek R1 |
| Key Capabilities | Chat, code, reasoning, multilingual |

**Steps to obtain:**

1. Visit [platform.deepseek.com](https://platform.deepseek.com) and sign up or log in
2. Go to the dashboard and click **API Keys**
3. Create a new API Key and copy it

### Google (Gemini Series)

Google offers Gemini series models with ultra-long context windows (up to 1 million tokens).

| Item | Info |
|------|------|
| Website | [aistudio.google.com](https://aistudio.google.com) |
| Billing Currency | USD |
| Key Models | Gemini 2.5 Pro, Gemini 2.5 Flash |
| Key Capabilities | Chat, code, reasoning, vision, ultra-long context |

**Steps to obtain:**

1. Visit [aistudio.google.com](https://aistudio.google.com)
2. Click **Get API Key**
3. Select or create a Google Cloud project
4. Copy the generated API Key

### SiliconFlow

SiliconFlow is an AI inference service platform from China that aggregates various open-source models (such as Qwen), with some models offering free credits.

| Item | Info |
|------|------|
| Website | [siliconflow.cn](https://siliconflow.cn) |
| Billing Currency | CNY |
| Key Models | Qwen3 Coder 480B, Qwen3 235B |
| Key Capabilities | Code, reasoning, multilingual, free embeddings |

**Steps to obtain:**

1. Visit [siliconflow.cn](https://siliconflow.cn) and sign up or log in
2. Go to the dashboard and find the **API Keys** page
3. Create a new key and copy it

## More Providers

In addition to the providers listed above, DesireCore also supports:

| Provider | Highlights | Billing Currency |
|----------|-----------|-----------------|
| Tongyi Qwen (DashScope) | By Alibaba Cloud | CNY |
| Doubao (Volcengine) | By ByteDance | CNY |
| Moonshot (Kimi) | Company behind Kimi | CNY |
| Zhipu AI | GLM model series | CNY |
| Baichuan | Chinese LLM | CNY |
| Lingyiwanwu | Yi model series | CNY |
| MiniMax | Chinese multimodal models | CNY |
| Baidu (ERNIE Bot) | By Baidu | CNY |
| Tencent (Hunyuan) | By Tencent | CNY |
| iFlytek (Spark) | By iFlytek | CNY |
| Mistral | European AI company | USD |
| xAI (Grok) | Founded by Elon Musk | USD |
| Cohere | Enterprise AI services | USD |
| OpenRouter | AI model aggregation platform | USD |
| Perplexity | Search-augmented AI | USD |
| Ollama | Run open-source models locally | Free |

Use **Add connection → Custom API** for your own key. Ollama has a separate keyless detection flow. Match the URL, protocol, and supported services to the information supplied by the provider.

## Verifying the Connection

Distinguish connection status from model status:

| Visible status | What it confirms |
| --- | --- |
| **Disabled** | The connection is currently off. If you turned it off intentionally, only enable it if you need it. Follow the relevant prompts for retired connections or if a client update is required. |
| Key **Not configured** | Add credentials only if the provider requires a key. For a local Ollama service, use the key-free setup above. |
| **Configured** | The connection settings are saved. Verify the model you plan to use separately. |
| **Credential or catalog check passed** | The credential check or catalog lookup succeeded. Test inference or media generation separately. |
| **This inference check passed** | The model responded successfully to this test request. |

To check a specific model:

1. Select the connection, open **Models**, and find **Verify** on the target model.
2. Read its hint and check billing first. A chat-model check may send a real minimal inference request; it is not a free formatting check.
3. Wait for the specific result. If it fails, check the endpoint, credential permissions, model name, and connectivity. **Configured** on a connection alone does not prove the model works.
4. Once a chat model is available, choose a **Conversation default** and continue to [Your First Conversation](./05-first-conversation.md).

## Troubleshooting

### Add connection is missing

An unfinished draft may change the entry to **Resume connection setup**. Click it to return to the form. Closing the editor does not necessarily discard that draft.

### API Key reported as invalid

- Check that the key was copied completely (no extra spaces at the beginning or end)
- Confirm the key is still valid and the account has sufficient balance
- Verify your network can reach the corresponding API endpoint

### Network connection failed

- Confirm your network can access the provider's API address
- If you have difficulty accessing overseas services, try providers with regional servers (e.g., DeepSeek, SiliconFlow)
- Check if any firewall or proxy settings are blocking HTTPS requests

### Not sure which provider to choose

:::tip Recommendations
- **Best value**: **DeepSeek** — affordable, low latency, strong multilingual capabilities
- **Best capabilities**: **Anthropic Claude** or **OpenAI GPT** — top performance on complex reasoning and code tasks
- **Want to try for free**: **SiliconFlow** — some models offer free credits
- **Need ultra-long context**: **Google Gemini** — supports up to 1 million token context
:::

After configuring your API Key, you can start your [First Conversation](./05-first-conversation.md)!
