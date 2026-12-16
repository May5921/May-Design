# 组件选择

PRINCIPLES.md 的应用索引，不另设审美规则。M3 默认，M3E 按需；具体规格见 [官方规范](https://m3.material.io/) 与平台实现。

| 语义 | 优先形式 | 边界 |
|---|---|---|
| 内容导航 | Primary Tabs / Secondary Tabs | 短/全宽下划线按层级区分 |
| 主要目的地 | Navigation Bar / Rail / Drawer | 适应设备与原有导航契约，M3 底栏保留选中指示器，不用下划线替代 |
| 列表/地图等模式切换 | Segmented Buttons / Connected Button Group | 不代替普通内容导航 |
| 搜索 | Search Bar | 保留输入、清除、结果、返回 |
| 筛选、多选 | Filter Chip / Checkbox | 明确选中反馈、可取消 |
| 辅助建议与已选对象 | Assist / Suggestion / Input Chip | 不装饰普通文字 |
| 互斥选择 / 二元设置 | Radio / Switch | 多选用 Checkbox；Switch 用于即时设置 |
| 数值、日期 | Slider / Date Picker / Time Picker | 精确金额支持输入与校验 |
| 主操作 | Filled Button | 按场景使用 FAB 或按钮组，主次明确 |
| 次要/快捷操作 | Text / Outlined / Tonal / Icon Button | 图标有可访问名称 |
| 录入 | Filled / Outlined Text Field | 标签、焦点、错误、禁用态 |
| 连续记录 | List + Divider | 共享表面，不重复套容器 |
| 独立对象 | Card | 引用、媒体、会员等，避免无意义嵌套 |
| 横向关联内容 | Carousel | 横向浏览有价值才采用 |
| 临时操作 | Menu / Bottom Sheet | 短任务就地完成，复杂任务独立页；可关闭、保留上下文；重要决策用 Dialog |
| 低频目的地 | Navigation Drawer / 全部服务 | 明确入口，可搜索；不隐藏高频能力 |
| 上下文行动 | 行内操作 / Contextual Action Bar | 随对象或选中状态出现，退出可恢复 |
| 新内容 | 轻量更新条或临时实色胶囊 | 保持阅读位置，用户主动查看 |
| 未读与状态 | 字重、文字、圆点或 Badge | 有意义的数量才显示；不滥用彩色徽章 |
| 反馈 | Snackbar / Progress / Loading Indicator | 普通成功不弹窗，不伪造进度 |
| 空态与异常 | 准确短文案、恢复动作 | 不用营销横幅代替真实状态 |

控件不得为视觉减法丧失辨识度或触控区域。验收见 REVIEW.md。

## M3 底部导航

采用平台现有 M3 Navigation Bar，默认 3–5 个同级目的地，图标、标签、选中胶囊与状态反馈遵循平台组件规格。中性基底与独立主题色按 FOUNDATIONS 映射；不为极简移除选中指示器。内容 Tabs 使用下划线，发布等动作使用独立按钮或 FAB，不伪装成目的地。切换保留各目的地必要状态；动效优先组件原生实现。用户明确锁定其他导航系统时遵循其约束。
