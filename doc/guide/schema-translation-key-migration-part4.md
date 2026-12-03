# Header Schema 翻译迁移记录

## 状态与文件

已生成并验证代码，未写入实际主题。

涉及文件：

- sections/header.liquid
- locales/en.default.schema.json

## 翻译归属

- Header 专属文案：sections.header。
- 配色与宽度：继续复用 sections.all。
- Section 名称保持 Header。
- 专属设置使用与实际 setting id 对应的语义 key。

## Key 迁移

以下路径省略 t: 前缀。

| 原文                                                                     | 目标 key                                                |
| ------------------------------------------------------------------------ | ------------------------------------------------------- |
| Header                                                                   | sections.header.name                                    |
| Use custom color scheme                                                  | sections.all.settings.use_custom_color_scheme.label     |
| Color scheme                                                             | sections.all.colors.label                               |
| Enable sticky header                                                     | sections.header.settings.enable_sticky_header.label     |
| Logo image                                                               | sections.header.settings.logo.label                     |
| Desktop logo width                                                       | sections.header.settings.logo_width_desktop.label       |
| Mobile logo width                                                        | sections.header.settings.logo_width_mobile.label        |
| Main menu                                                                | sections.header.settings.main_menu.label                |
| Icons                                                                    | sections.header.settings.icons_header.content           |
| Show search icon                                                         | sections.header.settings.show_search_icon.label         |
| Show cart icon                                                           | sections.header.settings.show_cart_icon.label           |
| Show account icon                                                        | sections.header.settings.show_account_icon.label        |
| Localization                                                             | sections.header.settings.localization_header.content    |
| Configure country and language selectors for the header and mobile menu. | sections.header.settings.localization_help.content      |
| Enable country selector                                                  | sections.header.settings.enable_country_selector.label  |
| Show a country selector in the header and mobile menu.                   | sections.header.settings.enable_country_selector.info   |
| Enable language selector                                                 | sections.header.settings.enable_language_selector.label |
| Show a language selector in the header and mobile menu.                  | sections.header.settings.enable_language_selector.info  |

宽度设置的三个既有公共引用不变。

## 现有文案冲突处理

国家和语言选择器沿用原有翻译路径，但以当前 Schema 文案为准：

| 路径后缀                       | 原翻译                            | 本次文案                                                |
| ------------------------------ | --------------------------------- | ------------------------------------------------------- |
| enable_country_selector.label  | Country/region selector           | Enable country selector                                 |
| enable_country_selector.info   | Manage countries/regions 管理链接 | Show a country selector in the header and mobile menu.  |
| enable_language_selector.label | Language selector                 | Enable language selector                                |
| enable_language_selector.info  | Manage languages 管理链接         | Show a language selector in the header and mobile menu. |

上述四项是明确更新，不是新增重复节点。

如其他文件也引用这些路径，其编辑器文案将同步变化，
应用前应检查引用范围。

## 配置兼容性

- 保留全部 setting id、类型及设置顺序。
- 保留全部默认值、范围、步长、单位和选项 value。
- use_custom_color_scheme 默认值仍为 true。
- 保留 color_scheme 的 visible_if。
- 保留 class: am-header-section。
- 保留 blocks: []，不新增预设。
- 不修改前台逻辑或商家保存配置。

## 合并与旧 key

- 补丁递归合并，不覆盖整个 Header 或公共设置子树。
- 保留未列出的旧翻译，包括 logo_position、menu、
  menu_type_desktop、sticky_header_type 等。
- 不将 menu 与 main_menu 视为同一个配置。
- 不将 sticky_header_type 与 enable_sticky_header 视为同一个配置。
- 不修改旧 options\_\_1 等结构。
- 本轮不删除旧 key，待全主题引用核查后再清理。

## 验证结果

已实际调用主题代码块验证工具：

| 项目                       | 状态             |
| -------------------------- | ---------------- |
| 生成 Schema 的 Theme Check | 通过，无报告问题 |
| 配对英文翻译检查           | 通过，无报告问题 |
| 配置兼容性人工对比         | 已完成           |
| 实际主题文件修改           | 未执行           |
| 合并后完整主题检查         | 未执行           |
| 多语言同步                 | 未执行           |
| 编辑器及前台功能验证       | 未执行           |

代码块检查通过不代表实际主题全部功能通过验收。

## 待办

- [ ] 检查国家和语言选择器四个共享路径的引用范围。
- [ ] 替换 Schema，递归合并英文翻译。
- [ ] 检查完整语言文件的重复键和路径冲突。
- [ ] 同步其他 Schema 语言文件。
- [ ] 对实际主题运行 Theme Check。
- [ ] 验证配色开关控制配色设置显示。
- [ ] 验证桌面、移动端 Logo 宽度及菜单设置。
- [ ] 验证图标、固定导航及本地化选择器。
- [ ] 确认已有实例配置保持不变。

# Footer Schema 翻译迁移记录

## 状态与文件

已生成并验证代码，未写入实际主题。

涉及文件：

- sections/footer.liquid
- locales/en.default.schema.json

实际主题文件修改：未执行。

## 翻译归属

- Footer 专属文案：sections.footer。
- 配色开关：复用 sections.all.settings.use_custom_color_scheme.label。
- 配色：复用 sections.all.colors.label。
- 宽度：保留 sections.all.settings.width 下的三个既有引用。
- 内部 Block 按实际 type 使用 menu、text_with_image、newsletter。
- 本轮不修改 sections.all，不新增公共分类或 tokens。
- Block 内同名设置保留各自上下文，不仅因英文相同而强制合并。

## Key 迁移

以下路径省略 t: 前缀。
F 表示 sections.footer。

表中“已修改”仅指生成代码，未写入实际主题。

### Section 设置

| 旧 key / 硬编码                     | 新 key                                              | 引用位置                              | 状态                 |
| ----------------------------------- | --------------------------------------------------- | ------------------------------------- | -------------------- |
| Footer                              | F.name                                              | Section name                          | 已修改，复用已有 key |
| Use custom color scheme             | sections.all.settings.use_custom_color_scheme.label | use_custom_color_scheme.label         | 已修改               |
| Color scheme                        | sections.all.colors.label                           | color_scheme.label                    | 已修改               |
| Number of footer columns on desktop | F.settings.columns_desktop.label                    | columns_desktop.label                 | 已修改               |
| Border                              | F.settings.border_header.content                    | Header content                        | 已修改               |
| Show top border above footer        | F.settings.show_footer_top_border.label             | show_footer_top_border.label          | 已修改               |
| Localization                        | F.settings.localization_header.content              | Header content                        | 已修改               |
| Enable country selector in footer   | F.settings.enable_footer_country_selector.label     | enable_footer_country_selector.label  | 已修改               |
| Enable language selector in footer  | F.settings.enable_footer_language_selector.label    | enable_footer_language_selector.label | 已修改               |
| Social                              | F.settings.social_header.content                    | Header content                        | 已修改               |
| Show social icons in footer bar     | F.settings.show_footer_social_icons.label           | show_footer_social_icons.label        | 已修改               |
| Payment methods                     | F.settings.payment_methods_header.content           | Header content                        | 已修改               |
| Show payment icons                  | F.settings.show_footer_payment_icons.label          | show_footer_payment_icons.label       | 已修改               |

宽度设置的标签及两个选项引用保持不变。

### Menu Block

| 旧 key / 硬编码                      | 新 key                                                         | 引用位置                     | 状态   |
| ------------------------------------ | -------------------------------------------------------------- | ---------------------------- | ------ |
| Menu                                 | F.blocks.menu.name                                             | menu.name                    | 已修改 |
| Heading / Quick links                | F.blocks.menu.settings.heading.label / default                 | heading.label / default      | 已修改 |
| Menu                                 | F.blocks.menu.settings.menu.label                              | menu.label                   | 已修改 |
| Open by default on mobile            | F.blocks.menu.settings.open_by_default_mobile.label            | open_by_default_mobile.label | 已修改 |
| Number of columns spanned on desktop | F.blocks.menu.settings.columns_wide_desktop.label              | columns_wide_desktop.label   | 已修改 |
| Menu layout on desktop               | F.blocks.menu.settings.desktop_layout.label                    | desktop_layout.label         | 已修改 |
| Vertical                             | F.blocks.menu.settings.desktop_layout.options.vertical.label   | value: vertical 的选项标签   | 已修改 |
| Horizontal                           | F.blocks.menu.settings.desktop_layout.options.horizontal.label | value: horizontal 的选项标签 | 已修改 |

### Text with image Block

| 旧 key / 硬编码                      | 新 key                                                         | 引用位置                     | 状态                     |
| ------------------------------------ | -------------------------------------------------------------- | ---------------------------- | ------------------------ |
| Text with image                      | F.blocks.text_with_image.name                                  | text_with_image.name         | 已修改                   |
| Heading / Heading                    | F.blocks.text_with_image.settings.heading.label / default      | heading.label / default      | 已修改                   |
| Text                                 | F.blocks.text_with_image.settings.subtext.label                | subtext.label                | 已修改                   |
| 原始联系信息富文本                   | F.blocks.text_with_image.settings.subtext.default              | subtext.default              | 已修改，原文及 HTML 不变 |
| Image                                | F.blocks.text_with_image.settings.image.label                  | image.label                  | 已修改                   |
| Image width                          | F.blocks.text_with_image.settings.image_width.label            | image_width.label            | 已修改                   |
| Image link                           | F.blocks.text_with_image.settings.image_link.label             | image_link.label             | 已修改                   |
| Open this link in a new tab          | F.blocks.text_with_image.settings.image_link_new_tab.label     | image_link_new_tab.label     | 已修改                   |
| Open by default on mobile            | F.blocks.text_with_image.settings.open_by_default_mobile.label | open_by_default_mobile.label | 已修改                   |
| Number of columns spanned on desktop | F.blocks.text_with_image.settings.columns_wide_desktop.label   | columns_wide_desktop.label   | 已修改                   |

### Newsletter Block

| 旧 key / 硬编码                      | 新 key                                                    | 引用位置                     | 状态                     |
| ------------------------------------ | --------------------------------------------------------- | ---------------------------- | ------------------------ |
| Newsletter                           | F.blocks.newsletter.name                                  | newsletter.name              | 已修改                   |
| Heading / Subscribe to our emails    | F.blocks.newsletter.settings.heading.label / default      | heading.label / default      | 已修改                   |
| Text                                 | F.blocks.newsletter.settings.subtext.label                | subtext.label                | 已修改                   |
| 原始新品及优惠富文本                 | F.blocks.newsletter.settings.subtext.default              | subtext.default              | 已修改，原文及 HTML 不变 |
| Open by default on mobile            | F.blocks.newsletter.settings.open_by_default_mobile.label | open_by_default_mobile.label | 已修改                   |
| Number of columns spanned on desktop | F.blocks.newsletter.settings.columns_wide_desktop.label   | columns_wide_desktop.label   | 已修改                   |

## 现有文案与路径处理

- 当前 Schema 原本使用硬编码文案，并未引用旧 link_list 或 text 路径。
- 新建 blocks.menu，与实际 Block type: menu 对应。
- 新建 blocks.text_with_image，与实际 Block type: text_with_image 对应。
- 新建 blocks.newsletter，不复用旧 Section 级 newsletter 设置路径。
- 原 blocks.text.settings.subtext.label 为 Subtext。
- 新 blocks.text_with_image.settings.subtext.label 按当前 Schema 保持 Text。
- 两者路径独立，不覆盖旧 Subtext 文案。
- 原 enable_country_selector、enable_language_selector、
  show_social、payment_enable 等节点保持不变。
- 新设置使用实际 setting id 对应的 key，不将新旧设置视为同一个配置。
- 已提供子树中未发现新增目标路径的文案冲突。

## 配置兼容性

- 保留全部 setting id、设置类型及设置顺序。
- 保留 Block type：menu、text_with_image、newsletter。
- 保留全部选项 value，包括 vertical、horizontal。
- 保留全部数值、布尔值和选择项默认值。
- 文本及富文本 default 改为翻译引用，英文解析结果保持原文。
- 保留 min、max、step 及 image_width 的 % 单位。
- 保留 color_scheme 的 visible_if。
- 保留三个图片相关设置的 visible_if。
- 不新增预设、数量限制或配置属性。
- 不修改前台 Liquid、CSS、JavaScript 或商家保存配置。

## 合并与旧 key

- 英文补丁递归合并到 sections.footer。
- 不覆盖整个 sections.footer、settings 或 blocks 对象。
- 不创建第二个 footer、settings 或 blocks 键。
- name 保持 Footer。
- sections.all 不需要修改。
- 所有未列入补丁的旧翻译继续保留。

### 旧 key 清理表

以下路径省略 sections.footer 前缀。

| 旧 key                            | 是否可删除 | 原因                                               |
| --------------------------------- | ---------- | -------------------------------------------------- |
| blocks.link_list                  | 待全局核查 | 当前 Schema 使用 menu，但未检查其他引用            |
| blocks.text                       | 待全局核查 | 当前 Schema 使用 text_with_image，但未检查其他引用 |
| blocks.brand_information          | 待全局核查 | 当前 Schema 未使用，不代表全主题无引用             |
| settings.newsletter_enable        | 待全局核查 | 旧 Section 设置，未全局搜索                        |
| settings.newsletter_heading       | 待全局核查 | 新 Newsletter Block 使用独立路径                   |
| settings.header\_\_1              | 待全局核查 | 当前 Schema 未引用                                 |
| settings.show_social              | 待全局核查 | 不等同于新 show_footer_social_icons                |
| settings.enable_country_selector  | 待全局核查 | 不等同于新 enable_footer_country_selector          |
| settings.enable_language_selector | 待全局核查 | 不等同于新 enable_footer_language_selector         |
| settings.payment_enable           | 待全局核查 | 不等同于新 show_footer_payment_icons               |
| settings.show_policy              | 待全局核查 | 当前 Schema 未引用                                 |
| settings.margin_top               | 待全局核查 | 当前 Schema 未引用                                 |
| settings.header\_\_9              | 待全局核查 | 当前 Schema 未引用                                 |
| settings.enable_follow_on_shop    | 待全局核查 | 当前 Schema 未引用                                 |

本轮不删除任何旧 key。

## 验证结果

已实际调用主题代码块验证工具，验证生成 Schema 及配对英文翻译。
验证输入包含本轮使用的既有公共翻译依赖，不代表检查了完整主题。

| 项目                   | 状态   | 说明                                      |
| ---------------------- | ------ | ----------------------------------------- |
| JSON / Schema 检查     | 通过   | 生成代码块验证无报告问题                  |
| 翻译引用检查           | 通过   | 本轮生成引用均有对应英文字符串            |
| 配置兼容性对比         | 通过   | 人工对照所提供 Schema，非文案配置保持不变 |
| 多语言同步             | 未执行 | 未提供其他 Schema 语言文件                |
| Theme Check            | 通过   | 仅生成代码块范围，无报告问题              |
| 实际主题文件修改       | 未执行 | 未访问或写入实际主题                      |
| 合并后完整语言文件检查 | 未执行 | 未获得完整文件                            |
| 完整主题 Theme Check   | 未执行 | 未获得完整主题                            |
| 编辑器验证             | 未执行 | 未在实际主题编辑器测试                    |
| 全主题旧引用核查       | 未执行 | 未进行全主题搜索                          |

代码块验证通过不代表完整主题、多语言或编辑器验收通过。

## 待办

- [ ] 替换 Footer Schema。
- [ ] 将英文补丁递归合并到 sections.footer。
- [ ] 检查完整语言文件的重复键和路径类型冲突。
- [ ] 搜索旧 key 的父路径、具体路径及保存的翻译引用。
- [ ] 同步其他 Schema 语言文件，保留原有译文。
- [ ] 确认全部语言和引用迁移完成后再删除废弃 key。
- [ ] 对实际主题运行 Theme Check。
- [ ] 验证 Section、Block、分组、标签及选项显示。
- [ ] 验证新增 Block 的默认标题和富文本。
- [ ] 验证配色开关及图片设置的条件显示。
- [ ] 验证桌面列数、菜单布局和移动端默认展开设置。
- [ ] 验证本地化、社交及支付图标开关。
- [ ] 确认已有实例配置及商家内容保持不变。

# Main cart items Schema 翻译迁移记录

## 状态与文件

已生成并验证代码，未写入实际主题。

涉及文件：

- sections/main-cart-items.liquid
- locales/en.default.schema.json

实际主题文件修改：未执行。

## 翻译归属

- Section 名称复用 sections.main-cart-items.name。
- 保留既有模块路径 main-cart-items，不改为 snake_case。
- 不新增公共翻译或其他节点。

## Key 迁移

以下路径省略 t: 前缀。
“已修改”仅指生成代码，未写入实际主题。

| 旧 key / 硬编码 | 新 key                        | 引用位置     | 状态                 |
| --------------- | ----------------------------- | ------------ | -------------------- |
| Cart items      | sections.main-cart-items.name | Section name | 已修改，复用已有 key |

## 现有文案冲突处理

| 路径                          | 原翻译 | 本次文案   |
| ----------------------------- | ------ | ---------- |
| sections.main-cart-items.name | Items  | Cart items |

- 以当前 Schema 的 Cart items 为准，保留原有显示含义。
- 本项为明确的译文更新，不是新增 key。
- 如其他文件引用该 key，其编辑器文案也会变化。
- 应用前仍需检查完整引用范围。

## 配置兼容性

- 仅将 Section name 的硬编码改为翻译引用。
- 英文解析结果保持 Cart items。
- 保留 settings: []。
- 保留 blocks: []。
- 不新增预设、设置或 Block。
- 不修改前台逻辑、文件名或商家保存配置。

## 合并与旧 key

- 在现有 sections.main-cart-items 内更新 name。
- 不创建重复的 sections 或 main-cart-items 节点。
- 不覆盖整个语言文件。
- 本轮不删除任何 key。

### 旧 key 清理表

| 旧 key                        | 是否可删除   | 原因                                |
| ----------------------------- | ------------ | ----------------------------------- |
| sections.main-cart-items.name | 否，继续使用 | 已复用于当前 Schema，仅更新英文文案 |

## 验证结果

已实际调用主题代码块验证工具，验证生成 Schema 及配对英文翻译。

| 项目                   | 状态   | 说明                                          |
| ---------------------- | ------ | --------------------------------------------- |
| JSON / Schema 检查     | 通过   | 配对 JSON 与 Schema 验证无报告问题            |
| 翻译引用检查           | 通过   | name 引用存在对应英文字符串                   |
| 配置兼容性对比         | 通过   | settings、blocks 均保持空数组，无其他配置变更 |
| 多语言同步             | 未执行 | 未提供其他 Schema 语言文件                    |
| Theme Check            | 通过   | 仅生成代码块范围，无报告问题                  |
| 实际主题文件修改       | 未执行 | 未访问或写入实际主题                          |
| 合并后完整语言文件检查 | 未执行 | 未获得完整文件                                |
| 完整主题 Theme Check   | 未执行 | 未获得完整主题                                |
| 编辑器验证             | 未执行 | 未在实际主题编辑器测试                        |
| 全主题引用核查         | 未执行 | 未进行全主题搜索                              |

代码块验证通过不代表完整主题或编辑器验收通过。

## 待办

- [ ] 检查 sections.main-cart-items.name 的全部引用范围。
- [ ] 替换 Section Schema。
- [ ] 将现有英文 name 从 Items 更新为 Cart items。
- [ ] 检查合并后语言文件的重复键及路径冲突。
- [ ] 检查其他 Schema 语言文件，保留已有译文并审校名称含义。
- [ ] 对实际主题运行 Theme Check。
- [ ] 验证主题编辑器中的 Section 名称。
- [ ] 确认已有购物车页面配置保持不变。

# Product recommendations Schema 翻译迁移记录

## 状态与文件

已生成并验证代码，未写入实际主题。

涉及文件：

- sections/product-recommendations.liquid
- locales/en.default.schema.json

实际主题文件修改：未执行。

## 翻译归属

- 模块专属文案新增于 sections.product-recommendations。
- 配色标签复用 sections.all.colors.label。
- 预设名称使用 sections.product-recommendations.presets.name。
- 预设分类使用 sections.product-recommendations.presets.category。
- 未获得现有公共预设分类路径，不假定公共分类已经存在。
- 不借用、不修改 sections.related-products。
- 两个 Section 的功能及代码关联留待后续分析。

## Key 迁移

以下路径省略 t: 前缀。
P 表示 sections.product-recommendations。
“已修改”仅指生成代码，未写入实际主题。

| 旧 key / 硬编码                        | 新 key                                           | 引用位置                   | 状态                 |
| -------------------------------------- | ------------------------------------------------ | -------------------------- | -------------------- |
| Product recommendations                | P.name                                           | Section name               | 已修改               |
| Color scheme                           | sections.all.colors.label                        | color_scheme.label         | 已修改，复用公共 key |
| Heading                                | P.settings.heading.label                         | heading.label              | 已修改               |
| You may also like                      | P.settings.heading.default                       | heading.default            | 已修改               |
| Subheading                             | P.settings.subheading.label                      | subheading.label           | 已修改               |
| Discover more products you might love. | P.settings.subheading.default                    | subheading.default         | 已修改               |
| Products to show                       | P.settings.products_to_show.label                | products_to_show.label     | 已修改               |
| Mobile columns                         | P.settings.columns_mobile.label                  | columns_mobile.label       | 已修改               |
| 1                                      | P.settings.columns_mobile.options.one.label      | value: 1 的选项标签        | 已修改               |
| 2                                      | P.settings.columns_mobile.options.two.label      | value: 2 的选项标签        | 已修改               |
| Desktop layout                         | P.settings.desktop_layout.label                  | desktop_layout.label       | 已修改               |
| Carousel (slider)                      | P.settings.desktop_layout.options.carousel.label | value: carousel 的选项标签 | 已修改               |
| Grid                                   | P.settings.desktop_layout.options.grid.label     | value: grid 的选项标签     | 已修改               |
| Enable auto-play                       | P.settings.enable_autoplay.label                 | enable_autoplay.label      | 已修改               |
| Auto-play interval (seconds)           | P.settings.autoplay_interval.label               | autoplay_interval.label    | 已修改               |
| Product recommendations                | P.presets.name                                   | presets[0].name            | 已修改               |
| Product                                | P.presets.category                               | presets[0].category        | 已修改               |

## 文案与路径处理

- 根据提供的信息，英文语言文件中不存在 product-recommendations 子树。
- 新增独立模块子树，不迁移 related-products 的翻译。
- 所有英文文案保持当前 Schema 原文，不进行润色。
- 移动端列数使用 one、two 作为语义 key，避免位置编号命名。
- 实际列数选项 value 仍为字符串 "1"、"2"。
- Carousel (slider) 保留括号及原文。
- Auto-play interval (seconds) 保留完整原文，不拆分或新增 unit。

## 配置兼容性

- 保留 tag: section。
- 保留 enabled_on.templates: ["product"]。
- 保留全部 setting id、类型、设置顺序及选项顺序。
- 保留 color_scheme 默认值 background-1。
- 保留 products_to_show 的 min、max、step、default。
- 保留 columns_mobile 的选项 value 和默认值。
- 保留 desktop_layout 的选项 value 和默认值。
- 保留 enable_autoplay 默认值 false。
- 保留 autoplay_interval 的 min、max、step、default。
- heading 和 subheading 的 default 改为翻译引用，英文解析结果不变。
- 保留原有单个预设及其分类含义。
- 不新增设置、Block、可见条件或数量限制。
- 不修改前台逻辑、推荐请求或商家保存配置。

## 合并与旧 key

- 在现有 sections 对象中新增 product-recommendations。
- 不创建第二个 sections 键。
- 不覆盖完整语言文件或其他模块翻译。
- sections.all 无需修改。
- sections.related-products 保持原样。
- 本轮不删除任何旧 key。

### 旧 key 清理表

| 旧 key | 是否可删除 | 原因                                                        |
| ------ | ---------- | ----------------------------------------------------------- |
| 无     | 不适用     | 当前 Schema 使用硬编码，本轮新增引用，不涉及旧 key 替换清理 |

sections.related-products 不属于本轮清理候选，不能因新增本模块翻译而删除。

## 验证结果

已实际调用主题代码块验证工具。
验证输入包含生成 Schema、完整目标翻译路径及使用的公共配色翻译依赖。

| 项目                           | 状态   | 说明                                  |
| ------------------------------ | ------ | ------------------------------------- |
| JSON / Schema 检查             | 通过   | 生成代码块验证无报告问题              |
| 翻译引用检查                   | 通过   | 本轮所有引用均有对应英文字符串        |
| 配置兼容性对比                 | 通过   | 人工对照所提供 Schema，非文案配置不变 |
| 多语言同步                     | 未执行 | 未提供其他 Schema 语言文件            |
| Theme Check                    | 通过   | 仅生成代码块范围，无报告问题          |
| 实际主题文件修改               | 未执行 | 未访问或写入实际主题                  |
| 合并后完整语言文件检查         | 未执行 | 未获得完整文件                        |
| 完整主题 Theme Check           | 未执行 | 未获得完整主题                        |
| 编辑器验证                     | 未执行 | 未在实际主题编辑器测试                |
| 全主题旧引用核查               | 未执行 | 未进行全主题搜索                      |
| 与 related-products 的关联分析 | 未执行 | 按要求留待后续处理                    |

代码块检查通过不代表完整主题、多语言或编辑器验收通过。

## 待办

- [ ] 替换 product-recommendations 的 Schema。
- [ ] 将新增翻译子树合并到现有 sections 对象。
- [ ] 检查完整语言文件的重复键及路径类型冲突。
- [ ] 同步其他 Schema 语言文件，保留已有译文。
- [ ] 对实际主题运行 Theme Check。
- [ ] 验证 Section 名称、设置标签及选项。
- [ ] 验证预设名称及 Product 分类显示。
- [ ] 验证新增实例的标题及副标题默认内容。
- [ ] 确认已有实例配置及商家内容保持不变。
- [ ] 后续对比 product-recommendations 与 related-products 的实现及依赖。

# Main collection list Schema 翻译迁移记录

## 状态与文件

已生成并验证代码，未写入实际主题。

涉及文件：

- sections/main-collection-list.liquid
- locales/en.default.schema.json

实际主题文件修改：未执行。

## 翻译归属

- 模块专属文案：sections.main-collection-list。
- 配色开关：sections.all.settings.use_custom_color_scheme.label。
- 配色标签：sections.all.colors.label。
- 分页全部复用 sections.all.settings.pagination。
- Section 名称保持 All collections。
- 数字选项标签 1、2 保留原值，不新增翻译 key。
- 不新增公共翻译节点。

## Key 迁移

以下路径省略 t: 前缀。
M 表示 sections.main-collection-list。
P 表示 sections.all.settings.pagination。
“已修改”仅指生成代码，未写入实际主题。

| 旧 key / 硬编码                            | 新 key                                              | 引用位置                      | 状态   |
| ------------------------------------------ | --------------------------------------------------- | ----------------------------- | ------ |
| collection_listing.main_name               | M.name                                              | Section name                  | 已修改 |
| collection_listing.use_custom_color_scheme | sections.all.settings.use_custom_color_scheme.label | use_custom_color_scheme.label | 已修改 |
| collection_listing.color_scheme            | sections.all.colors.label                           | color_scheme.label            | 已修改 |
| collection_listing.heading                 | M.settings.heading.label                            | heading.label                 | 已修改 |
| collection_listing.subheading              | M.settings.subheading.label                         | subheading.label              | 已修改 |
| collection_listing.columns_desktop         | M.settings.columns_desktop.label                    | columns_desktop.label         | 已修改 |
| collection_listing.columns_mobile          | M.settings.columns_mobile.label                     | columns_mobile.label          | 已修改 |
| pagination.settings.header                 | P.header.content                                    | 分页 Header content           | 已修改 |
| pagination.settings.use_custom_pagination  | P.use_custom_pagination.label                       | use_custom_pagination.label   | 已修改 |
| pagination.settings.results_per_page       | P.results_per_page.label                            | results_per_page.label        | 已修改 |

## 文案与路径处理

- 模块专属文案保持所提供 collection_listing 子树的原文。
- 配色相关公共译文与提供的旧文案一致。
- 按明确要求，分页统一使用现有公共子树：
  - Pagination
  - Use custom pagination for this section
  - Items per page
- 未提供旧 pagination 子树，未核对其原始文案。
- 不将 collection_listing.per_page 的 Collections per page
  自动用于当前 results_per_page。
- 未提供目标 sections.main-collection-list 的现有内容，
  合并前须检查该路径是否存在及是否有译文冲突。
- 不修改 sections.all.settings.pagination 中其他未使用节点。

## 配置兼容性

- 保留 tag: section。
- 保留 enabled_on.templates: ["list-collections"]。
- 保留全部 setting id、类型、设置顺序及选项顺序。
- 保留 use_custom_color_scheme 默认值 false。
- 保留 color_scheme 默认值 scheme-1 及 visible_if。
- heading 和 subheading 均不新增 default。
- 保留 columns_desktop 的范围 2–6、步长 1、默认值 4。
- 保留 columns_mobile 的字符串 value "1"、"2" 及默认值 "2"。
- 保留 use_custom_pagination 默认值 false。
- 保留 results_per_page 的范围 4–48、步长 2、默认值 12。
- 保留 results_per_page 的 visible_if。
- 不新增预设、Block、设置或配置限制。
- 不修改前台逻辑、分页行为或商家保存配置。

## 合并与旧 key

- 局部补丁递归合并到现有 sections 对象。
- 不创建第二个 sections 或 main-collection-list 键。
- 不覆盖整个语言文件。
- sections.all 无需修改。
- 旧 collection_listing 和顶层 pagination 暂时保留。
- 本轮不删除任何旧 key。

### 旧 key 清理表

| 旧 key                                     | 是否可删除 | 原因                                   |
| ------------------------------------------ | ---------- | -------------------------------------- |
| collection_listing.main_name               | 待全局核查 | 当前模块已迁移，其他引用未检查         |
| collection_listing.use_custom_color_scheme | 待全局核查 | 当前模块改用公共 key                   |
| collection_listing.color_scheme            | 待全局核查 | 当前模块改用公共 key                   |
| collection_listing.heading                 | 待全局核查 | 当前模块已迁移，其他引用未检查         |
| collection_listing.subheading              | 待全局核查 | 当前模块已迁移，其他引用未检查         |
| collection_listing.columns_desktop         | 待全局核查 | 当前模块已迁移，其他引用未检查         |
| collection_listing.columns_mobile          | 待全局核查 | 当前模块已迁移，其他引用未检查         |
| collection_listing.per_page                | 待全局核查 | 当前 Schema 未引用，不代表全主题无引用 |
| pagination.settings.header                 | 待全局核查 | 当前模块改用公共分页 key               |
| pagination.settings.use_custom_pagination  | 待全局核查 | 当前模块改用公共分页 key               |
| pagination.settings.results_per_page       | 待全局核查 | 当前模块改用公共分页 key               |

删除父对象前须检查全部子项，不因当前模块迁移而删除整个顶层分类。

## 验证结果

已实际调用主题代码块验证工具。
验证输入包含生成 Schema、目标模块翻译及本轮使用的公共依赖。

| 项目                   | 状态   | 说明                                         |
| ---------------------- | ------ | -------------------------------------------- |
| JSON / Schema 检查     | 通过   | 验证输入中的 JSON 与 Schema 无报告问题       |
| 翻译引用检查           | 通过   | 所有生成引用均有对应英文字符串               |
| 配置兼容性对比         | 通过   | 人工对照提供的 Schema，非文案配置保持不变    |
| 多语言同步             | 未执行 | 未提供其他 Schema 语言文件                   |
| Theme Check            | 通过   | 仅生成代码块范围，无报告问题                 |
| 旧分页文案对比         | 未执行 | 未提供旧 pagination 子树，按要求采用公共文案 |
| 目标路径现有内容核查   | 未执行 | 未提供现有 sections.main-collection-list     |
| 实际主题文件修改       | 未执行 | 未访问或写入实际主题                         |
| 合并后完整语言文件检查 | 未执行 | 未获得完整文件                               |
| 完整主题 Theme Check   | 未执行 | 未获得完整主题                               |
| 编辑器验证             | 未执行 | 未在实际主题编辑器测试                       |
| 全主题旧引用核查       | 未执行 | 未进行全主题搜索                             |

代码块验证通过不代表完整主题、多语言或编辑器验收通过。

## 待办

- [ ] 检查目标 sections.main-collection-list 是否已存在及是否有冲突。
- [ ] 替换 Section Schema。
- [ ] 递归合并英文翻译补丁。
- [ ] 检查完整语言文件的重复键和路径类型冲突。
- [ ] 全主题搜索旧父路径、具体 key 及保存的翻译引用。
- [ ] 同步其他 Schema 语言文件，保留已有译文。
- [ ] 确认所有依赖迁移后再清理旧 key。
- [ ] 对实际主题运行 Theme Check。
- [ ] 验证 Section 名称、设置标签及数字选项。
- [ ] 验证配色和分页设置的条件显示。
- [ ] 验证桌面、移动端列数及分页功能。
- [ ] 确认已有实例配置及商家内容保持不变。
