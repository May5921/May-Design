# May Design · Agent 执行入口

适用于所有 AI、所有模型与人工设计者。目标：提高执行下限，保留设计上限，不把产品变成同一套模板。

## 约束等级与优先顺序

1. MUST：真实业务、用户裁决、项目既有约束、平台与无障碍要求优先；未经授权不改变功能、流程、权限、金额、导航契约。不得伪造状态、测试或业务数据。
2. DEFAULT：必读 [PRINCIPLES.md](PRINCIPLES.md)，通用设计判断唯一权威。M3 默认、M3E 按需；视觉与交互方案是有条件的默认解，不是固定形状、尺寸、颜色或布局命令。
3. REFERENCE：案例、截图、参考库和候选方案供比较，不是强制模板。禁止将归档当作现行指令。

允许偏离 DEFAULT：明确当前任务、业务理由、被比较的默认方案及预期收益；保证 MUST 不受损，并按 REVIEW 验证。能证明更好的方案就采用，不要求为创新而创新。无足够依据或无法验证时优先复用默认解。禁止把例外自动提升为跨项目规则。

## 按任务而非模型品牌加载

| 任务 | 文档 |
|---|---|
| 所有任务 | PRINCIPLES.md；查当前项目约束 |
| 新建页面、重构导航、增加功能、交互不合理 | [INTERACTION.md](INTERACTION.md) → [PATTERNS.md](PATTERNS.md) |
| 新页面、重大视觉/交互重构、训练 | [真实产品参考](references/product-atlas/README.md)，按任务查少量相关案例并实际核对图像/流程；小修复不强制 |
| 组件选择 | [COMPONENTS.md](COMPONENTS.md) |
| 视觉令牌、选中状态 | [FOUNDATIONS.md](FOUNDATIONS.md) |
| 实施、审查、交付 | [REVIEW.md](REVIEW.md) |
| MIO / Shop / 兔宝宝 | [项目约束](references/project-constraints.md) 对应章节 |
| 依赖与平台 | [平台选型](m3/libraries.md)，按需查 [官方索引](references/README.md) |
| 实测证据 | [tests/README.md](tests/README.md) 对应平台 |
| 交互评估/模型对比 | [tests/interaction-benchmark.md](tests/interaction-benchmark.md) |

## 执行路径

支持 Agent Skills 的宿主可激活 [may-design](skills/may-design/SKILL.md)。修改 UI 控件时读取 COMPONENTS 与平台选型，记录实际组件来源；不得把手写仿制称为官方实现。维护根文档后同步 Skill 生成副本，详见 README。

- 小改动：读入口、原则与相关章节，保留现有结构，直接修复并验证。不要因规范扩大范围。
- 标准任务：先执行 INTERACTION §0 交互选择闸门 → 写任务路径 → 复用适合的模式及组件 → REVIEW 反过度设计审查与实际任务验收。新增或改变交互载体必须执行对应检查；小改动只检查受影响入口，不扩大范围。
- 探索任务（有明确价值且获准重构）：先提出默认解与至少一个实质替代解，对比发现性、路径、恢复、风险及实现成本；选有证据的方案，保留偏离说明。无需按模型名称自评强弱，也无需为简单任务强行产出长篇方案。

按业务意图 → 行为 → 组件 → 视觉的顺序决策。提交前执行 REVIEW；记录实际观察而非仅声称遵守原则。不强制长篇报告、额外文件或多 Agent。无法运行验证则列出缺口并标 candidate。

优先复用现有令牌和组件；固定依赖版本、核对许可。不自研框架、不整仓复制、不把 Web Components 当微信原生组件。参考真实产品注明来源日期，不复制专有素材；原型不得冒充生产结果。archive/ 与旧提交仅供追溯。新增规则更新唯一权威文档，不累加重复提示词。验收状态：candidate / verified / owner-approved。
