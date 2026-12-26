---
title: 概念地图
description: DesireCore 核心概念的关系总览，帮助你快速理解各模块如何协同工作
keywords: [概念, 架构, 总览, DesireCore]
sidebar_position: 0
---

# 概念地图

想了解智能体如何保存偏好、分配任务或请求审批？从下表选择你关心的问题。

## 概念关系图

![概念关系图](/img/concepts/concept-map.svg)

## 快速导航

| 概念 | 一句话解释 | 适合阅读场景 |
|------|-----------|-------------|
| [命名理念](./naming-philosophy) | DesireCore 命名的由来与深层含义 | 想了解产品命名 |
| [数字同伴](./digital-companion) | 智能体可以记住偏好、使用工具 | 想知道可以委派哪些工作 |
| [委派式交互模型](./delegation-model) | 用示例和规则说明任务 | 想交代一项重复工作 |
| [AgentFS 文件系统](./agentfs) | 智能体配置、技能和记忆的存储方式 | 想查找相关文件 |
| [固化、灵活和人闸门](./step-types) | 区分固定步骤、模型判断和人工确认 | 想决定哪些步骤需要审批 |
| [回执系统](./receipt-system) | 查看执行记录和结果 | 想排查任务失败的原因 |
| [自我进化](./self-evolution) | 根据反馈调整工作方式 | 想纠正反复出现的错误 |
| [三层可控性](./three-layer-control) | 查看、干预和恢复操作 | 想了解哪些更改可以撤销 |
| [算力模型](./compute-model) | 选择模型和服务来源 | 想配置模型 |
| [智能任务编排](./task-orchestration) | 拆分任务并分配给智能体 | 想安排多人协作 |
| [Auto Dream](./auto-dream) | 合并相关记忆 | 想了解偏好如何整理 |
| [智能体权限边界](./agent-permission-boundary) | 执行操作的智能体使用自己的权限 | 想确认跨智能体委派时的权限 |
| [企业业务本体](./business-ontology) | 定义业务数据、规则和操作权限 | 想用实际案例测试业务规则 |

## 阅读建议

- **第一次委派任务**，先看[委派式交互模型](./delegation-model)，再了解如何[限制操作和恢复更改](./three-layer-control)。
- **排查执行问题**，查看[回执](./receipt-system)和 [AgentFS 中的配置](./agentfs)。
- **配置企业流程**，参考[企业业务本体](./business-ontology)中的投标、图纸校核和合同审查示例。
