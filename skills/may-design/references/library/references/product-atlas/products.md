# 优秀商业产品 · 组合设计与交互研究

查阅日期 2026-12-10。Google 是根基；这些产品允许提供视觉、品牌、构图及交互启发。迁移使用 May 的决策与 Google 基础组件，而非把第三方设计语言混杂成默认主题。

## P01
**X · 信息流、列表与收藏** · documented  
[时间线](https://help.x.com/en/using-x/x-timeline) · [列表](https://help.x.com/en/using-x/x-lists?web=1) · [收藏](https://help.x.com/en/using-x/bookmarks)

事实：不同账号集合可以形成自己的时间线，收藏集合可独立重访和移除。未检查截图。迁移：主内容流稳定，主题/账号集合与收藏是不同用户意图；按内容层级组织，不因收藏而中断阅读。验证：列表切换、收藏/取消、返回恢复、空收藏、长内容。视觉密度与品牌须另补画面证据。

## P02
**Linear · 选择和视图设置** · documented  
[Issues](https://linear.app/docs/creating-issues) · [Display options](https://linear.app/docs/display-options) · [Custom views](https://linear.app/docs/custom-views)

事实：可选择多条 issue 后显示常见批量操作；显示属性与筛选集合是不同操作，前者改变呈现字段，后者改变结果对象；文档说明键盘/右键等多入口。截图直连失败。迁移：上下文操作只在有效对象存在时展示；为普通触屏用户提供可见替代入口。不要把专业桌面的所有快捷操作强制搬到手机。验收：数量、退出、批量结果与失败处理、视图设置不误删数据。详见既有 Linear 研究。

## P03
**Airbnb · 查询、筛选与比较** · documented  
[搜索筛选帮助](https://www.airbnb.com/help/article/479) · [搜索工具](https://www.airbnb.com/help/article/3117)

事实：住宿可按价格范围、类型等条件筛选，价格条件使用不含税的总价。未观察画面。迁移：当用户需要比较，统一展示同口径价格和关键条件；高频少数条件保持发现性，复杂条件可集中编辑，不折叠核心信息。验收：价格口径、筛选清除、无结果、返回、无障碍选项。真实展示必须遵循产品所在地区业务及法律，不照抄价格规则。

## P04
**Uber · 首页与全部服务** · visual-promo  
[官方改版介绍](https://www.uber.com/tr/en/u/redesigned-uber-app/)（历史宣传，发布日期未核实，市场覆盖不同）。

实际查看两张宣传图：[首页](https://tb-static.uber.com/prod/udam-assets/ea7573a3-0930-4eac-976b-aaca1a26960e.png) 与 [Services](https://tb-static.uber.com/prod/udam-assets/d87c2c2c-e0fb-47b4-b8e0-ba8803995e1b.png)（通过官方页面的图片代理查看）；图有外浮演示，非完整截图。
首页将目的地查询、时间选择和常用地点置于上部，建议入口低一层；Services 以出行与配送两个业务组组织，核心项目体积较大，其他入口更紧凑。官方还说明 Activity Hub 和行程追踪。

迁移：高频任务可直接开始，不让全部功能争夺同一视觉权重。独立且完整的大型服务目录可以是页面或一级目的地；同一小集合增加几个入口仍默认原位展开（I09），不能把两种意图混同。服务图标应有业务意义，可用中性色和主色重建，不抄 Uber 品牌。验证：高频服务一步可达、低频可发现、真实行程状态、权限及取消路径。

## P05
**Spotify · 内容模式与原位消费** · visual-promo · 2022-08-09  
[官方发布](https://newsroom.spotify.com/2022-08-09/spotifys-new-home-feeds-make-discovering-your-new-favorites-easy/) · [实际查看宣传图](https://storage.googleapis.com/pr-newsroom-wp/1/2022/08/PR_header_1440_820_e-1440x733.png)

图中首页有 Music / Podcasts & Shows 条件、紧凑常听入口；播客视图用更大的封面、描述与播放操作，保留退出与当前筛选。官方说明播客可在该页保存或播放。不同内容类型使用不同布局重量；品牌绿色在宣传图承担强调，不能直接作为 May 的主题色。

迁移：将不同内容的浏览意图与原位消费分开，密度依据内容所需描述而变化；同类操作保留稳定语义。验证：模式退出恢复、播放/暂停、收藏、状态及滚动；不要给纯任务列表强加媒体卡片。

## P06
**支付宝 · 超级应用服务发现** · documented · 2026-06-16  
[蚂蚁集团中文发布](https://www.antgroup.com/news-media/press-releases/1781596800000) · [英文发布](https://www.antgroup.com/en/news-media/press-releases/1781578800000)

官方索引描述阿宝对话式服务入口及资产页，初期邀请测试；未查看完整页面，不代表全体用户当前界面。迁移：自然语言可辅助低频服务发现，但支付与高风险办理仍要呈现对象、金额、权限、确认及结果；保留直接入口与明确失败恢复。不将宣传中的一步办理视为所有任务要求。验收：高频直接入口、低频查询、错误/权限、取消，不虚假执行。

## P07
**微信 · 搜索及场景内服务** · documented  
[腾讯微信小程序](https://www.tencent.com/zh-cn/products/weixin-mini-programs/) · [Uber 微信小程序案例](https://www.tencent.com/uber-launches-weixin-mini-program-to-unlock-seamless-global-travel-for-chinese-users/)

事实：服务可经搜索及二维码进入小程序，不要求单独下载应用；出行案例说明服务可在微信内接入。未查看产品截图。迁移：将长尾业务分到适合的子任务入口，不把全部业务首页平铺；明确退出和返回到原上下文。验收：入口发现、跨服务数据授权、返回及未完成任务处理。

## P08
**ChatGPT · 对话与来源信息** · documented · 2024 发布  
[搜索发布](https://openai.com/index/introducing-chatgpt-search/?_bhlid=305995608d8f75ddb03bbea4dcaecd5f8408ec98) · [现行帮助](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt)

事实：搜索回答提供来源链接，发布说明支持独立来源面板。未检查画面；不同版本可能变化。迁移：主回答优先，附属信息按相关性披露，关键证据应就近可发现；深读来源可有独立面板但不得隐藏必读风险。验收：引用对应、来源可打开、面板关闭返回、生成失败、文本可读。不是把所有应用变成聊天框。

## P09
**Notion · 视图配置与同一数据** · documented  
[视图、筛选、排序、分组](https://www.notion.com/help/views-filters-and-sorts) · [看板](https://www.notion.com/help/boards)

事实：同一数据库可配置视图、条件及分组，看板可按属性归类；设置可以针对某个视图。未检查截图。迁移：显示结构与数据本身分离；将复杂低频配置集中，不让切换布局改变业务数据。验证：模式切换、条件、分组、权限、保存作用域、原始对象不变。手机和桌面独立适配。
