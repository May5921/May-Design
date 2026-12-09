---
name: may-design
description: Design, implement, refine, review, and prototype frontend UI and UX with May Design, Google Material 3 / Material 3 Expressive, official components, platform adaptation, interaction decisions, and verifiable tests. Use for frontend design, HTML prototypes, mobile apps, WeChat mini programs, navigation, layout, buttons, forms, visual redesign, interaction bugs, and anti-overdesign reviews. 不用于纯后端任务。
---

# May Design

## 目标

保护真实业务、权限、数据、已认可结构及用户指定设计系统。Google Material 3 是默认组件语义与视觉基础，M3 Expressive 按需要及平台能力；Google 产品为首要标杆；其他优秀商业产品可提供视觉、构图、品牌与交互启发，但不替换项目的 Google 基础设计体系。May 决定组合、取舍及验收，不另造通用组件库。先读 [设计原则](references/library/PRINCIPLES.md)，涉及已有项目时读 [项目约束](references/library/references/project-constraints.md) 对应章节。

## 执行步骤

1. 检查实际代码、已有依赖、主题、组件及业务契约；明确任务范围，不顺手重构。
2. 新页面、重大重构或训练先查 [真实产品参考](references/library/references/product-atlas/README.md)，按任务选相关 Google 案例与少量补充案例，实际查看所需视觉/行为证据，比较可迁移点和业务差异。实现后与同任务参考对照，不以像素相似度评分。证据缺失明确标记；小修复不强制检索。新增或修改交互时读 [交互决策](references/library/INTERACTION.md) §0，再按任务选 [页面范式](references/library/PATTERNS.md)。明确意图、对象、风险和恢复路径。没有充分理由不新增层级、遮罩或重复入口。
3. 实施 UI 控件时必读 [组件语义](references/library/COMPONENTS.md)、[组件实现与验证](references/component-implementation.md) 及 [平台选型](references/library/m3/libraries.md) 对应行。优先项目已锁定且符合需求的现有组件；否则选择平台支持的官方 Material 实现、已验证组合，最后才自定义。不能破坏平台、依赖及业务。明确组件来源及未覆盖项，不把视觉仿制叫官方实现。M3E 先查 [平台边界](references/library/expressive/README.md)。
4. 改样式读 [视觉基础](references/library/FOUNDATIONS.md)，保留官方状态反馈、可访问名称与热区。不要把 M3 视觉替换成 Linear；不机械禁止圆角、胶囊、卡片。
5. 对验收先从实际用户入口与预期状态编写检查，再运行；不可用控件、空页面、隐藏实例或假注册不得当作真实成功。注册检查不是组件来源证明，检查 lockfile/import 和实际任务。实际运行并按 [审查](references/library/REVIEW.md) 检查。Web 可参考 assets/material-web/ 中已有官方组件示例；使用 Material Web 时运行 scripts/audit-material-web.mjs 检查目标页面注册与实际实例，配合项目交互测试。无法运行就列缺口，保持 candidate。其他平台用对应框架测试，不强制 Web 脚本。
6. 交付简述组件来源、自定义理由、运行命令与实际结果。区分官方、第三方、平台原生、自定义、离线 fallback。不得伪造通过。小改动只加载与验收受影响范围。

## 按需参考

- [官方源码](references/library/m3/official.md) / [官方参考](references/library/references/README.md)：核实 API、版本与许可。
- [Linear](references/library/references/linear-interaction-patterns.md) / [外部交互研究](references/library/references/interaction-decision-evidence.md)：仅有对应问题时查阅。
- [既有运行证据](references/library/tests/README.md) / [原位展开回归](references/library/tests/disclosure-regression.md) / [模型基准](references/library/tests/interaction-benchmark.md)：已有证据不代表当前项目通过。
- 原位展开参考测试：在有 Python Playwright 和 Chromium 的环境运行 python references/library/tests/check-disclosure.py；实际产品须补对应选择器和任务测试。

Skill 不自动安装依赖、访问生产或写仓库；命令与权限由宿主和用户控制。未授权不改变项目设计系统。有效创新可用有证据的更优方案，不限制强模型。
