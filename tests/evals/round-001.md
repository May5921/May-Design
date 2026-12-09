# Round 001 · 2026-12-10

基线：65189446dee230b73130a34c0d5a4494a2a27911。范围：Skill 的实际审查工具，不是整个 Skill 或模型设计能力。
环境：Python Playwright / 系统 Chromium 144.0.7559.96，360/390/430 CSS px，844px 高，网络拦截。Node Playwright 与 @material/web 未安装，完整 Node CLI 与真实 Material 组件运行阻塞。

发现：旧审查仅检查宿主尺寸及 visibility:hidden，把祖先 opacity:0、content-visibility:hidden 的注册元素错误判为可见。修复：抽出可序列化 inspectComponents 函数，优先浏览器 checkVisibility，加入兼容分支。原型和真实组件库均未改动。

执行：本地 fixture 脚本运行实际浏览器，命令为 CHROMIUM_PATH=/usr/bin/chromium python check-audit.py（本地试验目录；提交版仅改变 helper 文件定位，仓库复现命令为 CHROMIUM_PATH=/usr/bin/chromium python tests/check-audit.py）。原始逐案结果见 [JSON](round-001-audit.json)。

| 场景 | 旧逻辑正确判定 | 新逻辑正确判定 |
|---|---:|---:|
| 9 场景 × 3 宽度 | 21/27 | 27/27 |
| 透明祖先 / 隐藏内容祖先 | 0/6 | 6/6 |
| 其他 7 场景 | 21/21 | 21/21 |

Fixture 使用自行注册的占位元素，不证明 Google 官方实现或可操作性；新函数的兼容分支、遮挡/裁切、完整 CLI、真实 Material 和真机仍未测。JSON 来自本地执行结果按相同字段整理。没有独立 Gemini/Codex 推理执行器，因此未运行模型级 A/B/C；不将 27/27 当作设计能力分数。后续按 eval README 执行独立任务，而非继续无证据增加规则。
