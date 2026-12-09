# 官方设计与应用参考

## 设计入口
- https://m3.material.io/ ：组件、布局、导航、颜色、字体、形状、动效、无障碍。
- https://fonts.google.com/ ：按字体核对许可证及中文覆盖。
- https://www.figma.com/community/file/1035203688168086460/material-3-design-kit ：官方设计套件入口，使用前核对条款。
- https://codelabs.developers.google.com/jetpack-compose-theming ：Reply 主题实验。

## 官方运行案例（源码见 ../m3/official.md）
| 案例 | 研究重点 |
|---|---|
| Compose Samples / Reply | 邮件列表、详情、自适应导航、动态主题 |
| Compose Samples / Jetchat | 消息、输入、返回、状态 |
| Now in Android | 信息流、收藏、导航、真实应用架构 |
| Flutter Samples / material_3_demo | M3 组件、颜色、排版、浅深色、自适应布局 |

这些是官方参考，不等同 Gmail、Drive、Maps 的专有源码。真实产品的来源、日期、视觉状态与行为证据另见 [产品参考库](product-atlas/README.md)。上述开源应用本轮未运行。

## 交互与页面调用索引

| 需要实现 | 官方参考 | 复用要点 |
|---|---|---|
| 首页/信息流 | [JetNews](https://github.com/android/compose-samples/tree/2ae1a3287e3c3ec1fde3efef4ab83badf1ff98c5/JetNews) | 列表与阅读详情、加载状态 |
| 列表/详情/自适应导航 | [Reply](https://github.com/android/compose-samples/tree/2ae1a3287e3c3ec1fde3efef4ab83badf1ff98c5/Reply) | 窄屏单栏、宽屏双栏、底栏/rail/drawer |
| 聊天/固定输入区 | [Jetchat](https://github.com/android/compose-samples/tree/2ae1a3287e3c3ec1fde3efef4ab83badf1ff98c5/Jetchat) | 输入焦点、IME padding、滚动、返回拦截 |
| 搜索/收藏/设置 | [Now in Android](https://github.com/android/nowinandroid/tree/2982e63cb691ad49cd009aab43dc206fee6699c2) | 状态与业务导航；具体页面源码待逐文件核验 |
| 表单 | [官方 Text fields](https://m3.material.io/components/text-fields/overview) | 标签、辅助文本、错误、焦点；无已验证完整表单案例 |

Jetchat 官方 README 明确描述 UserInput 的 BackHandler、FocusRequester、onFocusChanged、状态保存，以及 ConversationContent 的 navigationBarsPadding/imePadding。Reply README 描述窗口尺寸与导航、列表详情的联动。跨平台仅复用行为，不直接搬 Kotlin。验收均待运行。

## 跨体系交互研究

按用户问题查 [外部交互模式索引](interaction-research.md)，重点复用成熟模式与平台能力，不重新建立第三方组件库或复制专有案例。

## 真实产品与组合设计

[产品参考库](product-atlas/README.md) 是 Google 与优秀商业产品的任务检索入口；视觉证据和文档证据分级，不将历史图片称为最新版。
