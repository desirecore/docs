---
title: Supported AI Providers
description: Common AI providers, integration protocols, and model configuration examples for DesireCore.
keywords: [providers, Provider, AI models, API, OpenAI, Claude, DeepSeek]
---

# Supported AI Providers

The provider catalog in formal `v10.0.228` supports preset-data updates. The client version, running instance, whether a connection is enabled, credentials, and model-admission conditions affect what is actually available. The links below retain the original provider categories. **This is not a complete list of currently available models, a price sheet, or a live compatibility test.** A catalog name does not establish access for your account or support for every service type.

**How to find a suitable model**

1. Open **Settings → Compute Service → AI Services**. Check the running instance, then select a provider connection. Ordinary APIs, subscriptions such as Coding Plans, account-managed connections, and DesireCore Cloud can have different authorization and billing arrangements. Do not reuse keys across unrelated accounts or endpoints.
2. Review the connection's display name, Base URL, API format, account permissions, and service types. For a custom API, use the trusted endpoint for that account; do not infer the protocol from a model name. Some models require Responses API, others Chat Completions or Messages, and media can use another endpoint.
3. In the current connection's **Models** list, select the model you need. Check chat, reasoning, tools, vision, embedding, speech, or media capabilities, context length, and availability. For example, if you look for GPT-6.1 Sol, Claude Sonnet 5.5, or Claude Opus 5.5, use the model ID and protocol under the current connection; these names are not availability promises. If it is unavailable or requires a client update, follow the displayed reason. A successful catalog refresh is not successful inference; identically named models can use different connections.
4. Saving configuration is not a model invocation. Verify an individual model as needed; credential or catalog verification is different from a successful test invocation. Verification may incur fees, so avoid repeated bulk tests just to diagnose catalog issues. In a conversation, select a model under the intended connection; automatic selection remains constrained by allowed sources and capability requirements.

See [Compute Service Configuration](../02-user-guide/10-settings/04-compute-service.md) and [AI Model Selection](../02-user-guide/02-conversations/04-model-selection.md).

**How to read prices and usage**

Check the billing method for the actual connection, not an identically named model under another connection. Bring-your-own API prices and settlement depend on the provider account, API, and current terms. Subscriptions can have usage and expiry limits. DesireCore Cloud uses applicable subscription quotas or credits, not the currency and prices of a separately configured API.

- Chat requests can count input, output, caching, and other usage separately. Media and search services may charge by invocation, duration, character, or other units. Do not compare unlike units directly.
- Displayed prices are reference information from configuration or the catalog; they do not replace the actual bill. Missing prices or failed verification do not establish a zero charge.
- A conversation or Agent task may involve several model and tool requests. Review connection verification, catalog checks, and inference usage separately. When a quota, account, or connection error appears, check the actual error rather than blindly retrying.

In formal v10.0.235, if the edition permits price display, hover over a model in the conversation model picker (keyboard focus can also display details). The relative consumption rate in the list is a usage-price reference compared with a baseline model: it combines 75% of the effective input ratio and 25% of the effective output ratio, excluding cache reads and writes. The baseline is the group's default model with valid ratios, or the group's lowest combined-ratio model if no such default exists. It is not actual generation speed or the total cost of completing the same task. Compare the same source and billing method. If the list shows only an input price, a ratio, or `—`, do not infer the entire consumption amount from it.

For token-billed DesireCore Cloud models, details can show estimated credits per million tokens for input, output, cache reads, and cache writes when the corresponding information is available. A missing row may mean that data was not returned or its estimate is zero, not that the whole request is free. Models billed by invocation, duration, or characters show credits per unit when unit-price data is available; duration-based pricing may also identify whether input or output duration is billed. For example, if a fictional model displays about 200 credits per million input tokens, 10,000 input tokens billed at that rate would cost about 2 credits. This is an input estimate only, before output, caching, other requests, or service charges, not an actual plan quote. Use the account bill and actual usage for settlement.

v10.0.235 changes the USD-to-CNY conversion fallback to 7.3 when local compute pricing configuration is missing or cannot be read. This is a configuration fallback, not a live foreign-exchange rate, a guarantee that every model settles at that rate, or an actual credit exchange ratio. When pricing configuration is available, check the current connection, billing units, and actual provider or DesireCore Cloud account bill; do not recalculate actual charges from a fallback value alone.

:::tip Generation models
Services such as `image_gen`, `video_gen`, `music_gen`, `tts`, and `asr` are selected according to actual capabilities and default mappings, then invoked by the relevant tool or feature. Do not assume a media model is an ordinary chat model.
:::

The following familiar entries are represented in the source-managed catalog for formal v10.0.228 (which may include historical, restricted, or disabled entries). This is not a live provider directory. Check the platform for its current regions, subscription, API, model IDs, and pricing.

The Base URLs and API formats below are bundled ordinary-API preset examples from formal v10.0.228, not a live endpoint list. Follow the current application connection settings and official provider documentation. A model under the same connection can override its default format. Do not mix ordinary API endpoints with subscription or account-managed credentials.

## International Providers

### OpenAI

| Info | Details |
|---|---|
| Source-catalog access reference | OpenAI API; separate Codex Plan connection |
| Ordinary API preset example | `https://api.openai.com/v1` / OpenAI Chat Completions |
| Official entry | [platform.openai.com](https://platform.openai.com/api-keys) |
| Before configuring | Check whether the selected model requires Chat Completions or Responses. Codex Plan credentials and quotas are not interchangeable with ordinary API access. |

### Anthropic

| Info | Details |
|---|---|
| Source-catalog access reference | Anthropic API; separate Claude Plan connection |
| Ordinary API preset example | `https://api.anthropic.com` / Anthropic Messages |
| Official entry | [console.anthropic.com](https://console.anthropic.com/) |
| Before configuring | Check Messages protocol, models available to the selected account, and tool support. Do not treat Claude Plan as an ordinary API key. |

### Google

| Info | Details |
|---|---|
| Source-catalog access reference | Google API |
| Ordinary API preset example | `https://generativelanguage.googleapis.com/v1beta` / Google Generative AI |
| Official entry | [aistudio.google.com](https://aistudio.google.com/) |
| Before configuring | Check the supported protocol and actual model capability; distinguish chat from embedding. |

### Mistral AI

| Info | Details |
|---|---|
| Source-catalog access reference | Mistral API |
| Ordinary API preset example | `https://api.mistral.ai/v1` / OpenAI Chat Completions |
| Official entry | [console.mistral.ai](https://console.mistral.ai/) |
| Before configuring | Check the actual protocol, tools, and context; a code model is not necessarily compatible with every tool. |

### xAI

| Info | Details |
|---|---|
| Source-catalog access reference | xAI API |
| Ordinary API preset example | `https://api.x.ai/v1` / OpenAI Chat Completions |
| Official entry | [console.x.ai](https://console.x.ai/) |
| Before configuring | Check the model ID, reasoning support, and accepted input types. |

### Cohere

| Info | Details |
|---|---|
| Source-catalog access reference | Cohere API |
| Ordinary API preset example | `https://api.cohere.ai/compatibility/v1` / OpenAI Chat Completions |
| Official entry | [dashboard.cohere.com](https://dashboard.cohere.com/) |
| Before configuring | Chat, embedding, and reranking are different purposes; verify the connection and model declarations. |

### Perplexity

| Info | Details |
|---|---|
| Source-catalog access reference | Perplexity API |
| Ordinary API preset example | `https://api.perplexity.ai` / OpenAI Chat Completions |
| Official entry | [perplexity.ai](https://www.perplexity.ai/) |
| Before configuring | A model with web search can incur search-related fees; consult the selected connection and provider billing. |

## China Providers

### DeepSeek

| Info | Details |
|---|---|
| Source-catalog access reference | DeepSeek API |
| Ordinary API preset example | `https://api.deepseek.com` / OpenAI Chat Completions |
| Official entry | [platform.deepseek.com](https://platform.deepseek.com/) |
| Before configuring | Check reasoning, tools, and vision against the current model ID and endpoint. |

### Alibaba Tongyi Qianwen (DashScope)

| Info | Details |
|---|---|
| Source-catalog access reference | DashScope API; separate Coding Plan and Token Plan connections |
| Ordinary API preset example | `https://dashscope.aliyuncs.com/compatible-mode/v1` / OpenAI Chat Completions |
| Official entry | [dashscope.console.aliyun.com](https://dashscope.console.aliyun.com/) |
| Before configuring | Review endpoints, authorization, and quotas separately for ordinary API, Coding Plan, and Token Plan. Check image and speech capabilities separately. |

### Volcano Engine Doubao

| Info | Details |
|---|---|
| Source-catalog access reference | Volcano Engine API; separate Coding Plan connection |
| Ordinary API preset example | `https://ark.cn-beijing.volces.com/api/v3` / OpenAI Chat Completions |
| Official entry | [console.volcengine.com](https://console.volcengine.com/) |
| Before configuring | Check region, project, model ID, and API address; do not assume a chat endpoint also provides media services. |

### Moonshot AI Kimi

| Info | Details |
|---|---|
| Source-catalog access reference | Moonshot API; separate Coding Plan connection |
| Ordinary API preset example | `https://api.moonshot.cn/v1` / OpenAI Chat Completions |
| Official entry | [platform.moonshot.cn](https://platform.moonshot.cn/) |
| Before configuring | Distinguish ordinary API from subscriptions; check the model ID and actual capabilities. |

### Zhipu GLM

| Info | Details |
|---|---|
| Source-catalog access reference | Zhipu API; separate Coding Plan and embedding connections |
| Ordinary API preset example | `https://open.bigmodel.cn/api/anthropic` / Anthropic Messages |
| Official entry | [open.bigmodel.cn](https://open.bigmodel.cn/) |
| Before configuring | Different connections may use different protocols. Check embedding and chat purposes, endpoints, and models separately. |

### Baidu Ernie

| Info | Details |
|---|---|
| Source-catalog access reference | Baidu API; separate Coding Plan connection |
| Ordinary API preset example | `https://qianfan.baidubce.com/v2` / OpenAI Chat Completions |
| Official entry | [console.bce.baidu.com](https://console.bce.baidu.com/) |
| Before configuring | Check account, endpoint, and model ID; do not mix ordinary API access and subscriptions. |

### Tencent Hunyuan

| Info | Details |
|---|---|
| Source-catalog access reference | Tencent API; separate Token Plan connection |
| Ordinary API preset example | `https://api.hunyuan.cloud.tencent.com/v1` / OpenAI Chat Completions |
| Official entry | [cloud.tencent.com](https://cloud.tencent.com/) |
| Before configuring | Check ordinary API and Token Plan access, quotas, and billing separately. |

### Other China Providers

| Provider | Ordinary API preset example (URL / protocol) | What to check | Official entry |
|---|---|---|---|
| Baichuan | `https://api.baichuan-ai.com/v1` / OpenAI Chat Completions | API: check the account and target model | [platform.baichuan-ai.com](https://platform.baichuan-ai.com/) |
| 01.AI Yi | No verified ordinary API endpoint in the formal bundled catalog; check the official site | The source catalog has an access identifier; verify whether current service is available | [platform.lingyiwanwu.com](https://platform.lingyiwanwu.com/) |
| MiniMax | `https://api.minimaxi.com/anthropic` / Anthropic Messages | Check API and Coding Plan protocol, account, and quota separately | [platform.minimaxi.com](https://platform.minimaxi.com/) |
| iFlytek Spark | `https://spark-api-open.xf-yun.com/v1` / OpenAI Chat Completions | Catalog includes Spark and another access entry; check the account and endpoint | [xinghuo.xfyun.cn](https://xinghuo.xfyun.cn/) |

## Aggregation Platforms

### OpenRouter

| Info | Details |
|---|---|
| Source-catalog access reference | OpenRouter aggregation API |
| Ordinary API preset example | `https://openrouter.ai/api/v1` / OpenAI Chat Completions |
| Official entry | [openrouter.ai](https://openrouter.ai/) |
| Before configuring | The same upstream name can have different access configurations. Check the full model ID, actual route, quota, and price; do not rely on a historical free-model list as a current availability promise. |

### SiliconFlow

| Info | Details |
|---|---|
| Source-catalog access reference | SiliconFlow aggregation API |
| Ordinary API preset example | `https://api.siliconflow.cn/v1` / OpenAI Chat Completions |
| Official entry | [cloud.siliconflow.cn](https://cloud.siliconflow.cn/) |
| Before configuring | Check model IDs, service types, regions, and actual billing for the selected connection. |

## Creative Generation

| Provider | Ordinary API preset example (URL / protocol) | Access purpose reference | Official entry |
|---|---|---|---|
| Stability AI | `https://api.stability.ai/v2beta` / Stability REST API | Image generation; check current models and billing | [platform.stability.ai](https://platform.stability.ai/) |
| Kling AI | `https://api.klingai.com/v1` / Kling Task API | Video generation; check task API, models, quotas, and fees | [klingai.com](https://klingai.com/) |

Use eligible models through the relevant media feature and check service type, default mappings, and billing. A successful connection or verification is not proof that media was generated.

## Local Deployment

| Provider | Service purpose reference | Requirements |
|---|---|---|
| Ollama | Chat and other supported capabilities | Use Ollama Quick Setup, formal preset example `http://localhost:11434/v1` (OpenAI Chat Completions). The address is relative to the running instance; check the model. Local detection does not require an API key |
| Local Whisper | Speech recognition | The current instance needs the relevant local speech capability and available resources; a catalog name does not establish readiness |

A keyless Ollama local address does not mean offline or free. Using cloud models through a local server can still require Ollama sign-in, network access, and quota, and may transmit data to the cloud. Direct Ollama Cloud API access requires appropriate credentials. See [Ollama official quickstart](https://docs.ollama.com/quickstart).

When data must stay on the device, use a downloaded model verified to run locally on the target machine, check the actual endpoint and fixed model, and separately check connected tools and other model requests for external transmission. Local inference still uses device resources.
