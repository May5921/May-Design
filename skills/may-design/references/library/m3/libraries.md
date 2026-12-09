# 平台选型（候选，按需）

按技术栈选择一种实现，官方优先，不重复引入框架。M3 默认；M3E 见 [expressive](../expressive/README.md)。[官方源码及许可证](official.md)。

| 平台 | 候选 | 已有证据与限制 |
|---|---|---|
| Web / HTML | @material/web 2.5.0；替代 MDUI 2.1.5 | 前者维护模式；两库窄屏、交互测试有记录，字体/图标受网络限制，深色与对比度未测 |
| HTML 补充 | [Beer CSS](https://github.com/beercss/beercss) | 未运行验收 |
| Android | Compose Material 3；旧架构 Android Views | Reply/Jetchat 运行 blocked |
| Flutter | 官方 Material 3 | material_3_demo 13/13 widget 测试通过，integration 与实机未验收 |
| 微信 | 现有原生组件/WeUI；[TDesign](https://github.com/Tencent/tdesign-miniprogram) 待评估 | 官方示例、WeUI 已源码核查，开发者工具运行 blocked；非 M3 官方实现 |
| 色彩、图标 | Color Utilities、Material Symbols | 核对实际版本、许可及平台兼容 |

均为 candidate；证据见 [tests/README.md](../tests/README.md)。旧实测版本不是最新版本声明，引入依赖时重新核实。
