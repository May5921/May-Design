# 验收

每个实际采用的库记录固定版本、许可证、运行命令、日期、环境、截图与测试结果。覆盖窄屏、键盘焦点、触摸反馈、导航、加载/空/错误状态、对比度与 reduced motion。

状态：candidate / verified / owner-approved。当前全部候选，尚无本仓实际运行结果。

## 2026-12-02 实测记录

Node v22.16.0 / npm：执行 `npm view @material/web version --fetch-retries=0 --fetch-timeout=5000` 和 `npm view mdui@2 version --fetch-retries=0 --fetch-timeout=5000`，均因 registry.npmjs.org DNS EAI_AGAIN 失败。不是组件缺陷，不能标记通过。

恢复网络后，在独立临时目录执行 `npm init -y`，查询发布版本与许可证，使用 `npm install --save-exact @material/web@<核实版本>`（或 mdui@<核实的2.x版本>，独立目录）；运行官方示例并检查浏览器控制台、键盘与窄屏。Compose 使用官方项目及 Gradle wrapper，Flutter 使用官方 sample 的 pubspec 与 flutter run。不另造组件。保存 lockfile 和实际证据后才升 verified。
