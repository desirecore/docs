---
title: 支持的 AI 供应商列表
description: DesireCore 常见 AI 供应商、接入协议与模型配置参考。
keywords: [供应商, Provider, AI 模型, API, OpenAI, Claude, DeepSeek]
---

# 支持的 AI 供应商列表

正式版 `v10.0.228` 的供应商目录支持由预置数据更新；客户端版本、运行实例、连接启停、凭据和模型准入条件都会影响实际可用范围。下面按原有分类保留官方入口，**不是当前全部可用型号、价格表或实时兼容性测试结果**。目录出现某个名称不代表你的账号已获授权，也不代表该模型可用于所有服务。

**怎样找到适合自己的模型**

1. 打开 **设置 → 算力服务 → AI 服务**，先确认当前运行实例，再选供应商连接。普通 API、Coding Plan 等套餐、账号托管连接以及官方云端算力可能使用不同授权和计费方式；不要把不同账号或端点的 Key 混用。
2. 在连接设置核对显示名称、Base URL、接口协议、账号权限与服务类型。添加自定义 API 时，只使用可信、对应账号的供应商地址；不要根据模型名称猜测接口协议。部分型号需要 Responses API，有的需要 Chat Completions 或 Messages，媒体服务也可能使用不同地址。
3. 在当前连接的 **模型** 列表选择实际需要的型号，核对对话、推理、工具、视觉、嵌入、语音或媒体等能力，以及上下文长度和可用状态。例如查找 GPT-6.1 Sol、Claude Sonnet 5.5 或 Claude Opus 5.5 时，以当前连接返回的型号及协议为准；这些名称不是可用性承诺。若型号不可选或需要更新客户端，先处理实际提示。目录刷新成功不代表真实推理成功，同名模型也可能来自不同接入。
4. 保存设置不等于模型调用。按需要验证单个模型；“凭据或目录验证通过”与“本次调用验证通过”是不同结果。验证可能产生费用，避免为排查目录问题反复进行批量验证。需要指定模型时，在对话中选择对应连接下的型号；自动选择仍受允许来源与能力条件限制。

完整配置见[算力服务配置](../02-user-guide/10-settings/04-compute-service.md)及[模型选择](../02-user-guide/02-conversations/04-model-selection.md)。

**怎样看价格与用量**

先看当前连接的实际计费方式，而不是其他连接下的同名模型。自备 API 的价格与结算以该供应商账号、具体接口及当前计价规则为准；套餐可能受用量额度和有效期限制。官方云端算力按适用的订阅额度或 credit 结算，不等同于自备 API 的币种与价格。

- 对话请求可能分别计入输入、输出、缓存等用量；媒体、搜索等服务还可能按次、时长、字符等单位计费。不能将不同单位直接比较。
- 界面价格是配置或目录中的参考信息，不能代替实际账单，也不能由未显示价格或验证失败断定费用为零。
- 一次对话或 Agent 任务可能有多轮模型及工具请求，连接验证、目录检查和推理消耗应分别查看。遇到额度、账户或连接异常时，先核对实际错误，不要盲目重试。

在正式 v10.0.235 中，如果当前发行版允许展示模型价格，可以在对话模型选择器中悬停某个模型（用键盘聚焦时也可显示详情）。列表上的「消耗速度」倍率是相对基准模型的用量价格参考：按输入有效倍率的 75% 和输出有效倍率的 25% 合成，不计入缓存读写；基准优先取组内有有效倍率的默认模型，没有时取组内合成倍率最低的模型。它不是模型生成文字的实际速度，也不是完成同一任务的总费用。核对同一来源、同一种计费方式；列表中只看到输入价格、倍率或 `—` 时，不要据此推断全部消耗。

官方云算力的按 Token 计费模型，详情可按实际返回信息显示输入、输出、缓存读取和写入的每百万 Token 估算 credits；没有某一行可能只是未返回该项或估算值为零，不代表整次请求免费。按次、时长、字符等计费的模型在有单价信息时会显示 credits/单位，时长计费还可能注明按输入或输出时长。例如一个虚构模型显示约 200 credits/百万输入 Token，10,000 个按该价格计费的输入 Token 约为 2 credits；这只是输入估算，尚未加输出、缓存、其他请求或服务费用，也不是真实套餐的报价。以账号账单和实际用量为准。

v10.0.235 将本地读取算力定价配置失败或缺失时的美元兑人民币换算回退值调整为 7.3。它是配置的兜底值，不是实时外汇牌价，不代表所有模型按这个汇率结算，也不是实际的 credit 兑换比例。定价配置正常时仍应查看当前连接、具体计费单位和供应商或官方云账号的实际账单，不根据一个回退值重算真实费用。

:::tip 生成类模型
`image_gen`、`video_gen`、`music_gen`、`tts`、`asr` 等服务按实际能力和默认映射选择，由对应工具或功能调用，不要把媒体模型直接当成普通对话模型。
:::

下面列出正式 v10.0.228 源码管理目录中的常见接入（可能包含历史、受限或当前未启用条目）。这些入口不是实时供应商目录；请到相应平台核对当前地区、套餐、接口、型号与价格。

各表中的地址和接口协议均为正式 v10.0.228 随包普通 API 预置示例，不是当前实时端点清单。以你当前应用的连接设置和供应商官方说明为准；同一连接内的型号还可能覆盖默认协议。不要将普通 API 的地址与套餐、账号托管等凭据混用。

## 国际供应商

### OpenAI

| 信息 | 详情 |
|---|---|
| 源码目录接入参考 | OpenAI 普通 API；另有 Codex Plan 连接 |
| 普通 API 预置示例 | `https://api.openai.com/v1` / OpenAI Chat Completions |
| 官方入口 | [platform.openai.com](https://platform.openai.com/api-keys) |
| 配置前核对 | 核对该型号需要 Chat Completions 还是 Responses。Codex Plan 与普通 API 的身份凭据及额度并非同一套。 |

### Anthropic

| 信息 | 详情 |
|---|---|
| 源码目录接入参考 | Anthropic 普通 API；另有 Claude Plan 连接 |
| 普通 API 预置示例 | `https://api.anthropic.com` / Anthropic Messages |
| 官方入口 | [console.anthropic.com](https://console.anthropic.com/) |
| 配置前核对 | 核对 Messages 协议及所选账号的可用模型、工具能力。不要把 Claude Plan 当作普通 API Key。 |

### Google

| 信息 | 详情 |
|---|---|
| 源码目录接入参考 | Google 普通 API |
| 普通 API 预置示例 | `https://generativelanguage.googleapis.com/v1beta` / Google Generative AI |
| 官方入口 | [aistudio.google.com](https://aistudio.google.com/) |
| 配置前核对 | 核对具体接入支持的协议及模型能力，区分对话、嵌入等用途。 |

### Mistral AI

| 信息 | 详情 |
|---|---|
| 源码目录接入参考 | Mistral 普通 API |
| 普通 API 预置示例 | `https://api.mistral.ai/v1` / OpenAI Chat Completions |
| 官方入口 | [console.mistral.ai](https://console.mistral.ai/) |
| 配置前核对 | 核对模型实际协议、工具和上下文能力；不要把代码模型视为必然支持所有工具。 |

### xAI

| 信息 | 详情 |
|---|---|
| 源码目录接入参考 | xAI 普通 API |
| 普通 API 预置示例 | `https://api.x.ai/v1` / OpenAI Chat Completions |
| 官方入口 | [console.x.ai](https://console.x.ai/) |
| 配置前核对 | 核对模型 ID、推理能力和输入形式。 |

### Cohere

| 信息 | 详情 |
|---|---|
| 源码目录接入参考 | Cohere 普通 API |
| 普通 API 预置示例 | `https://api.cohere.ai/compatibility/v1` / OpenAI Chat Completions |
| 官方入口 | [dashboard.cohere.com](https://dashboard.cohere.com/) |
| 配置前核对 | 对话、向量化和重排是不同用途；确认具体连接和模型声明。 |

### Perplexity

| 信息 | 详情 |
|---|---|
| 源码目录接入参考 | Perplexity 普通 API |
| 普通 API 预置示例 | `https://api.perplexity.ai` / OpenAI Chat Completions |
| 官方入口 | [perplexity.ai](https://www.perplexity.ai/) |
| 配置前核对 | 有联网搜索能力的模型可能产生搜索相关费用；以所选接入与供应商计费为准。 |

## 国内供应商

### DeepSeek

| 信息 | 详情 |
|---|---|
| 源码目录接入参考 | DeepSeek 普通 API |
| 普通 API 预置示例 | `https://api.deepseek.com` / OpenAI Chat Completions |
| 官方入口 | [platform.deepseek.com](https://platform.deepseek.com/) |
| 配置前核对 | 按当前模型 ID 与端点核对推理、工具调用和视觉等能力。 |

### 阿里 通义千问（DashScope）

| 信息 | 详情 |
|---|---|
| 源码目录接入参考 | DashScope 普通 API；另有 Coding Plan、Token Plan 接入 |
| 普通 API 预置示例 | `https://dashscope.aliyuncs.com/compatible-mode/v1` / OpenAI Chat Completions |
| 官方入口 | [dashscope.console.aliyun.com](https://dashscope.console.aliyun.com/) |
| 配置前核对 | 普通 API、Coding Plan、Token Plan 应分别核对地址、授权及额度；图像、语音等媒体能力也要单独核对。 |

### 火山引擎 豆包

| 信息 | 详情 |
|---|---|
| 源码目录接入参考 | 火山引擎普通 API；另有 Coding Plan 接入 |
| 普通 API 预置示例 | `https://ark.cn-beijing.volces.com/api/v3` / OpenAI Chat Completions |
| 官方入口 | [console.volcengine.com](https://console.volcengine.com/) |
| 配置前核对 | 核对地域、项目、模型 ID 和具体调用地址；不要假设对话端点同时提供媒体服务。 |

### 月之暗面 Kimi

| 信息 | 详情 |
|---|---|
| 源码目录接入参考 | Moonshot 普通 API；另有 Coding Plan 接入 |
| 普通 API 预置示例 | `https://api.moonshot.cn/v1` / OpenAI Chat Completions |
| 官方入口 | [platform.moonshot.cn](https://platform.moonshot.cn/) |
| 配置前核对 | 按连接区分普通 API 与套餐，核对模型 ID 和实际可用能力。 |

### 智谱 GLM

| 信息 | 详情 |
|---|---|
| 源码目录接入参考 | 智谱普通 API；另有 Coding Plan、嵌入接入 |
| 普通 API 预置示例 | `https://open.bigmodel.cn/api/anthropic` / Anthropic Messages |
| 官方入口 | [open.bigmodel.cn](https://open.bigmodel.cn/) |
| 配置前核对 | 不同接入可能采用不同协议；嵌入与聊天用途、地址和模型分别核对。 |

### 百度 文心

| 信息 | 详情 |
|---|---|
| 源码目录接入参考 | 百度普通 API；另有 Coding Plan 接入 |
| 普通 API 预置示例 | `https://qianfan.baidubce.com/v2` / OpenAI Chat Completions |
| 官方入口 | [console.bce.baidu.com](https://console.bce.baidu.com/) |
| 配置前核对 | 核对账户、端点和模型 ID，不把普通 API 与套餐混用。 |

### 腾讯混元

| 信息 | 详情 |
|---|---|
| 源码目录接入参考 | 腾讯普通 API；另有 Token Plan 接入 |
| 普通 API 预置示例 | `https://api.hunyuan.cloud.tencent.com/v1` / OpenAI Chat Completions |
| 官方入口 | [cloud.tencent.com](https://cloud.tencent.com/) |
| 配置前核对 | 普通 API 与 Token Plan 接入、额度及计费分别核对。 |

### 其他国内供应商

| 供应商 | 普通 API 预置示例（地址 / 协议） | 使用前核对 | 官方入口 |
|---|---|---|---|
| 百川 Baichuan | `https://api.baichuan-ai.com/v1` / OpenAI Chat Completions | 普通 API：核对当前账号及目标模型 | [platform.baichuan-ai.com](https://platform.baichuan-ai.com/) |
| 零一万物 Yi | 正式随包目录未提供可核实的普通 API 预置地址，请查官网 | 源码目录存在该接入标识；核对当前服务是否仍可用 | [platform.lingyiwanwu.com](https://platform.lingyiwanwu.com/) |
| MiniMax | `https://api.minimaxi.com/anthropic` / Anthropic Messages | 普通 API 与 Coding Plan 分别确认协议、账号和额度 | [platform.minimaxi.com](https://platform.minimaxi.com/) |
| 讯飞星火 | `https://spark-api-open.xf-yun.com/v1` / OpenAI Chat Completions | 目录中有星火及其他接入条目；核对当前账号和端点 | [xinghuo.xfyun.cn](https://xinghuo.xfyun.cn/) |

## 聚合平台

### OpenRouter

| 信息 | 详情 |
|---|---|
| 源码目录接入参考 | OpenRouter 聚合 API |
| 普通 API 预置示例 | `https://openrouter.ai/api/v1` / OpenAI Chat Completions |
| 官方入口 | [openrouter.ai](https://openrouter.ai/) |
| 配置前核对 | 同一上游名称可能有不止一种接入配置；核对完整模型 ID、实际路由、可用额度和价格，不把历史免费列表当作当前可用承诺。 |

### 硅基流动

| 信息 | 详情 |
|---|---|
| 源码目录接入参考 | SiliconFlow 聚合 API |
| 普通 API 预置示例 | `https://api.siliconflow.cn/v1` / OpenAI Chat Completions |
| 官方入口 | [cloud.siliconflow.cn](https://cloud.siliconflow.cn/) |
| 配置前核对 | 核对当前连接提供的模型 ID、服务类型、区域和实际计费。 |

## 创意生成

| 供应商 | 普通 API 预置示例（地址 / 协议） | 接入用途参考 | 官方入口 |
|---|---|---|---|
| Stability AI | `https://api.stability.ai/v2beta` / Stability REST API | 图像生成；核对当前模型与实际计费 | [platform.stability.ai](https://platform.stability.ai/) |
| 快手 可灵 | `https://api.klingai.com/v1` / Kling Task API | 视频生成；核对任务接口、模型、额度和费用 | [klingai.com](https://klingai.com/) |

通过媒体功能使用符合条件的模型，并核对实际服务类型、默认映射和费用；连接成功或模型验证通过并不代表已生成媒体。

## 本地部署

| 供应商 | 服务类型参考 | 使用条件 |
|---|---|---|
| Ollama | 对话等受支持功能 | 选择「Ollama 一键配置」，正式预置示例 `http://localhost:11434/v1`（OpenAI Chat Completions）；地址相对于实际运行实例，核对模型。本机检测入口不要求 API Key |
| 本地 Whisper | 语音识别 | 当前实例需提供相应本地语音能力及可用资源，不能仅凭目录名称判断已经就绪 |

Ollama 本机地址免 Key 不等于离线或免费：通过本地服务使用云模型时，仍可能需要 Ollama 登录、网络和额度，也可能向云端传送数据；直接使用 Ollama 云 API 需要相应凭据。参见 [Ollama 官方快速上手](https://docs.ollama.com/quickstart)。

若明确要求数据不出网，使用已经下载且确认在目标机器本地运行的模型，核对实际端点和固定模型，并另外检查联网工具及其他模型请求是否会向外部服务发送内容。本地推理仍占用设备资源。
