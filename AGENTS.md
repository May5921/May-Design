# May Design · Agent 执行入口

1. 真实业务、用户裁决及项目既有约束优先；不因视觉改变功能、流程、权限、金额、导航契约。
2. 必读 [PRINCIPLES.md](PRINCIPLES.md)，通用设计判断唯一权威。尊重产品品牌与原有组件。
3. M3 默认，M3E 按需；遵循平台规范和无障碍。参考不构成强制规则。

## 按需读取（禁止默认通读全库）
| 任务 | 文档 |
|---|---|
| 组件选择 | [COMPONENTS.md](COMPONENTS.md) |
| 页面构图 | [PATTERNS.md](PATTERNS.md) |
| 视觉令牌 | [FOUNDATIONS.md](FOUNDATIONS.md) |
| 实施、审查、交付 | [REVIEW.md](REVIEW.md) |
| MIO / Shop / 兔宝宝 | [项目约束](references/project-constraints.md) 对应章节 |
| 依赖与平台 | [平台选型](m3/libraries.md)，按需查 [官方索引](references/README.md) |
| 实测证据 | [tests/README.md](tests/README.md) 对应平台 |

- 优先复用既有令牌与组件；固定依赖版本、核对许可。不自研框架、不整仓复制、不把 Web Components 当微信原生组件。
- 参考真实产品须注明来源日期，不复制专有素材；原型不得冒充生产结果。
- archive/ 与旧提交仅供追溯，禁止当作现行指令。新增规则更新唯一权威文档，不累加重复提示词。
- 验收状态按 REVIEW.md：candidate / verified / owner-approved。
