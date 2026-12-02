# 验收

每个实际采用的库记录固定版本、许可证、运行命令、日期、环境、截图与测试结果。覆盖窄屏、键盘焦点、触摸反馈、导航、加载/空/错误状态、对比度与 reduced motion。

状态：candidate / verified / owner-approved。2026-12-02 起已有本机运行记录（见文末）；Web 两库实测完成但图标字体一项受本机网络限制未验证；Flutter material_3_demo 的 widget 测试已补跑通过（integration_test 受本机工具链限制未跑通）。整体仍记 candidate，待换网络复核图标后由评审升 verified。

## 2026-12-02 实测记录

Node v22.16.0 / npm：执行 `npm view @material/web version --fetch-retries=0 --fetch-timeout=5000` 和 `npm view mdui@2 version --fetch-retries=0 --fetch-timeout=5000`，均因 registry.npmjs.org DNS EAI_AGAIN 失败。不是组件缺陷，不能标记通过。

恢复网络后，在独立临时目录执行 `npm init -y`，查询发布版本与许可证，使用 `npm install --save-exact @material/web@<核实版本>`（或 mdui@<核实的2.x版本>，独立目录）；运行官方示例并检查浏览器控制台、键盘与窄屏。Compose 使用官方项目及 Gradle wrapper，Flutter 使用官方 sample 的 pubspec 与 flutter run。不另造组件。保存 lockfile 和实际证据后才升 verified。

## 2026-12-02 运行验收记录（Muse 本机实测，Issue #1）

环境：本机 VM（Linux），Node v24.22.1 / npm 10.9.4，Playwright 1.65.2 + Chromium（headless，浏览器构建 chromium-1255）。验收脚本 `tests/check-web.cjs`（内置静态服务器 + Playwright），逐项原始结果在 `tests/results-material-web.json`、`tests/results-mdui2.json`，截图在 `tests/shots/<项目>/`（每项目 8 张：360/390/430 全页、360/390/430 对话框、390 焦点、390 reduced-motion）。

网络实况：npm registry（npmmirror 镜像）可达，安装正常；`fonts.googleapis.com` 经本机代理隧道失败（`ERR_TUNNEL_CONNECTION_FAILED`），两页各有 1 条同源资源错误，JS pageerror 均为 0。后果：图标字体（Material Symbols / Material Icons）与 Roboto 未加载，图标以连字文本呈现（如 favorite、add、home），正文字体回退系统字体。此为环境网络限制、非组件缺陷；图标渲染一项需在可直达 Google Fonts 的网络复核，本轮记未验证。

### Material Web（Google 官方 @material/web）— 实测完成（图标项除外）

- 版本与许可：`@material/web@2.5.0`（`npm install --save-exact`），Apache-2.0（包内 LICENSE 已核对）。构建：esbuild 0.25.9 打包 `entry.js`（`import '@material/web/all.js'`）→ `bundle.js`。目录 `tests/material-web/`（package.json / package-lock.json / index.html / entry.js；node_modules 与 bundle.js 为本地产物，不入库）。
- 运行命令：`node tests/check-web.cjs material-web`。
- 视口 360 / 390 / 430（三档结果一致）：21/21 个组件标签全部注册升级，页面共 35 个组件元素；横向溢出 0；标题可见。
- 交互逐项（三档均 pass）：Filled 按钮点击触发；disabled 按钮程序化点击不触发且 disabled 属性为真；文本字段键入后 value="hello"；复选框 false→true 切换、预选状态正确；单选切换互斥正确；开关 selected 切换正确；标签页切换后面板显隐正确；对话框打开/关闭正确；滑杆拖动 value 40→83。
- 键盘焦点：16 个 Tab 停靠点顺序符合页面逻辑（标签页→按钮组→输入→复选/单选→开关→筛选片→滑杆→对话框按钮→FAB）；焦点环经截图人工确认清晰可见（`shots/material-web/material-web-390-focus.png`，Text 按钮粗焦点环）。宿主元素 `:focus-visible` 多为 false，因焦点环由组件 shadow 内元素承载——以截图为准。
- 控制台：JS 错误 0；唯一资源错误为上述 Google Fonts CSS。
- reduced-motion（390）：正常渲染，pageerror 0。
- 未验证：图标字形渲染（网络原因，见上）；深色主题、对比度数值未测。

### MDUI 2（官方 mdui）— 实测完成（图标项除外）

- 版本与许可：`mdui@2.1.5`（`npm install --save-exact`，2.x 最新），MIT（包内 LICENSE 已核对）。用法为官方 global 构建：`mdui.global.js` + `mdui.css` 直引 node_modules。目录 `tests/mdui2/`（node_modules 不入库）。
- 运行命令：`node tests/check-web.cjs mdui2`。
- 视口 360 / 390 / 430（三档结果一致）：20/20 个组件标签全部注册升级，页面共 44 个组件元素；横向溢出 0；顶栏标题可见。
- 交互逐项（三档均 pass）：按钮点击触发；disabled 不触发；文本字段 value="hello"；复选/单选/开关（checked）切换正确；标签页切换与面板正确；底部导航栏切换正确（value 变为 list，激活胶囊可见）；对话框打开/关闭正确（截图确认遮罩与动作按钮）；滑杆拖动 value 40→84。
- 键盘焦点：16 个 Tab 停靠点顺序符合逻辑（顶栏图标按钮→标签页→按钮组→输入→复选/单选→开关…）；标签页与单选宿主 `:focus-visible=true`，其余焦点在 shadow 内按钮/输入上，与 Material Web 同理。
- 控制台：JS 错误 0；唯一资源错误为 Material Icons CSS（同上网络原因）。全页截图中顶栏/底栏为固定定位元素，拼接截图里位置与连字文本属预期现象，单屏截图（dialog/focus）可确认其真实渲染。
- reduced-motion（390）：正常渲染，pageerror 0。
- 未验证：图标字形渲染（网络原因）；深色主题、对比度数值未测。

### Reply / Jetchat（官方 Compose Samples）— blocked

- 未运行，不标通过。阻塞原因（本机实查）：无 JDK（`java: command not found`）、未设 ANDROID_HOME / ANDROID_SDK_ROOT、PATH 无 sdkmanager / adb / gradle。Compose Samples 需 JDK 17 + Android SDK（platform / build-tools）+ Gradle wrapper 联网下载，本机均不具备。
- 解阻条件：安装 JDK 17 与 Android SDK 后，按官方 Gradle wrapper 运行 Reply / Jetchat 及其 UI tests，再补录本节。

### Flutter 官方 material_3_demo — widget 测试实测通过（2026-12-02 补跑）

- 样例与来源核对：flutter/samples 固定提交 `a5bccd247163b1017d2eb9320cf3b94a95ccfb5e`（`git rev-parse HEAD` 核对一致），本机路径 `~/workspace/flutter-samples/material_3_demo`。原为稀疏检出（仅 material_3_demo），补跑时改为全量检出，以满足根 pubspec 的 workspace 解析与 `analysis_defaults` 路径依赖；未改动样例任何源码，样例文件未复制进本仓。
- SDK 版本关：样例 pubspec 要求 Dart SDK `^3.14.0-0`。先以 `~/workspace/tools/flutter`（Flutter 3.38.7 / Dart 3.10.7）在样例目录执行 `flutter pub get`，如实失败：`Because samples requires SDK version ^3.14.0-0, version solving failed.` 改用 `~/workspace/toolchain/flutter`（Flutter 3.50.1 / Dart 3.14.0，与 samples 仓 "Flutter 3.50 release" 提交同代）继续。
- pub get：在 `material_3_demo` 目录执行 `flutter pub get`（workspace 在 samples 根目录统一解析），exit 0，`Changed 212 dependencies`。日志：`tests/flutter-pub-get.log`。
- widget 测试：同目录执行 `flutter test -r expanded`，exit 0，**13/13 全部通过（All tests passed!）**。逐文件：color_screen_test 4 条、component_screen_test 3 条、elevation_screen_test 3 条、typography_screen_test 3 条。其中 component_screen_test 的逐行输出在全量日志中被并发输出覆盖，单独复跑 `flutter test test/component_screen_test.dart -r expanded` 为 +3 全过，证据闭合。日志：`tests/flutter-test.log`、`tests/flutter-test-component.log`。
- integration_test：执行 `flutter test integration_test/integration_test.dart -d linux` 未通过。失败在本机构建环境：CMake 找不到 Ninja（`CMAKE_MAKE_PROGRAM is not set`）、`CMAKE_CXX_COMPILER not set`，且本机无显示环境（DISPLAY 为空）。属环境工具链缺失、非样例缺陷；装齐 ninja / clang / GTK 开发包并有显示环境后需重跑。日志：`tests/flutter-integration-test.log`。
- 未验证：真机/模拟器实机运行与渲染、窄屏与无障碍的实机表现（widget 测试为测试框架内渲染，不等同实机验收）。本节状态维持 candidate。

### 关于「现有 UI tests」

- @material/web 与 mdui 的 npm 发布包不含可直接运行的 UI 测试套件，本轮 Web 侧以 `tests/check-web.cjs` 的 Playwright 逐项检查作为运行证据（结果 JSON 与截图俱全）。
- Compose Samples 的 UI tests 随 Reply / Jetchat 一并 blocked，未执行、未标通过。Flutter 样例自带 widget 测试已于 2026-12-02 补跑，13/13 通过（见上节）；其 integration_test 因本机缺 Linux 桌面构建工具链未跑通，已如实记录。

### 小程序方向（微信官方组件示例 + WeUI-WXSS）— 源码级核查完成，开发者工具实测 blocked（2026-12-02）

- 对象与版本（本机克隆，提交钉死，目录 `tests/miniprogram/`，含 .git 属本地产物不入库）：
  - 微信官方组件示例 `wechat-miniprogram/miniprogram-demo` @ `0fe5c7df8e90582dd0b89e283df7fe32e04413f9`，MIT（仓内 LICENSE 已核对）。子模块 `miniprogram/packageSkylineExamples` = `wechat-miniprogram/awesome-skyline` @ `3183f9b467eeb579f1c0737c1b83315746952aae`，克隆后须 `git submodule update --init --recursive` 补齐（226 个文件），否则 Skyline 示例页缺文件、开发者工具打开即报错——此为官方仓的已知使用前提，非缺陷。
  - WeUI for 小程序 `Tencent/weui-wxss` @ `739eca530481e9dc9860cc298cb126b9890799cf`，package.json 版本 2.6.26（git describe `v2.6.26-1-g739eca5`），MIT（LICENSE.txt 已核对，含第三方组件许可说明）。
- 源码级核查（本机脚本实查，pass）：
  - miniprogram-demo：`app.json` 声明 356 页（主包 17 + 12 个分包），逐页核对脚本文件（.js/.ts）与 .wxml 全部存在，缺失 0；组件演示分包 `packageComponent` 共 50 页（view 14 / form 12 / media 8 / content 5 / nav 3 / open 3 / canvas 2 / map 1 / obstacle-free 1 / doc-web-view 1 等）；演示 WXML 实际用到 31 种官方组件标签（button、switch、slider、picker、form、input、textarea、checkbox(-group)、radio(-group)、scroll-view、swiper、navigator、page-container、grid-view、list-view、sticky-header、map、camera、canvas、editor、rich-text、video、image、icon、progress、label、text、view、web-view）。
  - weui-wxss：`src/app.json` 58 页全部有 .wxml/.js，缺失 0；`src/example` 34 个组件类目（button、dialog、half-screen-dialog、actionsheet、form、input、picker、searchbar、slider、steps、tabbar、navbar、navigation-bar、toast、top-tips、uploader、gallery、list、panel、preview、progress、badge、msg、loading、loadmore、slideview、flex、grid、article、footer、icons、images、information-bar）；构建产物 `dist/style/weui.wxss` 存在（165,987 字节）。
  - 两仓全部 .json 配置文件可解析，非法 JSON 为 0。
- 开发者工具实测 — blocked，未执行、不标通过：站长电脑（Tailscale 100.72.207.40）SSH 两次尝试均在隧道层断开（`Connection closed by UNKNOWN port 65535`），sshd 不可达（与此前记录一致：该机 SSH 曾被关）。因此 cli.bat 编译（close+open 查 WeappLog msgForConsole）、模拟器截图、交互点测（开关/弹层/tab）本轮均未做，无截图与日志证据。
- 解阻条件：站长电脑开机且 Tailscale 在线、OpenSSH Server 服务运行后，按既有实测流程补跑——cli.bat 导入两项目（官方 appid 分别为 wxe5f52902cf4de896 / wx92269e3b2f304afc，无权限时用测试号导入）→ close+open 触发真编译查 WeappLog → cli.bat auto --auto-port 9420 + miniprogram-automator 截核心组件页并点测交互，再回填本节。

