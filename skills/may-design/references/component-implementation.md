# 官方组件优先 · 实现与验证

M3 设计系统不等于所有平台都有同一官方 SDK。以下不是要求将所有控件摆在页面上。

| 平台 | 优先实现 | 边界 |
|---|---|---|
| Web | 已采用的兼容实现；新选型评估 @material/web | 2.5.0 是原库实测版本；官方库维护模式，不等于完整 M3E |
| Android Compose | androidx.compose.material3 对应稳定 API | Expressive API 版本及实验性须核对 |
| Flutter | 官方 Material 组件、ThemeData(useMaterial3: true) | 核实 SDK 及组件覆盖 |
| 微信小程序 | 原生/现有组件及适配组合 | 无完整 Google 官方 M3 原生实现，不搬 Web Components |

## Web 五类常规按钮

使用安装并锁定的 @material/web，通过现有构建工具加载模块。不要只复制 CSS。

| 操作语义（默认） | 标签 | import |
|---|---|---|
| 核心操作 | md-filled-button | @material/web/button/filled-button.js |
| 较低强调 | md-filled-tonal-button | @material/web/button/filled-tonal-button.js |
| 与复杂背景分离 | md-elevated-button | @material/web/button/elevated-button.js |
| 明确次要操作 | md-outlined-button | @material/web/button/outlined-button.js |
| 低强调操作 | md-text-button | @material/web/button/text-button.js |

已有官方示例包含 md-tabs、md-primary-tab、md-filled-text-field、md-outlined-text-field、md-checkbox、md-radio、md-switch、md-filter-chip、md-assist-chip、md-slider、md-list、md-list-item、md-linear-progress、md-dialog、md-fab、md-icon-button。具体 API 以安装版本为准。导航栏、复杂布局与 M3E 新组件不能凭设计规范断言 Web 有官方实现。

来源：[官方按钮](https://material-web.dev/components/button/) · [快速开始](https://github.com/material-components/material-web/blob/main/docs/quick-start.md) · [维护状态](https://github.com/material-components/material-web) · [Compose](https://developer.android.com/develop/ui/compose/designsystems/material3) · [Flutter](https://api.flutter.dev/flutter/material/material-library.html)。

## 可复用资产

assets/material-web/ 是原库 tests/material-web/ 的完整源文件快照（不含 node_modules 与 bundle.js）。独立试验可复制到临时目录，执行 npm ci，再执行 npx --no-install esbuild entry.js --bundle --outfile=bundle.js，并使用本地 HTTP 服务访问 index.html。遵循宿主安装许可。不要整页复制成产品。既有证据见 references/library/tests/README.md。

## 组件来源与审查

对改动的交互控件记录 official / existing-compatible / adapted / custom / fallback，注明实际标签或 API、依赖版本、缺口及自定义理由。布局与业务组合不必强行组件化。不得凭 CSS 类名或截图判断官方组件。

在项目根目录运行：
```sh
node /path/to/may-design/scripts/audit-material-web.mjs http://localhost:5173/ md-filled-button md-text-button
```
需要当前项目可解析 playwright 或 @playwright/test 且 Chromium 已安装。使用无生产写入的本地测试页面，传入当前应出现的组件；不要求每页出现五种按钮。脚本不安装依赖、不主动点击或提交。检查注册、实例升级、可见尺寸、横向溢出、JS 异常；不能证明 npm 来源，仍需检查锁文件和 import，也不能代替任务、焦点、恢复及无障碍测试。

注册检查使用独立浏览器可见性函数，检查零透明度、visibility、content-visibility 与尺寸；只要求传入标签至少一个可见实例，不等于检测所有控件、遮挡、可操作性或官方来源。浏览器 fixture 已做 27 项对照，完整 Node CLI 与实际官方组件集成仍待运行。既有证据与当前项目测试分开。官方覆盖不足时允许适配并注明。
