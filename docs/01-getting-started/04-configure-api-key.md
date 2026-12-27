---
title: 配置 API Key
description: 详细指引如何获取和配置各 AI 供应商的 API Key，让 DesireCore 连接 AI 服务。
keywords: [API Key, 配置, OpenAI, Claude, DeepSeek, Gemini, 硅基流动, 供应商]
---

# 配置 API Key

你可以使用自备 API Key 接入供应商，也可以连接不需要 Key 的本机 Ollama。已有可用的官方云端算力时，不必再配置自己的 Key；账号与云端能力见[用户档案](../02-user-guide/10-settings/07-user-profile.md)。

| 接入方式 | 开始前准备 |
| --- | --- |
| 自备 API Key | 供应商提供的 API 地址、接口协议和获准使用的 Key；确认计费方式与余额 |
| 本机 Ollama | 在本机运行 Ollama，并准备要使用的模型；不需要 API Key |
| 官方云端算力 | 登录账号并确认可用模型与额度；本页不演示登录或购买 |

## 本页导航

- [在 DesireCore 中配置](#在-desirecore-中配置)
- [本机 Ollama：不需要 API Key](#本机-ollama不需要-api-key)
- [获取供应商 Key](#各供应商-api-key-获取指南)
- [查看状态与验证连接](#验证连接)
- [常见问题](#常见问题)

## 什么是 API Key？

API Key 就像是你访问 AI 服务的"钥匙"。每个 AI 供应商（如 OpenAI、Anthropic、DeepSeek 等）都提供 API 服务，你需要在它们的网站上注册并获取一个 API Key，然后在 DesireCore 中填入，DesireCore 就能调用对应的 AI 模型了。

:::info 费用说明
使用自备 API Key 调用 AI 服务会按用量计费，费用直接由对应供应商收取。使用官方云端算力时，会消耗你的订阅额度或 credit。不同模型的价格和消耗倍率差异很大。
:::

## 在 DesireCore 中配置

### 1. 打开添加连接

1. 点击 **设置 → 算力服务**，进入 **算力 → AI 服务**。
2. 点击 **添加连接**，打开 **添加供应商** 表单。
3. 使用自己的 Key 时，选择 **自定义 API**，不需要先在旧式供应商列表中找一个品牌。

![Linux v10.0.223 的 AI 服务页，显示添加连接入口](/img/user-guide/settings/compute/compute-entry-zh.png)

配图拍摄于 Linux `v10.0.223`，已有连接时，列表内容会不同。

### 2. 填写地址和 Key

1. 填写 **显示名称**，方便之后辨认连接。
2. 在 **接口地址（Base URL）** 填供应商提供的 API 基础地址，不要填网站首页，也不要自行追加 `/chat/completions` 等具体请求路径。
3. 按供应商提供的接入方式选择 **计费方式** 和 **接口协议**。**按量付费** 与 **套餐（Coding Plan）** 应使用各自获准的地址和凭据；拥有聊天订阅不一定有 API 使用权限。
4. 填入 **API Key**，选择这个端点实际支持的服务类型。只用于对话时，保留 **对话** 即可。
5. 点击 **保存**。如提示名称、地址或服务缺失，补齐对应项后再保存。

![Linux v10.0.223 当前自定义 API 表单，显示计费方式、基础地址、接口协议和空白 API Key](/img/getting-started/api-key/api-key-custom-zh.png)

:::note 凭据与传输
在本机默认实例中，自备 Key 保存在受权限保护的密钥存储中，供应商配置保存引用。验证或调用时，Key 会作为鉴权凭据发给该连接配置的服务端点。只使用可信地址，远程 API 使用 HTTPS；不要把真实 Key 放进聊天、截图或公开问题报告。使用远程实例前，也要确认实例可信。详见[算力配置与密钥安全](../02-user-guide/10-settings/04-compute-service.md#管理-api-key)。
:::

### 3. 确认保存结果

选中保存的连接，打开 **连接设置**，核对地址和 Key 状态。Key 留空也可以保存，但连接会处于 **已停用**，Key 显示 **未配置**；这适合稍后补填，不代表能调用模型。

![无 Key 的本地示例连接已保存，但仍显示已停用和 API Key 未配置](/img/user-guide/settings/compute/compute-saved-disabled-zh.png)

图中的回环地址仅为未启动服务的示例。请换成你实际使用的端点，不要复制示例地址去连接云端供应商。填写并保存 Key 后，再按下文核对模型；保存连接不等于验证通过。

## 本机 Ollama：不需要 API Key

1. 先在本机安装、运行 Ollama，并准备要使用的模型。
2. 从 **设置 → 算力服务 → AI 服务 → 添加连接** 打开表单，选择 **Ollama 一键配置**。
3. 检查地址，默认是 `http://localhost:11434/v1`；**显示名称** 可选填。该本机回环连接不需要 Key。
4. 点击 **检测并配置**。如果显示 **Ollama 未运行，请先启动 Ollama**，先检查本机服务、地址和端口，再重试。
5. 检测成功后查看连接与模型列表；服务已连接但没有安装模型时，仍需先准备模型，不能直接开始对话。

![没有运行本机 Ollama 时，检测并配置显示未运行提示，不代表连接成功](/img/user-guide/settings/compute/compute-ollama-error-zh.png)

## 各供应商 API Key 获取指南

DesireCore 支持超过 20 个 AI 供应商。下面是最常用的几个供应商的获取方法。

### OpenAI（GPT 系列）

<details>
<summary>点击展开 OpenAI API Key 获取指南</summary>

OpenAI 提供 GPT-5、GPT-4 等模型，是全球最知名的 AI 供应商之一。

| 项目 | 信息 |
|------|------|
| 官网 | [platform.openai.com](https://platform.openai.com) |
| 计费货币 | 美元 (USD) |
| 代表模型 | GPT-5、GPT-4.1、GPT-4o |
| 特色能力 | 对话、代码、推理、视觉、语音、图像生成 |

**获取步骤**：

1. 访问 [platform.openai.com](https://platform.openai.com)，注册或登录
2. 点击左侧导航中的 **API keys**
3. 点击 **Create new secret key**
4. 为 Key 取一个名字（如"DesireCore"），点击创建
5. 复制生成的 Key（以 `sk-` 开头），妥善保存

:::warning 保管好你的 Key
API Key 只会显示一次，请立即复制并保存。如果丢失了，你需要重新创建一个。
:::

</details>

### Anthropic（Claude 系列）

<details>
<summary>点击展开 Anthropic API Key 获取指南</summary>

Anthropic 提供 Claude 系列模型，以安全性和长文本处理能力著称。

| 项目 | 信息 |
|------|------|
| 官网 | [console.anthropic.com](https://console.anthropic.com) |
| 计费货币 | 美元 (USD) |
| 代表模型 | Claude Opus 4.6、Claude Sonnet 4.5 |
| 特色能力 | 对话、代码、推理、视觉、长文本 |

**获取步骤**：

1. 访问 [console.anthropic.com](https://console.anthropic.com)，注册或登录
2. 进入 **Settings** > **API keys**
3. 点击 **Create Key**
4. 复制生成的 Key（以 `sk-ant-` 开头）

</details>

### DeepSeek

<details>
<summary>点击展开 DeepSeek API Key 获取指南</summary>

DeepSeek 是国内领先的 AI 公司，提供高性价比的对话和推理模型，API 服务器在国内，延迟低。

| 项目 | 信息 |
|------|------|
| 官网 | [platform.deepseek.com](https://platform.deepseek.com) |
| 计费货币 | 人民币 (CNY) |
| 代表模型 | DeepSeek V3.2、DeepSeek R1 |
| 特色能力 | 对话、代码、推理、多语言 |

**获取步骤**：

1. 访问 [platform.deepseek.com](https://platform.deepseek.com)，注册或登录
2. 进入控制台，点击 **API Keys**
3. 创建新的 API Key 并复制

</details>

### Google（Gemini 系列）

<details>
<summary>点击展开 Google API Key 获取指南</summary>

Google 提供 Gemini 系列模型，拥有超长上下文窗口（最高 100 万 Token）。

| 项目 | 信息 |
|------|------|
| 官网 | [aistudio.google.com](https://aistudio.google.com) |
| 计费货币 | 美元 (USD) |
| 代表模型 | Gemini 2.5 Pro、Gemini 2.5 Flash |
| 特色能力 | 对话、代码、推理、视觉、超长上下文 |

**获取步骤**：

1. 访问 [aistudio.google.com](https://aistudio.google.com)
2. 点击 **Get API Key**
3. 选择或创建 Google Cloud 项目
4. 复制生成的 API Key

</details>

### 硅基流动（SiliconFlow）

<details>
<summary>点击展开硅基流动 API Key 获取指南</summary>

硅基流动是国内的 AI 推理服务平台，聚合了多种开源模型（如 Qwen），部分模型提供免费额度。

| 项目 | 信息 |
|------|------|
| 官网 | [siliconflow.cn](https://siliconflow.cn) |
| 计费货币 | 人民币 (CNY) |
| 代表模型 | Qwen3 Coder 480B、Qwen3 235B |
| 特色能力 | 代码、推理、多语言、免费 Embedding |

**获取步骤**：

1. 访问 [siliconflow.cn](https://siliconflow.cn)，注册或登录
2. 进入控制台，找到 **API 密钥** 页面
3. 创建新的密钥并复制

</details>

## 更多供应商

除了上面列出的供应商，DesireCore 还支持以下服务：

| 供应商 | 特点 | 计费货币 |
|--------|------|----------|
| 通义千问（DashScope） | 阿里云出品，国内模型 | CNY |
| 豆包（Volcengine） | 字节跳动出品 | CNY |
| Moonshot（月之暗面） | Kimi 背后的公司 | CNY |
| 智谱 AI（Zhipu） | GLM 模型系列 | CNY |
| 百川（Baichuan） | 国产大模型 | CNY |
| 零一万物（Lingyiwanwu） | Yi 模型系列 | CNY |
| MiniMax | 国产多模态模型 | CNY |
| 百度（文心一言） | 百度出品 | CNY |
| 腾讯（混元） | 腾讯出品 | CNY |
| 讯飞（星火） | 科大讯飞出品 | CNY |
| Mistral | 欧洲 AI 公司 | USD |
| xAI（Grok） | Elon Musk 创立 | USD |
| Cohere | 企业级 AI 服务 | USD |
| OpenRouter | AI 模型聚合平台 | USD |
| Perplexity | 搜索增强型 AI | USD |
| Ollama | 本地运行开源模型 | 免费 |

自备 Key 按上文的 **添加连接 → 自定义 API** 配置；Ollama 走独立的免 Key 检测流程。地址、协议和支持的服务应与供应商提供的信息一致。

## 验证连接

先区分连接状态与模型状态：

| 可见状态 | 可以确认什么 |
| --- | --- |
| **已停用** | 连接当前关闭；如果是你主动停用的，按需要决定是否启用，不必重新打开。已退役或提示需更新客户端的连接，按对应提示处理。 |
| Key **未配置** | 仅在供应商要求 Key 时补填所需凭据；本机 Ollama 使用上文的免 Key 配置流程。 |
| **已配置** | 已保存连接配置。请单独验证要使用的模型 |
| **凭据或目录验证通过** | 已验证凭据或读取模型目录。推理、媒体生成等功能需要另行测试 |
| **本次调用验证通过** | 该模型成功响应了本次测试请求 |

需要验证具体模型时：

1. 选中连接，打开 **模型**，找到目标型号的 **验证** 按钮。
2. 先阅读按钮提示并确认费用。对话模型检查可能发起真实的最小推理请求；不要把它当成免费的格式检查。
3. 等待结果，按显示的具体状态处理。出错时检查端点、凭据权限、模型名称与网络，不能只因连接显示“已配置”就判断模型可用。
4. 准备好可用的对话模型后，再选择 **默认对话模型**，继续[第一次对话](./05-first-conversation.md)。

## 常见问题

### 找不到添加连接

如果有未完成的草稿，入口可能显示 **继续添加连接**。点击它可回到原表单，继续填写；关闭编辑并不一定丢弃草稿。

### API Key 填入后提示无效

- 检查 Key 是否复制完整（开头和结尾没有多余的空格）
- 确认 Key 还在有效期内，且账户余额充足
- 确认网络能够访问对应的 API 端点

### 网络连接失败

- 确认你的网络能访问对应供应商的 API 地址
- 如果访问海外服务有困难，可以尝试国内供应商（DeepSeek、硅基流动等）
- 检查是否有防火墙或代理设置阻止了 HTTPS 请求

### 不知道选哪个供应商

:::tip 新手推荐
- **追求性价比 + 国内网络**：选 **DeepSeek**，价格低、延迟低、中文能力强
- **追求最强能力**：选 **Anthropic Claude** 或 **OpenAI GPT**，在复杂推理和代码任务上表现最佳
- **想免费试试**：选 **硅基流动**，部分模型提供免费额度
- **追求超长文本**：选 **Google Gemini**，支持 100 万 Token 上下文
:::

配置好 API Key 后，你就可以开始 [第一次对话](./05-first-conversation.md) 了！
