# 前台翻译 Key 迁移记录 part1

## 本阶段统一说明

- 用户已确认：001–010 所记录的源码修改均已应用。
- 源码应用状态依据用户确认，不代表本次已重新读取最终文件。
- 此确认不扩大至此前未提供、跳过或尚未检查的依赖，也不代表已修复另行记录的既有逻辑问题。
- “源码已应用”“工具检查通过”“页面验收通过”分别记录，不相互替代。
- 当前优先核对最终源码、英文 Key、插值、复数及输出上下文。
- 英文语言文件合入情况以实际提供的最终文件为准。
- 中文及其他语言后续统一整理，保留已有译文，不用英文直接覆盖。
- 页面展示及交互验收延后至中文整理完成后统一执行。
- 已有页面测试记录保留，但不替代最终双语验收。
- 历史工具检查结果仅适用于当时提交版本，不代表最终合并文件已通过检查。
- 无实际工具调用依据的“验证通过”“Theme Check 通过”等表述不作为验收依据。
- 未完成全主题直接及动态引用核查，不据此删除旧 Key。
- 本次仅更新迁移记录，未重新执行源码工具检查或页面测试。

## 001：Header

### 当前状态

- 用户确认本节记录的源码修改均已应用。
- 已有菜单按钮状态测试结果保留。
- Header 完整依赖检查、最终工具检查及双语页面验收仍待闭环。

### Key 调整

| 旧 Key / 原文案 | 目标 Key / 调整 | 文件 | 状态 |
| --- | --- | --- | --- |
| 硬编码 Account | customer.account.title | sections/header.liquid | 源码已应用 |
| cart.items.heading | cart.general.title | 同上 | 源码已应用 |
| search.general.title | Key 不变，添加 escape | 同上 | 源码已应用 |
| 硬编码 Open menu | navigation.header.open_menu | snippets/am-header-menu-toggle.liquid | 源码已应用 |
| 缺失的关闭状态名称 | navigation.header.close_menu | 同上 | 源码已应用 |
| 动态店铺名称 shop.name | 无 Key 迁移；属性及文本输出 escape | snippets/am-header-logo.liquid | 源码已应用 |
| 硬编码 Main navigation | navigation.header.aria_label | snippets/am-header-nav-desktop.liquid | 源码已应用 |
| 硬编码 Scroll navigation left | navigation.header.scroll_left | 同上 | 源码已应用 |
| 硬编码 Scroll navigation right | navigation.header.scroll_right | 同上 | 源码已应用 |
| 动态菜单标题及 URL | 无 Key 迁移；文本及属性输出 escape | snippets/am-header-nav-desktop-item.liquid | 源码已应用 |
| navigation.drawer.aria_label、navigation.drawer.back、customer.account.title、customer.login.title；动态菜单标题及 URL | Key 不变；补齐最终输出 escape | snippets/am-header-nav-mobile.liquid | 源码已应用 |

### 翻译传递与兼容性

- 菜单按钮通过 data 属性向 Header JavaScript 传递翻译。
- 店铺名称及菜单内容保留资源内容，不迁移为固定翻译。
- 保留原有导航结构、设置及交互逻辑。

### 验证及待办

- 历史页面记录：菜单打开后显示 Close menu，关闭后恢复 Open menu，包括通过遮罩或其他方式关闭。
- 最终文件工具检查待执行。
- 继续核查 Header 其他依赖 snippets。
- 中文整理完成后统一验收菜单状态、桌面导航、移动导航及特殊字符输出。

### 旧 Key 清理

| 旧 Key | 是否可删除 | 原因 |
| --- | --- | --- |
| cart.items.heading | 待全局核查 | 可能仍被购物车或其他组件引用 |

## 002：全局 Drawer

### 当前状态

用户确认 snippets/am-drawer.liquid 的已记录源码修改已应用。

### Key / 输出调整

| 原引用 / 输出 | 调整 | 文件 | 状态 |
| --- | --- | --- | --- |
| title_t、close_label_t、id | 无 Key 迁移；文本及属性输出 escape | snippets/am-drawer.liquid | 源码已应用 |

### 兼容性

- 保留 header、body、footer 的完整 HTML 输出。
- 保留原有结构及交互。
- 无 Key 新增、改名或删除。

### 验证及待办

- 历史记录包含“修改部分通过 Theme Check”的结论；实际工具调用依据待核实，不作为最终文件通过依据。
- 最终完整文件工具检查待执行。
- 核查各调用位置传入的翻译 Key。
- 确认使用默认 header 的调用均传入有效 close_label_t。
- 中文整理完成后统一验收标题、关闭按钮可访问名称及抽屉交互。

## 003：全局本地化选择器

### 当前状态

用户确认包装层及三个本地化选择器的已记录源码修改均已应用。

### Key 调整

| 原引用 / 输出 | 调整 | 文件 | 状态 |
| --- | --- | --- | --- |
| context_key | 无 Key 迁移；HTML 属性输出 escape | snippets/am-localization-selector.liquid | 源码已应用 |
| 硬编码 Language and region | localization.language_region_label；使用 summary_label_t、popup_label_t | snippets/localization-combined-v2.liquid | 源码已应用 |
| 硬编码 Country or region | localization.country_label；popup-pill 使用 _t 参数，列表输出转义 | snippets/country-localization-v2.liquid | 源码已应用 |
| 硬编码 Language | localization.language_label；popup-pill 使用 _t 参数，列表输出转义 | snippets/language-localization-v2.liquid | 源码已应用 |

### 英文语言文件

以下 Key 已确认存在于已提供英文文件：

- localization.language_region_label
- localization.country_label
- localization.language_label

### 验证及待办

- 历史记录包含“包装层通过 Theme Check”的结论；实际工具调用依据待核实。
- 最终包装层及三个选择器的完整工具检查待执行。
- 继续核对三个选择器的最终依赖和 popup-pill 参数传递。
- 中文整理完成后统一验收组合选择器、国家选择器、语言选择器及切换结果。

## 004：全局 Popup pill

### 当前状态

用户确认 snippets/popup-pill.liquid 的已记录源码修改已应用。

### 参数与输出调整

| 原参数 / 输出 | 调整 | 文件 | 状态 |
| --- | --- | --- | --- |
| summary_label、popup_label | 保留原参数；新增 summary_label_t、popup_label_t，非空翻译 Key 优先；属性沿用 escape_once | snippets/popup-pill.liquid | 源码已应用 |

### 兼容性

- 保留旧参数兼容方式。
- 翻译 Key 参数非空时优先使用翻译。
- 完整弹层内容不整体转义。
- 属性沿用 escape_once 的实现仍需结合调用方核查，确认不存在预转义依赖或输出语义变化。
- 无需仅为组件参数新增固定文案 Key。

### 验证及待办

- 历史记录包含片段语法检查结果，工具调用依据待核实。
- 分片检查曾提示解析变量未使用；需结合完整文件中的属性引用核对。
- 最终完整文件工具检查待执行。
- 核查 summary_text、普通标签及翻译标签的最终输出位置。
- 中文整理完成后统一验收旧参数、翻译 Key 参数及两者同时传入的情况。

## 005：Footer

### 当前状态

- 用户确认 Footer 及本节记录依赖的源码修改均已应用。
- 新增邮箱可访问标签的修改已应用，不再标记为“方案已提供、待应用”。
- 依赖及既有逻辑问题仍需单独核查。

### Key 与输出调整

| 原参数 / 输出 | 调整 | 文件 | 状态 |
| --- | --- | --- | --- |
| 直接调用三个本地化选择器 | 统一使用 am-localization-selector，保留表单 ID | Footer section，实际路径待确认 | 源码已应用 |
| footer.footer_copyright | Key 不变；翻译结果 escape | 同上 | 源码已应用 |
| heading、原菜单无障碍名称处理 | 仅空标题使用翻译 Key；属性和 URL 转义 | snippets/am-menu-block.liquid | 源码已应用；实际 Key 待核对 |
| image_link、桌面端 heading | 无 Key 迁移；补齐输出转义 | snippets/am-text-with-image-block.liquid | 源码已应用 |
| footer.newsletter.email_placeholder | newsletter.email_placeholder | snippets/am-newsletter-block.liquid | 源码已应用 |
| footer.newsletter.submit | newsletter.button.label | 同上 | 源码已应用 |
| footer.newsletter.success | newsletter.success | 同上 | 源码已应用 |
| sections.footer.payment | Key 不变；属性及文本输出 escape | snippets/am-payments.liquid | 源码已应用 |

### 社交图标 Key 调整

以下引用文件均为 snippets/am-social-icons.liquid。

| 原文案 | 目标 Key | 调整类型 | 状态 |
| --- | --- | --- | --- |
| Share: | general.social.share_label | 新增 | 源码已应用 |
| Follow us: | general.social.follow_label | 新增 | 源码已应用 |
| Share on Facebook | general.social.alt_text.share_on_facebook | 复用 | 源码已应用 |
| Share on X | general.social.alt_text.share_on_twitter | 复用 | 源码已应用 |
| Share via email | general.social.alt_text.share_via_email | 新增 | 源码已应用 |
| Pin on Pinterest | general.social.alt_text.share_on_pinterest | 复用 | 源码已应用 |
| Share via WhatsApp | general.social.alt_text.share_via_whatsapp | 新增 | 源码已应用 |
| Share via SMS | general.social.alt_text.share_via_sms | 新增 | 源码已应用 |
| Facebook、X 等九个平台名称 | general.social.links.* | 复用 | 源码已应用 |

### 订阅输入框可访问名称

文件：snippets/am-newsletter-block.liquid

| 参数 | 值 | 用途 | 状态 |
| --- | --- | --- | --- |
| label_t | footer.newsletter.email_label | 提供邮箱输入框可访问名称 | 源码已应用 |
| label_hidden | true | 视觉隐藏标签，保留屏幕阅读器可读标签 | 源码已应用 |

- 此次为新增 Key 引用，不是旧 Key 替换。
- footer.newsletter.email_label 仍有调用，不能随 footer.newsletter.* 整组删除。
- 需核对全局输入组件对 label_hidden 的最终支持方式。

### collapsible-block 依赖

| 检查项 | 当前状态 |
| --- | --- |
| 移动端标题转义 | 此前已确认所提供源码包含 escape |
| 翻译 Key 迁移 | 无需调整 |
| 空翻译 Key 判断 | 已记录修改已应用 |
| 显式 open: false | 默认值逻辑及实际行为仍待核查 |
| 展开状态、键盘访问 | JavaScript 及最终交互待检查 |

### 英文语言文件注意事项

- 订阅、社交平台及支付相关目标 Key 已存在于已提供英文文件。
- 原记录提及 footer.menu_aria_label，但已提供英文文件中的路径为 footer.menu.aria_label。
- am-menu-block.liquid 最终使用的实际 Key 必须通过源码确认，不能将文档路径差异直接视为已修复。
- footer.footer_copyright、sections.footer.payment 本阶段保持原路径，不因目标规范中的建议自动判定为已迁移。

### 旧 Key 清理表

| 旧 Key | 是否可删除 | 原因 |
| --- | --- | --- |
| footer.newsletter.* | 不可整组删除 | footer.newsletter.email_label 仍有调用，其余字段待全局核查 |
| newsletter.button_label | 待全局核查 | 可能仍被其他订阅表单使用 |

### 验证及待办

- 本节源码应用依据用户确认。
- 最终 Footer 完整文件及依赖工具检查待执行。
- 核对菜单无障碍名称的实际 Key。
- 核对 label_hidden、popup-pill、collapsible-block 的最终兼容性。
- 依赖检查完成前，不标记 Footer 已完整验证。
- 中文整理完成后统一验收订阅成功／失败、标签、社交图标、本地化选择器及移动端折叠区域。

## 006：cart-drawer

### 当前状态

- 用户确认本节已记录的源码修改均已应用。
- HTML 转义、错误占位符及最终翻译链的正确性仍需读取最终源码核查。
- 已有多语言请求路径测试结果保留。

### Key 与输出调整

| 项目 | 当前状态 |
| --- | --- |
| 原有 8 个引用 Key | 此前已核对存在 |
| cart.items.close_drawer | 已确认存在于已提供英文文件；源码已应用 |
| HTML 转义 | 用户确认已记录修改已应用；最终输出待核查 |
| 库存数量占位符 | 公共错误处理重构见 009；最终调用链待核查 |
| fetch 请求路径国际化 | 源码已应用；已有历史路径测试记录 |
| cart.items.subtotal | 保留，Cart Drawer 正在使用 |
| cart.summary.subtotal | 历史记录为已删除；当前提供英文文件中不存在，动态引用核查仍待确认 |

### 请求路径记录

- 历史实测：英文购物车更新请求使用 /cart/change.js。
- 历史实测：中文购物车更新请求使用 /zh/cart/change.js。
- 该结果仅确认当时请求路径国际化，不代表最终响应文案或完整购物车交互已通过验收。

### 旧 Key 清理注意事项

- cart.summary.subtotal 的历史删除依据为“全局搜索无直接引用”。
- 仅无直接引用不足以排除动态构造引用。
- 需补充完整全局引用核查，不能将此项记为已完成安全删除验证。

### 验证及待办

- 最终完整文件工具检查待执行。
- 核查最终 HTML 输出转义及公共错误翻译 JSON。
- 核查库存数量插值与 JavaScript 替换链。
- 中文整理完成后统一验收抽屉渲染、更新、删除、数量错误及返回文案语言。

## 007：购物车商品信息 am-cart-line-item-product

### 当前状态

用户确认 snippets/am-cart-line-item-product.liquid 的已记录源码修改已应用。

### Key 与输出调整

| 旧 Key / 原输出 | 目标 Key / 调整 | 文件 | 状态 |
| --- | --- | --- | --- |
| cart.items.remove | Key 不变；翻译结果 escape | snippets/am-cart-line-item-product.liquid | 源码已应用 |
| item.key、item.url、item.product.title、折扣名称 | 无 Key 迁移；属性及普通文本输出 escape | 同上 | 源码已应用 |
| cart.items.quantity_decrease、quantity_increase、quantity_label | 保留原引用；已确认英文文件中存在 | 同上 | 源码已应用；最终依赖待核查 |

### 兼容性

- 保留布局、条件判断、商品属性及价格输出。
- 商品内容和折扣名称不迁移为固定翻译。
- Send as a gift 属性名依赖写入方，本次不修改判断条件。

### 旧 Key 清理

本次无 Key 删除或改名。

### 验证及待办

- 历史记录包含“修改片段通过 Theme Check”的结论；实际调用依据待核实。
- 片段检查不能代表完整文件或主题通过验证。
- 最终完整文件工具检查待执行。
- am-quantity-input 的修改见 008，源码已应用，最终调用兼容性待核查。
- 中文整理完成后统一验收购物车页面及 Cart Drawer 中的商品信息、删除操作及数量标签。

## 008：全局数量输入 am-quantity-input

### 当前状态

用户确认 snippets/am-quantity-input.liquid 的已记录源码修改已应用。

### Key 与输出调整

| 旧 Key / 原输出 | 目标 Key / 调整 | 状态 |
| --- | --- | --- |
| decrease_label_key、increase_label_key、input_label_key | 无 Key 迁移；保留内部翻译解析，将 escape 移至最终 aria-label 输出位置 | 源码已应用 |
| 三个标签的输出条件 | 使用 != blank，排除空标签 | 源码已应用 |
| name、id、附加 class、数量及规则属性 | 无 Key 迁移；补齐最终属性转义 | 源码已应用 |

### 语言文件与兼容性

- 无 Key 新增、改名或删除。
- 保留现有数量规则及交互逻辑。
- 翻译解析后不提前转义，在最终属性输出位置处理。
- 调用方传入的标签 Key 仍需结合完整调用链核对。

### 验证及待办

- 源码应用依据用户确认。
- 此前提供的 JavaScript 无固定前台文案，相关检查亦见 part2 的 011。
- 最终完整文件工具检查待执行。
- 中文整理完成后统一验收商品页、购物车页面及 Cart Drawer 中的数量标签、加减按钮、手动输入和数量规则。

## 009：购物车公共错误提示与全局 Toast

### 当前状态

- 用户确认本节记录的源码修改均已应用。
- 已有英文测试记录保留。
- 最终工具复核、错误边界场景及双语验收待完成。

### 修改范围

| 文件 | 调整内容 | 状态 |
| --- | --- | --- |
| assets/am-cart-errors.js | 移除前台英文硬编码兜底，使用传入翻译；处理库存数量占位符 | 源码已应用 |
| snippets/global-toast.liquid | 国际化关闭按钮可访问名称，保留 textContent 输出 | 源码已应用 |
| sections/cart-drawer.liquid | 更新错误翻译 JSON 引用 | 源码已应用 |
| sections/main-cart-items.liquid | 更新错误翻译 JSON 引用，删除两个未使用英文兜底变量 | 源码已应用 |
| locales/en.default.json | 公共错误及关闭按钮 Key | 已确认存在于已提供英文文件 |

### Key 迁移表

| 原 Key / 文案 | 新 Key / 调整 | 引用文件 | 状态 |
| --- | --- | --- | --- |
| cart.toast.update_error | cart.errors.update_error | cart-drawer.liquid、main-cart-items.liquid | 源码已应用 |
| cart.toast.quantity_exceeds_stock | cart.errors.quantity_exceeds_stock | 同上 | 源码已应用 |
| 库存错误英文兜底 | cart.errors.quantity_exceeds_stock_fallback | 两个 Section 的翻译 JSON → am-cart-errors.js | 源码已应用 |
| Cart update failed. Please try again. | 复用传入的 update_error 翻译 | am-cart-errors.js | 源码已应用 |
| 两个未使用的英文兜底变量 | 删除无效声明，不新增 Key | main-cart-items.liquid | 源码已应用 |
| Close notification | general.accessibility.close_notification | global-toast.liquid | 源码已应用 |

### 插值与兼容性

- 新库存模板使用 {{ quantity }}。
- Liquid 通过 t: quantity: '%{quantity}' 生成 JavaScript 运行时模板。
- JavaScript 替换实际数量，支持同一占位符多次出现。
- 公共处理器不再使用前台英文硬编码兜底。
- 所有错误翻译缺失时记录日志，不显示空 Toast，并保留数量回滚。
- 保留原有英文库存正则；其他语言下的识别及数量提取仍待核查。
- Toast 消息继续使用 textContent。
- 关闭按钮翻译通过 json 传入，不使用 escape 替代 JSON 序列化。

### 旧 Key 清理表

| 旧 Key | 是否可删除 | 原因 |
| --- | --- | --- |
| cart.toast.update_error | 待全局核查 | 未完成全部直接及动态引用检查 |
| cart.toast.quantity_exceeds_stock | 待全局核查 | 同上 |

### 验证及待办

- 历史记录：曾对语言增量、翻译 JSON、Toast 标签片段及公共错误处理文件调用验证工具，未报告 Theme Check 问题。
- 历史结果仅适用于当时提交版本，最终合并文件仍待复核。
- 历史记录为“英文已验证”，但未细分覆盖场景，不扩大为全部错误场景通过。
- 同步其他语言对应 Key，保留已有译文。
- 中文整理完成后统一验收关闭按钮可访问名称、库存数量插值、数量回滚、网络错误及翻译缺失。
- 核查非英文服务端错误的识别与数量提取。
- 全局引用核查完成后再决定旧 Key 删除。

## 010：购物车主页面国际化与结构优化

### 当前状态

- 用户确认本节记录的 HTML、Liquid 及 JavaScript 修改均已应用。
- 折扣提示英文 Key 已确认存在于已提供语言文件，不再标记为待新增。
- 最终合并文件检查、依赖核查及双语页面验收待闭环。

### 修改范围

| 文件 | 内容 | 状态 |
| --- | --- | --- |
| sections/main-cart-items.liquid | URL 转义、标题关联、操作列表头可访问名称 | 源码已应用 |
| 同上 | 扩展现有 cart-translations JSON，新增折扣成功、失败字段 | 源码已应用 |
| snippets/am-cart-line-item-row.liquid | LiquidDoc、显式行号、原价 s 标签及删除按钮无障碍优化 | 源码已应用 |
| snippets/am-cart-summary.liquid | 汇总区翻译输出转义；JavaScript 读取现有翻译 JSON，移除前台英文兜底 | 源码已应用 |
| locales/en.default.json | 折扣失败、成功提示 Key | 已确认存在于已提供英文文件 |

### Key 迁移表

| 原 Key / 文案 | 新 Key / 调整 | 英文值 | 引用文件 | 状态 |
| --- | --- | --- | --- | --- |
| 操作列表头为空 | cart.items.column_actions | Actions | main-cart-items.liquid | 源码已应用 |
| Discount invalid. Please make sure the discount details are correct. | cart.errors.discount_invalid | Discount invalid. Please make sure the discount details are correct. | main-cart-items.liquid → am-cart-summary.liquid | 源码已应用 |
| Discount applied! | cart.notification.discount_applied | Discount applied! | 同上 | 源码已应用 |
| 汇总区直接输出的 cart.summary.* | Key 不变；翻译结果 escape | 保持原值 | am-cart-summary.liquid | 源码已应用 |

### 本次添加转义的 Key

- cart.summary.aria_label
- cart.summary.heading
- cart.summary.discount
- cart.summary.estimated_total
- cart.summary.taxes_included_and_shipping_at_checkout
- cart.summary.taxes_included
- cart.summary.taxes_and_shipping_at_checkout
- cart.summary.taxes_and_shipping
- cart.summary.checkout

### 翻译传递与兼容性

- 复用 main-cart-items.liquid 的 cart-translations-{{ section.id }} JSON。
- 在现有 JSON 中新增 discount_invalid、discount_applied 字段。
- Liquid 使用 t | json 传递翻译，不使用 escape 替代 JSON 序列化。
- am-cart-summary.liquid 根据当前 sectionId 读取翻译，不新增独立翻译 script。
- 折扣提示翻译缺失或解析失败时记录日志，不回退硬编码英文，不显示空 Toast。
- 新增文案无插值、复数或 HTML。
- 保留原有布局、税费条件、价格输出、折扣请求及成功判断流程。
- 子组件翻译 Key 参数保持不变，最终转义由对应组件负责。

### 旧 Key 清理

本节无旧 Key 删除或改名，其余现有 Key 保留。

### 已处理依赖

以下组件已有重构记录，本节不重复记账：

- am-cart-line-item-product
- am-quantity-input
- components-input-button-group
- collapsible-block

公共错误提示、库存错误翻译 JSON 及全局 Toast 归入 009；本节仅记录新增折扣反馈翻译。

### 验证记录

- 已按提供英文文件核对汇总 Key、cart.items.column_actions 及两个折扣提示 Key。
- 用户确认 am-cart-summary.liquid 的 HTML、JavaScript 及相关 Section 修改已应用。
- 此前缺少实际工具调用依据的“已通过 Theme Check”表述不作为验收依据。
- 最终合并文件工具检查待执行。
- 历史实测：默认语言及中文购物车的 checkout、cart/update.js 使用对应语言前缀，无重复前缀。
- 历史实测：Section 更新后可再次提交。
- 上述结果仅确认当时路径和再次提交行为，不代表折扣成功／失败提示、最终结账折扣或双语文案已完整通过。
- 请求路径正确但中文 Toast 显示英文时，需独立检查中文语言文件及翻译传递链。

### 依赖检查记录

#### components-input-button-group

- 已检查此前提供的 HTML/Liquid 和 JavaScript。
- 翻译文本及动态属性已在最终输出位置使用 escape。
- 已提供 JavaScript 无固定前台文案。
- 无需新增翻译 Key 或修改英文语言文件。
- 最终文件工具检查及页面交互验收仍待执行。

#### collapsible-block

- 已记录源码修改已应用。
- 显式 open: false 的默认值逻辑及实际行为仍待核查。
- 不因翻译修改完成而将该既有问题标记为已修复。

### 后续待办

- 同步其他语言对应 Key，保留已有译文。
- 检查 updateCartSections 是否同步替换翻译 JSON。
- 检查公共错误处理器是否兼容新增字段。
- 核查 ok 返回值未参与判断、请求失败后仍继续刷新的既有逻辑及重复提示风险。
- 核查 Spinner 恢复时机、未使用参数及事件重复绑定风险。
- 核查现有税费、运费文案是否准确反映店铺配置，不擅自改变条件或含义。
- 中文整理完成后统一验收折扣成功、失败、翻译缺失及 Section 更新后的提示。
- 同期确认最终结账中的折扣结果及语言。
- 完成最终完整文件工具检查。

### 阶段结论

购物车主页面已记录源码修改均已应用；最终工具检查、依赖核查及双语页面验收待闭环，不代表购物车或全主题已完成核查。

## part1 阶段汇总

| 项目 | 当前状态 |
| --- | --- |
| 001–010 已记录的源码修改 | 用户确认均已应用 |
| 当前已提供英文文件中的目标 Key | 已按本记录说明核对；个别实际调用路径仍待源码确认 |
| Footer 菜单无障碍 Key 路径差异 | 待最终源码核对 |
| cart.summary.subtotal 历史删除 | 已记录删除，动态引用安全性仍待核查 |
| 最终源码与英文 JSON 一致性 | 待逐块核查 |
| 最终文件工具检查 | 尚未完整闭环 |
| 历史工具及页面结果 | 保留原范围，不扩大为最终验收通过 |
| 此前未提供或未检查的依赖 | 仍待检查 |
| 显式 open: false 等既有逻辑问题 | 独立保留待办，不自动视为已修复 |
| 中文及其他语言 | 后续统一整理，保留已有译文 |
| 最终页面展示及交互验收 | 中文整理完成后统一执行 |
| 全主题直接及动态引用核查 | 未完成 |
| 进一步删除旧 Key | 暂不执行 |

### 阶段结论

part1 按“已记录源码修改均已应用，最终代码验证、语言同步及双语页面验收待闭环”记录。

不标记为全主题重构验收完成，也不据此删除尚未完成全局引用核查的旧 Key。