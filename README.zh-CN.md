# May Design

自主产品设计资产库。内容决定结构，语义决定形态，价值决定重量。

**唯一执行入口：[AGENTS.md](AGENTS.md)**。默认只读入口和 [PRINCIPLES.md](PRINCIPLES.md)，其余按任务加载。面向所有 AI 与人工设计者：硬约束守住下限，默认模式可被有依据的更优方案替代。

| 核心资产 | 职责 |
|---|---|
| [PRINCIPLES.md](PRINCIPLES.md) | 设计判断 |
| [COMPONENTS.md](COMPONENTS.md) | 组件语义 |
| [INTERACTION.md](INTERACTION.md) | 交互决策与任务路径 |
| [PATTERNS.md](PATTERNS.md) | 页面构图 |
| [FOUNDATIONS.md](FOUNDATIONS.md) | 视觉基础 |
| [REVIEW.md](REVIEW.md) | 验收 |

实现：M3 默认、M3 Expressive 按需，非 Google 官方项目。[平台选型](m3/libraries.md) · [官方参考](references/README.md) · [实测证据](tests/README.md)。

[项目约束](references/project-constraints.md) 按项目读取。[历史归档](archive/) 不进入默认上下文。

[外部交互模式索引](references/interaction-research.md) · [跨模型交互基准（待实测）](tests/interaction-benchmark.md)

## Agent Skill

[skills/may-design/](skills/may-design/) 为可独立复制的技能目录，遵循 [Agent Skills 开放规范](https://agentskills.io/specification)。宿主自动发现与安装方式因客户端而异，参阅 [Codex 官方说明](https://learn.chatgpt.com/docs/build-skills) 和 [Gemini CLI 官方说明](https://geminicli.com/docs/cli/creating-skills/)。不支持 Skills 时直接使用 AGENTS.md。

根文件仍为规范唯一维护源。修改后运行 `python scripts/sync-skill.py`，提交前运行 `python scripts/sync-skill.py --check`。技能独立安装须复制整个 may-design 目录。历史截图、完整日志仍在原仓库，不属于技能运行必需资产。新注册检查脚本及宿主激活效果待实测；不宣称跨模型性能提升。

## Skill 评估与迭代

[评估流程及任务集](tests/evals/README.md) · [第一轮实际记录](tests/evals/round-001.md)。区分模型行为测试与工具 fixture，不以工具通过率代替模型效果。

## 真实产品参考库

[产品参考与任务索引](references/product-atlas/README.md) · [Google 案例](references/product-atlas/google.md) · [商业产品案例](references/product-atlas/products.md) · [参考驱动训练](references/product-atlas/training.md)。Google 为根、优秀产品为教材；证据分级，候选迁移需验证。
