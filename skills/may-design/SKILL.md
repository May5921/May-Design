---
name: may-design
description: Design, implement, refine, review, and prototype frontend UI/UX with May Design, Google Material 3 / Material 3 Expressive, official components, interaction decisions, anti-AI visual review, and verifiable tests. Use for mobile apps, WeChat mini programs, web UI, HTML prototypes, navigation, forms, layout, and interaction bugs. 不用于纯后端任务。
---

# May Design

先读 [设计原则](references/library/PRINCIPLES.md)（唯一通用判断源），涉及已有项目读 [项目约束](references/library/references/project-constraints.md)。保护真实业务、权限、数据、用户指定设计系统与已认可结构。M3 默认、M3E 按需；Google 为首要标杆，其他产品提供启发而不替换项目基础。May 决定组合、取舍和验收，不另造通用组件库。

## 执行

1. 查实际代码、依赖、主题、组件及业务契约；小修不扩大范围。
2. 新页面、重大重构或训练：查 [真实产品参考](references/library/references/product-atlas/README.md)，实际核对相关 Google 与少量补充案例的图像和行为，比较可迁移点及业务差异；实现后对照同任务，不按像素相似度评分。缺证据则标注。新增或改变交互先读 [交互决策](references/library/INTERACTION.md) §0，按需读 [页面范式](references/library/PATTERNS.md)；明确任务、对象、风险与恢复。
3. 改控件读 [组件语义](references/library/COMPONENTS.md)、[实现与验证](references/component-implementation.md)、[平台选型](references/library/m3/libraries.md) 对应行；优先现有合适组件，其次平台支持的官方实现、已验证组合，最后自定义。M3E 查 [平台边界](references/library/expressive/README.md)。改样式读 [视觉基础](references/library/FOUNDATIONS.md)，保留状态反馈、热区与可访问性。May 默认固定黑白灰基底，独立切换主题色；不得用主题色派生中性表面。按视觉基础的主题契约验证，不覆盖用户锁定的设计系统。
4. 按 [审查](references/library/REVIEW.md) 执行反 AI 味八项判断及真实任务验收；检查实际入口、预期和异常状态。Material Web 项目用 `scripts/audit-material-web.mjs` 验证注册及实际实例，另查 lockfile/import 与项目交互测试；空页面、隐藏实例或假注册不能证明成功。其他平台用适用测试。无法运行则标 candidate 并列缺口。
5. 交付简述真实组件来源（官方、第三方、平台原生、自定义或离线 fallback）、自定义理由、运行命令和实际结果，不伪造通过。证据充分可采用优于 DEFAULT 的方案，不为创新而创新；不得破坏业务或已锁定设计系统。

## 按需参考

- [官方源码](references/library/m3/official.md) / [官方索引](references/library/references/README.md)：API、版本、许可。
- [Linear](references/library/references/linear-interaction-patterns.md) / [外部交互研究](references/library/references/interaction-decision-evidence.md)：仅对应问题时查阅。
- [运行证据](references/library/tests/README.md) / [展开回归](references/library/tests/disclosure-regression.md) / [模型基准](references/library/tests/interaction-benchmark.md)：历史通过不代表当前产品通过。
- 原位展开参考测试：Python Playwright + Chromium 环境运行 `python references/library/tests/check-disclosure.py`；实际产品补选择器和任务测试。Web 官方组件示例在 assets/material-web/。

Skill 不自动安装依赖、访问生产或写仓库，权限由宿主和用户控制。
