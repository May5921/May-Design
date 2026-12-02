# 平台选型（候选）

先读 [官方源码](official.md)，官方优先。M3 为默认；M3E 不强制启用。

| 平台 | 首选候选 | 补充 |
|---|---|---|
| Web | Google Material Web（维护模式，评估风险） | [MDUI 2](https://github.com/zdhxiong/mdui)；明确限定 v2 |
| HTML 快速原型 | 同 Web 默认 | [Beer CSS](https://github.com/beercss/beercss) |
| Android | Compose Material 3 | 官方 Android Views（仅旧架构） |
| Flutter | 官方内置 Material 3 | 无 |
| 微信小程序 | [TDesign](https://github.com/Tencent/tdesign-miniprogram) | 非 M3 官方实现，必须验证主题兼容 |
| 色彩及图标 | 官方 Color Utilities、Material Symbols | 无 |

不同时引入重复 UI 框架。第三方尚未完成固定发布版本、许可证、运行测试；官方源码快照不等于发布版本锁定。不得宣称已经验证。
