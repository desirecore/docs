---
title: Frequently Asked Questions
description: The most common questions and answers about DesireCore, quickly resolving your confusion during use
keywords: [FAQ, frequently asked questions, help, troubleshooting, DesireCore]
sidebar_position: 0
---

# Frequently Asked Questions

Here you can find answers to the most common questions when using DesireCore. If your question is not listed here, feel free to contact us through feedback channels.

## Quick Answers

### Does DesireCore require an internet connection?

Online models, sign-in, and updates need access to the relevant services. You can read saved conversations, browse local Agent data, or run inference with an already configured local model without a cloud model.

### Which operating systems are supported?

**macOS**, **Windows**, and **Linux** desktop platforms are supported. Web, Android, iOS, and HarmonyOS versions are under development.

### Is my data secure?

Core data such as Agent configurations, memory, and conversation history is kept on your device by default. If you use cloud inference or other online features, data needed for the operation may be sent to the relevant service. DesireCore Cloud commits not to persist ordinary model-inference request or response content on its servers. Necessary metadata for authorization and billing is handled under the current privacy policy. This commitment does not extend to every upstream service, asynchronous task, or other connected feature. If material can be sent to the cloud but is unsuitable for third-party online models that retain content, you can choose DesireCore Cloud. If data must not leave your device, use a model confirmed to run locally and check other connected features. DesireCore-managed API keys are kept in a protected local secrets store. See [Data and Privacy Issues](./05-data-privacy.md).

### How do I add new tools to a Companion?

Access external tools through the MCP (Model Context Protocol). After adding an MCP server configuration in Companion, check that the connection is enabled and reachable, and complete authorization if needed. Confirm that the tool has been discovered and is permitted for the current Agent, then check the actual invocation result.

### Which AI models are supported?

DesireCore supports multiple model providers, including OpenAI, Anthropic (Claude), Google, DeepSeek, MiniMax, and others. Choose DesireCore Cloud, an online model using your own API key, or a configured local model. Calls using your own key are billed by the relevant provider; DesireCore Cloud uses the applicable subscription allowance or credits. Model validation may also incur charges. See [API Key and Connection Issues](./02-api-key.md) for details.

### What is the purpose of Receipts?

Open the receipt to review recorded steps, tool calls, and results. Check edited files directly. For sent or published content, verify the outcome in the destination service.

## Browse by Category

Have a specific issue? Go to the corresponding category for detailed answers:

| Category | Common Questions |
|------|---------|
| [Installation and Startup](./01-installation.md) | Installation failure, startup white screen, version updates |
| [API Key and Connection](./02-api-key.md) | Invalid key, connection timeout, model unavailable |
| [Conversation Issues](./03-conversations.md) | Message failure, slow replies, lost history |
| [Agent Issues](./04-agents.md) | Installation failure, reset Agent, memory issues |
| [Data and Privacy](./05-data-privacy.md) | Data storage location, backups, confirming the scope of local cleanup |
| [Performance Issues](./06-performance.md) | Memory usage, disk space, GPU, optimization methods |
| [Delegation and Collaboration](./07-delegation.md) | Delegation progress, team collaboration, receipt viewing |
| [Automation Issues](./08-automation.md) | Schedule vs heartbeat, timed tasks, periodic tasks |
