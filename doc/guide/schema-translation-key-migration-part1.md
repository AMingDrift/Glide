# Announcement bar Schema 翻译迁移记录

## 迁移状态

已生成 Schema 和英文翻译修改方案，尚未确认写入实际主题文件。

## 涉及文件

| 文件 | 修改内容 | 状态 |
| --- | --- | --- |
| `sections/announcement-bar.liquid` | 编辑器文案改为翻译引用；新增包含 1 个公告 Block 的预设 | 已生成，待应用 |
| `locales/en.default.schema.json` | 补充模块翻译，复用现有公共翻译，保留待核查旧 key | 已生成，待应用 |

`sections.all` 无需修改。其他语言文件未提供。

## 配置兼容性

- 保留全部 setting id、Block type、选项 value。
- 保留默认值含义、范围、步长、设置顺序及 `max_blocks: 12`。
- 保留 Section class 和仅允许用于 `header` 分组的限制。
- 新增 `presets`，使用现有 `sections.announcement-bar.presets.name`。
- 预设包含 1 个 `announcement` Block，不覆盖其设置默认值。
- 不修改前台代码、商家保存内容或配置数据。
- `px`、`s` 保持原值，不提取翻译。

## Key 迁移表

表中目标 key 均省略 `t:` 前缀，状态指已生成方案，尚未确认应用。

| 旧 key / 硬编码 | 新 key | 引用位置 | 状态 |
| --- | --- | --- | --- |
| Announcement bar | `sections.announcement-bar.name` | Section 名称 | 已生成 |
| Layout | `sections.announcement-bar.settings.layout_header.content` | Layout 分组标题 | 已生成 |
| Enable sticky header | `sections.announcement-bar.settings.enable_sticky_header.label` | `enable_sticky_header.label` | 已生成 |
| Vertical padding | `sections.announcement-bar.settings.padding_block.label` | `padding_block.label` | 已生成 |
| Colors | `sections.announcement-bar.settings.colors_header.content` | Colors 分组标题 | 已生成 |
| Color scheme | `sections.all.colors.label` | `color_scheme.label` | 已生成 |
| Text | `sections.announcement-bar.settings.text_header.content` | Text 分组标题 | 已生成 |
| Text size | `sections.all.settings.font_size.text_size.label` | `text_size.label` | 已生成 |
| Small | `sections.all.settings.font_size.tokens.small` | `text_size` 选项 | 已生成 |
| Medium | `sections.all.settings.font_size.tokens.medium` | `text_size` 选项 | 已生成 |
| Large | `sections.all.settings.font_size.tokens.large` | `text_size` 选项 | 已生成 |
| Carousel settings | `sections.announcement-bar.settings.carousel_header.content` | 轮播分组标题 | 已生成 |
| Auto-rotate announcements | `sections.announcement-bar.settings.auto_rotate.label` | `auto_rotate.label` | 已生成 |
| Change announcements every | `sections.announcement-bar.settings.change_slides_speed.label` | `change_slides_speed.label` | 已生成 |
| Show navigation arrows | `sections.announcement-bar.settings.show_arrows.label` | `show_arrows.label` | 已生成 |
| Loop announcements | `sections.announcement-bar.settings.loop.label` | `loop.label` | 已生成 |
| Announcement | `sections.announcement-bar.blocks.announcement.name` | Block 名称 | 已生成 |
| Text | `sections.announcement-bar.blocks.announcement.settings.text.label` | Block 的 `text.label` | 已生成 |
| Welcome to our store | `sections.announcement-bar.blocks.announcement.settings.text.default` | Block 的 `text.default` | 已生成 |
| Link | `sections.announcement-bar.blocks.announcement.settings.link.label` | Block 的 `link.label` | 已生成 |
| 无预设 | `sections.announcement-bar.presets.name` | 新增预设名称 | 已生成 |

宽度标签和选项继续使用现有 `sections.all.settings.width` 引用，不作修改。

## 现有译文调整

以当前 Schema 原文为准，不改写原文含义。

| Key | 原语言文件文案 | 目标文案 |
| --- | --- | --- |
| `sections.announcement-bar.settings.auto_rotate.label` | Auto rotate announcements | Auto-rotate announcements |
| `sections.announcement-bar.settings.change_slides_speed.label` | Change every | Change announcements every |

以上 key 的全主题引用范围尚未核查。应用前应确认其他引用位置是否适合目标文案；其他语言对应译文需审校。

## 公共翻译复用说明

- 复用 `sections.all.settings.width`。
- 复用 `sections.all.settings.font_size.text_size.label`。
- 复用 `sections.all.settings.font_size.tokens.small`、`medium`、`large`。
- 复用 `sections.all.colors.label`。
- 不使用 `sections.all.layout` 替换 Layout，因为现有文案为 Section layout。
- 不使用 `sections.all.padding.padding_block` 替换 Vertical padding，因为现有文案为 Block padding。

## 旧 key 清理表

本轮未删除任何旧 key。

| 旧 key | 是否可删除 | 原因 |
| --- | --- | --- |
| `sections.announcement-bar.settings.heading_utilities` | 待全局核查 | 当前 Schema 未使用，不代表全主题无引用 |
| `sections.announcement-bar.settings.paragraph` | 待全局核查 | 同上 |
| `sections.announcement-bar.settings.show_social` | 待全局核查 | 同上 |
| `sections.announcement-bar.settings.enable_country_selector` | 待全局核查 | 同上 |
| `sections.announcement-bar.settings.enable_language_selector` | 待全局核查 | 同上 |
| `sections.announcement-bar.blocks.announcement.settings.text_alignment` | 待全局核查 | 包含旧编号选项；暂时完整保留 |

## 验证结果

此前回复声称生成代码已经通过工具验证，但本次对话未实际调用验证工具，该结论撤回。以下按实际执行情况记录。

| 项目 | 状态 | 说明 |
| --- | --- | --- |
| JSON / Schema 工具检查 | 未执行 | 尚未执行验证工具 |
| 翻译引用检查 | 通过 | 已人工对照提供的模块及公共子树，目标引用有对应英文字符串 |
| 配置兼容性对比 | 通过 | 已人工对照所提供 Schema；除明确要求新增预设外，配置标识符和原配置保持不变 |
| 多语言同步 | 未执行 | 未提供其他 Schema 语言文件 |
| Theme Check | 未执行 | 尚未实际运行 |
| 编辑器验证 | 未执行 | 尚未在主题编辑器验证 |
| 全主题旧引用核查 | 未执行 | 未获得完整主题 |

## 待办

- [ ] 应用 Schema 和英文翻译修改。
- [ ] 检查合并后的语言文件无重复键或路径类型冲突。
- [ ] 执行 Schema 验证和 Theme Check。
- [ ] 全局核查两处已调整文案的引用范围。
- [ ] 同步其他 Schema 语言文件，保留现有译文并标记需审校项。
- [ ] 验证 Header 分组中可添加该 Section。
- [ ] 验证新增预设包含 1 个公告 Block。
- [ ] 验证默认内容、编辑器文案及不同编辑器语言。
- [ ] 验证已有实例配置保持不变。
- [ ] 全主题核查旧 key 后，再决定是否同步删除各语言中的废弃项。

## 官方参考

- [Schema locale files](/docs/storefronts/themes/architecture/locales/schema-locale-files)
- [Section presets](/docs/storefronts/themes/architecture/sections/section-schema#presets)


# Image banner Schema 翻译迁移记录

## 状态与文件

已生成方案，尚未写入实际主题。

- `sections/image-banner.liquid`：编辑器硬编码改为翻译引用。
- `locales/en.default.schema.json`：局部合并模块翻译，保留未核查旧 key。
- `sections.all` 无需修改。

## Key 迁移摘要

以下模块路径以 `sections.image-banner` 为前缀。

| 旧 key / 硬编码 | 目标路径 | 引用位置 | 状态 |
| --- | --- | --- | --- |
| 名称及布局、图片、偏移等硬编码 | 模块内对应 name / settings 属性 | Section | 已生成 |
| 对齐选项硬编码 | settings 下对应 options.<语义>.label | 对齐设置 | 已生成 |
| Caption 样式 options__1/2 | blocks.caption.settings.text_style.options.subtitle/uppercase.label | Caption | 已生成 |
| Caption 字号本地 key | sections.all.settings.font_size | Caption | 已生成 |
| Heading 字号本地 key | sections.all.settings.font_size | Heading | 已生成 |
| Color scheme | sections.all.colors.label | 配色设置 | 已生成 |
| 第一组按钮旧翻译及硬编码 | blocks.buttons.settings 下与实际 id 对应的路径 | Buttons | 已生成 |
| header_button1/2 | blocks.buttons.settings.button_1_header/button_2_header.content | 按钮分组 | 已生成 |
| Image banner 预设硬编码 | presets.name | 原预设 | 已生成 |

## 兼容性

- 保留所有 id、type、value、默认值含义、范围、顺序和限制。
- 保留 `buttons` Block type 及原预设的 4 个 Block。
- 保留实际 value `extra-large`，翻译引用使用 token `extra_large`。
- 不修改前台逻辑或保存数据。
- 既有译文与 Schema 不一致时，以当前 Schema 原文为准，冲突已单列。

## 旧 key 清理

本轮不删除。以下均待全局核查：

- settings 中的 media、image、video、width、content_alignment、padding_top、padding_bottom。
- blocks.heading.settings.heading_size。
- blocks.caption.settings.text_style 的 options__1/2。
- blocks.caption.settings.text_size。
- blocks.buttons.settings 中的 header_button1/2、button_label_1、button_link_1、button_style_secondary_1。

## 验证

| 项目 | 状态 | 说明 |
| --- | --- | --- |
| JSON / Schema 检查 | 通过 | 生成 Schema 与配对翻译数据通过工具验证 |
| 翻译引用检查 | 通过 | 已对照提供的模块及公共翻译 |
| 配置兼容性对比 | 通过 | 人工对照所提供 Schema |
| 多语言同步 | 未执行 | 未提供其他语言 |
| Theme Check | 通过 | 仅本次生成代码块，无报告问题 |
| 编辑器验证 | 未执行 | 需实际主题验证 |
| 全主题旧引用核查 | 未执行 | 未获得完整主题 |

## 待办

- [ ] 深度合并翻译后检查完整文件。
- [ ] 核查既有 key 文案调整的全局影响。
- [ ] 同步其他 Schema 语言。
- [ ] 验证已有实例、新增预设及不同编辑器语言。
- [ ] 全主题核查后清理废弃 key。

# Collection list Schema 翻译迁移记录

## 状态与文件

已生成修改方案，尚未确认写入实际主题。

- `sections/collection-list.liquid`：迁移 Schema 翻译引用。
- `locales/en.default.schema.json`：向现有 `sections.collection-list` 深度合并翻译。
- `sections.all` 不变。

## Key 迁移表

下表旧路径省略 `featured_collections.`，目标路径除特别说明外省略 `sections.collection-list.`。

| 旧 key | 新 key | 引用位置 | 状态 |
| --- | --- | --- | --- |
| name | name / presets.name | Section、预设名称 | 已生成 |
| color_scheme | sections.all.colors.label | 配色标签 | 已生成 |
| heading / default_heading | settings.heading.label / default | 标题 | 已生成 |
| subheading / default_subheading | settings.subheading.label / default | 副标题 | 已生成 |
| collections | settings.collections.label | 集合选择 | 已生成 |
| columns_mobile | settings.columns_mobile.label | 移动端列数 | 已生成 |
| desktop_layout | settings.desktop_layout.label | 桌面布局 | 已生成 |
| carousel / grid | settings.desktop_layout.options.carousel/grid.label | 布局选项 | 已生成 |
| enable_autoplay | settings.enable_autoplay.label | 自动播放 | 已生成 |
| autoplay_interval | settings.autoplay_interval.label | 播放间隔 | 已生成 |
| show_view_all | settings.show_view_all.label | 查看全部开关 | 已生成 |
| view_all_link | settings.view_all_link.label | 查看全部链接 | 已生成 |
| category | presets.category | 预设分类 | 已生成 |

## 配置兼容性

保留全部 id、type、value、默认值含义、范围、顺序及预设结构。
数字选项 1、2 保留原值。不添加 unit，不修改前台逻辑或保存数据。

现有目标路径的 columns_mobile.label、show_view_all.label 按旧来源译文更新，需核查其他引用影响。

## 旧 key 清理

| 旧 key | 是否可删除 | 原因 |
| --- | --- | --- |
| featured_collections 整个子树 | 待全局核查 | 当前模块迁移不代表全主题无引用 |
| sections.collection-list 中当前 Schema 未使用的旧设置、选项及 blocks | 待全局核查 | 本轮全部保留 |

## 验证结果

| 项目 | 状态 | 说明 |
| --- | --- | --- |
| JSON / Schema 检查 | 通过 | 生成 Schema 与配对翻译数据通过工具检查 |
| 翻译引用检查 | 通过 | 已对照提供的英文子树及公共依赖 |
| 配置兼容性对比 | 通过 | 人工对照提供的原 Schema |
| 多语言同步 | 未执行 | 未提供其他语言 |
| Theme Check | 通过 | 仅生成代码块检查，不代表完整主题通过 |
| 编辑器验证 | 未执行 | 需实际主题验证 |
| 全主题旧引用核查 | 未执行 | 未获得完整主题 |

## 待办

- [ ] 应用修改并检查完整语言文件。
- [ ] 核查两处目标标签更新的全局影响。
- [ ] 同步其他 Schema 语言。
- [ ] 验证预设、默认内容及已有实例。
- [ ] 全主题核查后清理旧 key。


# Featured collection Schema 翻译迁移记录

## 状态与文件

已生成修改方案，尚未确认应用。

- `sections/featured-collection.liquid`：硬编码编辑器文案改为翻译引用。
- `locales/en.default.schema.json`：深度合并模块翻译。
- `sections.all` 无需修改。

## Key 迁移摘要

模块路径以 `sections.featured-collection` 为前缀。

| 原文 / 用途 | 目标 key | 状态 |
| --- | --- | --- |
| Section 名称 | name | 已生成 |
| Color scheme | sections.all.colors.label | 已生成 |
| 标题标签及默认文案 | settings.heading.label / default | 已生成 |
| 副标题标签及默认文案 | settings.subheading.label / default | 已生成 |
| 集合选择 | settings.collection.label | 已生成 |
| 商品数量 | settings.products_to_show.label | 已生成 |
| 移动端列数 | settings.columns_mobile.label | 已生成 |
| 桌面布局标签 | settings.desktop_layout.label | 已生成 |
| Carousel / Grid | settings.desktop_layout.options.carousel/grid.label | 已生成 |
| 自动播放 | settings.enable_autoplay.label | 已生成 |
| 播放间隔 | settings.autoplay_interval.label | 已生成 |
| 查看全部链接开关 | settings.show_view_all.label | 已生成 |
| 预设名称及分类 | presets.name / category | 已生成 |

## 配置兼容性

保留全部 id、type、value、默认值含义、范围、顺序和预设结构。
数字选项 1、2 保留原文；不添加 unit，不修改前台代码或保存数据。

products_to_show、columns_mobile、show_view_all 的现有标签按当前 Schema 原文更新，其他引用影响待核查。

## 旧 key 清理

本轮未删除任何旧 key。

| 旧 key | 是否可删除 | 原因 |
| --- | --- | --- |
| settings.title | 待全局核查 | 当前 Schema 使用 heading |
| settings.columns_mobile.options__1/2 | 待全局核查 | 当前 Schema 使用数字标签 |
| 其他当前 Schema 未使用的设置及说明 | 待全局核查 | 未完成全主题引用搜索 |

以上路径均位于 sections.featured-collection。

## 验证结果

| 项目 | 状态 | 说明 |
| --- | --- | --- |
| JSON / Schema 检查 | 通过 | 生成 Schema 与配对翻译数据通过工具检查 |
| 翻译引用检查 | 通过 | 对照提供的英文子树及公共依赖 |
| 配置兼容性对比 | 通过 | 人工对照提供的原 Schema |
| 多语言同步 | 未执行 | 未提供其他语言 |
| Theme Check | 通过 | 本次生成代码块无报告问题，不代表完整主题通过 |
| 编辑器验证 | 未执行 | 需实际主题验证 |
| 全主题旧引用核查 | 未执行 | 未获得完整主题 |

## 待办

- [ ] 应用修改，检查合并后的完整语言文件。
- [ ] 核查三处已有标签更新的全局影响。
- [ ] 同步其他 Schema 语言。
- [ ] 验证预设、默认内容及已有实例。
- [ ] 全主题核查后清理旧 key。

# Featured product Schema 翻译迁移记录

## 迁移状态

已生成 Schema 和英文翻译修改方案，尚未确认写入实际主题文件。

以当前 Featured product Schema 原文为准。Dawn 遗留翻译仅在语义一致时复用。

最终约定：
- `use_custom_color_scheme` 使用公共翻译。
- Heading 设置标签本轮仍保留模块内路径。
- 本轮不新增 Subheading 公共翻译。
- 旧 key 暂不删除。

## 涉及文件

| 文件 | 修改内容 | 状态 |
| --- | --- | --- |
| `sections/featured-product.liquid` | 编辑器硬编码改为翻译引用；自定义配色开关改用公共 key | 已生成，待应用 |
| `locales/en.default.schema.json` | 深度合并模块翻译及公共配色开关标签，保留待核查旧 key | 已生成，待应用 |

未直接修改实际主题文件。其他 Schema 语言文件未提供。

## 配置兼容性

- 保留全部 setting id、Block type、选项 value 和设置类型。
- 保留默认值、设置顺序、Block 顺序及 limit。
- 保留全部 visible_if 条件。
- 保留 @app Block。
- 保留原预设及其 8 个 Block，顺序不变。
- 保留实际 value `extra-large`，翻译使用 token `extra_large`。
- 不新增设置、默认内容或预设。
- 不修改前台代码、商家保存内容或配置数据。
- 公共化仅涉及翻译路径，不改变 `section.settings.use_custom_color_scheme`。

## 最终 Schema 引用调整

此前完整 Schema 中，自定义配色开关仍引用模块内路径，需要同步调整：

| 原引用 | 最终引用 |
| --- | --- |
| `t:sections.featured-product.settings.use_custom_color_scheme.label` | `t:sections.all.settings.use_custom_color_scheme.label` |

其余引用与最后提供的英文翻译补丁保持对应。

## Key 迁移表

除公共路径外，目标 key 省略 `sections.featured-product.`。
状态指已生成方案，尚未确认应用。

| 旧 key / 硬编码 | 新 key | 引用位置 | 状态 |
| --- | --- | --- | --- |
| Featured product | name / presets.name | Section、预设名称 | 已生成 |
| Product | settings.product.label | 商品选择 | 已生成 |
| Use custom color scheme | sections.all.settings.use_custom_color_scheme.label | 自定义配色开关 | 已生成 |
| Color scheme | sections.all.colors.label | 配色标签 | 已生成 |
| Section layout | sections.all.layout | 布局分组 | 已生成 |
| Desktop section width | settings.desktop_width.label | 桌面宽度标签 | 已生成 |
| Page width / Full width | sections.all.settings.width.options.page.label、full.label | 宽度选项 | 已生成 |
| Enable sticky columns | settings.enable_sticky_columns.label | 粘性列开关 | 已生成 |
| Media | sections.all.media | 媒体分组 | 已生成 |
| Desktop media size 及选项 | settings.media_size.label / options.<语义>.label | 媒体尺寸 | 已生成 |
| Media layout、Carousel、Grid | settings.media_layout.label / options.carousel.label、grid.label | 媒体布局 | 已生成 |
| Image ratio 及比例选项 | settings.image_ratio.label / options.<value>.label | 图片比例 | 已生成 |
| Enable image zoom | settings.enable_image_zoom.label | 图片缩放开关 | 已生成 |
| Show sound control 及说明 | settings.show_sound_control.label / info | 声音控制 | 已生成 |
| Enable video looping | settings.enable_video_looping.label | 视频循环开关 | 已生成 |
| Vendor 及其设置 | blocks.vendor.name / settings.<语义>.<属性> | Vendor Block | 已生成 |
| Vendor 链接优先级说明 | blocks.vendor.settings.link_priority_info.content | Paragraph | 已生成 |
| Title / Price / Stock status | blocks.title.name、blocks.price.name、blocks.stock_status.name | Block 名称 | 已生成 |
| Heading size | sections.all.settings.font_size.heading_size.label | Title、Custom text 字号标签 | 已生成 |
| Price size | blocks.price.settings.heading_size.label | 价格字号标签 | 已生成 |
| Stock text size | blocks.stock_status.settings.text_size.label | 库存字号标签 | 已生成 |
| 字号 Small / Medium / Large / Extra large | sections.all.settings.font_size.tokens.<语义> | 字号选项 | 已生成 |
| Variant picker | blocks.variant_picker.name | Block 名称 | 已生成 |
| Style、Buttons、Dropdowns | blocks.variant_picker.settings.style.label / options.buttons.label、dropdown.label | 变体样式 | 已生成 |
| Enable color swatches | blocks.variant_picker.settings.enable_color_swatches.label | 色板开关 | 已生成 |
| Buy buttons 及其设置 | blocks.buy_buttons.name / settings.<setting_id>.<属性> | 购买按钮 | 已生成 |
| Text with icon 及其设置 | blocks.text_with_icon.name / settings.<setting_id>.<属性> | 图标文字 | 已生成 |
| Description 及其设置 | blocks.description.name / settings.<setting_id>.label | 描述折叠设置 | 已生成 |
| Collapsible tab 及其设置 | blocks.collapsible_tab.name / settings.<setting_id>.<属性> | 折叠项 | 已生成 |
| Custom text 及其设置 | blocks.custom_text.name / settings.<setting_id>.label | 自定义文字 | 已生成 |
| Social share / Show label | blocks.social_share.name / settings.show_label.label | 社交分享 | 已生成 |
| Spacer / Gap 及选项 | blocks.spacer.name / settings.size.label / settings.size.options.<语义>.label | 间隔设置 | 已生成 |
| SKU / Barcode 及其设置 | blocks.sku_barcode.name / settings.show_sku.label、show_barcode.label | SKU、条形码 | 已生成 |
| View details / Label | blocks.view_details.name / settings.label.label | 详情入口 | 已生成 |

选项映射以实际 Schema 为准：

- 媒体尺寸：`media-size--small/medium/large` → `small/medium/large`。
- 图片比例：`square`、`standard`、`landscape`、`portrait`、`wide`。
- 字号：实际 `extra-large` → token `extra_large`。
- 图标：`none`、`shipping`、`returns`、`secure`、`support`、`warranty`、`eco`。
- 所有实际选项 value 保持不变。

## 公共翻译变更

### 新增

| Key | 英文 |
| --- | --- |
| `sections.all.settings.use_custom_color_scheme.label` | Use custom color scheme |

### 复用

- `sections.all.colors.label`
- `sections.all.layout`
- `sections.all.media`
- `sections.all.settings.width.options.page.label`
- `sections.all.settings.width.options.full.label`
- `sections.all.settings.font_size.heading_size.label`
- `sections.all.settings.font_size.tokens` 中适用的字号选项

### 本轮不公共化

- Desktop section width
- Price size
- Stock text size
- Collapsible tab、Custom text 中的 Heading 标签
- 各 Block 的图标设置
- 媒体尺寸及间距尺寸

媒体尺寸、间距尺寸不复用 font_size tokens。

## 现有译文调整

以下路径以 `sections.featured-product` 为前缀。

| Key | 原语言文件文案 | 目标文案 |
| --- | --- | --- |
| settings.enable_video_looping.label | Loop video | Enable video looping |
| blocks.buy_buttons.settings.show_dynamic_checkout.label | Dynamic checkout buttons | Show dynamic checkout buttons |
| blocks.buy_buttons.settings.show_dynamic_checkout.info | Customers will see their preferred payment option. [Learn more](https://help.shopify.com/manual/using-themes/change-the-layout/dynamic-checkout) | Customers can check out faster. [Learn more](https://help.shopify.com/en/manual/online-store/dynamic-checkout/dynamic-checkout) |

以上调整用于匹配当前 Schema 原文，不额外润色。

全主题引用影响尚未核查；其他语言对应译文需审校。

## 语言文件合并方式

英文 JSON 是局部深度合并补丁：

- 将公共标签合并至现有 `sections.all.settings`。
- 将模块翻译递归合并至现有 `sections.featured-product`。
- 同名字符串按本次方案更新。
- 未列出的旧 key 保留。
- 不覆盖整个语言文件或直接覆盖模块子树。
- 不创建重复的 sections、all、settings 或 featured-product 对象。

## 旧 key 清理表

本轮未删除任何旧 key。

以下路径除特别注明外，以 `sections.featured-product` 为前缀。

| 旧 key | 是否可删除 | 原因 |
| --- | --- | --- |
| settings.secondary_background | 待全局核查 | 当前 Schema 未使用 |
| settings.header | 待全局核查 | 当前模块使用公共 Media 翻译 |
| settings.media_position | 待全局核查 | 当前 Schema 未使用，包含旧编号选项 |
| settings.hide_variants | 待全局核查 | 当前 Schema 未使用 |
| blocks.text | 待全局核查 | 当前 Schema 无此 Block |
| blocks.quantity_selector | 待全局核查 | 当前 Schema 无此 Block |
| blocks.variant_picker.settings.picker_type | 待全局核查 | 当前使用 style，旧选项不能直接推断映射 |
| blocks.variant_picker.settings.swatch_shape | 待全局核查 | 当前 Schema 无此设置 |
| blocks.sku | 待全局核查 | 当前使用 sku_barcode，不代表旧路径全局无引用 |
| blocks.share | 待全局核查 | 当前使用 social_share，不代表旧路径全局无引用 |
| blocks.rating | 待全局核查 | 当前 Schema 无此 Block |
| settings.use_custom_color_scheme（如已应用此前方案） | 待全局核查 | 最终改用公共路径；原始 Dawn 子树无此 key |

删除父对象前须确认其全部子项无引用，并同步检查其他 Schema 语言文件。

## 验证结果

此前回复声称代码块已通过工具验证，但本次对话未实际调用验证工具，该结论撤回。

| 项目 | 状态 | 说明 |
| --- | --- | --- |
| JSON / Schema 工具检查 | 未执行 | 尚未实际调用验证工具 |
| 翻译引用检查 | 通过 | 人工对照已提供内容；需将配色开关 label 同步为最终公共路径 |
| 配置兼容性对比 | 通过 | 人工对照原 Schema，配置标识符、默认值、条件、顺序、限制及预设结构保持不变 |
| 多语言同步 | 未执行 | 未提供其他 Schema 语言文件 |
| Theme Check | 未执行 | 未实际运行 |
| 编辑器验证 | 未执行 | 未在实际主题编辑器验证 |
| 全主题旧引用核查 | 未执行 | 未获得完整主题 |

## 待办

- [ ] 应用 Schema 修改，并将 use_custom_color_scheme.label 改为公共引用。
- [ ] 深度合并英文翻译补丁，保留未列出的旧 key。
- [ ] 检查完整语言文件的重复键、路径类型冲突及翻译引用。
- [ ] 执行 JSON / Schema 工具验证及 Theme Check。
- [ ] 核查三处已有译文调整的全主题引用影响。
- [ ] 同步其他 Schema 语言，保留已有译文并标记审校项。
- [ ] 验证 Section、Block、标签、说明、选项及预设名称。
- [ ] 验证配色、Vendor 链接和描述折叠的可见条件。
- [ ] 验证新增实例包含原预设的 8 个 Block，顺序不变。
- [ ] 验证已有实例配置及不同编辑器语言。
- [ ] 全主题核查后，再决定是否同步删除废弃 key。

## 官方参考

- [Schema locale files](/docs/storefronts/themes/architecture/locales/schema-locale-files)
- [ValidSchemaTranslations](/docs/storefronts/themes/tools/theme-check/checks/valid-schema-translations)

# Main product 翻译迁移记录

## 迁移状态

已生成 Schema 和英文翻译方案，尚未确认应用到实际主题文件。

以提供的 Main product Schema 为准：
- 编辑器文案改为 Schema 翻译引用。
- 自定义配色和面包屑开关使用公共翻译。
- Heading 标签本轮保留模块内。
- 旧翻译 Key 暂不删除。

## 涉及文件

| 文件 | 修改内容 | 状态 |
| --- | --- | --- |
| `sections/main-product.liquid` | 硬编码文案改为翻译引用 | 已生成，待应用 |
| `locales/en.default.schema.json` | 深度合并模块翻译及公共标签 | 已生成，待应用 |

其他 Schema 语言文件未提供。

## 配置兼容性

- 保留所有 setting id、Block type、设置类型及选项 value。
- 保留布尔值、默认选择、设置顺序、Block 顺序及 limit。
- 保留所有 visible_if 条件。
- 保留 @app Block。
- 不新增预设。
- 不修改前台逻辑或商家已保存内容。
- 两处文字默认值改为翻译引用，英文内容保持原样。

## 公共翻译

### 复用已有公共 Key

| Key | 文案 |
| --- | --- |
| sections.all.settings.use_custom_color_scheme.label | Use custom color scheme |
| sections.all.colors.label | Color scheme |
| sections.all.layout | Section layout |
| sections.all.media | Media |
| sections.all.settings.width.options.page.label | Page width |
| sections.all.settings.width.options.full.label | Full width |
| sections.all.settings.font_size.heading_size.label | Heading size |
| sections.all.settings.font_size.tokens.small | Small |
| sections.all.settings.font_size.tokens.medium | Medium |
| sections.all.settings.font_size.tokens.large | Large |
| sections.all.settings.font_size.tokens.extra_large | Extra large |

### 新增公共 Key

| Key | 文案 |
| --- | --- |
| sections.all.settings.show_breadcrumbs.label | Show breadcrumbs |

公共化仅涉及翻译路径，以下配置保持不变：
- `id: use_custom_color_scheme`
- `id: show_breadcrumbs`
- 对应默认值及 `section.settings` 引用

### Schema 最终同步项

此前生成的 Main product Schema 中，面包屑标签仍使用模块路径，应用时须改为：

`t:sections.all.settings.show_breadcrumbs.label`

最新模块英文补丁不包含模块内的 show_breadcrumbs 翻译。

## 模块翻译迁移

下表目标路径省略 `sections.main-product.`。

| 内容 | 目标路径 |
| --- | --- |
| Product information | name |
| Desktop section width | settings.desktop_width.label |
| Enable sticky columns | settings.enable_sticky_columns.label |
| Enable sticky add to cart | settings.enable_sticky_add_to_cart.label |
| Desktop media size 及选项 | settings.media_size.label / options.<语义>.label |
| Media layout 及选项 | settings.media_layout.label / options.<value>.label |
| Image ratio 及选项 | settings.image_ratio.label / options.<value>.label |
| Enable image zoom | settings.enable_image_zoom.label |
| Show sound control 及说明 | settings.show_sound_control.label / info |
| Enable video looping | settings.enable_video_looping.label |
| Vendor 名称及设置 | blocks.vendor |
| Title 名称 | blocks.title.name |
| Price 名称及价格字号标签 | blocks.price |
| Stock status 名称及库存字号标签 | blocks.stock_status |
| Variant picker 名称、样式及色板开关 | blocks.variant_picker |
| Buy buttons 名称及设置 | blocks.buy_buttons |
| Text with icon 名称、图标、文字及默认值 | blocks.text_with_icon |
| Description 名称及折叠设置 | blocks.description |
| Collapsible tab 名称、标题、图标、内容及展开设置 | blocks.collapsible_tab |
| Custom text 名称、标题及内容标签 | blocks.custom_text |
| Social share 名称及标签开关 | blocks.social_share |
| Spacer 名称、间距标签及选项 | blocks.spacer |
| SKU / Barcode 名称及开关 | blocks.sku_barcode |

### 选项映射

- 媒体尺寸实际值 `media-size--small/medium/large` 对应翻译语义 `small/medium/large`。
- 媒体布局保留 `carousel`、`grid`。
- 图片比例保留 `square`、`standard`、`landscape`、`portrait`、`wide`。
- 字号实际值 `extra-large` 对应公共 token `extra_large`。
- 图标保留 `none`、`shipping`、`returns`、`secure`、`support`、`warranty`、`eco`。
- 间距选项保留 `small`、`medium`、`large`。
- 不依据 Dawn 的旧编号选项猜测新选项映射。
- 媒体尺寸、间距尺寸不复用 font_size tokens。

## 默认文案迁移

| 翻译 Key | 保留的英文内容 |
| --- | --- |
| blocks.text_with_icon.settings.text.default | `<p>Free shipping on orders over $50.</p>` |
| blocks.collapsible_tab.settings.heading.default | More information |

以上路径省略 `sections.main-product.`。

文字默认值改为翻译引用，不改写内容，也不覆盖商家已保存的设置。

## 现有译文调整

以下路径省略 `sections.main-product.`。
以当前 Schema 原文为准，不额外润色。

| Key | 原译文 | 新译文 |
| --- | --- | --- |
| settings.media_size.label | Width | Desktop media size |
| settings.enable_video_looping.label | Loop video | Enable video looping |
| blocks.buy_buttons.settings.show_dynamic_checkout.label | Dynamic checkout buttons | Show dynamic checkout buttons |
| blocks.collapsible_tab.name | Collapsible row | Collapsible tab |
| blocks.collapsible_tab.settings.heading.default | Collapsible row | More information |
| blocks.collapsible_tab.settings.content.label | Row content | Content |
| blocks.collapsible_tab.settings.icon.label | Icon | Icon type |

动态结账说明同步为：

Customers can check out faster. [Learn more](https://help.shopify.com/en/manual/online-store/dynamic-checkout/dynamic-checkout)

这些 Key 的全主题引用影响尚未核查，其他语言对应译文需审校。

## 语言文件合并方式

英文 JSON 为局部深度合并补丁：

- 递归合并至现有 `sections.main-product`。
- 将 show_breadcrumbs 合并至现有 `sections.all.settings`。
- 同名字符串按本次方案更新。
- 未列出的旧 Key 保留。
- 不覆盖整个语言文件或整个模块子树。
- 避免重复键及字符串、对象之间的类型冲突。

## 旧 Key 清理

本轮未删除任何旧 Key。

### 当前 Schema 不再使用的路径

以下路径省略 `sections.main-product.`：

- blocks.text
- blocks.inventory
- blocks.quantity_selector
- blocks.pickup_availability
- blocks.sku
- blocks.share
- blocks.popup
- blocks.rating
- blocks.complementary_products
- blocks.icon_with_text
- blocks.variant_picker.settings.picker_type
- blocks.variant_picker.settings.swatch_shape
- blocks.buy_buttons.settings.show_gift_card_recipient
- blocks.collapsible_tab.settings.page
- settings.header
- settings.enable_sticky_info
- settings.gallery_layout
- settings.constrain_to_viewport
- settings.image_zoom
- settings.media_position
- settings.media_fit
- settings.mobile_thumbnails
- settings.hide_variants

### 已使用新语义选项的旧编号路径

- settings.media_size.options__1、options__2、options__3
- blocks.collapsible_tab.settings.icon.options__1 至 options__44

### 如曾应用中间方案

- settings.show_breadcrumbs.label：最终改为公共路径。
- settings.use_custom_color_scheme.label：最终使用公共路径。

上述路径均需全主题核查后再决定删除，并同步检查其他 Schema 语言文件。不能仅因当前 Schema 未使用就直接删除。

## 验证状态

此前回复声称工具检查通过，但本次对话未实际调用验证工具，该结论撤回。

| 项目 | 状态 |
| --- | --- |
| 实际主题文件写入 | 未确认 |
| JSON / Schema 工具验证 | 未执行 |
| 翻译引用人工对照 | 已核对提供内容；面包屑引用需按最终约定同步 |
| 合并后的完整语言文件检查 | 未执行 |
| 全主题旧引用核查 | 未执行 |
| 多语言同步 | 未执行 |
| Theme Check | 未执行 |
| 实际编辑器验证 | 未执行 |

## 待办

- [ ] 应用重构后的 Schema。
- [ ] 将面包屑 label 改为最终公共引用。
- [ ] 深度合并模块英文补丁及公共面包屑标签。
- [ ] 检查完整 JSON 的重复键、路径类型冲突及翻译缺失。
- [ ] 验证两处默认文案的翻译引用。
- [ ] 核查已有译文调整的全主题影响。
- [ ] 同步其他 Schema 语言并审校。
- [ ] 对实际主题运行 Theme Check。
- [ ] 验证配色、Vendor 链接和描述折叠的可见条件。
- [ ] 验证字号、媒体、图标及间距选项。
- [ ] 验证已有实例配置保持不变。
- [ ] 全局核查后再清理废弃 Key。

## 官方参考

- [Schema locale files](/docs/storefronts/themes/architecture/locales/schema-locale-files)
- [ValidSchemaTranslations](/docs/storefronts/themes/tools/theme-check/checks/valid-schema-translations)

