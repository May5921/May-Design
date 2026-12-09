# 交互决策研究 · 2026-12-10

REFERENCE / candidate。以下是对公开外部资料的独立归纳，非第三方规范镜像，也非本库已完成用户实验。执行规则仍以 INTERACTION 与 REVIEW 为准。

| 来源（2026-12-10 检索） | 可迁移的判断 | 反例 / 不应机械照搬 |
|---|---|---|
| [NN/G 渐进披露](https://www.nngroup.com/articles/progressive-disclosure/) | 常用与高级能力分层，分组靠真实任务研究；层级太多增加迷失风险 | 隐藏不是目标；低频但紧急的功能需容易发现 |
| [NN/G 识别与回忆](https://www.nngroup.com/articles/recognition-and-recall/) | 降低记忆路径负担，操作时给出线索 | 不以首次教程或隐藏手势代替可见入口 |
| [NN/G 极简设计](https://www.nngroup.com/articles/aesthetic-minimalist-design/) | 清除与任务无关的竞争性信息 | 保留必要说明、品牌、状态及反馈，不以元素数量判优 |
| [NN/G 十项可用性启发式](https://www.nngroup.com/articles/ten-usability-heuristics/) | 状态可见、控制与退出、错误预防、恢复、一致性 | 启发式专家审查不能替代真实用户任务测试 |
| [NN/G Accordion](https://www.nngroup.com/articles/accordions-on-desktop/) | 折叠可减轻长页面浏览压力，但每次展开都有成本 | 顺序阅读、比较多个内容、关键必读信息更适合直接显示 |
| [NN/G 模态与非模态](https://www.nngroup.com/articles/modal-nonmodal-dialog/) | 模态用于必须集中处理的情境，避免无关打断 | 需参照背景的操作可能更适合非模态 |
| [NN/G Bottom Sheets](https://www.nngroup.com/articles/bottom-sheet/) | 面板可提供临时信息和操作，区分模态与非模态 | 不能只因靠近拇指便把所有功能塞进面板 |
| [NN/G 浮层误关闭](https://www.nngroup.com/articles/accidental-overlay-dismissal/) | 提供可感知退出、保护未提交内容 | 浮层看起来像新页时容易误用返回；需实测 |
| [GOV.UK Details](https://design-system.service.gov.uk/components/details/) | 单个补充区域可独立披露 | 多数用户需要的信息不应隐藏 |
| [GOV.UK Accordion](https://design-system.service.gov.uk/components/accordion/) / [Tabs](https://design-system.service.gov.uk/components/tabs/) | 区分单块补充、多块相关信息、同级切换 | 先比较普通标题与滚动；不要为组件展示而用折叠 |
| [Apple Disclosure](https://developer.apple.com/design/human-interface-guidelines/disclosure-controls) / [Modality](https://developer.apple.com/design/human-interface-guidelines/modality) / [Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets) | 披露与模态按用户当前任务选择；面板可随内容调整 | 模态离开当前上下文，不堆叠多个面板；平台控件按实际环境适配 |
| [Android 布局与导航](https://developer.android.com/design/ui/mobile/guides/layout-and-content/layout-and-nav-patterns) / [Material 自适应案例](https://developer.android.com/codelabs/adaptive-material-guidance) | 导航表达真实目的地；列表详情与辅助空间随窗口尺寸变化 | 桌面双栏不机械移植到窄屏；保留平台导航契约 |
| [W3C Disclosure](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/) / [Accordion](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/) / [Modal](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) / [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Web 语义、键盘、焦点、退出、目标大小及拖拽替代 | ARIA 不自动带来行为或无障碍；按平台进行手工测试 |
| [Linear Invisible Details](https://linear.app/now/invisible-details) / [设计更新](https://linear.app/now/behind-the-latest-design-refresh) | 容忍操作误差、上下文相关控件、减少累积噪声 | 专业工具交互不一定适用于大众移动端 |
| [GOV.UK 无障碍策略](https://design-system.service.gov.uk/accessibility/accessibility-strategy/) | 自动化、人工及用户研究互补 | 自动检查不能证明产品可用性 |

## 研究转化与证据门槛

1. 先以用户的任务、真实数据、设备、已有设计为基线，比较直接显示、展开、面板、页面等实质替代，不比较纯组件美观。
2. 选最小有效方案，保留独立目的地、重要信息、适当品牌表达与必要保护。解释较重载体为何值得引入。
3. 记录任务是否成功、发现性、路径、误触、恢复、数据丢失、权限、实现成本；截图只验证视觉。
4. 用可运行交互回归验证程序行为，再以代表性用户做任务测试；跨模型效果按 benchmark 控制变量与重复实验。不得将启发式推导写成实测。
5. 如证据冲突，优先真实任务、安全、平台要求；修订对应权威文档，而非增加互相矛盾的提示词。

## 案例：超级 APP 全部服务

同一集合的小量扩展与独立目录是两种意图。前者默认原位展开，后者可比较专门页面。用同数据、同尺寸、同 Google Material 组件比较：
- A：原位追加网格并收起，订单与日程自然移动。
- B：独立浮层或目录页，保留关闭/返回。
- C：直接显示全部服务（当所有服务高频或数量少）。
验证首次找到额外服务、访问下方订单、收起后恢复、键盘焦点和返回行为。记录真实观察，不能预填 A 必胜。Shop 不因本研究自动重构。

## 局限

本轮基于公开网页检索与对照；未完成代表性用户实验、跨模型 A/B/C 或真实项目回归。保留原 M3 默认/M3E 按需，不引入新组件依赖，不把 Linear 当视觉模板。
