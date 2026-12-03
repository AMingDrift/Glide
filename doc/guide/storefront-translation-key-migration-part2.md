# 前台翻译 Key 迁移记录 part2

## 本阶段统一说明

- 用户已确认：011–020 所记录的源码修改均已应用。
- 源码应用状态依据用户确认，不代表本次已重新读取最终文件。
- 此确认不扩大至此前未提供、跳过或尚未检查的依赖。
- “源码已应用”“工具检查通过”“页面验收通过”分别记录，不相互替代。
- 当前优先核对最终源码、英文 Key、插值、复数及输出上下文。
- 本阶段英文语言文件以实际提供的最终版本为准。
- 中文及其他语言后续统一整理，保留已有译文，不用英文直接覆盖。
- 页面展示及交互验收延后至中文整理完成后统一执行。
- 已有页面测试记录保留，但不替代最终双语验收。
- 最终合并文件的工具检查尚未完整闭环。
- 历史无实际工具调用依据的“验证通过”“Theme Check 通过”等表述均不作为验收依据。
- 未完成全主题直接引用及动态构造引用核查，不据此删除旧 Key。
- 本次仅更新迁移记录，未重新执行源码工具检查或页面测试。

## 011：Main product

### 当前状态

- 用户确认此前记录的 Main product 及相关 snippet 源码修改均已应用。
- 新发现的 snippets/product-media-modal.liquid 已提供重构版本，实际应用待确认。
- 本节按“主要源码修改已应用，补充文件待确认，最终代码检查与页面验收待闭环”记录。
- 页面验收延后至中文整理完成后统一执行。
- 未完成全主题依赖及旧 Key 引用核查。
- 源码已应用、工具检查通过及页面验收通过分别记录，不相互替代。

### 修改范围

| 文件 | 调整 | 状态 |
| --- | --- | --- |
| snippets/product-main-content.liquid | 品牌、标题、自定义文字占位文案使用产品占位 Key；描述、SKU、条形码、查看详情使用对应产品 Key | 源码已应用 |
| 同上 | 占位状态下，heading、content 分别优先使用商家配置；对应配置为空时使用占位翻译 | 源码已应用 |
| snippets/product-main-video-player.liquid | 使用 sound_control、play_video、pause_video；同步播放按钮 aria-label | 源码已应用 |
| snippets/product-main-media-carousel.liquid | 缩略图区域及上下滚动按钮使用 products.product.media.* | 源码已应用 |
| snippets/media-zoom-modal.liquid | 关闭使用 general.accessibility.close；上一张／下一张使用产品媒体 Key | 源码已应用 |
| snippets/product-media-modal.liquid | 关闭 Key 迁移至 general.accessibility.close；两个 products.modal.label 属性输出补齐 escape；将原注释头替换为 LiquidDoc | 重构版已提供，应用待确认 |
| snippets/ui-circle-arrow-button.liquid | aria_label、extra_classes 在最终属性输出位置 escape | 源码已应用 |
| snippets/product-main-buy-buttons.liquid | 礼品卡标签使用 gift_cards.recipient.*；占位立即购买使用 products.product.buy_it_now；占位商品名复用 onboarding.product_title | 源码已应用 |
| 同上 | 加购／售罄按钮文本及 data 属性补齐 escape；数量 Key 保持不变 | 源码已应用 |
| snippets/product-stock-status.liquid | 三个现有库存 Key 的属性及文本输出补齐 escape | 源码已应用 |
| assets/product-main.js | updateStockStatus() 移除库存英文兜底，读取 Liquid 翻译属性 | 源码已应用 |
| snippets/components-checkbox.liquid | 标签及属性最终转义，补充 LiquidDoc | 源码已应用 |
| snippets/components-input.liquid | 标签、提示、错误及属性最终转义，保留 *_t 优先逻辑 | 源码已应用 |
| snippets/components-textarea.liquid | 标签、提示、错误、value 及属性最终转义，保留 *_t 优先逻辑 | 源码已应用 |
| snippets/product-main-variant-picker.liquid | 占位颜色、尺码及示例值国际化；真实商品选项名称和值补齐文本 escape | 源码已应用 |

### Key 迁移表

| 旧 Key / 硬编码文案 | 目标 Key / 调整 | 引用文件 | 状态 |
| --- | --- | --- | --- |
| 品牌、标题占位文案 | products.product.placeholder.vendor / title | product-main-content.liquid | 源码已应用 |
| products.product.placeholder.custom_text | products.product.placeholder.custom_text.content | 同上 | 源码已应用；最终 JSON 待核对 |
| 无 | products.product.placeholder.custom_text.heading | 同上 | 源码已应用；最终 JSON 待核对 |
| 占位 Buy it now | products.product.buy_it_now | product-main-buy-buttons.liquid | 源码已应用 |
| 礼品卡字段标签及帮助文案 | gift_cards.recipient.* | 同上 | 源码已应用 |
| 旧关闭引用 | general.accessibility.close | media-zoom-modal.liquid | 源码已应用 |
| accessibility.close | general.accessibility.close，翻译后 escape | product-media-modal.liquid | 重构版已提供，应用待确认 |
| products.modal.label | Key 不变，两处 aria-label 输出添加 escape | 同上 | 重构版已提供，应用待确认 |
| 视频播放／暂停及声音控件文案 | products.product.media.play_video / pause_video / sound_control | product-main-video-player.liquid | 源码已应用 |
| 缩略图区域及滚动按钮文案 | products.product.media.thumbnails_label / scroll_thumbnails_up / scroll_thumbnails_down | product-main-media-carousel.liquid | 源码已应用 |
| 上一张／下一张 | products.product.media.previous_image / next_image | media-zoom-modal.liquid | 源码已应用 |
| In stock、Low stock、Out of stock JavaScript 兜底 | 移除硬编码，读取库存翻译属性 | product-main.js | 源码已应用 |
| 占位 Color、Size | onboarding.variant_color / variant_size | product-main-variant-picker.liquid | 源码已应用 |
| 占位 Black、White、Sand | onboarding.variant_black / variant_white / variant_sand | 同上 | 源码已应用 |
| 占位 XS、S、M、L | onboarding.variant_size_xs / variant_size_s / variant_size_m / variant_size_l | 同上 | 源码已应用 |
| 商品 option.name、value | 不迁移；最终文本输出添加 escape | 同上 | 源码已应用 |

### 自定义文字占位规则

- heading 已填写：优先显示商家配置标题。
- heading 为空且为占位商品：显示 products.product.placeholder.custom_text.heading。
- content 已填写：优先显示商家配置正文。
- content 为空且为占位商品：显示 products.product.placeholder.custom_text.content。
- heading 与 content 分别判断，互不影响。
- 真实商品分支保留原有配置内容判断，不新增占位提示。
- content 保留原有 HTML 输出方式，具体 schema 类型待最终文件核对。

### 英文语言文件

以下 7 个 Key 已确认存在于已提供的 en.default.json：

| Key | 英文值 |
| --- | --- |
| gift_cards.recipient.checkbox | I want to send this as a gift |
| gift_cards.recipient.email_label | Recipient email |
| gift_cards.recipient.name_label | Recipient name (optional) |
| gift_cards.recipient.message_label | Message (optional) |
| gift_cards.recipient.send_on_label | Send on (optional) |
| gift_cards.recipient.send_on_help | Choose a date to email the gift card to the recipient. |
| products.product.buy_it_now | Buy it now |

以下 9 个变体占位 Key 已确认存在于已提供的英文文件：

| Key | 英文值 |
| --- | --- |
| onboarding.variant_color | Color |
| onboarding.variant_size | Size |
| onboarding.variant_black | Black |
| onboarding.variant_white | White |
| onboarding.variant_sand | Sand |
| onboarding.variant_size_xs | XS |
| onboarding.variant_size_s | S |
| onboarding.variant_size_m | M |
| onboarding.variant_size_l | L |

自定义文字占位目标结构：

| Key | 目标英文值 | 状态 |
| --- | --- | --- |
| products.product.placeholder.custom_text.heading | Product highlights | 最终 JSON 待核对 |
| products.product.placeholder.custom_text.content | Highlight key benefits, materials, or use cases here to help customers make a confident decision. | 最终 JSON 待核对 |

product-media-modal 使用的 Key：

| Key | 英文值 | 状态 |
| --- | --- | --- |
| products.modal.label | Media gallery | 已确认存在，保留 |
| general.accessibility.close | Close | 已确认存在，复用 |

- product-media-modal 本次重构无需新增英文 Key。
- products.modal.label 在已提供的 product-media-modal 源码中有两处明确引用，不应作为未使用 Key 删除。
- 此前提供的英文文件中，custom_text 仍为字符串。
- 最新 heading、content 子 Key 是否已合入，需读取最终语言文件确认。
- 同一路径不能同时保存字符串和子分类。
- 不创建重复属性，不覆盖已有对象中的其他内容。

### 已检查，无需翻译迁移

以下结论仅针对此前已提供的代码范围：

| 文件／代码 | 结论 |
| --- | --- |
| sections/main-product.liquid | 未发现需要迁移的固定前台文案 |
| product-main-media.liquid、product-main-media-grid.liquid | 无直接固定前台文案需要迁移 |
| am-ratio-image.liquid | 保留媒体 alt 及 image_tag 行为 |
| product-sticky-atc.liquid 的 HTML/Liquid | 商品标题已有 escape；价格保留 money；按钮文案由 product-main-buy-buttons 负责 |
| product-main-buy-buttons.liquid 已提供的 JavaScript | 仅控制礼品卡字段和动态结账按钮显示，无固定翻译文案 |
| updateForSelection() | getAttribute() 读取、textContent 输出，与属性 escape 兼容 |
| updatePrice() 及 product-main-content 的 price 分支 | 无固定界面文案；保留 money、占位价格及预渲染更新方式 |
| markUnavailableValues() | 仅判断选项可用性及切换 class |
| applyQuantityRuleForVariant() | 仅同步数量规则 |
| am-quantity-input.liquid 已提供的 JavaScript | 仅处理数量规则、数值修正及事件派发 |
| product-main-text-with-icon.liquid | 商家配置文字及图标标识不迁移为固定翻译 |

以上不代表最终全部依赖或运行场景均已验证。

### product-media-modal 补充记录

- 本次发现此前遗漏的 snippets/product-media-modal.liquid。
- 已提供关闭 Key 迁移、翻译属性转义及 LiquidDoc 重构版本。
- 保留 products.modal.label，不新增同义 Key。
- 保留 product-modal、自定义元素结构、CSS 类名、ID 及媒体循环。
- 保留选中变体媒体优先渲染及跳过重复媒体的逻辑。
- 保留 variant_images 判断和 product-media 参数传递，不在翻译重构中调整其业务含义。
- 该 snippet 依赖调用所在 section 的上下文，实际调用方式待确认。
- snippets/product-media.liquid、icon-close.svg 及弹窗 JavaScript 未在本次补充检查范围内。
- media-zoom-modal 与 product-media-modal 为不同文件，分别记录，不相互替代。
- 上一条回复声称“已实际调用验证工具、无错误且存在 8 条警告”，但无实际工具调用依据，该表述撤回，不作为验证结果。

### 保留规则与兼容性

- 商品数据、商家设置、图片 alt、占位价格及业务逻辑不作固定翻译迁移。
- Description 先翻译再传入 collapsible-block。
- View details 继续优先使用自定义 label。
- 普通标签传入子组件前不提前转义，由组件在最终输出位置处理。
- 三个通用表单组件按普通文本输出；其他调用方传入 HTML 或已转义文本的情况仍需核查。
- properties[...]、toggle 名称、选择器及已有配置结构保持不变。
- 真实动态结账保留 payment_button。
- 库存 Liquid 使用 product.available、JavaScript 使用 variant.available 的差异本轮未调整。
- 真实商品选项名称和值保留资源内容，仅调整文本输出转义。
- 占位选择器保留原有 name、data-option-value 及原英文数据值，避免翻译改变逻辑标识。
- 色块匹配中的默认 Color 属于逻辑配置兜底，不改为翻译引用。
- text-with-icon 的 text 设置类型仍需核对，不盲目添加 escape。
- custom_text 从字符串变为对象后，旧字符串调用必须同步迁移。
- schema 翻译不在本轮范围。

### 旧 Key 清理表

| 旧 Key | 是否可删除 | 原因 |
| --- | --- | --- |
| accessibility.close | 待全局核查 | 新发现 product-media-modal 仍有旧引用，已提供迁移版本；其他调用亦未完成核查 |
| products.product.media.play_pause_video | 待全局核查 | 尚未确认全部媒体调用已迁移 |
| recipient.form.checkbox | 待全局核查 | 可能仍被其他礼品卡表单引用 |
| recipient.form.email_label | 待全局核查 | 同上 |
| recipient.form.name_label | 待全局核查 | 同上 |
| recipient.form.message_label | 待全局核查 | 同上 |
| recipient.form.send_on_label | 待全局核查 | 同上 |
| 原字符串路径 products.product.placeholder.custom_text | 待全局核查 | 旧调用需迁移至 .content；字符串与新对象不能并存 |

本节未确认新增任何可安全删除的旧 Key。

### 验证结果

- 用户确认此前已记录的源码修改已应用。
- product-media-modal 为后续补充文件，重构版本已提供，实际应用待确认。
- 已核对上述 7 个购买／礼品卡 Key 和 9 个变体占位 Key。
- 已确认 products.modal.label、general.accessibility.close 存在于已提供英文文件。
- custom_text.heading、custom_text.content 的最终语言文件合入情况待核对。
- 用户此前确认视频播放／暂停状态同步问题已解决，最终页面验收仍待统一执行。
- 最终合并文件尚无本次可核实的完整工具验证结果。
- product-media-modal 的工具检查尚未执行。
- 轮播及缩放弹窗 JavaScript 此前跳过，不记为验证通过。
- 未完成全主题依赖与旧 Key 引用核查。

### 后续待办

- 确认 product-media-modal 重构版本已应用。
- 核对最终源码、英文语言文件及 custom_text 的 schema 类型。
- 对最终合并文件执行可用的语法检查和 Theme Check。
- 补充 product-media-modal 的实际调用及 product-media 依赖。
- 核查关闭图标及产品弹窗 JavaScript。
- 检查轮播、缩放弹窗及通用组件完整调用链。
- 确认 text-with-icon 的 text 设置类型及输出方式。
- 礼品卡邮件与定时发送能力尚未核查，不因标签翻译完成而视为功能通过。
- 中文整理完成后统一验收占位、真实商品、sticky、库存、售罄及变体切换。
- 同期验收数量规则、手动输入、加减按钮、自定义／空 View details、视频状态及礼品卡表单。
- 同期验收两类媒体弹窗的打开、关闭、可访问名称及媒体切换。
- 完成全局引用核查后再决定旧 Key 删除。

### 阶段结论

Main product 此前已记录源码修改均已应用；新增 product-media-modal 重构版本已提供，实际应用待确认。

最终代码检查、语言文件同步、依赖核查及双语页面验收仍待闭环，不标记为全主题核查完成。

## 012：Breadcrumb

### 当前状态

- 用户确认 snippets/am-breadcrumb.liquid 的已记录源码修改已应用。
- 页面及结构化数据验收延后至中文整理完成后统一执行。

### Key 与输出调整

| 旧 Key / 原输出 | 新 Key / 调整 | 状态 |
| --- | --- | --- |
| accessibility.breadcrumbs | general.accessibility.breadcrumbs | 源码已应用 |
| 面包屑 aria-label | 翻译后 escape | 源码已应用 |
| shop.name、资源标题、集合标题、博客标题 | 不迁移；文本输出 escape | 源码已应用 |
| 首页、集合、博客 URL | 最终属性输出 escape | 源码已应用 |

### 英文语言文件

| Key | 英文值 | 状态 |
| --- | --- | --- |
| general.accessibility.breadcrumbs | Breadcrumbs | 已确认存在 |

不涉及插值、复数或 HTML 翻译。

### 兼容性

- 保留资源推断顺序、object_type 判断及已有面包屑层级。
- 保留 routes.root_url，不硬编码首页路径。
- 保留店铺名称作为首页链接文本，不替换为 Home。
- 资源标题不迁移为主题固定翻译。
- 保留 CSS、class、结构化数据属性及 position。
- breadcrumb_markup 为完整 HTML，不整体 escape。
- 原有 blog 推断及输出分支情况不在本轮改变。

### 旧 Key 清理表

| 旧 Key | 是否可删除 | 原因 |
| --- | --- | --- |
| accessibility.breadcrumbs | 待全局核查 | 尚未确认全部直接及动态引用已迁移 |

### 验证及待办

- 源码应用依据用户确认。
- 最终文件工具检查待执行。
- object_type 分支运行结果待页面确认。
- 自定义 article 在非文章页调用时的全局 blog 依赖仍待核查。
- 原代码可推断 blog，但未提供 blog 专属输出分支，本轮保持不变。
- 中文整理完成后统一验收商品有／无集合上下文、集合、文章及普通页面。
- 同期验证特殊字符、店铺名称、链接及结构化数据。

## 013：Main search

### 当前状态

- 用户确认本节记录的源码修改均已应用。
- 未完成全部依赖、最终文件工具检查及全主题引用核查。
- 页面验收延后至中文整理完成后统一执行。
- am-pagination、components-select 分别记录于 014、015。

### 修改范围

| 文件 | 调整 | 状态 |
| --- | --- | --- |
| sections/main-search.liquid | 标签翻译、空结果转义；文章／页面计数改读服务端总数 | 源码已应用 |
| snippets/am-search-form-base.liquid | 翻译及动态属性最终转义 | 源码已应用 |
| snippets/am-main-search-predictive.liquid | 已提供范围无固定英文需要迁移 | 依赖待检查 |
| snippets/am-predictive-search.liquid | 分组标题、属性转义及 LiquidDoc | 源码已应用 |
| AmPredictiveSearch 所在文件 | 拼接 HTML 时转义链接及图片 URL | 源码已应用；路径待补充 |
| snippets/am-search-view-all-button.liquid | 翻译、URL 及属性转义 | 源码已应用 |
| snippets/search-controls.liquid | subtitle 使用复数 Key，传入 count、terms；补齐转义 | 源码已应用 |
| snippets/collection-list-filter.liquid | 现有翻译添加 escape | 源码已应用 |
| snippets/components-swatch-filter.liquid | 动态属性、标签和值转义 | 源码已应用 |
| snippets/price-range-filter.liquid | 固定文案国际化、滑块无障碍名称及属性转义 | 源码已应用 |
| snippets/components-input-number.liquid | 最终转义、blank 判断及 LiquidDoc | 源码已应用 |
| snippets/components-badge.liquid | 文本及属性最终转义，补充 LiquidDoc | 源码已应用 |
| snippets/product-card.liquid | 售罄、折扣、起价国际化及属性转义 | 源码已应用 |
| snippets/am-main-search-articles-panel.liquid | 空结果翻译添加 escape | 源码已应用 |
| snippets/am-article-card.liquid | URL、作者及日期转义 | 源码已应用 |
| snippets/am-main-search-pages-panel.liquid | 空结果翻译添加 escape | 源码已应用 |
| snippets/am-page-card.liquid | URL、摘要转义及 LiquidDoc | 源码已应用 |

### Key 迁移表

| 旧 Key / 原文案 | 目标 Key / 调整 | 引用文件 | 状态 |
| --- | --- | --- | --- |
| search.results.subtitle_one / subtitle_other | search.results.subtitle，传入 count、terms | search-controls.liquid | 源码已应用 |
| Price / Price filter / Min / Max | collections.price_filter.title / label / min / max | price-range-filter.liquid | 源码已应用 |
| Reset | products.facets.reset | 同上 | 源码已应用 |
| SOLD OUT | products.product.sold_out，保留 upcase | product-card.liquid | 源码已应用 |
| SAVE …% | products.product.save_percentage，传入 percentage | 同上 | 源码已应用 |
| From … | products.product.price.from_price_html，传入 price | 同上 | 源码已应用 |
| search.results.empty | Key 不变，添加 escape | articles / pages panel | 源码已应用 |

### 英文语言文件

以下目标 Key 已确认存在于已提供的英文文件：

- search.tabs.products / articles / pages
- search.results.empty
- search.results.subtitle.one / other
- collections.list_filter.selected_count / reset
- collections.price_filter.title / label / min / max
- products.facets.reset
- products.product.sold_out
- products.product.price.from_price_html
- products.product.save_percentage

products.product.save_percentage 的英文值为：SAVE {{ percentage }}%。

无需重复新增上述 Key。

### 兼容性

- subtitle 传入 count、terms；零结果保留“Showing 0 results…”语义。
- Badge 的业务翻译及 filter、value 插值由调用方负责，组件仅做最终转义。
- 普通文本和属性在最终输出位置转义。
- 子组件参数不提前转义，完整 HTML 不整体转义。
- 起价保留 _html Key 和 money 格式化，不整体 escape。
- 保留折扣算法、库存调用、图片处理及金额格式。
- 文章日期格式及页面摘要 strip_html → truncate → escape 顺序保持不变。
- 资源内容、商家配置及 schema 翻译不迁移。
- 文章／页面计数修正属于已记录业务逻辑变动，验收时单独核查。

### 旧 Key 清理表

| 旧 Key | 是否可删除 | 原因 |
| --- | --- | --- |
| search.results.subtitle_one | 待全局核查 | 可能仍有直接或动态引用 |
| search.results.subtitle_other | 待全局核查 | 同上 |
| templates.search.* | 待全局核查 | 未完成对应全主题引用核查 |

### 验证及待办

- 用户确认源码修改已应用。
- 已按提供的英文文件核对上述目标 Key。
- 最终合并文件工具检查待执行。
- 此前无实际工具调用依据的验证结论均不采纳。
- 待补充 AmPredictiveSearch 实际文件路径。
- 待检查 Badge 调用方的业务 Key、插值、重复转义及移除链接无障碍名称。
- 待检查价格筛选 JavaScript、预测搜索请求和事件监听。
- 按需核对 popup-pill、components-checkbox、am-ratio-image、product-stock-status 最终版本。
- 中文整理完成后统一验收搜索数量、筛选、特殊字符、预测搜索及各类卡片状态。
- 全局核查后再清理旧 Key。

### 阶段结论

Main search 已记录源码修改均已应用；最终依赖检查、工具验证及双语页面验收待闭环。

## 014：am-pagination

### 当前状态

用户确认 snippets/am-pagination.liquid 修改已应用。

### Key / 输出调整

| 原 Key / 输出 | 调整 | 状态 |
| --- | --- | --- |
| general.pagination.label | 属性输出 escape | 源码已应用 |
| general.pagination.previous / next | 文本输出 escape | 源码已应用 |
| wrapper_class、list_class | 属性输出 escape | 源码已应用 |
| 分页 URL 与 anchor_suffix | 拼接后统一 escape | 源码已应用 |
| part.title | 文本输出 escape | 源码已应用 |

### 语言文件与兼容性

- en.default.json 无需修改。
- 无 Key 新增、改名或删除。
- 保留参数、分页判断、链接、锚点、图标及 CSS 类名。
- 不调整分页业务逻辑。

### 验证及待办

- 历史记录：提交版本曾实际调用验证工具，未报告 Theme Check 问题。
- 历史工具结果不代表当前最终合并文件已验证。
- 最终文件及两个图标依赖仍待复核。
- 原逻辑可能将省略号误标为当前页，属于独立既有问题，本次未记录为已修复。
- 中文整理完成后统一验收首页、中间页、末页、筛选参数及锚点跳转。

## 015：components-select

### 当前状态

用户确认 snippets/components-select.liquid 修改已应用。

### Key / 输出调整

| 原 Key / 输出 | 调整 | 状态 |
| --- | --- | --- |
| label_text | listbox 的 aria-label 添加 escape | 源码已应用 |
| name、option.value、wrapper_class | 最终属性输出 escape | 源码已应用 |
| option.name | 按钮及原生 option 文本 escape | 源码已应用 |
| LiquidDoc | 更新参数说明 | 源码已应用 |

### 语言文件与兼容性

- en.default.json 无需修改。
- 无 Key 新增、改名或删除。
- 保留参数、默认选项、选中判断及 popup-pill 调用。
- label_text 继续由调用方翻译。
- options 名称按实际来源判断，不机械迁移为固定 Key。
- 传给 popup-pill 的普通文本不提前转义。
- popup_content 为完整 HTML，不整体 escape。

### 验证及待办

- 历史记录：提交版本曾实际调用验证工具，未报告 Theme Check 问题。
- 最终合并文件仍待复核。
- 待检查最终 popup-pill 对 summary_text 和标签的输出方式。
- 待检查调用位置中 label_text 的翻译来源。
- 组件 JavaScript 的动态文案、选项切换及事件处理仍待检查。
- 中文整理完成后统一验收选项切换、change 事件及键盘交互。

## 016：Main collection

### 当前状态

- 用户确认主 section、collection-controls 及已记录依赖的源码修改已应用。
- 保留此前 collection-controls 修改后页面测试通过的记录。
- 最终工具检查及全主题引用核查尚未完成。
- 最终双语页面验收延后统一执行。

### 修改范围

| 文件 | 调整 | 状态 |
| --- | --- | --- |
| sections/main-collection.liquid，实际路径待确认 | 两处空状态改用翻译，输出 escape | 源码已应用 |
| snippets/collection-controls.liquid | 数量使用复数 Key；补齐文本及属性转义；排序标签先翻译再传入组件 | 源码已应用 |
| locales/en.default.json | 集合空状态 Key 和两个数量复数对象 | 已确认存在于已提供英文文件 |

### Key 迁移表

| 旧 Key / 硬编码 | 目标 Key | 状态 |
| --- | --- | --- |
| No products found in this collection. | collections.general.empty | 源码已应用 |
| No collection context available for this template. | collections.general.no_context | 源码已应用 |
| collections.controls.product_count_all_one / product_count_all_other | collections.controls.product_count_all.one / other | 源码已应用 |
| collections.controls.product_count_partial_one / product_count_partial_other | collections.controls.product_count_partial.one / other | 源码已应用 |

### 兼容性与依赖

- 数量翻译传入 count；部分结果同时传入 total。
- 保留布局、设置、筛选、排序、分页及商品循环逻辑。
- 已提供的 collection-controls JavaScript 无固定前台文案。
- components-select、collection-list-filter、components-checkbox、price-range-filter、components-badge 已记录重构，不重复记账。
- 最终组件调用兼容性仍需核对。

### 旧 Key 清理

以下 Key 保留，待全主题直接及动态引用核查：

- collections.controls.product_count_all_one
- collections.controls.product_count_all_other
- collections.controls.product_count_partial_one
- collections.controls.product_count_partial_other
- sections.collection_template.empty

### 验证及待办

- 源码应用依据用户确认。
- 保留 collection-controls 历史页面测试通过记录，不扩大至全部场景。
- 最终文件工具检查待执行。
- 主 section 实际路径及最终调用链待核对。
- 中文整理完成后统一验收集合空状态、数量、筛选、排序、分页及商品卡片。

### 阶段结论

Main collection 已记录源码修改均已应用；最终代码检查及双语页面验收待闭环。

## 017：Main blog

### 当前状态

- 用户确认 Main blog 及相关 snippet 的已记录源码修改已应用。
- 本节不代表全主题引用核查完成。

### Key 与输出调整

| 文件 | Key / 输出 | 调整 | 状态 |
| --- | --- | --- | --- |
| sections/main-blog.liquid | blogs.tags.all | 翻译后 escape | 源码已应用 |
| 同上 | blogs.general.empty | 翻译后 escape | 源码已应用 |
| 同上 | blog.title、tag | 保留资源内容，文本 escape | 源码已应用 |
| 同上 | blog.url、标签链接 | 完整 URL escape | 源码已应用 |
| 同上 | section.settings.width | 属性 escape | 源码已应用 |

### 语言文件与兼容性

- en.default.json 无需修改。
- 无 Key 新增、改名或删除。
- 保留布局、分页、标签筛选、动画及设置结构。
- 已提供范围无 JavaScript。
- 相关 snippet 不重复记账。
- 面包屑本轮未新增。

### 验证及待办

- 源码完成依据用户确认。
- 最终合并文件工具检查待执行。
- 无可作为最终验收依据的完整页面测试记录。
- 中文整理完成后统一验收博客列表、空状态、标签、分页及特殊字符。

## 018：Featured collection

### 当前状态

- 用户确认 Featured collection 及相关 snippet 的已记录源码修改已应用。
- 未完成全主题引用核查。

### Key 与输出调整

| 文件 | 原文案 / 输出 | 调整 | 状态 |
| --- | --- | --- | --- |
| sections/featured-collection.liquid | View all products | collections.general.view_all | 源码已应用 |
| 同上 | No products found in this collection. | collections.general.empty | 源码已应用 |
| 同上 | collection.url | 属性 escape | 源码已应用 |
| snippets/list-layout-wrapper.liquid | Previous / Next | general.slider.previous_slide / next_slide | 源码已应用 |
| 同上 | 动态属性 | 最终属性 escape | 源码已应用 |

### 英文语言文件

| Key | 英文值 | 状态 |
| --- | --- | --- |
| collections.general.view_all | View all products | 已确认存在 |

- 其他所需 Key 沿用已有内容。
- 无插值、复数或 HTML 结构调整。

### 兼容性

- 保留布局、设置、商品循环、轮播参数及业务逻辑。
- 商家配置内容不迁移。
- 完整 HTML 不整体转义。
- product-card、ui-circle-arrow-button 不重复记账。

### 旧 Key 清理表

| 旧 Key | 状态 |
| --- | --- |
| sections.featured_collection.view_all | 保留，待全局引用核查 |
| sections.featured_collection.view_all_label | 保留，待全局引用核查 |

### 验证及待办

- 源码完成依据用户确认。
- 最终文件工具检查待执行。
- 列表布局依赖 JavaScript 尚待检查。
- 中文整理完成后统一验收空状态、查看全部链接、布局及轮播交互。

## 019：Rich text

### 当前状态

- 用户确认本节已记录的源码修改已应用。
- 实际路径暂按 sections/rich-text.liquid 记录，待最终文件确认。
- 此前未完成的 schema、链接及 iframe 检查仍保留为待办。

### Key 迁移表

| 旧 Key / 硬编码文案 | 新 Key | 状态 |
| --- | --- | --- |
| Your browser does not support the video tag. | general.media.video_not_supported | 源码已应用；英文 Key 已确认存在 |

### 英文语言文件

| Key | 英文值 |
| --- | --- |
| general.media.video_not_supported | Your browser does not support the video tag. |

- 已确认存在于已提供英文文件，无需重复新增。
- 不涉及插值、复数或 HTML。

### 输出与兼容性

- 视频提示使用翻译后 escape。
- video 的 poster、aria-label，以及 source 的 src、type 已按记录应用最终属性转义。
- 标题、正文、按钮名称及媒体替代文本保留商家配置。
- 图片继续使用 image_tag，不提前转义 image_alt。
- 保留布局、样式、设置结构、视频解析逻辑及媒体显示优先级。
- schema 翻译不在本轮范围。

### 旧 Key 清理

无旧 Key 改名或删除。

### 验证及待办

- 源码应用依据用户确认。
- 完整 section 最终工具检查待执行。
- 待补充 schema，确认 heading、text、video_url 的设置类型。
- 两个按钮 href 及 iframe src 的最终属性输出仍待核查。
- iframe 可访问名称方案仍待确认。
- 如有相关 JavaScript，继续检查固定前台文案。
- 中文整理完成后统一验收上传视频、外部视频、图片及空媒体场景。

## 020：Image banner

### 当前状态

- 用户确认本节已记录的源码修改已应用。
- 实际路径暂按 sections/image-banner.liquid 记录，待最终文件确认。

### 输出调整

| 原输出 | 调整 | 状态 |
| --- | --- | --- |
| image_mobile 经 image_url 生成的 srcset | 添加 escape | 源码已应用 |
| image_desktop 经 image_url 生成的 src | 添加 escape | 源码已应用 |
| button_link、button_link_2 | href 最终 escape | 源码已应用 |
| caption、按钮文字、图片 alt | 保留已有 escape | 保持不变 |
| heading、text | 保留原输出，待 schema 确认类型 | 待核对类型 |

### 语言文件与兼容性

- 已提供的 HTML/Liquid 中无固定前台文案需要迁移。
- 标题、正文、说明、按钮名称及图片 alt 保留商家配置或资源内容。
- heading、text 可能为 inline_richtext／richtext，不盲目添加 escape。
- 保留布局、样式、设置结构、动画、条件判断及业务逻辑。
- en.default.json 无需修改。
- 无 Key 新增、改名或删除。

### 验证及待办

- 源码应用依据用户确认。
- 完整 section 最终工具检查待执行。
- 待补充 schema，确认 heading、text 的设置类型。
- 如有相关 JavaScript，继续检查固定前台文案。
- 中文整理完成后统一验收桌面／移动图片、有／无图片、遮罩及按钮链接。

## part2 阶段汇总

| 项目 | 当前状态 |
| --- | --- |
| 011–020 已记录的源码修改 | 用户确认均已应用 |
| 已提供英文文件中的目标 Key | 已完成本记录所列范围的内容核对 |
| 最新 custom_text.heading / content | 最终 JSON 待核对 |
| 最终源码与英文 JSON 一致性 | 待逐块核查 |
| 最终文件工具检查 | 尚未完整闭环 |
| 此前跳过或未提供的依赖 | 仍待检查 |
| 中文及其他语言 | 后续统一整理，保留已有译文 |
| 最终页面展示及交互验收 | 中文整理完成后统一执行 |
| 全主题直接及动态引用核查 | 未完成 |
| 旧 Key 删除 | 暂不执行 |

### 阶段结论

part2 按“已记录源码修改均已应用，最终代码验证、语言同步及双语页面验收待闭环”记录。

不标记为全主题重构验收完成，也不据此删除任何尚未完成全局引用核查的旧 Key。