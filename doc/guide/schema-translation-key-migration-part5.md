# Main product / Featured product Schema 翻译迁移记录

## 1. 迁移范围

涉及文件：

- sections/main-product.liquid
- sections/featured-product.liquid
- locales/en.default.schema.json

本轮仅处理英文 Schema 翻译公共化：

- 抽离语义和上下文一致的重复文案。
- 修改两个 Section 的 Schema 翻译引用。
- 保留模块专属名称、默认内容和设置。
- 不修改前台翻译、业务逻辑或商家保存内容。

## 2. 文件状态

| 文件 | 交付状态 | 实际写入状态 |
| --- | --- | --- |
| sections/main-product.liquid | 已生成完整重构 Schema | 未写入，用户应用情况待确认 |
| sections/featured-product.liquid | 已生成完整重构 Schema | 未写入，完整复制情况待确认 |
| locales/en.default.schema.json | 已生成公共翻译局部合并补丁 | 未写入，合并情况待确认 |

实际修改文件：无。

本记录依据对话中提供的文件内容和生成的补丁整理，不代表实际主题迁移已经完成。

## 3. 公共化决策

| 候选设置 | 处理 | 原因 |
| --- | --- | --- |
| 桌面宽度、固定列标签 | 共享 | 两个模块中的含义及英文一致 |
| 商品媒体设置 | 归入 product_media | 保留商品媒体上下文 |
| Vendor 设置 | 归入 product_vendor | 保留供应商链接及优先级上下文 |
| Variant picker 设置 | 归入 product_variant_picker | 标签与选项一致 |
| Buy buttons 设置 | 归入 product_buy_buttons | 标签及说明一致 |
| 价格、库存字号标签 | 补充到已有 font_size 设置族 | 保留专用标签，不重复建设字号分类 |
| Heading、Text、Content 标签 | 共享 | 标签含义一致，默认内容独立保留 |
| 图标标签和选项 | 归入 product_icon | 四处设置使用相同选项语义 |
| 折叠相关标签 | 归入 collapsible_panel | 不统一默认值和可见条件 |
| 分享、间隔、商品标识设置 | 按功能共享 | 避免缺少上下文的通用 key |
| Section、Block 名称 | 保留模块路径 | 本轮不公共化模块身份文案 |
| 默认内容、预设和单模块设置 | 保留模块路径 | 不扩大迁移范围 |

## 4. Key 迁移表

### 4.1 路径说明

以下缩写仅用于迁移记录，不可直接写入 Schema：

- S：分别代表 sections.main-product 和 sections.featured-product。
- A：代表 sections.all.settings。
- 对象级映射表示迁移其下现有翻译叶子，后缀保持不变。
- 实际 Schema 使用完整的 t: 引用。
- 所有映射均为定点修改，不能对保存数据或整个模块路径进行无差别替换。

本节全部迁移状态：

**已生成补丁，未实际写入主题。**

### 4.2 Section 设置

| 旧 key | 新 key | 引用位置 |
| --- | --- | --- |
| S.settings.desktop_width.label | A.desktop_width.label | 两个 Section 的 desktop_width |
| S.settings.enable_sticky_columns.label | A.enable_sticky_columns.label | 两个 Section 的 enable_sticky_columns |
| S.settings.media_size | A.product_media.media_size | 标签及三个选项 |
| S.settings.media_layout | A.product_media.media_layout | 标签及两个选项 |
| S.settings.image_ratio.label | A.image_ratio.label | 复用已有公共标签 |
| S.settings.image_ratio.options | A.product_media.image_ratio.options | 五个比例选项 |
| S.settings.enable_image_zoom.label | A.product_media.enable_image_zoom.label | 两个 Section 的 enable_image_zoom |
| S.settings.show_sound_control.label | A.product_media.show_sound_control.label | 两个 Section 的 show_sound_control |
| S.settings.show_sound_control.info | A.product_media.show_sound_control.info | 两个 Section 的声音控制说明 |
| S.settings.enable_video_looping.label | A.product_media.enable_video_looping.label | 两个 Section 的 enable_video_looping |

### 4.3 Vendor 设置

| 旧 key | 新 key |
| --- | --- |
| S.blocks.vendor.settings.link_to_vendor_collection.label | A.product_vendor.link_to_vendor_collection.label |
| S.blocks.vendor.settings.link_priority_info.content | A.product_vendor.link_priority_info.content |
| S.blocks.vendor.settings.page.label | A.product_vendor.page.label |
| S.blocks.vendor.settings.open_in_new_tab.label | A.product_vendor.open_in_new_tab.label |
| S.blocks.vendor.settings.link.label | A.product_vendor.link.label |

保留原有默认值及可见条件，不调整链接优先级。

### 4.4 字号设置

| 旧 key | 新 key |
| --- | --- |
| S.blocks.price.settings.heading_size.label | A.font_size.price_size.label |
| S.blocks.stock_status.settings.text_size.label | A.font_size.stock_text_size.label |

以下保持不变：

- 已有 font_size.tokens。
- 已有 Heading size 标签引用。
- 所有字号选项 value。
- 所有字号默认值。

向已有 font_size 对象添加新标签，不覆盖整个对象。

### 4.5 Variant picker 设置

| 旧 key | 新 key |
| --- | --- |
| S.blocks.variant_picker.settings.style.label | A.product_variant_picker.style.label |
| S.blocks.variant_picker.settings.style.options.buttons.label | A.product_variant_picker.style.options.buttons.label |
| S.blocks.variant_picker.settings.style.options.dropdown.label | A.product_variant_picker.style.options.dropdown.label |
| S.blocks.variant_picker.settings.enable_color_swatches.label | A.product_variant_picker.enable_color_swatches.label |

### 4.6 Buy buttons 设置

| 旧 key | 新 key |
| --- | --- |
| S.blocks.buy_buttons.settings.show_quantity_selector.label | A.product_buy_buttons.show_quantity_selector.label |
| S.blocks.buy_buttons.settings.show_dynamic_checkout.label | A.product_buy_buttons.show_dynamic_checkout.label |
| S.blocks.buy_buttons.settings.show_dynamic_checkout.info | A.product_buy_buttons.show_dynamic_checkout.info |
| S.blocks.buy_buttons.settings.show_gift_card_recipient_form.label | A.product_buy_buttons.show_gift_card_recipient_form.label |

### 4.7 图标设置

| 旧 key | 新 key | 引用范围 |
| --- | --- | --- |
| S.blocks.text_with_icon.settings.icon.label | A.product_icon.label | 两个 Text with icon Block |
| S.blocks.text_with_icon.settings.icon.options | A.product_icon.options | 两个 Text with icon Block |
| S.blocks.collapsible_tab.settings.icon.label | A.product_icon.label | 两个 Collapsible tab Block |
| S.blocks.collapsible_tab.settings.icon.options | A.product_icon.options | 两个 Collapsible tab Block |

共享选项：

- none
- shipping
- returns
- secure
- support
- warranty
- eco

保留各自默认值：

- Text with icon：shipping。
- Collapsible tab：none。

不复用动画设置中的 None，也不改变任何实际选项 value。

### 4.8 文本标签

| 旧 key | 新 key |
| --- | --- |
| S.blocks.text_with_icon.settings.text.label | A.text.label |
| S.blocks.collapsible_tab.settings.heading.label | A.heading.label |
| S.blocks.custom_text.settings.heading.label | A.heading.label |
| S.blocks.collapsible_tab.settings.content.label | A.content.label |
| S.blocks.custom_text.settings.content.label | A.content.label |

仅共享标签，不迁移或补充默认内容。

### 4.9 折叠设置

| 旧 key | 新 key |
| --- | --- |
| S.blocks.description.settings.collapsible.label | A.collapsible_panel.collapsible.label |
| S.blocks.description.settings.open_by_default.label | A.collapsible_panel.open_by_default.label |
| S.blocks.collapsible_tab.settings.open_by_default.label | A.collapsible_panel.open_by_default.label |

保留：

- Description 的 open_by_default 默认值 true。
- Collapsible tab 的 open_by_default 默认值 false。
- Description 的 open_by_default 可见条件。

### 4.10 分享、间隔与商品标识

| 旧 key | 新 key |
| --- | --- |
| S.blocks.social_share.settings.show_label.label | A.social_share.show_label.label |
| S.blocks.spacer.settings.size.label | A.spacer.size.label |
| S.blocks.spacer.settings.size.options | A.spacer.size.options |
| S.blocks.sku_barcode.settings.show_sku.label | A.product_identifiers.show_sku.label |
| S.blocks.sku_barcode.settings.show_barcode.label | A.product_identifiers.show_barcode.label |

Spacer 选项保留独立上下文，不复用 font_size.tokens。

## 5. 保留项

### 5.1 两个模块共同保留

- Section 名称。
- 所有内部 Block 名称。
- 原有公共配色、布局、宽度选项及字号引用。
- setting id。
- Block type。
- 选项 value。
- 设置类型。
- 所有默认值。
- 设置及选项顺序。
- 数量限制。
- visible_if 条件。
- 商家保存内容。
- 前台逻辑和样式。

### 5.2 Main product 专属保留

| 路径 | 用途 |
| --- | --- |
| sections.main-product.name | Section 名称 |
| sections.main-product.settings.enable_sticky_add_to_cart.label | 固定加购标签 |
| sections.main-product.blocks.text_with_icon.settings.text.default | 默认正文 |
| sections.main-product.blocks.collapsible_tab.settings.heading.default | 默认折叠标题 |

show_breadcrumbs 原本已引用公共 key，保持不变。

不为 Main product 新增预设。

### 5.3 Featured product 专属保留

| 路径 | 用途 |
| --- | --- |
| sections.featured-product.name | Section 名称 |
| sections.featured-product.settings.product.label | 产品选择标签 |
| sections.featured-product.blocks.view_details.name | View details Block 名称 |
| sections.featured-product.blocks.view_details.settings.label.label | View details 输入标签 |
| sections.featured-product.presets.name | 预设名称 |

view_details 整块保持原样，包括：

- type：view_details。
- limit：1。
- 设置 id：label。
- 原有翻译引用。

Featured product 不新增 Main product 的默认正文或默认折叠标题。

预设 Block 的类型和顺序保持不变。

## 6. 文案与路径冲突

| 项目 | 原文或冲突 | 处理决定 |
| --- | --- | --- |
| 图片比例选项 | 商品模块为 Square 1:1，已有公共项为 Square (1:1)；其他比例同样存在括号差异 | 保留两套原文，不覆盖已有公共选项 |
| 图片比例标签 | 均为 Image ratio | 复用 sections.all.settings.image_ratio.label |
| 商品图片比例选项 | 两个商品模块英文一致 | 共享到 sections.all.settings.product_media.image_ratio.options |
| font_size | 已有公共对象 | 仅添加 price_size、stock_text_size |
| sections.all.layout | 已有字符串 | 不改为父对象 |
| sections.all.media | 已有字符串 | 不改为父对象 |

已提供英文范围内，其余拟共享文案人工比较一致。

未检查最终合并文件及其他未提供路径，不作全主题无冲突保证。

## 7. 旧 key 清理

| 旧 key 范围 | 清理结论 | 原因 |
| --- | --- | --- |
| 已迁移的标签、说明及选项叶子 | 待全局核查 | 未检查完整主题及保存数据 |
| Main product 默认正文 | 保留 | 重构 Schema 仍引用 |
| Main product 默认折叠标题 | 保留 | 重构 Schema 仍引用 |
| Section、Block 名称 | 保留 | 本轮未迁移 |
| Featured product 产品选择、View details、预设 | 保留 | 模块专属 |
| Main product 固定加购标签 | 保留 | 模块专属 |

当前不确认任何旧 key 可以立即删除。

清理规则：

1. 先确认新语言项与 Schema 引用已实际应用。
2. 搜索完整主题中的具体旧 key 及父路径。
3. 检查其他 Section、Block、全局设置及保存数据。
4. 仅删除确认没有依赖的翻译叶子。
5. 同级 default 或 info 仍使用时，保留父对象。
6. 不直接删除整个 text、heading 或模块子树。
7. 无法完成全局核查时，继续保留旧 key。

公共项补丁合并后、旧 key 清理前，语言文件暂时变长属于迁移中间状态。

## 8. 验证记录

此前回复中的工具验证通过描述缺少实际工具调用记录，不能作为验收依据。

本记录整理阶段未执行新的代码验证，不继承历史验证结论。

| 项目 | 状态 | 范围与说明 |
| --- | --- | --- |
| JSON 解析 | 未执行 | 未检查最终合并文件 |
| 重复键与路径冲突检查 | 未执行 | 未执行独立检测 |
| Schema 结构检查 | 未执行 | 本次未调用验证工具 |
| 翻译引用检查 | 未执行 | 未对最终语言文件与两个 Section 联合验证 |
| 属性翻译支持核查 | 未执行 | 本次未逐项查阅文档 |
| 配置兼容性对比 | 未执行 | 本次未重新执行结构化差异检查 |
| 多语言同步 | 不适用 | 本轮仅处理英文 |
| 代码块验证 | 未执行 | 不继承此前未证实的结果 |
| 完整主题 Theme Check | 未执行 | 未获得完整主题 |
| 编辑器验证 | 未执行 | 未访问主题编辑器 |
| 全主题旧引用核查 | 未执行 | 未获得完整主题 |

生成代码、通过代码块验证、写入主题和编辑器验收是不同阶段，不能相互替代。

## 9. 待办

- [ ] 确认英文公共翻译补丁已正确合并。
- [ ] 确认未覆盖原有 sections.all.settings 内容。
- [ ] 确认 font_size 原有 tokens 和标签完整保留。
- [ ] 确认 Main product 重构 Schema 已完整写入。
- [ ] 确认 Featured product 重构 Schema 已完整写入。
- [ ] 确认 View details 保持原样。
- [ ] 检查最终 JSON 解析、重复键及路径类型。
- [ ] 联合验证语言文件与两个 Section 的翻译引用。
- [ ] 对比非文案配置，确认没有意外变化。
- [ ] 全主题搜索旧 key 和父路径，包括保存数据。
- [ ] 删除确认没有依赖的旧翻译叶子。
- [ ] 保留模块默认内容及仍使用的父对象。
- [ ] 执行完整主题 Theme Check。
- [ ] 在编辑器检查标签、说明、选项和 Block 名称。
- [ ] 检查新实例默认内容与 Featured product 预设。
- [ ] 检查已有实例配置、保存内容和前台功能。

## 10. 官方参考

- [Schema locale files](/docs/storefronts/themes/architecture/locales/schema-locale-files)
- [ValidSchemaTranslations](/docs/storefronts/themes/tools/theme-check/checks/valid-schema-translations)
- [MatchingSchemaTranslations](/docs/storefronts/themes/tools/theme-check/checks/matching-schema-translations)