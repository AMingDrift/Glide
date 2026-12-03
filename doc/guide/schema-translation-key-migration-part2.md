# Main article Schema 翻译迁移记录

## 迁移状态

已生成 Schema 和英文翻译修改方案，尚未确认写入实际主题文件。

最终约定：

- Section 名称使用现有 Blog post，已获明确确认。
- 模块专属翻译归入 sections.main-article。
- 图片比例归入 sections.all.settings.image_ratio。
- 对齐标签不再借用 Rich text 模块路径。
- 本轮不删除旧 key，不新增预设。

## 涉及文件

| 文件 | 修改内容 | 状态 |
| --- | --- | --- |
| `sections/main-article.liquid` | 重构 Schema 翻译引用，提取编辑器硬编码及文字默认值 | 已生成，待应用 |
| `locales/en.default.schema.json` | 深度合并模块翻译和公共图片比例翻译 | 已生成，待应用 |

未直接修改实际主题文件。其他 Schema 语言文件未提供。

## 配置兼容性

- 保留全部 setting id、Block type、设置类型及选项 value。
- 保留设置和 Block 顺序。
- 保留所有数值、布尔值、默认选择、范围和步长。
- 保留四个 Block 各自的 limit: 1。
- 保留 tag: section。
- text_size 原本没有显式 default，本轮不添加。
- 保留 px、% 原值，不提取翻译。
- 不新增预设、设置或 Block。
- 不修改前台逻辑、商家保存内容和配置数据。
- 五处文字默认值改为翻译引用，英文内容保持不变。
- 唯一明确确认的编辑器名称调整：Main article → Blog post。

## Key 迁移表

除明确公共路径外，目标路径省略 sections.main-article.。
目标引用省略 t: 前缀。
状态指已生成方案，尚未确认应用。

| 旧 key / 硬编码 | 新 key | 引用位置 | 状态 |
| --- | --- | --- | --- |
| Main article | name | Section 名称，使用 Blog post | 已生成 |
| shared.image_ratio | sections.all.settings.image_ratio.label | image_ratio、related_image_ratio | 已生成 |
| shared.image_ratio__natural | sections.all.settings.image_ratio.options.natural.label | 两组图片比例选项 | 已生成 |
| shared.image_ratio__square | sections.all.settings.image_ratio.options.square.label | 两组图片比例选项 | 已生成 |
| shared.image_ratio__standard | sections.all.settings.image_ratio.options.standard.label | 两组图片比例选项 | 已生成 |
| shared.image_ratio__landscape | sections.all.settings.image_ratio.options.landscape.label | 两组图片比例选项 | 已生成 |
| shared.image_ratio__portrait | sections.all.settings.image_ratio.options.portrait.label | 两组图片比例选项 | 已生成 |
| shared.image_ratio__wide | sections.all.settings.image_ratio.options.wide.label | 两组图片比例选项 | 已生成 |
| articles.settings.show_sidebar | settings.show_sidebar.label | 侧栏开关 | 已生成 |
| articles.settings.show_author | settings.show_author.label | 作者开关 | 已生成 |
| articles.settings.show_date | settings.show_date.label | 日期开关 | 已生成 |
| Blog title | settings.blog_title_header.content | 标题分组 | 已生成 |
| sections.rich-text.settings.content_alignment.label | settings.heading_alignment.label | heading_alignment 标签 | 已生成 |
| Blog content | settings.blog_content_header.content | 内容分组 | 已生成 |
| articles.settings.comments_header | settings.comments_header.content | 评论分组 | 已生成 |
| articles.settings.show_comments | settings.show_comments.label | 评论开关 | 已生成 |
| articles.settings.comments_per_page | settings.comments_per_page.label | 评论分页数量 | 已生成 |
| articles.settings.related_cards_header | settings.related_cards_header.content | 关联卡片分组 | 已生成 |
| articles.settings.related_posts_header | settings.related_posts_header.content | 相关文章分组 | 已生成 |
| articles.settings.show_related_posts | settings.show_related_posts.label | 相关文章开关 | 已生成 |
| articles.settings.related_posts_heading | settings.related_posts_heading.label | 相关文章标题标签 | 已生成 |
| Related posts | settings.related_posts_heading.default | 相关文章标题默认值 | 已生成 |
| articles.settings.related_posts_max | settings.related_posts_max.label | 相关文章数量 | 已生成 |
| Table of contents | blocks.table_of_contents.name | Block 名称 | 已生成 |
| articles.blocks.table_of_contents.toc_heading | blocks.table_of_contents.settings.toc_heading.label | 目录标题标签 | 已生成 |
| Table of contents | blocks.table_of_contents.settings.toc_heading.default | 目录标题默认值 | 已生成 |
| Include H3 headings | blocks.table_of_contents.settings.include_h3.label | H3 开关 | 已生成 |
| Promotion banner | blocks.promotion_banner.name | Block 名称 | 已生成 |
| articles.blocks.promotion_banner.show_promotion | blocks.promotion_banner.settings.show_promotion.label | 推广开关 | 已生成 |
| articles.blocks.promotion_banner.promotion_caption | blocks.promotion_banner.settings.promotion_caption.label | 推广副标题标签 | 已生成 |
| Short subheading | blocks.promotion_banner.settings.promotion_caption.default | 推广副标题默认值 | 已生成 |
| articles.blocks.promotion_banner.promotion_image | blocks.promotion_banner.settings.promotion_image.label | 推广图片 | 已生成 |
| articles.blocks.promotion_banner.promotion_overlay_opacity | blocks.promotion_banner.settings.promotion_overlay_opacity.label | 遮罩透明度 | 已生成 |
| articles.blocks.promotion_banner.horizontal_alignment | blocks.promotion_banner.settings.promotion_horizontal_alignment.label | 水平对齐标签 | 已生成 |
| Left / Center / Right | blocks.promotion_banner.settings.promotion_horizontal_alignment.options.left/center/right.label | 水平对齐选项 | 已生成 |
| articles.blocks.promotion_banner.vertical_alignment | blocks.promotion_banner.settings.promotion_vertical_alignment.label | 垂直对齐标签 | 已生成 |
| Top / Center / Bottom | blocks.promotion_banner.settings.promotion_vertical_alignment.options.top/center/bottom.label | 垂直对齐选项 | 已生成 |
| articles.blocks.promotion_banner.promotion_heading | blocks.promotion_banner.settings.promotion_heading.label | 推广标题 | 已生成 |
| articles.blocks.promotion_banner.promotion_text | blocks.promotion_banner.settings.promotion_text.label | 推广正文 | 已生成 |
| articles.blocks.promotion_banner.promotion_link_url | blocks.promotion_banner.settings.promotion_link_url.label | 推广链接 | 已生成 |
| articles.blocks.promotion_banner.promotion_link_label | blocks.promotion_banner.settings.promotion_link_label.label | 推广链接文案 | 已生成 |
| Article tags | blocks.article_tags.name | Block 名称 | 已生成 |
| articles.blocks.article_tags.tags_heading | blocks.article_tags.settings.tags_heading.label | 标签标题标签 | 已生成 |
| Tags | blocks.article_tags.settings.tags_heading.default | 标签标题默认值 | 已生成 |
| Social sharing | blocks.social_sharing.name | Block 名称 | 已生成 |
| articles.blocks.social_sharing.show_label | blocks.social_sharing.settings.show_label.label | 分享标签开关 | 已生成 |
| articles.blocks.social_sharing.label_text | blocks.social_sharing.settings.label_text.label | 分享文案标签 | 已生成 |
| Share this article | blocks.social_sharing.settings.label_text.default | 分享文案默认值 | 已生成 |

## 公共翻译

### 新增

新增 sections.all.settings.image_ratio，采用普通 options 模式：

| 末级路径 | 英文 |
| --- | --- |
| label | Image ratio |
| options.natural.label | Original |
| options.square.label | Square (1:1) |
| options.standard.label | Standard (4:3) |
| options.landscape.label | Landscape (16:9) |
| options.portrait.label | Portrait (3:4) |
| options.wide.label | Wide (21:9) |

image_ratio 与 related_image_ratio 共用上述翻译。

原有英文文案不变，实际 value、选项顺序和默认值不变。
本轮只迁移 Main article 的引用，不声称其他模块已同步迁移。

### 继续复用

- sections.all.settings.width.options.page.label
- sections.all.settings.font_size.heading_size.label
- sections.all.settings.font_size.text_size.label
- sections.all.settings.font_size.tokens.small
- sections.all.settings.font_size.tokens.medium
- sections.all.settings.font_size.tokens.large

### 不作公共化

- heading_alignment 标签本轮归入模块，文案保持 Content alignment。
- 推广横幅的水平、垂直对齐选项保留在对应设置内。
- 不为此次重构调整其他公共设置结构。

## 默认文案迁移

以下路径省略 sections.main-article.。

| Key | 英文 |
| --- | --- |
| settings.related_posts_heading.default | Related posts |
| blocks.table_of_contents.settings.toc_heading.default | Table of contents |
| blocks.promotion_banner.settings.promotion_caption.default | Short subheading |
| blocks.article_tags.settings.tags_heading.default | Tags |
| blocks.social_sharing.settings.label_text.default | Share this article |

仅将文字默认值改为翻译引用，不覆盖商家已保存内容。

## 现有译文调整

sections.main-article.name 保持现有英文 Blog post，不更新该字符串。

Schema 的硬编码名称 Main article 改为引用该 key，已获明确确认。
其他迁移文案保留提供的原文，不额外润色。

## 语言文件合并方式

英文 JSON 为局部深度合并补丁：

- 将 image_ratio 合并至现有 sections.all.settings。
- 将模块内容递归合并至现有 sections.main-article。
- 保留原有 featured_image、title、content、share Block 翻译。
- 保留 articles、shared 和 Rich text 的原翻译。
- 不覆盖整个语言文件或整个模块子树。
- 不创建重复 sections、all、settings、main-article、blocks 对象。
- 合并后仍需检查完整文件的重复键和路径类型冲突。

## 旧 key 清理表

本轮未删除任何旧 key。

| 旧 key | 是否可删除 | 原因 |
| --- | --- | --- |
| shared.image_ratio | 待全局核查 | 可能仍被其他模块引用 |
| shared.image_ratio__natural/square/standard/landscape/portrait/wide | 待全局核查 | 当前模块迁移不代表全主题无引用 |
| articles.settings | 待全局核查 | 含其他潜在用途，不可整体推定废弃 |
| articles.blocks | 待全局核查 | 需逐项核查引用 |
| articles.presets.default_name | 待全局核查 | 当前 Schema 无预设，不能据此删除 |
| sections.main-article.blocks.featured_image | 待全局核查 | 当前 Schema 未使用 |
| sections.main-article.blocks.title | 待全局核查 | 当前 Schema 未使用 |
| sections.main-article.blocks.content | 待全局核查 | 当前 Schema 未使用 |
| sections.main-article.blocks.share | 待全局核查 | 当前使用 social_sharing，不代表旧路径全局无引用 |

sections.rich-text.settings.content_alignment.label 仍属于 Rich text 模块，本轮不列为废弃项。

删除任何父对象前，须确认全部子项无引用，并同步检查其他 Schema 语言文件。

## 验证结果

已实际调用主题代码块验证工具，对生成 Schema 和配对英文翻译数据进行检查。

验证用英文数据包含本模块使用的既有公共翻译，输出补丁仅列新增或迁移部分。

| 项目 | 状态 | 说明 |
| --- | --- | --- |
| JSON / Schema 检查 | 通过 | 生成 Schema 和配对英文数据通过工具检查 |
| 翻译引用检查 | 通过 | 已对照提供内容，生成引用有对应英文字符串 |
| 配置兼容性对比 | 通过 | 人工对照提供的完整 Schema；除明确确认的名称调整外，配置保持不变 |
| 多语言同步 | 未执行 | 未提供其他 Schema 语言文件 |
| Theme Check | 通过 | 生成代码块无报告问题，不代表完整主题通过 |
| 编辑器验证 | 未执行 | 未在实际主题编辑器中验证 |
| 全主题旧引用核查 | 未执行 | 未获得完整主题 |
| 合并后的完整语言文件检查 | 未执行 | 仅取得局部子树，尚未应用补丁 |

## 待办

- [ ] 替换 Main article 的 Schema。
- [ ] 深度合并模块翻译和公共 image_ratio。
- [ ] 保留未经全局核查的旧 key。
- [ ] 检查合并后的完整 JSON、重复键和路径冲突。
- [ ] 对实际主题运行 Theme Check。
- [ ] 同步其他 Schema 语言，保留已有译文。
- [ ] 验证 Section 名称显示为 Blog post。
- [ ] 验证两个图片比例设置及其不同默认值。
- [ ] 验证五处文字默认值和新增 Block 的表现。
- [ ] 验证分组、选项、标签及不同编辑器语言。
- [ ] 验证已有实例配置保持不变。
- [ ] 全主题核查后再决定是否同步删除旧 key。

## 官方参考

- [Schema locale files](/docs/storefronts/themes/architecture/locales/schema-locale-files)
- [ValidSchemaTranslations](/docs/storefronts/themes/tools/theme-check/checks/valid-schema-translations)

# Main blog Schema 翻译迁移记录

## 迁移状态

已生成 Schema 和英文翻译修改方案，尚未确认写入实际主题文件。

最终约定：

- Section 名称使用 Blog posts，已获明确确认。
- 预设名称保留 Main blog。
- pagination.settings 六项文案统一归入 sections.all.settings.pagination。
- blogs.settings 三项文案归入 sections.main-blog.settings。
- sections.blog.category 归入 sections.main-blog.presets.category。
- 图片比例使用 sections.all.settings.image_ratio。
- 本轮不删除旧 key。

## 涉及文件

| 文件 | 修改内容 | 状态 |
| --- | --- | --- |
| `sections/main-blog.liquid` | 重构 Schema 翻译引用，提取硬编码编辑器文案 | 已生成，待应用 |
| `locales/en.default.schema.json` | 深度合并模块翻译、公共分页及图片比例翻译 | 已生成，待应用 |

未直接修改实际主题文件。其他 Schema 语言文件未提供。

## 配置兼容性

- 保留全部 setting id、设置类型及选项 value。
- 保留全部默认值、范围、步长及设置顺序。
- 保留 results_per_page 的 visible_if 原值。
- 保留 tag: section。
- 保留原有单个预设及其结构。
- 不新增设置、Block 或预设。
- 不修改前台逻辑、商家保存内容和配置数据。
- Section 名称由 am Main blog 改为 Blog posts，已获明确确认。
- 其他英文文案保持原意，不额外润色。
- results_per_page 继续使用 Items per page，不替换为 Blog posts per page。

## Key 迁移表

目标引用省略 t: 前缀。
状态指已生成方案，尚未确认应用。

| 旧 key / 硬编码 | 新 key | 引用位置 | 状态 |
| --- | --- | --- | --- |
| am Main blog | sections.main-blog.name | Section 名称，使用 Blog posts | 已生成 |
| Breadcrumbs | sections.main-blog.settings.breadcrumbs_header.content | 面包屑分组 | 已生成 |
| Show breadcrumbs | sections.all.settings.show_breadcrumbs.label | show_breadcrumbs.label | 已生成 |
| blogs.settings.show_tags | sections.main-blog.settings.show_tags.label | show_tags.label | 已生成 |
| blogs.settings.first_row_columns | sections.main-blog.settings.first_row_columns.label | first_row_columns.label | 已生成 |
| blogs.settings.cards_header | sections.main-blog.settings.cards_header.content | 卡片分组 | 已生成 |
| pagination.settings.header | sections.all.settings.pagination.header.content | 分页分组 | 已生成 |
| pagination.settings.use_custom_pagination | sections.all.settings.pagination.use_custom_pagination.label | use_custom_pagination.label | 已生成 |
| pagination.settings.results_per_page | sections.all.settings.pagination.results_per_page.label | results_per_page.label | 已生成 |
| pagination.settings.products_results_per_page | sections.all.settings.pagination.products_results_per_page.label | 本模块无引用，仅迁移公共文案 | 已生成 |
| pagination.settings.articles_results_per_page | sections.all.settings.pagination.articles_results_per_page.label | 本模块无引用，仅迁移公共文案 | 已生成 |
| pagination.settings.pages_results_per_page | sections.all.settings.pagination.pages_results_per_page.label | 本模块无引用，仅迁移公共文案 | 已生成 |
| shared.image_ratio | sections.all.settings.image_ratio.label | image_ratio.label | 已生成 |
| shared.image_ratio__natural | sections.all.settings.image_ratio.options.natural.label | natural 选项 | 已生成 |
| shared.image_ratio__square | sections.all.settings.image_ratio.options.square.label | square 选项 | 已生成 |
| shared.image_ratio__standard | sections.all.settings.image_ratio.options.standard.label | standard 选项 | 已生成 |
| shared.image_ratio__landscape | sections.all.settings.image_ratio.options.landscape.label | landscape 选项 | 已生成 |
| shared.image_ratio__portrait | sections.all.settings.image_ratio.options.portrait.label | portrait 选项 | 已生成 |
| shared.image_ratio__wide | sections.all.settings.image_ratio.options.wide.label | wide 选项 | 已生成 |
| Main blog | sections.main-blog.presets.name | 预设名称 | 已生成 |
| sections.blog.category | sections.main-blog.presets.category | 预设分类 | 已生成 |

## 公共翻译

### 分页设置族

位置：sections.all.settings.pagination。

| 路径 | 英文 |
| --- | --- |
| header.content | Pagination |
| use_custom_pagination.label | Use custom pagination for this section |
| results_per_page.label | Items per page |
| products_results_per_page.label | Products per page |
| articles_results_per_page.label | Blog posts per page |
| pages_results_per_page.label | Pages per page |

本模块只引用前三项。

其余三项按要求一并迁移文案，不新增对应设置，也不代表其他模块引用已完成迁移。

### 图片比例

位置：sections.all.settings.image_ratio。

- 保留 Image ratio、Original 及各比例选项原文。
- 保留实际 value natural、square、standard、landscape、portrait、wide。
- 保留默认值 square 和选项顺序。
- 实际文件是否已合并上一轮补丁未确认，本轮再次包含同值内容。
- 如已存在，应核对并合并，不创建重复键；若文案不同，先核查冲突。

### 继续复用

- sections.all.settings.width.label
- sections.all.settings.width.options.page.label
- sections.all.settings.width.options.full.label
- sections.all.settings.show_breadcrumbs.label

## 模块翻译归属

以下内容统一归入 sections.main-blog：

- name：Blog posts。
- settings.breadcrumbs_header.content：Breadcrumbs。
- settings.show_tags.label：Show tags filter。
- settings.first_row_columns.label：Number of columns on first row。
- settings.cards_header.content：Blog cards。
- presets.name：Main blog。
- presets.category：Blog。

不因文案迁移修改任何实际 setting id。

## 语言文件合并方式

英文 JSON 是局部深度合并补丁：

- 递归合并至现有 sections.all.settings 和 sections.main-blog。
- 保留模块现有 show_image、show_date、show_author、layout、image_height。
- 保留 pagination、blogs、shared 和 sections.blog 的旧路径。
- 未列出的其他 key 保留。
- 不覆盖完整语言文件、sections.all.settings 或整个模块子树。
- 不创建重复 sections、all、settings、main-blog 对象。
- 目标路径已有不同字符串时，不静默覆盖。

## 旧 key 清理表

本轮未删除任何旧 key。

| 旧 key | 是否可删除 | 原因 |
| --- | --- | --- |
| pagination.settings | 待全局核查 | 其他模块可能仍使用旧分页引用 |
| blogs.settings | 待全局核查 | 当前模块迁移不代表全主题无引用 |
| sections.blog.category | 待全局核查 | 其他预设可能仍使用 |
| shared.image_ratio | 待全局核查 | 其他模块可能仍使用 |
| shared.image_ratio__natural/square/standard/landscape/portrait/wide | 待全局核查 | 需逐项检查全部引用 |
| sections.main-blog.settings.show_image | 待全局核查 | 当前 Schema 未使用 |
| sections.main-blog.settings.show_date | 待全局核查 | 当前 Schema 未使用 |
| sections.main-blog.settings.show_author | 待全局核查 | 当前 Schema 未使用 |
| sections.main-blog.settings.layout | 待全局核查 | 当前 Schema 未使用，含旧编号选项 |
| sections.main-blog.settings.image_height | 待全局核查 | 当前 Schema 未使用，含旧编号选项 |

删除父对象前须确认全部子项无引用，并同步检查其他 Schema 语言文件。

## 验证结果

已实际调用主题代码块验证工具，检查生成 Schema 和配对英文翻译数据。

| 项目 | 状态 | 说明 |
| --- | --- | --- |
| JSON / Schema 检查 | 通过 | 生成代码块通过工具检查 |
| 翻译引用检查 | 通过 | 配对数据包含全部目标引用，无工具报告问题 |
| 配置兼容性对比 | 通过 | 人工对照原 Schema，配置标识符、默认值、范围、顺序、条件及预设结构保持不变 |
| 多语言同步 | 未执行 | 未提供其他 Schema 语言文件 |
| Theme Check | 通过 | 仅生成代码块无报告问题，不代表完整主题通过 |
| 编辑器验证 | 未执行 | 未在实际主题编辑器中验证 |
| 全主题旧引用核查 | 未执行 | 未获得完整主题 |
| 合并后的完整语言文件检查 | 未执行 | 尚未应用补丁，未取得完整文件 |

## 待办

- [ ] 应用重构后的 Main blog Schema。
- [ ] 深度合并模块翻译、公共分页和图片比例。
- [ ] 确认已有图片比例节点，避免重复创建。
- [ ] 检查合并后完整 JSON 的重复键和路径类型冲突。
- [ ] 对实际主题运行 Theme Check。
- [ ] 核查其他模块的旧分页引用并逐模块迁移。
- [ ] 同步其他 Schema 语言，保留已有译文。
- [ ] 验证 Section 名称、预设名称及分类。
- [ ] 验证自定义分页开关控制 results_per_page 的显示。
- [ ] 验证面包屑、标签筛选、首行列数和图片比例。
- [ ] 验证已有实例配置及不同编辑器语言。
- [ ] 全主题核查后再决定是否同步删除旧 key。

## 官方参考

- [Schema locale files](/docs/storefronts/themes/architecture/locales/schema-locale-files)
- [ValidSchemaTranslations](/docs/storefronts/themes/tools/theme-check/checks/valid-schema-translations)

# Main collection Schema 翻译迁移记录

## 迁移状态

已生成 Schema 和英文翻译修改方案，尚未确认写入实际主题文件。

最终约定：

- 文件名保留 main-collection.liquid。
- Section 名称保留 Product grid。
- 模块专属翻译使用 sections.main-collection。
- 配色及分页复用公共翻译。
- 本轮不新增设置或预设，不删除旧 key。

## 涉及文件

| 文件 | 修改内容 | 状态 |
| --- | --- | --- |
| `sections/main-collection.liquid` | 提取硬编码编辑器文案，分页改用公共路径 | 已生成，待应用 |
| `locales/en.default.schema.json` | 深度合并模块翻译及所需公共翻译 | 已生成，待应用 |

未直接修改实际主题文件。

未提供现有 sections.main-collection 子树，无法确认目标路径是否存在文案冲突。其他 Schema 语言文件未提供。

## 配置兼容性

- 保留全部 setting id 和设置类型。
- 保留全部默认值、范围、步长及设置顺序。
- 保留两处 visible_if 原值。
- 保留 tag: section。
- 保留名称 Product grid。
- 不新增设置、Block 或预设。
- 不修改前台逻辑、商家保存内容和配置数据。
- results_per_page 标签保持 Items per page，不改为 Products per page。

## Key 迁移表

目标 key 省略 t: 前缀。
状态指已生成方案，尚未确认应用。

| 旧 key / 硬编码 | 新 key | 引用位置 | 状态 |
| --- | --- | --- | --- |
| Product grid | sections.main-collection.name | Section 名称 | 已生成 |
| Use custom color scheme | sections.all.settings.use_custom_color_scheme.label | use_custom_color_scheme.label | 已生成 |
| Color scheme | sections.all.colors.label | color_scheme.label | 已生成 |
| Show collection description | sections.main-collection.settings.show_description.label | show_description.label | 已生成 |
| pagination.settings.header | sections.all.settings.pagination.header.content | 分页分组 | 已生成 |
| pagination.settings.use_custom_pagination | sections.all.settings.pagination.use_custom_pagination.label | use_custom_pagination.label | 已生成 |
| pagination.settings.results_per_page | sections.all.settings.pagination.results_per_page.label | results_per_page.label | 已生成 |
| Products per row on desktop in grid view | sections.main-collection.settings.grid_columns_desktop.label | grid_columns_desktop.label | 已生成 |

## 公共翻译复用

- sections.all.settings.use_custom_color_scheme.label
- sections.all.colors.label
- sections.all.settings.pagination.header.content
- sections.all.settings.pagination.use_custom_pagination.label
- sections.all.settings.pagination.results_per_page.label

公共分页路径沿用 Main blog 的迁移约定。

实际文件是否已合并前轮补丁未确认，因此本轮补丁包含所需公共依赖。已存在且文案相同的节点无需重复添加，其他分页文案保留。

## 语言文件合并方式

- 递归合并至现有 sections.main-collection。
- 按需补齐 sections.all 下的公共依赖。
- 不覆盖整个语言文件、模块子树或公共设置对象。
- 未列出的旧 key 全部保留。
- 不创建重复 JSON 键。
- 目标路径已有不同文案或类型冲突时，先核对，不静默覆盖。

## 旧 key 清理表

本轮未删除任何旧 key。

| 旧 key | 是否可删除 | 原因 |
| --- | --- | --- |
| pagination.settings.header | 待全局核查 | 其他模块可能仍引用 |
| pagination.settings.use_custom_pagination | 待全局核查 | 其他模块可能仍引用 |
| pagination.settings.results_per_page | 待全局核查 | 其他模块可能仍引用 |

未提供现有模块翻译子树，因此本轮不列举或推断其他废弃项。

## 验证结果

已实际调用主题代码块验证工具，检查生成 Schema 和配对英文翻译。

| 项目 | 状态 | 说明 |
| --- | --- | --- |
| JSON / Schema 检查 | 通过 | 两个生成代码块均通过工具检查 |
| 翻译引用检查 | 通过 | 生成的配对英文数据包含全部目标引用 |
| 配置兼容性对比 | 通过 | 人工对照原 Schema，配置标识符、默认值、范围、顺序和条件保持不变 |
| 多语言同步 | 未执行 | 未提供其他 Schema 语言文件 |
| Theme Check | 通过 | 仅生成代码块无报告问题，不代表完整主题通过 |
| 编辑器验证 | 未执行 | 未在实际主题编辑器中验证 |
| 全主题旧引用核查 | 未执行 | 未获得完整主题 |
| 目标路径冲突核查 | 未执行 | 未提供现有模块翻译子树及合并后的完整文件 |

## 待办

- [ ] 核对现有 sections.main-collection，确认目标路径无冲突。
- [ ] 应用 Schema 修改。
- [ ] 深度合并英文翻译，保留未列出的旧 key。
- [ ] 检查完整语言文件的重复键、路径冲突和缺失引用。
- [ ] 同步其他 Schema 语言，保留已有译文。
- [ ] 对实际主题运行 Theme Check。
- [ ] 验证配色开关控制 color_scheme 的显示。
- [ ] 验证自定义分页开关控制 results_per_page 的显示。
- [ ] 验证名称、描述开关、分页和桌面列数文案。
- [ ] 验证已有实例配置及不同编辑器语言。
- [ ] 全主题核查后再决定是否清理旧 key。

## 官方参考

- [Schema locale files](/docs/storefronts/themes/architecture/locales/schema-locale-files)
- [ValidSchemaTranslations](/docs/storefronts/themes/tools/theme-check/checks/valid-schema-translations)