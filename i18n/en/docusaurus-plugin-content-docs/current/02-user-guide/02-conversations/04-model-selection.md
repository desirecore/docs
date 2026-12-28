---
title: Selecting AI Models
description: Learn how to select and switch between different AI models in DesireCore
keywords: [AI model, model selection, Provider, API Key, model switching, default model]
---

# Selecting AI Models

DesireCore supports connecting to multiple AI model providers (Providers), and you can choose automatic or fixed model selection for subsequent requests during a conversation. Different models have different characteristics in capability, speed, and cost, and choosing the right model can give you a better experience.

## Model Selector

In an agent's conversation, find the button in the message composer that displays a model name or **Automatic selection** (combined with thinking depth). A narrow layout may show only a model icon. Select this button to open the model picker.

- **Automatic selection** means the system will determine a suitable model when you send a message, rather than having already selected a specific model.
- When a specific model is shown, also check the compute source to distinguish identically named models on different connections.
- An orange notice can indicate that a previously selected model is unavailable or that catalog loading failed. If the catalog is being prepared or read, wait or follow the retry prompt.

## Selecting a Model

1. **Automatic selection** — Let the system select a model suited to the request from allowed compute sources. Open **Automatic selection settings** beside the option to select and reorder sources for the current agent and save. Changing only those settings does not change fixed mode to automatic selection.
2. **Specific model** — Search by name or filter by **Compute source** and **Model vendor**. Confirm both the model name and connection source. If the explicitly specified source or model becomes unavailable, fixed selection does not silently switch to another source or model.

In the v10.0.235 model picker, enter a model name, vendor, or compute source in the search box. If a search or filter hides your current fixed model, select **Locate current model** to clear the search and filters and return to it. With a nonempty search, pressing Enter selects a result directly only when there is exactly one selectable result. With several results (for example, models with the same name from different connections), the first Enter only focuses the first result. Check the source before confirming.

Entries display names, compute sources, and some capability labels, with a dot marking the selected item. Hover over an entry to see model information, context window, and any pricing information available. Prices, credit ratios, and capability details depend on the source and the information shown; they do not establish that a request was performed or a charge confirmed.

:::tip Scope
Model selection in ordinary agent conversations is saved to the **current agent's** model configuration, not reset when the window closes. Other conversations and future conversations with the same agent can be affected. This does not change the global app default. Switching applies to subsequent requests, not to a request already sent. If an attached agent is managed by a different instance, follow that instance's configuration and available controls.
:::

## Thinking Depth

With a fixed model that declares controllable thinking capability, the model picker offers **Thinking depth**. The available levels depend on the model and connection protocol:

In v10.0.235, the thinking slider at the bottom of the picker shows only levels supported by the current model. Drag to preview a level and release to save it; cancelling the drag does not commit the selection.

| Option | Behavior | Good for |
|--------|----------|----------|
| **Auto (model default)** | Sends no explicit thinking parameter and follows the model or provider default | When you do not know the model's best setting |
| **Off** | Attempts to send the provider-specific disable setting | Simple questions and latency-sensitive work |
| **Fastest / Fast / Balanced / Deep / Deepest / Extreme** | Explicitly enables thinking at a relative depth | Tasks ranging from routine analysis to difficult reasoning, code, and long-running work |

The system's global default is Balanced. The effective value is resolved in the order **current conversation selection → agent model setting → global default**, subject to the levels the model actually supports. In ordinary conversations, selecting thinking depth also saves the agent's default thinking level for future topics to inherit. Automatic selection assigns thinking automatically; controls are unavailable where controllable thinking is not supported.

Deeper thinking usually takes longer and may cost more or use more of your subscription allowance. Compare answer quality, response time, and provider usage after changing the setting.

| Model support | What to expect |
|---|---|
| Only some levels supported | Only supported selections are shown or accepted; an incompatible earlier selection falls back to a supported level or Auto. |
| Thinking mandatory | An explicit Off level is not offered. |

If the selected fixed model and connection support speed control, **Speed** also appears beside the thinking slider. Choose from the available levels: **Model default**, **Standard**, **Fast**, or **Ultrafast**. Speed and thinking depth are separate settings: changing the speed does not change the selected thinking level. Color and animation indicate the effective speed, not an actual speed multiplier.

A speed choice applies to the next turn; acceleration may use more allowance, and actual response time depends on the model and current load. The available choices also depend on connection capabilities, plan, and workspace. If speed controls are absent, that does not mean the model cannot reason, and changing thinking depth should not be taken as enabling acceleration.

## Capabilities and Availability

The model picker filters models according to capabilities and the current scenario:

- The list is filtered by enabled connections, model catalogs, and declared capabilities. Models known to have failed verification, been retired, or be unsupported by the current client may be absent from the selectable list.
- Dedicated image generation, video generation, and text-to-speech models cannot be used for chat merely because they generate media; some generative-media entries may appear but remain disabled.
- Vision-capable models are suited to image understanding. Scanned PDFs also require the content to be readable or convertible; a vision label does not guarantee direct reading of every PDF. A thumbnail, model selection, and the model actually receiving an image are different stages.
- A listed model, saved connection, or available status does not establish that the model is downloaded locally, that the account has permission at this moment, that every feature works, or that the current call succeeded. Check compute availability and its evidence as needed. Availability checks and real requests may incur charges.

## Model Unavailable Warning

If a previously selected model is unavailable for the following reasons, the interface may show an orange warning:

- **Provider Disabled** — The model's Provider is turned off in settings
- **Provider Removed** — The Provider has been deleted from the configuration
- **Model Removed** — The model has been removed from the Provider's available list

Expired login, exhausted quota, certificate errors, or missing capabilities can also block use. Check the corresponding source, then follow the prompts to sign in again, refresh the catalog, check availability, or choose a suitable model. You can also explicitly switch to **Automatic selection**.

If the model availability notice explicitly says that this request was not sent, this particular request was rejected at local admission before being sent to the model service. This does not establish that earlier requests were unsent, unreceived, or uncharged. Upstream errors and missing responses require their own execution evidence. After fixing a quota or certificate problem, check that model's availability in the compute center or choose another model.

## API Key Not Configured

If a connection that requires an API key lacks valid credentials, open **Settings > Compute Services** and configure and check it according to that source's requirements. Connections may use API keys, account sign-in, or a local service without a key; not every source needs a manually entered key.

After signing in and successfully synchronizing your account, DesireCore Cloud compute appears in the resource panel without manually entering its API key. Actual usage follows the account, model, and service pricing rules. Displayed prices and relative consumption ratios are references; use the corresponding usage and billing records for actual cost.

For a model running in Ollama on this machine, confirm that Ollama is running locally, the model is downloaded, and the endpoint is reachable. Ollama and custom connections can also point to remote hosts; the provider name alone does not establish local inference. If material strictly must stay on-device, prefer a verified fixed local model and endpoint, check the scope of automatic selection sources, and separately confirm that online tools and other compute calls will not send the material to external services.

## Configuring Default Model

To modify the globally default model:

1. Open "Settings" (gear icon in lower left)
2. Go to "Compute Services" or through the "Compute" entry in the resource manager
3. Set the default model for each service type in "AI Services > Default Mapping". This is the global fallback; it does not override an agent's explicit fixed model or automatic selection policy.

:::info Local First
Manually entered API keys are managed by the running instance, using configuration and credential storage beneath its actual data root. Different editions and connected instances do not necessarily use the same fixed path. When the connection is used, the relevant credentials authenticate the service. Do not paste keys into chat or public screenshots. Protect the instance account, disk, and backups; see [Compute Service Configuration](../10-settings/04-compute-service.md#api-key-security) for the complete boundary.
:::

## Model Selection Recommendations for Common Scenarios

| Scenario | Recommended Choice | Reason |
|------|---------|------|
| Daily Chat | Chat model with suitable response time and pricing | Meet daily needs first; compare actual usage and speed |
| Complex Reasoning / Long Text Analysis | Model with suitable reasoning support and context window | Verify important conclusions and source details |
| Code Assistance | Model suited to code tasks that supports tool calls | Check actual tool execution and generated results |
| Quick Q&A | Lightweight or lower-overhead model | Adjust for more complex tasks |
| Image Understanding | Vision-capable model | Confirm actual image submission, not just a thumbnail |

## Next Steps

- Learn about [Chat History](./05-chat-history.md) functionality
- Check [Managing Conversations](./06-managing-conversations.md) to understand conversation organization
- See [Compute Service Configuration](../10-settings/04-compute-service.md) for cloud compute, API keys, and model validation
