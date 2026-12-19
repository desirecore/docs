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

DesireCore is **local-first**. You can look through saved chats and Agent files offline, and run inference on your device if you already have a local model set up. You need a connection when you use an online model, sign in, or check for updates.

### Which operating systems are supported?

**macOS**, **Windows**, and **Linux** desktop platforms are supported. Web, Android, iOS, and HarmonyOS versions are under development.

### Is my data secure?

Agent memory, configurations, skills, and chats are saved on your device by default. If you use an online model or another connected feature, the relevant service receives the data needed for that operation. DesireCore-managed API keys are kept in a local secrets store. A regular backup made with Export Data does not include the original secrets file. See [Data and Privacy Issues](./05-data-privacy.md).

### How do I add new tools to a Companion?

Access external tools through the MCP (Model Context Protocol). Simply add MCP server configuration in the Companion's settings, and the Companion will automatically discover and register available tools.

### Which AI models are supported?

DesireCore supports multiple model providers, including OpenAI, Anthropic (Claude), Google, DeepSeek, MiniMax, and others. You need to configure the API Key for each provider yourself. See [API Key and Connection Issues](./02-api-key.md) for details.

### What is the purpose of Receipts?

Receipts record the complete evidence chain of each Companion execution and are the core embodiment of DesireCore's auditability. Through receipts, you can: see what the Companion specifically did, understand the reasoning process, and verify operation results.

## Browse by Category

Have a specific issue? Go to the corresponding category for detailed answers:

| Category | Common Questions |
|------|---------|
| [Installation and Startup](./01-installation.md) | Installation failure, startup white screen, version updates |
| [API Key and Connection](./02-api-key.md) | Invalid key, connection timeout, model unavailable |
| [Conversation Issues](./03-conversations.md) | Message failure, slow replies, lost history |
| [Agent Issues](./04-agents.md) | Installation failure, reset Agent, memory issues |
| [Data and Privacy](./05-data-privacy.md) | Data storage location, backup methods, complete deletion |
| [Performance Issues](./06-performance.md) | Memory usage, disk space, GPU, optimization methods |
| [Delegation and Collaboration](./07-delegation.md) | Delegation progress, team collaboration, receipt viewing |
| [Automation Issues](./08-automation.md) | Schedule vs heartbeat, timed tasks, periodic tasks |
