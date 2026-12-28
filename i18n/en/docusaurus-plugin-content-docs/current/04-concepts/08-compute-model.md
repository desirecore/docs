---
title: Compute Model
description: Understanding DesireCore's compute architecture — bring your own keys, choose your own engines, multi-vendor support
keywords: [compute, Compute, BYOK, vendor, model selection, API Key]
---

# Compute Model

## What is the Compute Model

DesireCore itself doesn't provide AI models, but helps you **connect and manage** various AI services. Like a computer doesn't generate electricity itself, but can use different power sources — you can connect to grid power, use batteries, or even solar.

You can connect to vendors with your own API keys (BYOK), sign in for official cloud compute, or connect to a model service you deploy yourself. Choose the connection method, then the model and its intended use.

## BYOK — Bring Your Own Key Mode

BYOK is short for **Bring Your Own Key**.

### Understanding BYOK

Imagine bringing your own ingredients to a shared kitchen. You choose the supplier and purchase plan, while the kitchen helps you cook. The purchase channel, price and delivery route still depend on the service you choose.

In DesireCore:

- Obtain an API key from the chosen vendor and configure the connection according to its requirements.
- Check that the model is enabled and available, then select it for chat or another intended use.
- BYOK model fees follow the selected vendor and account's billing rules; other connected services may charge separately.
- Online inference sends the messages and context needed to generate a reply, potentially including attachment-related content and tool results. The actual route may include an aggregator or a configured compatibility relay; not every connection is direct.

### Advantages of BYOK

| Advantage | Description |
|-----------|-------------|
| **Verifiable Billing Source** | Check actual charges against the vendor bill, not only estimates in the picker |
| **Free Choice** | Configure and verify several services, then switch among available models |
| **Choice of Data Route** | Consider the actual endpoint, relay and service privacy policy before sending material |
| **Verifiable Costs** | Check vendor prices, usage and any other connected services for total cost |

## Multi-Vendor Support

These are vendor or connection examples from the released catalog, not a live list of available models. Access depends on the account, connection method, region, credentials, version and service status. Check availability in compute settings, the cloud account panel and the model picker.

### International Vendors

| Vendor | Check the Connection | Check the Model |
|--------|----------------------|----------|
| OpenAI | Endpoint, protocol and account | Chat, tools and vision |
| Anthropic | Actual API or authorized plugin connection | Available models and limits |
| Google | Endpoint, credentials and account region | Vision input and context limits |
| Mistral AI | Current connection | Model purpose and price |
| xAI | Current connection | Context limits and tool support |
| Cohere | Current service and protocol | Chat or retrieval-related needs |
| Perplexity | Current service and protocol | Required search capability |

### Domestic Vendors

| Vendor | Check the Connection | Check the Model |
|--------|----------------------|----------|
| DeepSeek | Endpoint, credentials and account | Chat, reasoning and tool capability |
| Alibaba Tongyi Qianwen | Current connection and region | Required modalities and context limits |
| Volcano Doubao | Current service and authorization | Chat, audio or other use |
| Moonshot AI Kimi | Current connection and account | Context limits and tool support |
| Zhipu GLM | Current connection | Chat, programming and tools |
| Baidu Wenxin | Current service and credentials | Required modalities and model limits |
| Tencent Hunyuan | Current connection | Chat and required tools |

### Aggregation Platforms

| Vendor | Description |
|--------|-------------|
| OpenRouter | Aggregation connection; check the actual model, route, price and policy |
| SiliconFlow | Aggregation connection; check the actual model, usage billing and policy |

### Local Deployment

| Vendor | Description |
|--------|-------------|
| Ollama | Connect to downloaded models running locally or explicitly connect to remote Ollama; a successful connection does not prove local inference |
| Local Whisper | Local speech recognition service, subject to the host and service status |

A downloaded model confirmed to run on your device can avoid online inference, but signing in, updates, statistics and other connected features are not automatically disabled.

### Creative Generation

| Vendor | Service Type |
|--------|-------------|
| Stability AI | Image generation connection example |
| Kuaishou Kling | Video generation connection example |

## Model Selection Strategy

There are three different choices: setting default mappings by purpose, explicitly selecting a model for the current conversation, and configuring the sources and priority order for the current agent's automatic selection. Automatic selection is not permission to use unauthorized or unavailable vendors.

| Service Type | Applicable Scenarios | Capabilities to Check |
|--------------|---------------------|---------------------------|
| chat | Daily conversation, complex tasks and reasoning | Chat, reasoning or tools |
| fast | Simple tasks, quick response | Latency and task requirements |
| reasoning / responses (legacy compatibility) | Older configurations | New chats generally use chat; these entries need not be configured separately |
| vision | Image understanding | Image input |
| embedding | Text vectorization | Embeddings |
| tts | Speech synthesis | Audio output |
| asr | Speech recognition | Audio input |

For example, choose a lower-cost model for daily chat and explicitly choose a suitable chat model for reasoning tasks. Do not infer capability from a model name or price alone. Connection verification may only check the catalog or connectivity, or may send a minimal inference probe; it cannot guarantee success on a real task. Requests to a paid service may incur charges.

## Official Cloud Compute

After signing in to your DesireCore account, you can use official cloud compute where supported by your account and edition. It uses the account-managed `desirecore-cloud` connection, synchronizes the account's available model catalog and can coexist with BYOK.

- Usage is based on subscriptions or credits; available quota, models and billing depend on your account.
- Relative cost multipliers and price estimates in the model picker (where visible) are for comparison, not the final bill.
- Official cloud compute commits not to persist ordinary model inference request and response bodies on its servers. Billing metadata is handled under the applicable privacy policy. This does not mean inference material stays offline or extend the commitment to all upstream processing, asynchronous tasks or other connected features.

If material must not leave the device, verify the actual deployment and request path rather than relying on the labels "BYOK" or "official cloud compute." See [Data and Privacy](../06-faq/05-data-privacy.md) for the full boundaries.

In the official v10.0.235 release, when model pricing is visible, the chat model list and compute connection details show a **Free** badge for account-synced official cloud models that meet the zero-price criteria: all four input, output, cache-read, and cache-write ratios must be explicitly zero for token billing, or the effective unit price must be explicitly zero for non-token billing. The badge applies to the specific model entry in the current connection, not every model with the same name. Personal connections, missing quotes, and entries with only some billing components set to zero do not receive this badge. An absent badge does not establish that a model is paid, because pricing may not be visible. The badge does not mean unlimited quota or free use of other services; check the available models, quota, and actual usage charges for the current account.

## Generative vs. Chat Models

Models dedicated only to image, video, music or speech generation do not appear as ordinary chat models. They are invoked through their corresponding generation services, tools or skills, such as `GenerateImage` and `GenerateVideo`. Chat-capable multimodal models may also support media input or output, but check the selected model, capability and request route. The chat model picker filters explicitly unavailable or deprecated entries by chat capability and availability; appearing in a catalog does not mean a model was invoked or can complete the present task.

## Next Steps

- Want to see details of all supported vendors? Read [Supported AI Vendors List](../05-more/04-supported-providers.md)
- Want to understand how to configure compute services? Read [Compute Service Configuration](../02-user-guide/10-settings/04-compute-service.md)
- Want to select models for different tasks? Read [Model Selection](../02-user-guide/02-conversations/04-model-selection.md)
