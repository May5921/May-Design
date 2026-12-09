# May Design · 真实产品参考库 v1

Google 是基础设计体系和首要标杆；优秀商业产品是教材，不只是交互的补充。可以深入研究其视觉、构图、品牌、信息组织和行为，但迁移时以项目约束及 Google M3/M3E 组件语义为基础，不复制专有品牌和布局。参考服务只是检索渠道，不是设计体系。

## 任务索引

| ID | 产品 | 研究对象 | 证据 |
|---|---|---|---|
| [G01](google.md#g01) | Google Design | M3E 表达与重量 | visual-research |
| [G02](google.md#g02) | Gmail | 高密度收件箱与详情 | visual-secondary |
| [G03](google.md#g03) | Gmail | 跨模块工作台与快速回复 | documented |
| [G04](google.md#g04) | Google Drive | 搜索条件与结果集合 | documented |
| [G05](google.md#g05) | Google Photos | 媒体组织与搜索 | documented |
| [G06](google.md#g06) | Google Photos | 多选及分享范围 | documented |
| [G07](google.md#g07) | Google Maps | 地图、发现、上滑内容 | documented |
| [G08](google.md#g08) | Google app Images | 发现 → 收藏 → 再发现 | visual-sequence |
| [P01](products.md#p01) | X | 关注流、列表与收藏 | documented |
| [P02](products.md#p02) | Linear | 选择、批量操作、视图属性 | documented |
| [P03](products.md#p03) | Airbnb | 条件筛选与比较 | documented |
| [P04](products.md#p04) | Uber | 首页、服务目录与行程状态 | visual-promo |
| [P05](products.md#p05) | Spotify | 内容模式与原位消费 | visual-promo |
| [P06](products.md#p06) | 支付宝 | 服务发现和对话式办理 | documented |
| [P07](products.md#p07) | 微信 | 服务入口与小程序 | documented |
| [P08](products.md#p08) | ChatGPT | 回答内的信息与来源披露 | documented |
| [P09](products.md#p09) | Notion | 同数据多视图与视图设置 | documented |

机器可读标签见 [catalog.json](catalog.json)；详细案例见 [Google](google.md) 和 [优秀产品](products.md)。任务按行为查，不按产品名硬套；先找 Google 对应案例，允许补充甚至比较其他产品的优质构图。无需每次读全部案例。

## 证据分级（不是质量排名）

- visual-sequence：实际打开同一官方发布中的多个界面状态，尚未亲自操作；不能推断动画、焦点或恢复。
- visual-promo：实际查看官方宣传图，可能包含浮层演示、裁切，不等同完整实机截图。
- visual-secondary：实际查看媒体报道中的产品图片，需区分日期、版本及实验性发布。
- visual-research：官方研究概念图，不冒充上线应用。
- documented：已核实官方文本或帮助说明；截图未看见或不可访问，不做像素级视觉裁决。
- future live：仅实际操作并记录环境、步骤和结果后添加。所有当前案例尚未完成真机交互验证；所有迁移建议都是 candidate。

日期为来源发布日期或查阅日期，不把历史版本称作最新版。源页面中嵌图以原链接读取，不批量复制商业图像，不把截图当开源许可素材；训练使用服务须遵守其条款。禁止用 AI 生成截图冒充参考证据。截图无法读取时降级，补充合法来源或记录缺口。

## 使用流程

1. 写清任务和平台，选一个最贴合 Google 产品案例及最多两个补充案例；必要时另查官方资料、实际产品、Mobbin 或 Refero。简单修复无须检索；已有设计受保护，不用参考库当重构理由。
2. 阅读原页面；需要视觉判断时必须实际查看参考图。记录来源、版本/时间、可见状态、已观察事实、推论、待验证项。不可只读取搜索摘要就给视觉结论。
3. 对照业务差异，提炼信息层级、主次操作、容器、导航、内容密度、切换和状态，而非复刻像素或品牌。用 [组件规范](../../COMPONENTS.md) 对应的平台实现。为主要任务写出状态路径与恢复条件。
4. 实现后把目标截图与同任务参考并排，比较可用内容、信息层级、操作发现性、空间重量和视觉节奏；不同内容密度、平台及目标不要求相似像素。客观测试和业务硬约束优先；视觉无图则待验证。
5. 训练以 [训练接入](training.md) 为准，保留原参考证据及变更理由。只把可迁移且实际验证的经验提升为正式规范，不把单一产品习惯当普适规则。

## 参考服务

- [Mobbin MCP](https://mobbin.com/mcp)：官方页截至 2026-12-10 声称 60 万以上产品界面，Pro/Team 可用；当前未连接、未购买。先验证客户端兼容及授权，不预设 Pi 或 Muse 可以直连。
- [Refero MCP](https://refero.design/mcp)：候选入口，本轮页面文本无法读取，能力、权限和价格待核实；不作为已可用依赖。
- 免费路径：官方产品博客/帮助中心、官方发布媒体、可合法访问的实际应用；先用索引匹配，再按需联网，不要求付费或批量爬取。第三方图与账号访问均按授权处理。
