# Main page Schema 翻译迁移记录

## 迁移状态

已生成并验证代码，尚未写入实际主题。

- Section 和预设名称统一使用现有 Page。
- 模块翻译归入 sections.main-page。
- 宽度、面包屑开关及字号继续复用公共翻译。
- 对齐标签解除对 Rich text 模块的引用。

## 涉及文件

| 文件 | 修改 |
| --- | --- |
| sections/main-page.liquid | 重构 Schema 翻译引用 |
| locales/en.default.schema.json | 合并模块设置翻译，保留现有 name |

## Key 迁移表

目标 key 省略 t: 前缀。

| 原 key / 硬编码 | 目标 key | 位置 |
| --- | --- | --- |
| am Main page | sections.main-page.name | Section 名称及预设名称 |
| Breadcrumbs | sections.main-page.settings.breadcrumbs_header.content | 面包屑分组 |
| Show breadcrumbs | sections.all.settings.show_breadcrumbs.label | 面包屑开关 |
| Page title | sections.main-page.settings.page_title_header.content | 标题分组 |
| sections.rich-text.settings.content_alignment.label | sections.main-page.settings.heading_alignment.label | 标题对齐标签 |
| Page content | sections.main-page.settings.page_content_header.content | 内容分组 |

名称改用现有 Page，其余英文文案保持不变。

## 公共翻译复用

- sections.all.settings.width.options.page.label
- sections.all.settings.show_breadcrumbs.label
- sections.all.settings.font_size.heading_size.label
- sections.all.settings.font_size.text_size.label
- sections.all.settings.font_size.tokens.small
- sections.all.settings.font_size.tokens.medium
- sections.all.settings.font_size.tokens.large

## 配置兼容性

- 保留全部 setting id、类型及选项 value。
- 保留设置顺序、范围、步长、单位及默认值。
- show_breadcrumbs 默认值仍为 false。
- heading_size 默认值仍为 large。
- heading_alignment 默认值仍为 left。
- text_size 不新增显式 default。
- 保留 tag: section 和原有单个预设。
- 不修改前台逻辑或商家已保存配置。

## 合并与旧 key

- 翻译补丁递归合并，不覆盖整个 sections 对象。
- 未列出的现有翻译全部保留。
- 不创建重复 JSON 键。
- 不删除 sections.rich-text.settings.content_alignment.label；
  该路径仍属于 Rich text 模块。
- 本轮无旧 key 删除项。

## 验证结果

已实际调用主题代码块验证工具。

| 项目 | 状态 |
| --- | --- |
| 生成 Schema 的 Theme Check | 通过，无报告问题 |
| 配对英文翻译数据检查 | 通过，无报告问题 |
| 配置兼容性人工对比 | 已完成 |
| 实际主题文件修改 | 未执行 |
| 合并后完整主题检查 | 未执行 |
| 多语言同步 | 未执行 |
| 主题编辑器验证 | 未执行 |

验证使用的英文数据包含全部公共依赖；
输出补丁仅包含模块内容，不重复列出既有公共翻译。

## 待办

- [ ] 替换 Schema 并递归合并翻译。
- [ ] 检查完整语言文件的重复键及缺失引用。
- [ ] 同步其他 Schema 语言文件。
- [ ] 对实际主题运行 Theme Check。
- [ ] 验证名称、预设、分组标题及设置标签。
- [ ] 确认已有页面实例配置保持不变。

# Search drawer Schema 翻译迁移记录

## 修改范围

- sections/search-drawer.liquid
- locales/en.default.schema.json

## Key 迁移

| 原硬编码 | 新 key |
| --- | --- |
| Main search drawer | sections.search-drawer.name |

## 兼容性

- 保留原英文名称。
- 保留 settings: [] 和 blocks: []。
- 不新增设置、Block 或预设。
- 不修改前台逻辑。

## 合并与清理

- 英文翻译递归合并，不覆盖整个语言文件。
- 如目标路径已有不同文案，先核对。
- 本轮不删除旧 key。

## 验证结果

已实际调用主题代码块验证工具：

- Schema：通过，无报告问题。
- 英文翻译补丁：通过，无报告问题。
- 实际文件应用、完整主题检查、多语言同步及编辑器验证：未执行。

# Main search Schema 翻译迁移记录

## 状态与范围

已生成并验证代码，未写入实际主题。

涉及文件：

- sections/main-search.liquid
- locales/en.default.schema.json

## 命名与归属

- Section 名称由硬编码 Main search 改为现有 Search results。
- 模块专属文案归入 sections.main-search。
- 分页复用 sections.all.settings.pagination。
- 图片比例复用 sections.all.settings.image_ratio。
- Blog cards 分组使用本模块路径，不借用 Main blog。

## Key 迁移表

下表目标路径省略 t: 前缀。

| 原 key / 文案 | 目标 key |
| --- | --- |
| Main search | sections.main-search.name |
| Results per row on desktop | sections.main-search.settings.grid_columns_desktop.label |
| pagination.settings.header | sections.all.settings.pagination.header.content |
| pagination.settings.use_custom_pagination | sections.all.settings.pagination.use_custom_pagination.label |
| pagination.settings.products_results_per_page | sections.all.settings.pagination.products_results_per_page.label |
| pagination.settings.articles_results_per_page | sections.all.settings.pagination.articles_results_per_page.label |
| pagination.settings.pages_results_per_page | sections.all.settings.pagination.pages_results_per_page.label |
| blogs.settings.cards_header | sections.main-search.settings.cards_header.content |
| shared.image_ratio | sections.all.settings.image_ratio.label |
| shared.image_ratio__natural | sections.all.settings.image_ratio.options.natural.label |
| shared.image_ratio__square | sections.all.settings.image_ratio.options.square.label |
| shared.image_ratio__standard | sections.all.settings.image_ratio.options.standard.label |
| shared.image_ratio__landscape | sections.all.settings.image_ratio.options.landscape.label |
| shared.image_ratio__portrait | sections.all.settings.image_ratio.options.portrait.label |
| shared.image_ratio__wide | sections.all.settings.image_ratio.options.wide.label |

除 Section 名称使用现有 Search results 外，其他英文文案保持不变。

## 配置兼容性

- 保留全部 setting id、类型及设置顺序。
- 保留范围、步长、默认值及图片比例选项 value。
- 保留三处 visible_if。
- 保留 tag: section。
- 不新增设置、Block 或预设。
- 不修改前台逻辑或商家保存配置。

## 合并与旧 key

- 补丁须递归合并，不覆盖整个模块或公共设置。
- 已存在且相同的公共节点无需重复添加。
- 公共分页中的 results_per_page 等未列出内容保留。
- 保留现有 main-search.settings 全部旧翻译。
- columns_desktop 与 grid_columns_desktop 不视为同一配置。
- 本轮不重构旧 options__1、options__2 等结构。
- 不删除 pagination.settings、blogs.settings 或 shared 下的旧 key。
- 所有旧 key 均待全主题引用核查后再决定清理。
- 目标路径存在不同文案时，先核查，不静默覆盖。

## 验证结果

已实际调用主题代码块验证工具：

| 项目 | 结果 |
| --- | --- |
| 生成 Schema 的 Theme Check | 通过，无报告问题 |
| 修正后的配对英文翻译检查 | 通过，无报告问题 |
| 配置兼容性人工对比 | 已完成 |
| 实际主题文件修改 | 未执行 |
| 合并后完整主题检查 | 未执行 |
| 多语言同步 | 未执行 |
| 编辑器验证 | 未执行 |

代码块检查通过不代表完整主题或前台功能已通过验收。

## 待办

- [ ] 应用 Schema 并深度合并翻译。
- [ ] 检查完整 JSON 的重复键和路径冲突。
- [ ] 同步其他 Schema 语言文件。
- [ ] 对实际主题运行 Theme Check。
- [ ] 验证 Search results 名称及全部设置标签。
- [ ] 验证分页开关控制三个数量设置的显示。
- [ ] 验证已有实例配置和不同编辑器语言。
- [ ] 全主题核查后再决定是否清理旧 key。

# Cart drawer Schema 翻译迁移记录

## 涉及文件

- sections/cart-drawer.liquid
- locales/en.default.schema.json

## Key 迁移

| 原硬编码 | 新 key |
| --- | --- |
| Main cart drawer | sections.cart-drawer.name |

## 配置兼容性

- 保留英文名称 Main cart drawer。
- 保留 settings: [] 和 blocks: []。
- 不新增设置、Block 或预设。
- 不修改前台逻辑或商家保存配置。

## 合并与清理

- 英文翻译递归合并，不覆盖整个语言文件。
- 目标路径已有不同文案时，先核对。
- 本轮不删除旧 key。

## 验证结果

已实际调用主题代码块验证工具：

- Schema：通过，Theme Check 无报告问题。
- 英文翻译补丁：通过，无报告问题。
- 实际文件应用：未执行。
- 完整主题检查、多语言同步及编辑器验证：未执行。