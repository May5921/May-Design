# Google · 产品与研究案例

查阅日期：2026-12-10。事实来自链接；“迁移”是 May 候选分析，不是产品源码或 Google 的设计结论。

## G01
**M3 Expressive 研究与视觉重量** · visual-research  
[官方研究](https://design.google/library/expressive-material-design-google-research) · [实际查看的研究概念图](https://storage.googleapis.com/gd-prod/images/9eb4679b-45ac-4202-9749-deae98c5b904.799a99c1196c2fd4.webp)

Google 报告 46 项研究、超过 18000 名参与者，探索颜色、形状、大小、动效与容纳关系。概念拼图可见：绘图工具集中在两侧局部工具区，播放中心动作体积大于相邻操作，时间页面以大数字建立主层级，媒体封面成为视觉重心。不是上线应用样图。

迁移：先识别页面主价值，按操作重要性设置形状、尺寸与位置，减少无语义的同质卡片。强表达可以服务特定任务，不意味着到处使用鲜艳色或夸张圆角。May 默认中性色加主色，依据场景决定表达强度。验证：主操作首次定位时间、次要内容可读性、热区与对比；比较克制与有重点的表达，而非按颜色数量评分。

## G02
**Gmail Android · 收件箱/搜索/阅读** · visual-secondary  
[2025-08-26 版本报道](https://9to5google.com/2025/08/26/gmail-material-3-expressive-redesign/) · [2025-09-02 后续变化](https://9to5google.com/2025/09/02/gmail-material-3-expressive-containers/) · [2025-08-15 搜索栏报道及已查看截图](https://9to5google.com/2025/08/15/gmail-material-3-expressive-search/) · [已查看截图原图](https://i0.wp.com/9to5google.com/wp-content/uploads/sites/4/2025/08/Gmail-Material-3-Expressive-search-app-bar.jpg?ssl=1)

已查看截图：浅色页面上突出搜索区，分类条目以图标与文字建立行级层次，局部容器区分同类项；媒体报道描述版本 2025.08.11.x 与后续不同容器形态。不要把两个版本混作同一截图，不据此断言当前版本或固定圆角。邮件列表/阅读/撰写的完整连续截图仍待采集。

迁移：持续扫描的列表让主文本、预览、时间与对象状态占据稳定位置；主创建动作可独立于行。对比同类行细线、组级容器或分段容器，依据密度及品牌，而非绝对禁用卡片。组件候选：搜索栏、列表、图标按钮、FAB。验证：长标题、未读/已读区分、滚动位置与详情返回、主创建入口。

## G03
**Gmail Web · 统一工作台** · documented · 2022-07-27  
[官方发布（内含 UI 与切换演示）](https://blog.google/products-and-platforms/products/gmail/gmail-design-update/)

事实：邮件、Chat、Spaces、Meet 可在统一界面切换，用户可以控制展示的应用；标签单独分组，聊天摘要提供快捷回复。原图本轮直连失败；不评估精确视觉。

迁移：稳定一级模块与任务内局部导航分离；低风险短回复可保持当前任务上下文。适用于频繁切换、彼此独立的功能；不应为低频小功能各开导航。验证：切换模块、回复、返回恢复，保留用户配置。窄屏不强塞桌面边栏。

## G04
**Google Drive · 搜索条件** · documented · 2023-03-30 / 2024-08  
[搜索 chips](https://workspaceupdates.googleblog.com/2023/03/find-files-quicker-with-search-chips-in-google-drive.html) · [文件与文件夹统一首页](https://workspaceupdates.googleblog.com/2024/08/unified-view-file-folder-suggestions-google-drive.html)

事实：在 Drive 视图中可通过文件类型、所有者、修改日期等缩小结果；统一首页将文件与文件夹建议聚合。未看见截图；记录为 Web 发布场景，不泛化为 Android UI。

迁移：搜索文本与结构化条件共存，活跃条件可见、可清除。少数高频条件放外层，长尾条件按需展开；筛选是集合条件而不是主导航。组件候选：搜索、filter chip、菜单/日期选择。验证：多条件组合、无结果、清除单项及全部、返回恢复；与高级筛选对比占用空间。

## G05
**Google Photos · 媒体与搜索** · documented · 2020-06-25 历史版本  
[官方改版文章（附 GIF）](https://blog.google/products-and-platforms/products/photos/reDesigned-google-photos/) · [2026 工具更新](https://blog.google/products-and-platforms/products/photos/google-photo-tools-holiday-season-2026/)

事实：2020 改版提高图片占比、减少图片间留白，提升搜索优先级，采用 Photos/Search/Library 三个入口；2026 资料另描述 Collections 可定制。两个时间切片分开；GIF 直连失败，不判定当前底栏。

迁移：对于视觉型内容，图片自身就是信息，不要再嵌套一层厚重卡片；搜索按真实检索需求提升可发现性。验证：真实不同长宽比媒体、加载占位、滚动、空媒体库、无图时文本替代。非媒体业务不盲目采用瀑布流。

## G06
**Google Photos · 选择范围与分享** · documented · 帮助页查阅 2026-12-10  
[照片堆叠与选择](https://support.google.com/photos/answer/14169846?hl=en) · [Android 入门](https://support.google.com/photos/answer/6220402?co=GENIE.Platform%3DAndroid)

事实：可多选照片；在涉及照片堆叠的分享、相册等操作时有范围选项，区分选定项目与整组。未观察界面。

迁移：对象选择与常驻导航分离；批量操作应暴露数量、范围和取消方式。含隐藏子对象的集合尤其要说明操作范围。验证：单选、多选、清空、组内部分选中、取消和权限检查。触屏提供可发现入口，不依赖长按唯一入口。组件候选：checkbox、contextual toolbar、dialog（仅高风险或确需明确范围）。

## G07
**Google Maps · 地图与发现内容** · documented · 2025 发布  
[官方 Explore 改版](https://blog.google/products-and-platforms/products/maps/holiday-gemini-tips-new-explore-tab/)

事实：在更新后的 Explore 中上滑查看附近热门地点及策展列表；地点详情下方可查阅提示并继续阅读。未实际查看屏幕或拖拽。

迁移：地图是任务上下文而非装饰背景；当位置持续重要，列表面板与地图可以共存。若用户只想阅读完整文本，则独立页面可能更好。验证：地图仍可读、面板展开/关闭、键盘与辅助技术路径、返回选中点；不要把所有服务目录都套底部面板。

## G08
**Google app Images · 发现、收藏、再发现** · visual-sequence · 2025-11-12  
[官方发布](https://blog.google/feed/search-images-tab-browse-organize/)（当时美国 Android/iOS 推出）。

实际打开并检查了三张官方界面图，按状态索引：
- [S1 发现页](https://storage.googleapis.com/gweb-uniblog-publish-prod/original_images/new_way_to_explore_and_organize_For_you.png)：顶部搜索、横向主题控件、双列不等高媒体、每项简短标题和收藏图标；底栏稳定。
- [S2 收藏面板](https://storage.googleapis.com/gweb-uniblog-publish-prod/original_images/new_way_to_explore_and_organize_Save.png)：图片仍占上部，下面有拖柄、Saved 状态、分隔线、新建集合、集合缩略图和加号/已选勾。没有强行进入全屏管理页。
- [S3 集合主题页](https://storage.googleapis.com/gweb-uniblog-publish-prod/original_images/new_way_to_explore_and_organize_Collection.png)：主题切换保持搜索与底栏，已有集合入口与推荐内容分别组织。官方说明支持浏览、保存和继续搜索。截图是多个状态，不证明实际点击顺序、面板拖拽和焦点恢复。

迁移：内容主路径与短对象操作保持连续；收藏后可就地组织，再继续发现。对以图片为主的产品，媒体边界即内容边界；不要同时堆满容器、标题与按钮。对纯文本 feed 可改成单列。采用 Google M3 语义；暗色样图不要求目标产品暗色。验证：发现 → 选择收藏 → 加入/新建集合 → 关闭 → 原滚动位置 → 再次进入；保存失败不虚假显示成功、重复点击不重复数据；选中态除色彩外有勾选或文字。
