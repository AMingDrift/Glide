# Shopify 主题前台翻译 Key 重构规范

## 1. 项目背景与范围

本主题基于 Dawn 开发，目前存在以下问题：

- Dawn 原有 key 与自定义 key 混杂
- 同一业务分散在多个顶层分类
- 部分 section、snippet 已使用翻译，但命名不统一
- 部分前台文案仍为硬编码英文
- 复数、插值和重复文案的处理方式不一致

### 本轮范围

仅重构：

- `locales/en.default.json`
- 对应的 Liquid、JavaScript 中的前台翻译引用
- 前台硬编码界面文案

暂不重构：

- `locales/en.default.schema.json`
- Section / block 和全局设置中的编辑器翻译

本文档是目标规范，不代表相关迁移已经完成。每次修改前必须检查实际文件。

## 2. 给 AI 的执行要求

每次新会话，我会提供本文档及需要修改的文件。请按照以下要求执行：

1. 先检查文件中的翻译引用以及硬编码前台文案
2. 根据本文档确定业务分类和目标 key
3. 检查现有 `en.default.json` 是否已有语义合适的 key，优先复用
4. 同步修改源码引用与语言文件，不能只修改其中一方
5. 不修改与翻译重构无关的布局、样式、业务逻辑和设置结构
6. 不修改 setting id、block type、section 文件名及已有配置结构
7. 不把商家配置内容、商品内容当作固定界面文案迁移
8. 缺少依赖文件时，明确指出需要补充完整主题调用方式
9. 不声称已完成全主题核查，除非实际提供了完整主题并完成检查
10. 输出修改文件、key 映射、兼容性注意事项和待检查项

### 删除旧 key 的约束

仅提供一个 section 或部分文件时，不得据此删除旧 key。

旧 key 可能仍被其他 section、snippet、layout 或 JavaScript 使用。只有确认全主题不再引用（包括动态构造的引用）后才能删除。

如无法全局核查：

- 添加目标 key
- 修改当前文件的引用
- 暂时保留旧 key
- 在迁移记录中标记"待全局核查后删除"

如果没有提供当前完整的 `en.default.json`，只输出需要新增或修改的片段，不能生成声称可直接覆盖整个文件的版本。

## 3. 文案归属原则

| 文案类型 | 处理方式 |
| --- | --- |
| 前台固定界面文案 | 放入 `en.default.json` |
| 主题编辑器名称、标签、说明等 | 本轮不动，后续整理 schema 翻译 |
| 商家填写的宣传标题、正文 | 保留在 settings 或对应内容资源中 |
| 商品标题、集合描述、文章正文 | 不迁移为主题固定翻译 |
| JavaScript 中的前台提示 | 纳入本轮翻译检查 |
| aria-label、placeholder、title 等用户可感知文案 | 纳入本轮翻译检查 |

## 4. 目标顶层分类

| 分类 | 文案范围 |
| --- | --- |
| `general` | 通用操作、分页、无障碍、分享、社交、密码页、通用媒体控件 |
| `navigation` | 页头、导航菜单、导航抽屉、页脚 |
| `search` | 搜索框、搜索抽屉、搜索结果及搜索专属操作 |
| `products` | 商品、价格、库存、数量、媒体、批量订购 |
| `collections` | 集合列表、集合页面、集合专属筛选和排序 |
| `cart` | 购物车页面、抽屉、通知、汇总、错误 |
| `blogs` | 博客列表、文章、评论 |
| `contact` | 联系表单 |
| `newsletter` | 邮件订阅 |
| `customer` | 客户账户、登录、注册、地址、订单 |
| `gift_cards` | 礼品卡展示及收件人表单 |
| `localization` | 国家、地区、语言选择 |
| `onboarding` | 示例内容 |
| `sections` | 无法合理归入其他业务分类的独立 section 前台文案 |

不创建没有实际文案的空分类。

### 兼容性例外

`products.facets` 是现有 Dawn 结构，可能同时服务集合和搜索。第一阶段允许保留，待核查完整调用关系后再决定是否迁移，不强行归入 `collections`。

## 5. Key 命名规范

### 5.1 按业务语义组织

- 不按 section 或 snippet 文件名机械分类
- 商品卡片文案归入 `products`
- 博客文章文案归入 `blogs`
- 购物车抽屉文案归入 `cart`

### 5.2 使用清晰且稳定的路径

推荐"业务 → 功能 → 文案"，例如：

- `products.product.add_to_cart`
- `products.product.price.regular_price`
- `cart.general.empty`
- `search.general.placeholder`
- `general.accessibility.close`

允许根据复杂度增加层级，不强求全部三层。

### 5.3 统一命名格式

- 使用小写英文和下划线
- 不混用 camelCase、短横线和下划线
- 优先沿用现有合理的 Dawn key
- 不只为了消除 Dawn 痕迹而改名

### 5.4 合并按语义，不按英文是否相同

相同英文不一定适合共用一个 key。

例如，不同业务中的 "View all" 可以独立保留，以支持不同语言中的上下文差异。

`general` 仅收纳真正跨业务且含义一致的文案。

### 5.5 不混合叶子值与子分类

同一路径不能既保存字符串，又作为其他 key 的父级。

调整结构前，需要检查已有路径冲突。

## 6. 插值、复数与 HTML 规则

### 插值

- Liquid 翻译使用 Shopify 支持的插值方式
- 保留调用代码与翻译文案中参数名的一致性
- 完整句子整体翻译，不拼接多个英文片段
- 完整句子修改配套参数

当前重点检查：

`cart.quantity_exceeds_stock` 使用 `{{ quantity }}`。

处理前必须确认：

- 是否直接通过 Liquid 翻译
- 修改后是否需要同步调整 JavaScript

### 复数

以下形式应逐步迁移为复数对象：

- `subtitle_one` / `subtitle_other`
- `product_count_one` / `product_count_all_other`

目标路径示例：

- `search.results.subtitle.one`
- `search.results.subtitle.other`

迁移必须同步调整调用方式，并正确传入 `count`。

不得只修改语言文件。

### HTML

- 保留 HTML 的翻译键需要有 `_html` 后缀
- 不随意将普通文本改成 HTML 输出
- 调整带 HTML 的文案时，检查转义、安全性及 JavaScript 使用方式

### 输出转义

- 翻译内容输出到 `aria-label`、`placeholder`、`title`、`alt` 等 HTML 普通文本属性时，统一在 `t` 后使用 `escape`。
- HTML 元素内的普通文本按输出上下文使用 `escape`，不得无依据地进行全局替换。
- 需要渲染 HTML 的 `_html` 翻译，不对整个翻译结果使用 `escape`，否则标签会显示为文字；其中的动态参数应单独检查转义和安全性。
- 向 JavaScript 传递翻译字符串时，使用 `json` 序列化，不使用 `escape` 替代；若同时嵌入 HTML 属性，还须检查属性层的转义。
- 转义应在最终输出位置执行，不在语言文件中预先保存 HTML 实体，避免重复转义。
- 调整转义时不改变 key、文案含义、插值参数或业务逻辑。

## 7. 现有分类的迁移方向

以下为建议目标，需要结合源码确认，不是可直接执行的全局替换表。

### 7.1 通用与无障碍

| 当前路径 | 建议目标 |
| --- | --- |
| `accessibility.*` | 通用归入 `general.accessibility.*` |
| `accessibility.vendor` | `products.product.vendor_label` |
| `accessibility.unit_price_separator` | `products.product.price.unit_price_separator` |
| `accessibility.total_reviews` | `products.reviews.total_reviews` |
| `accessibility.star_reviews_info` | `products.reviews.star_reviews_info` |
| `accessibility.complementary_products` | `products.product.complementary_products` |

以下结构原则上保留：

- `general.continue_shopping`
- `general.pagination`
- `general.password_page`
- `general.social`

"Vendor"与"Vendor:"不直接合并。

### 7.2 搜索

| 当前路径 | 建议目标 |
| --- | --- |
| `general.search.search` | 核查后并入 `search.general.title` |
| `general.search.reset` | 核查后并入 `search.general.clear` |
| `templates.search.*` | 按用途并入 `search.results`、`search.drawer` 等 |
| `search.results.subtitle_one/other` | `search.results.subtitle.one/other` |
| `search.controls.result_count_one/other/zero` | `search.controls.result_count.one/other/zero` |

保留独立的 `search` 顶层分类。

### 7.3 购物车

目标分组：

| 分组 | 用途 |
| --- | --- |
| `cart.general` | 标题、空状态、查看购物车、结账等 |
| `cart.items` | 商品行、表头、数量、删除 |
| `cart.summary` | 小计、折扣、总额、税费和运费 |
| `cart.notification` | 加购成功、更新反馈 |
| `cart.errors` | 更新失败、库存不足 |
| `cart.note` | 订单备注 |
| `cart.login` | 登录提示 |

迁移方向：

| 当前路径 | 建议目标 |
| --- | --- |
| `general.cart.*` | `cart.general` 或 `cart.notification` |
| `templates.cart.cart` | `cart.general.title` |
| `sections.cart.*` | 对应的 cart 分组 |
| `cart.toast.*` | `cart.notification` |

税费、关税、运费及政策链接文案必须保留原有条件含义，不能因文字相近直接合并。

### 7.4 博客文章

| 当前路径 | 建议目标 |
| --- | --- |
| `blogs.*` | 保留为主体 |
| `article.meta.*` | `blogs.article.meta.*` |
| `article.sidebar.*` | `blogs.article.sidebar.*` |
| `sections.featured_blog.view_all` | `blogs.general.sidebar.view_all` |
| `sections.featured_blog.onboarding_title` | `onboarding.blog_title` |
| `sections.featured_blog.onboarding_content` | `onboarding.blog_excerpt` |

候选重复项：

- `blogs.article.comment_posted`
- `blogs.article.success`

检查引用和含义后再决定是否合并。

### 7.5 集合

| 当前路径 | 建议目标 |
| --- | --- |
| `collection.listing.*` | `collections.list.schema.*` |
| `collection.listing.template.*` | `collections.list.general.*` |
| `sections.collection_list.view_all` | `collections.list.view_all` |
| `sections.featured_collection.view_all` | `collections.general.view_all` |
| `sections.featured_collection.view_all_label` | `collections.general.view_all_label` |

`collections.controls` 中拆分的单复数 key，按复数规范迁移。

### 7.6 导航、页脚与订阅

| 当前路径 | 建议目标 |
| --- | --- |
| `sections.header.*` | `navigation.header.*` |
| `navigation.drawer.*` | 保留 |
| `footer.menu.aria_label` | `navigation.footer.menu_label` |
| `sections.footer.payment` | `navigation.footer.payment_methods` |
| `footer.footer.copyright` | `navigation.footer.copyright` |
| `footer.newsletter.*` | 并入 `newsletter.*` |

候选合并项：

- `footer.newsletter.submit`
- `footer.newsletter.button`

核查后统一为 `newsletter.button.label`。

### 7.7 其他

| 当前路径 | 建议目标 |
| --- | --- |
| `templates.contact.form.*` | `contact.form.*` |
| `templates.404.*` | `general.404.*` |
| `sections.gift_card.*` | `gift_cards.*` |
| `sections.quick_order_list.*` | `gift_cards.quick_order_list.*` |
| `customer.*` | 基本保留 |
| `localization.*` | 保留 |

以下登录相关 key 先检查上下文，不直接合并：

- `customer.login.title`
- `customer.login.page.title`

## 8. 已发现的待核查问题

### 保留/待迁移 key

以下 key 暂时保留并标记：

- `search.settings.results_per_page`
- `search.settings.grid_columns_desktop`
- `articles.settings.comments_header`
- `articles.settings.show_comments`

如果仅用于主题编辑器，后续迁移到 schema 翻译体系；如果实际用于前台，则保留并重新确定业务归属。

## 9. 每次迁移的操作流程

1. 读取当前翻译引用文件
2. 阅读当前模块规范
3. 查找遗漏的硬编码界面文案
4. 确定目标 key，检查路径冲突
5. 更新 JSON 和模板引用
6. 检查插值、参数、复数、HTML 输出及输出上下文对应的转义方式。
7. 保留尚未确认引用的旧 key
8. 执行可用的语法和渲染检查
9. 更新迁移记录

如果存在其他语言文件，key 变更也要同步迁移，保留已有译文，不得用英文直接覆盖。

## 10. 修改文件的输出要求

列出实际修改的文件路径。

### Key 迁移表

| 旧 key / 硬编码文案 | 新 key | 引用文件 | 状态 |
| --- | --- | --- | --- |
| | | | 写入 / 待核查 |

### 旧 key 清理表

| 旧 key | 是否可删除 | 原因 |
| --- | --- | --- |
| | 是 / 待全局核查 | 待填写 |

### 验证结果

- ✅ 路径区分
- ✅ 复数 / 插值
- ✅ 可执行的检查
- ✅ 尚未执行的核查项

## 11. 进度

- `locales/en.default.json`
  - ✅ 已完成：现有 `en.default.json` 的初步结构审计
  - ✅ 已完成：确定目标分类命名原则
  - ☐ 尚未完成：源码引用核查
  - ☐ 尚未完成：复数 key 完整梳理
  - ☐ 尚未完成：旧 key 清理

建议顺序：`cart` → `search` → `products`。

## 12. 官方参考

1. Shopify 翻译键文档
2. Shopify 语言文件、插值与复数
