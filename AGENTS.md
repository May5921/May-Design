# May Design · Agent 执行入口

提高所有模型与人工设计者的执行下限，保留设计上限；不把产品变成同一套模板。

## 优先级

- MUST：真实业务、用户裁决、既有项目约束、平台与无障碍优先；未经授权不改功能、流程、权限、金额、导航契约，不伪造数据、状态及测试。
- DEFAULT：必读 [PRINCIPLES.md](PRINCIPLES.md)，通用设计判断唯一权威；M3 默认、M3E 按需。能证明更优方案即可偏离：记录任务、默认与替代方案、业务收益、风险和验证，MUST 不受损；无依据时复用默认解。
- REFERENCE：案例、截图、候选与历史归档只供比较，不作为强制模板；不将例外提升为通用规则。

## 按任务加载

| 任务 | 文档 |
|---|---|
| 全部 | PRINCIPLES.md；[对应项目约束](references/project-constraints.md) |
| 交互、导航、新功能 | [INTERACTION.md](INTERACTION.md) §0 → [PATTERNS.md](PATTERNS.md) |
| 新页面、重大重构、训练 | [真实产品参考](references/product-atlas/README.md)：实际核对少量相关 Google 与补充案例 |
| 组件与平台 | [COMPONENTS.md](COMPONENTS.md)、[平台选型](m3/libraries.md)、[官方索引](references/README.md) |
| 样式与状态 | [FOUNDATIONS.md](FOUNDATIONS.md) |
| 实施、交付 | [REVIEW.md](REVIEW.md)、按需 [实测证据](tests/README.md) |
| 跨模型评估 | [交互基准](tests/interaction-benchmark.md) |

## 执行

业务意图 → 任务路径 → 交互载体 → 组件 → 视觉 → 验收。

小修只读相关章节、保留结构、不扩大范围。标准任务按 INTERACTION §0 选择载体，走通任务，再按 REVIEW 检查反 AI 味与真实操作。获准探索重构时比较默认与至少一个实质替代方案；比较发现性、路径、恢复、风险、成本。无需按模型品牌分级，无需额外报告或多 Agent。

优先现有令牌与组件；核对依赖版本和许可，不自研框架、不整仓复制、不把 Web Components 当微信原生。记录真实组件来源、参考来源与日期，不复制专有素材；原型不得冒充生产。无实际验证标 candidate，验收状态按 REVIEW。

支持 Agent Skills 的宿主可激活 [may-design](skills/may-design/SKILL.md)。根文档是规范唯一维护源；修改后同步 Skill 生成副本（见 README）。新规则优先合并进原权威文档，禁止累积重复提示词。
