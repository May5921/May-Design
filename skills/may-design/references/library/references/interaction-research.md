# 外部交互模式索引

2026-12-08 | 公开参考入口，按问题查阅；不是第三方内容镜像，不代表已运行或获授权再分发。具体引用/代码引入前复核页面、版本和许可。优先使用现有平台实现。

| 问题 | 资源 | 如何使用 |
|---|---|---|
| 移动导航、目的地与布局 | [Android layout and navigation patterns](https://developer.android.com/design/ui/mobile/guides/layout-and-content/layout-and-nav-patterns)、[Material 3](https://m3.material.io/) | 官方组件与布局约定，复用现有 M3 实现 |
| 导航隐藏、渐进披露 | [NN/g Progressive Disclosure](https://www.nngroup.com/articles/progressive-disclosure/)、[Hamburger Menus](https://www.nngroup.com/articles/hamburger-menus/)、[Recognition and Recall](https://www.nngroup.com/articles/recognition-and-recall/) | 对比发现性与复杂度；不把隐藏视为目标 |
| 通用交互模式 | [UI Patterns](https://ui-patterns.com/patterns)、[Designing Interfaces](https://www.oreilly.com/library/view/designing-interfaces-3rd/9781492051954/) | 从问题选择模式，吸收思路而非复制原文 |
| 平台反馈、导航、模态 | [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/) | 学习行为与平台约束，不照搬视觉 |
| 多步骤业务、录入、确认 | [GOV.UK patterns](https://design-system.service.gov.uk/patterns/) | 对照任务、表单、确认和错误恢复 |
| 复杂数据、筛选与状态 | [IBM Carbon](https://carbondesignsystem.com/) | 查企业任务与数据表达模式，按产品重构视觉 |
| 真实产品完整操作流程 | [Mobbin mobile flows](https://mobbin.com/explore/mobile/flows) | 比较多个案例的起点、动作、反馈、返回；部分内容可能需订阅，不抓取或再发布专有素材 |
| Web 交互基础实现 | [Radix Primitives](https://www.radix-ui.com/primitives/docs/overview/introduction) | 仅适用技术栈时评估；优先复用当前库，不额外堆框架 |
| AI 与组件对接 | [Storybook MCP](https://storybook.js.org/docs/10/ai/mcp/overview)、[Figma MCP](https://github.com/figma/mcp-server-guide) | 可选工具；先核对运行环境能力，不作为模型使用本库的必需条件 |
| 可重复验收 | [Playwright snapshots](https://playwright.dev/docs/test-snapshots)、[Storybook interaction tests](https://storybook.js.org/docs/writing-tests/interaction-testing)、[WCAG 2.2](https://www.w3.org/TR/WCAG22/) | 适用 Web/组件测试；平台原生仍需对应工具 |

| 高频专业工具、空间复用、对象操作、隐形交互细节 | [Linear 交互机制研究](linear-interaction-patterns.md) | 29 种有官方出处的机制、适用边界及候选验收；按问题选取，不强制应用到大众移动端或 Shop |

| 交互载体取舍、反过度设计、可访问披露 | [交互决策研究](interaction-decision-evidence.md) | NN/G、GOV.UK、Apple、Android、W3C、Linear 对照证据；包含反例和验证方法 |

记录模板：问题 / URL / 查阅日期 / 适用前提 / 候选模式 / 本项目适配差异 / 许可与版本 / 测试证据。只有获得证据才升级为本库验证案例。
