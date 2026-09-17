下面这份是把我们前面讨论的 6 个月计划，拆成 12 个迭代（Iteration 1–12） 的任务列表，适合直接放到 GitHub Projects 的 Team Planning 里用。

我会用 Markdown + 复选框（- [ ]）形式，这样你可以在 GitHub issue / Project 中直接复制使用，然后按需要拆成具体 issue。

## 文档参考（建议放在项目 README / Wiki 顶部）

- 主题要求 & 审核标准总览：[Theme store requirements](https://shopify.dev/docs/storefronts/themes/store/requirements)
- 产品页模板说明：[Product template overview](https://shopify.dev/docs/storefronts/themes/architecture/templates/product/overview)
- 变体选择实现建议：[Support product variants](https://shopify.dev/docs/storefronts/themes/product-merchandising/variants)
- 产品媒体（多图、视频、3D）支持：[Support product media](https://shopify.dev/docs/storefronts/themes/product-merchandising/media/support-media)
- JSON 模板 & Alternate templates：[Alternate templates](https://shopify.dev/docs/storefronts/themes/architecture/templates/alternate-templates)
- Section/Block 架构最佳实践：[Sections best practices](https://shopify.dev/docs/storefronts/themes/architecture/sections/best-practices)
- 官方测试清单（用于最后几轮迭代验收）：[Testing your theme for the Shopify Theme Store](https://shopify.dev/docs/storefronts/themes/store/test-theme/checklist)

# 6 个月主题开发计划（拆成 12 次迭代）

## 说明

- 每个 Iteration 约 2 周
- ✅ 标记为「本阶段核心目标」，建议一定要完成
- ⭐ 标记为「可以挪到后面但最好早点做」
- 🕒 标记为「可以视时间转入 Backlog」

## Iteration 1（M1 上半月）

**主题：** main-product-v2 基础架构 + 首页单品展示骨架

**目标**

- 有一个结构清晰的 sections/main-product-v2.liquid（仅基础展示）
- 完成灵感调研和信息架构设计
- 产品页能用 main-product-v2 做出「可浏览」的 PDP

**任务列表**

- ✅ 调研 & 信息架构
  - [ ] 收集 3–4 个高质量产品页的参考（Apple、Tesla、1–2 个 DTC 品牌）
  - [ ] 总结一份「产品右侧信息区」信息架构（Vendor / Title / Slogan / Price / 变体 / 按钮 / Tabs / 卖点等）
  - [ ] 决定 main-product-v2 中需要的 block 类型与默认顺序
  - [ ] 写一份简单设计说明（可以放在 /docs/main-product-v2.md）
- ✅ main-product-v2：Schema & 布局骨架
  - [ ] 创建 sections/main-product-v2.liquid 文件
  - [ ] 定义 section settings（例如 enable_sticky_sidebar）
  - [ ] 定义 blocks：
    - [ ] vendor
    - [ ] title
    - [ ] price
    - [ ] stock_status
    - [ ] variant_picker
    - [ ] quantity_selector
    - [ ] buy_buttons
    - [ ] description
    - [ ] collapsible_tab
    - [ ] text_with_icon
    - [ ] social_share
    - [ ] spacer
    - [ ] @app block（满足 Theme store requirements 对 app blocks 的要求）
  - [ ] 实现 HTML 布局骨架：
    - [ ] `<section.main-product-v2>` + `__inner` 容器
    - [ ] 左侧 `.main-product-v2__media`（暂时只显示 featured_media）
    - [ ] 右侧 `.main-product-v2__details`（支持 sticky class）
- ✅ 挂载到 product 模板
  - [ ] 创建/更新 templates/product.json，引用 main-product-v2 作为主 section
  - [ ] 在 Theme Editor 中验证 main-product-v2 section 可以选中、添加 blocks
- ⭐ 基础样式
  - [ ] 框架级 CSS：grid 布局、左右比例、Desktop sticky 行为
  - [ ] 为 vendor/title/price/description/spacer/text_with_icon 设置基础样式（保持与现有 \*-v2 风格统一）

## Iteration 2（M1 下半月）

**主题：** main-product-v2 产品表单（Add to cart） & 右侧信息区完善

**目标**

- 产品页可以真正完成：选择变体 + 数量 + 加入购物车
- 右侧信息有基础的 tabs、卖点条、社交分享、库存状态

**任务列表**

- ✅ Product form & Buy buttons
  - [ ] 在 buy_buttons block 中实现 `{% form 'product', product %}`
  - [ ] 添加 `name="id"` 的 hidden input（先用 selected_or_first_available_variant.id）
  - [ ] 添加 Add to cart 按钮（使用 t 翻译 key）
  - [ ] 添加 `{{ form | payment_button }}`（动态结账按钮）
- ✅ Variant picker & Quantity selector
  - [ ] variant_picker block：
    - [ ] 基于 product.options_with_values 输出 radio 组
    - [ ] 为每个选项配置 `<label>`，支持键盘操作
  - [ ] quantity_selector block：
    - [ ] `<input type="number" name="quantity" min="1">` 和 `<label>` 绑定
  - [ ] 手动测试：不同变体 + 数量能正确加进购物车（哪怕暂时不联动价格/图片）
- ✅ 信息扩展 blocks
  - [ ] collapsible_tab block（基于 `<details><summary>` 实现）
  - [ ] text_with_icon：
    - [ ] 支持至少 2–3 种 icon type（如 shipping / returns / warranty）
    - [ ] 能插入多个 block，作为卖点列表
  - [ ] social_share：输出几条分享链接（Facebook/Twitter 等），文案支持 i18n
  - [ ] inventory_status：根据 current_variant.available 输出 In stock / Out of stock
- ✅ 基础 i18n & 可访问性
  - [ ] 所有新增文案使用 | t + 在 locales/en.default.json 补 key
  - [ ] 确认所有表单控件有 label 或 aria-label
  - [ ] Theme Check 跑一遍，解决 product 页相关错误
- 🕒 TODO 标记进 backlog（本迭代只记录，不实现）：
  - [ ] 变体切换时同步更新价格/库存/图片/URL
  - [ ] 更丰富的 text_with_icon 预设风格（例如大图标版本/横排版本）

## Iteration 3（M2 上半月）

**主题：** featured-product-v2 + product-recommendations-v2

**目标**

- 首页/其他页面可以用 featured-product-v2 展示单个主推产品
- 产品页底部有 product-recommendations-v2 区块（简单版）

**任务列表**

- ✅ featured-product-v2 section
  - [ ] 创建 sections/featured-product-v2.liquid
  - [ ] Schema：
    - [ ] settings.product（类型 product）
    - [ ] 布局设置：Enable sticky columns
    - [ ] Media设置：Media size + Enable image zoom + Enable video looping
  - [ ] 模板：
    - [ ] 展示：产品图、标题、价格、简短描述
    - [ ] 按钮：先只做「View product」跳转到产品页（Add to cart 留到后面）
  - [ ] 复用 main-product 的 snippets（未来）：
    - [ ] 预留结构，以后用 product-price-v2 等 snippet 统一风格
- ✅ product-recommendations-v2 section
  - [ ] 使用 Shopify 推荐源（recommendations endpoint 或 product_recommendations object）
  - [ ] 渲染推荐产品列表（使用现有 product-card）
  - [ ] 调整 product.json，在 main-product-v2 下方加入 product-recommendations-v2
- ⭐ 首页组合验证
  - [ ] 在首页添加 featured-product-v2 和已有 featured-collection-v2/collection-list-v2 一起测试视觉节奏
  - [ ] 设计合理的 presets（例如首页包含 banner/featured-product/collections 等）
- 🕒 Backlog：
  - [ ] 在 featured-product-v2 中支持「轻量 Add to cart」
  - [ ] 不同布局 presets（简约/大图/卡片式）

## Iteration 4（M2 下半月）

**主题：** 主集合页 am-main-collection + List collections

**目标**

- 集合页（collection.json）有主 section：am-main-collection
- 能进行基本的排序、分页、简单过滤
- 有 list-collections 页面展示集合列表

**任务列表**

- ✅ am-main-collection section
  - [ ] 创建 sections/am-main-collection.liquid
  - [ ] 显示：
    - [ ] 集合标题与描述
    - [ ] 产品网格（复用 product-card）
    - [ ] 分页（下一页/上一页或数字页码）
  - [ ] 排序：
    - [ ] 基于 collection.sort_options 渲染 sort_by 下拉
    - [ ] 应用排序后刷新页面（通过 query string）
- ✅ 基础过滤
  - [ ] 利用 collection.filters 渲染一组简单 filter（checkbox 或 select）
  - [ ] 提交表单后刷新页面，保留过滤条件（同样通过 query string 机制）
- ✅ list-collections-v2 section
  - [ ] 创建 sections/list-collections-v2.liquid
  - [ ] 展示所有集合或选定集合列表
  - [ ] 每个集合卡片显示标题/图片/商品数
- ⭐ 模板集成
  - [ ] 创建或更新 templates/collection.json 使用 am-main-collection
  - [ ] 创建/更新 templates/list-collections.json 使用 list-collections-v2
- 🕒 Backlog：
  - [ ] AJAX filter / infinite scroll
  - [ ] 高阶 filter UI（标签/颜色 swatches/价格区间滑块）

## Iteration 4.5（M2.5）

**主题：** am-main-collection 过滤功能增强 & 样式优化

**目标**

- 将集合页的筛选功能组件化，创建自定义组件处理各种筛选元素
- 优化 am-main-collection 和 list-collections-v2 的整体样式
- 实现更直观的筛选界面，包括选择框、复选框、价格区间滑块、颜色Swatches和标签

**任务列表**

- ✅ 筛选功能组件化
  - [ ] 创建 snippets/filter-components/select-filter.liquid 组件处理选择框筛选
  - [ ] 创建 snippets/filter-components/checkbox-filter.liquid 组件处理复选框筛选
  - [ ] 创建 snippets/filter-components/range-filter.liquid 组件处理价格区间滑块
  - [ ] 创建 snippets/filter-components/swatch-filter.liquid 组件处理颜色Swatches筛选
  - [ ] 创建 snippets/filter-components/tag-filter.liquid 组件处理标签筛选
  - [ ] 将这些组件集成到 am-main-collection 中，替代原有的基础过滤功能

- ⭐ 样式优化
  - [ ] 优化 am-main-collection 的产品网格布局和响应式断点
  - [ ] 优化分页样式的UI设计，使其更加现代化和易用
  - [ ] 优化 list-collections-v2 的展示效果，统一视觉风格
  - [ ] 确保所有筛选组件在各个设备上的显示一致性

- ⭐ 用户体验改进
  - [ ] 实现筛选条件的视觉反馈（高亮选中的筛选项）
  - [ ] 优化筛选加载性能，避免页面刷新
  - [ ] 使筛选面板在移动设备上更易操作

- 🕒 Backlog：
  - [ ] 实现筛选条件的保存和恢复功能
  - [ ] 添加筛选重置按钮
  - [ ] 实现筛选结果的动画过渡效果

## Iteration 5（M3 上半月）

**主题：** 购物车主页面 main-cart-v2

**目标**

- 有完整的购物车页面（cart.json + main-cart-v2），支持修改数量、删除商品
- 空购物车状态体验合理

**任务列表**

- ✅ main-cart-v2 section
  - [ ] 创建 sections/main-cart-v2.liquid
  - [ ] 渲染每条购物车明细：
    - [ ] 产品名、变体信息、价格、数量、移除按钮
  - [ ] 显示小计（subtotal）
  - [ ] 提供更新数量/删除商品表单逻辑（标准 Shopify cart form 模式）
- ✅ 模板
  - [ ] 创建/更新 templates/cart.json 引用 main-cart-v2
  - [ ] 在 header/cart 图标点击时，正确进入 cart 页面
- ✅ 空状态 & 提示
  - [ ] 空购物车提示文本（t 文案）
  - [ ] 提供一个 CTA（返回首页/继续购物）
- 🕒 Backlog：
  - [ ] 运费/税费提示更精细的逻辑
  - [ ] 满减/进度条提示（如"再买 X 元免运费"）

## Iteration 6（M3 下半月）

**主题：** （可选）Cart Drawer / Mini Cart + Cart UX 微调

**目标**

- （可选）实现一个 am-cart-drawer，支持基础 Add to cart 后抽屉弹出
- 优化 am-main-cart 的样式与响应式体验

**任务列表**

- ⭐ cart-drawer-v2（如有时间）
  - [x] 创建 sections/am-cart-drawer.liquid 或 app-embed
  - [x] 设计简洁的抽屉布局（商品列表、小计、按钮）
  - [x] 使用 JS 监听 add-to-cart 事件，打开/关闭 drawer（可先走简单方案）
  - [x] 重构cart-drawer
    - [x] 尝试drawer是否能抽离成一个公共snippet，并用web components
    - [x] overlay层也要单独抽离成snippet，供modal和drawer共同使用
    - [x] 把拦截弹出cart-drawer的逻辑抽离成web component
  - [x] 显示折扣码
  - [ ] 优化样式
  - [x] 移动端
    - [x] 改为从下往上弹出，上方留一点空白
  - [x] Bug:
    - [x] 点击Add to cart时会检测当前的variant和已经在购物车中的数量，如果存货不足则提示用户数量不足
    - [x] 在当前的cart-drawer中增加variant的数量，如果存货不足则提示用户数量不足
    - [x] 从cart中点击对应variant进入时，图片也会显示对应图片，如点击的绿色T恤，图片也会显示绿色T恤
    - [x] 点击Add to cart时，会触发两次openDrawer
- ✅ main-cart-v2 UX 微调
  - [x] 更好的移动端布局（单列堆叠）
  - [x] 错误提示/表单反馈（例如数量无效时的提示）
- 🕒 Backlog：
  - [ ] 完全 AJAX cart 更新
  - [ ] 与折扣/优惠券/礼品卡的 UI 结合

## Iteration 7（M4 上半月）

**主题：** Header/Footer v2 + Newsletter

**目标**

- Header & Footer 成为成熟组件（导航/搜索/社交/本地化）
- 有 Newsletter section（可用于首页或 footer）

**任务列表**

- 🟡 Header v2 规划

### 第一优先级：必须做 (v1 核心功能)

- [x] 创建主 header section：`sections/am-header.liquid`
  - [x] 支持宽度设置（`am-page-width` / `am-full-width`）
  - [x] 支持 color scheme 设置（`section-color-scheme`）

- [x] Logo & 品牌区域
  - [x] schema: `image_picker` + 文本 fallback（`shop.name`）
  - [x] snippet: `snippets/am-header-logo.liquid`
    - [x] 点击跳转到首页
    - [x] 控制最大宽度/高度

- [x] 主导航（桌面）
  - [x] schema: 选择主菜单 `main_menu`
  - [x] snippet: `snippets/am-header-nav-desktop.liquid`
    - [x] 渲染一级菜单为水平导航
    - [x] 有子菜单时展示二级 dropdown（简单列表）

- [ ] 移动端导航 Drawer
  - [x] 汉堡菜单图标（右侧）
  - [ ] snippet: `snippets/am-header-nav-mobile.liquid`
    - [x] Drawer 结构（overlay）
    - [x] PC端显示
      - [x] 也可以显示侧边Drawer，但不占用整宽
      - [x] header下方区域要有overlay，但header中内容仍然可以点击（）
      - [x] Bug: 点击drawer再点击 cart-drawer以后，点击header区域不能触发overlay关闭
      - [x] Bug: 打开header drawer时如果announcement-bar是page width，padding部分还有overlay的颜色变化
    - [ ] 实现 accordion 模式，保证所有用户都有一个稳定的移动导航；
    - [ ] 包含 logo、小型搜索入口（可选）、主菜单（支持二级折叠）

- [x] 搜索入口（图标）
  - [x] 右侧搜索图标
  - [x] 初版行为：点击跳转到 `routes.search_url`

- [x] 购物车入口图标
  - [x] 右侧购物车图标
  - [x] 点击跳转到 `routes.cart_url`（数量 badge 可选实现）

- [x] 账户入口（可选但推荐）
  - [x] 右侧账户图标
  - [x] 未登录 → `routes.account_login_url`，已登录 → `routes.account_url`（可后续细化）

- [x] 与 Announcement-bar-v2 的基础协同
  - [x] 确保组合时高度与堆叠关系正确
    - [x] bug: announcement-bar-v2和am-header中的popup-pill以及菜单panel能否迁移到body中，否则会被覆盖
    - [x] bug: 修复因popup-pill的panel迁移到body中导致国家语言选择器以及collection-list-filter中input,button等元素修改后不触发问题
  - [x] 不做 sticky，只确认布局与交互无冲突

### 第二优先级：建议优先做 (v1.1 / v2 重要增强)

- [x] Sticky header 行为
  - [x] 支持 `none` / `header_only` / `header_and_announcement`
  - [x] 处理滚动时高度与 z-index --> 使用了am-sticky-stack.js处理

- [x] 搜索浮层 / Predictive search
  - [x] snippet: `snippets/am-header-search.liquid`
  - [x] 图标 → 打开搜索 overlay（包含 form 和结果列表）

- [ ] 更高级的导航（Mega menu）
  - [ ] 针对部分菜单项配置多列内容 / image
  - [ ] 简单 Mega menu 结构与样式

- [ ] 在移动 Drawer 中加入 Localization & Social
  - [x] country/region + language selector（复用 footer localization snippets）
  - [ ] `am-social-icons`（links 模式）
  - [ ] 文案里加一句「适合大型类目站点」。
  - [ ] 再实现 drilldown 模式，加上 schema 开关；

### 第三优先级：可选后续做 (细分 / 高级需求)

- [ ] Header 透明/叠加 hero 模式
  - [ ] 首页顶部 hero 区上方透明 header
  - [ ] 滚动后恢复有底色样式

- [ ] 不同页面的 Header variant
  - [ ] Product/Collection/Blog 等各自可选不同 header 风格

- [ ] 更丰富的图标状态
  - [ ] 购物车空/非空样式
  - [ ] 账户登录状态区分

- [ ] 进一步组件化并复用到其它 section
  - [ ] `am-header-icon-list`, `am-header-utility-bar` 等小组件
- ✅ Footer v2
  - [ ] 创建 footer-v2 section（或重构现有 footer）：
    - [x] 1. <768px：列表 2. 768px–1023px：固定 2 列 grid 3. ≥1024px：用 schema 设置的列数
    - [x] menu
    - [x] text with image
    - [x] newsletter
    - [ ] 联系方式(暂时不需要，利用text with image block填写内容)
    - [x] Social icons（把原来 announcement-bar 里删除的 social 功能，并入 footer）
    - [x] Secondary/footer bar：
      - [x] 左边是 locale / currency selector
      - [x] 中或右边是 social icons 或简短链接（Terms / Privacy）
    - [ ] Subfooter：
      - [x] 版权
      - [ ] 其它法务信息
      - [x] payment icons
- [x] Header & Footer 的color scheme设计
- [x] Page width & Full width 重构设计
- [ ] Bug
  - [x] collapsible-block当heading为空时,不想再显示可以折叠的按钮，直接显示cb_content就行，不管传入计算得到的cb_open如何
- 🕒 Backlog：
  - [ ] am-social-icons.liquid 完善图标和样式
  - [x] am-social-icons.liquid 迁移到全局 footer secondary bar
  - [ ] Mega menu / 更复杂导航布局
  - [ ] Footer 中的多列布局预设（极简/多列/紧凑等）

## Iteration 8（M4 下半月）

**主题：** Blog / Article / Page / Search 模板

**目标**

- Blog 列表 & 文章详情模板
- 普通页面模板（用于 About/FAQ 等）
- 搜索结果页模板

**任务列表**

- ✅ Search
  - [x] Search drawer
    - [x] 复用am-drawer，基本结构有搜索框，中间内容区，footer View all results button
    - [x] 输入搜索的关键字，触发搜索suggest相关结果
  - [x] Search Page
    - [x] 复用am-main-collection页面部分内容复用
      - [x] controls filter部分搜索过滤内容
      - [x] bug: 点击popup-pill的panel，当announcement-bar自动滚动时，popup-pill就自动隐藏(对所有 scroll 事件一视同仁，不管是页面滚动，还是某个内部滚动容器滚动)
      - [x] bug: am-main-collection page页中，勾选了一个filter触发局部刷新后，残留了一个popup-pill**popup panel，导致同一个位置有两个popup-pill**popup panel
      - [x] bug: Sort by 下拉菜单点击了选项后没有触发事件，怀疑是和之前collection-list-filter不触发事件相同的原因
      - [x] bug: search page中点击Clear all filters不生效
      - [x] bug: search page和collection page点任意一个filter后，地址栏和tag都会出现price参数
      - [x] bug: 点击suggestion中的"snowboard"和直接点击"snowboard"，结果不同，分页数量不同，product tab后的总数也不同
    - [x] Main search section: Products tab 为主，Blog posts / Pages 通过并行 section 请求填充。
          分页统一由 theme setting settings.pagination_results_per_page 控制。
    - [x] 重构popup-pill组件，添加elevate_to_body，keep_open_on_scroll，anchor_selector参数，更通用可以支持提升是否提升到body，滚动时是否保持open，是否锚定具体元素位置
    - [x] 抽离通用 Web Component am-search-form-base 和 am-search-view-all-button，统一封装预测搜索弹层逻辑到 am-main-search-predictive，并在 am-main-search 与 am-search-drawer 中复用以精简和对齐两侧实现。
    - [x] 对于Blog posts和Pages tab的布局样式优化
    - [x] 重构 Main search section：统一为单一 am-main-search section，通过 type 参数并行请求同一 section，使用 snippets（am-main-search-articles-panel / am-main-search-pages-panel）渲染 Blog posts / Pages tab，并为 Products / Articles / Pages 提供各自独立的分页和（articles）image ratio 配置。

### Blog 模板开发规划

#### 1. 整体信息架构

- [x] **确定整体布局**：主内容区（文章列表）+ 可选侧栏（标签、推荐文章等）。
- [x] **对齐现有布局模式**：与 `am-main-collection` / `am-main-search` 保持一致（Header → Controls 区 → List 区 → Pagination）。

#### 2. Blog 主 Section (例如 `am-main-blog`)

- [x] **复用结构**：复用 `am-main-collection` 的列表容器、空状态、分页区域。
- [x] **分页控制**：支持 `settings.pagination_results_per_page` 统一控制每页数量。
- [x] **文章卡片复用**：
  - [x] 在 Blog 列表中使用 `am-article-card`（与 `am-main-search-articles` 保持视觉与结构一致）。
  - [x] **兼容性检查**：确认 `am-article-card` 能兼容 blog 模板上下文（`article` 对象、链接、meta 信息等）。
- [x] **交互体验**：浏览器回退/前进时，分页状态和滚动位置需对齐 Collection/Search 的行为。
  - [x] Products tab 和 Collection 一样使用整页分页，回退/前进由浏览器原生处理
  - [x] Articles / Pages tab 使用局部刷新分页，不修改 history，行为与当前主流 Search 实现（包括 Vigor）一致，且翻页后自动滚动回 tabs 区域。
- [ ] 抽离滚动辅助方法到全局 theme-utils.js
  - 封装 scrollToElement(targetEl, options) 工具，支持：
    - offsetSelector（如 .am-header[data-section-type="am-header"]，用于计算顶部固定头部高度）
    - extraMargin（额外留白像素）
    - behavior（'smooth' / 'auto'）
  - 在 am-main-search 中改用全局 themeUtils.scrollToElement(tabsEl, { offsetSelector: '.am-header[data-section-type="am-header"]', extraMargin: 16, behavior: 'smooth' })
  - 后续 Collection/Search/Blog 等需要「滚动到某个组件」的场景统一复用该工具。

#### 3. Blog Tags Pill 导航

- [x] **导航形式**：使用「All / tag1 / tag2...」的单选 Tag 导航，避免复杂 filter controls。
- [x] **链接实现**：每个 Tag pill 使用 `<button type="button">` 或 `<a>` 包一层按钮结构，外观保持为 button pill。
- [x] **URL 设计**：使用 Shopify 默认 `/blogs/{blog.handle}/tagged/{tag-handle}`，通过 `current_tags` 判断当前选中 Tag。
- [x] **视觉与行为对齐**：
  - [x] 参照 `am-main-search` tabs，复用全局样式类 `.button--pill-toggle--invert`。
  - [x] Tags 容器样式对齐 `.am-main-search__tabs`（inline-flex, gap, wrap 等），设置 `.am-main-blog__tags` 结构。
  - [x] 单个 Tag pill 类名类似 `.am-main-blog__tag.button--pill-toggle--invert`。
- [x] **无障碍状态**：使用 `aria-pressed="true"` 表示当前选中的 Tag，`aria-pressed="false"` 表示未选中（对齐 `am-main-search` tab 的无 `.is-active` 方案）。

#### 4. Blog 与 Search 的联动

- [x] **样式统一**：Search 里的 Blog posts tab 样式与 Blog 列表统一（都用 `am-article-card`）。
- [x] **跳转逻辑**：点击 Search 结果中的 Blog post 能正确进入 Article 模板，并保持必要参数。

#### 5. SEO 与可访问性

- [x] **标题层级规范**：页面 H1、卡片 title 用 H2/H3。
- [x] **语义标签**：列表使用 `<article>`、`<time>` 等语义标签。
- [x] **分页无障碍**：分页的 `aria-current="page"` 与 Collection/Search 的实现一致。

#### 6. 附加 Section (可选)

- [ ] Featured article 区块。
- [ ] Tags cloud / 分类导航 section。
- [ ] Latest posts / Related posts section (可供首页等复用)。

### Article 模板开发规划 (am-main-article + RTE 规范)

#### 1. Article 主体结构 (sections/am-main-article.liquid)

- [x] **创建 Section**
  - [x] 创建 `sections/am-main-article.liquid`
  - [x] 在 `templates/article.json` 中使用该 section 作为主内容（或等价配置）
- [x] **标题与 meta**
  - [x] 在主区域顶部渲染 `<h1>` 文章标题 (`article.title`)
  - [x] 渲染 meta 行（作者 + 日期）：
    - [x] 作者（可选）：`article.author`（有则显示）
    - [x] 日期：使用 `<time datetime="YYYY-MM-DD">` 包裹 `article.published_at`
- [x] **标题对齐控制**
  - [x] `heading_alignment` (`text_alignment setting`: left / center / right)
  - [x] 使用 `u-text-left/center/right` 控制标题文字对齐
  - [x] 使用 `u-flex-justify-*` 控制 meta 行（作者 + 日期）在横向上的对齐
- [x] **meta 开关**
  - [x] `show_author` (checkbox, 默认 true)
  - [x] `show_date` (checkbox, 默认 true)
  - [x] 分隔符：仅在作者和日期都显示时才渲染

- [x] **Featured image**
  - [x] 若 `article.image` 存在，在标题/meta 下方渲染一张大图（用 `am-ratio-image`）
  - [x] 图片容器圆角/宽度与布局协调
  - [x] ratio 通过 setting 控制：`image_ratio` (natural / square / standard / landscape / portrait / wide)

- [x] **正文区域**
  - [x] 使用 `<article>` 包裹正文内容块，并加 `itemprop="articleBody"`
  - [x] 正文输出 `{{ article.content }}`，允许富文本
  - [x] 正文容器 class: `am-main-article__content`
  - [x] 正文容器挂载 `.rte-article-body`
  - [x] 正文容器挂载 `u-text-block u-text-left`

#### 2. Sidebar 结构与 layout

- [x] **版式布局**
  - [x] 使用 grid 实现「主内容 + Sidebar」布局（主列 3fr + 侧栏 1fr）
  - [x] 无 sidebar 时改为单列 (`am-main-article__inner--no-sidebar`)
  - [x] 使用 `am-sticky-columns` 实现桌面端 sidebar 粘性 / 移动端堆叠
  - [x] sidebar 开关：`show_sidebar` (默认 true)
- [x] **Sidebar blocks 架构**
  - [x] 在 schema 中定义 blocks:
    - [x] `table_of_contents`
    - [x] `promotion_banner`
    - [x] `article_tags`
    - [x] `social_sharing`
  - [x] 在模板中遍历 `section.blocks`，按顺序渲染到 sidebar

#### 3. Table of contents (目录 block)

- [x] **Schema**
  - [x] `table_of_contents` block 类型
  - [x] block 设置：
    - [x] `toc_heading`
    - [x] `include_h3` (Include H3 headings, 默认 true)
- [x] **DOM 结构与 snippet**
  - [x] 新建 `snippets/am-article-toc.liquid`
  - [x] `<am-article-toc data-include-h3="{{ block.settings.include_h3 | json }}">`
  - [x] 内部 `<nav>` + `<ul class="am-main-article__toc-list">` data-am-article-toc
  - [x] 在 `am-main-article` 中用 `{% render 'am-article-toc', block: block %}` 引用
- [x] **JS 逻辑 (Web Component)**
  - [x] 自定义元素 `<am-article-toc>`:
    - [x] 根据 `data-include-h3` 决定选择 h2 或 h2, h3
    - [x] 为 heading 生成唯一 id (slug + 去重)
    - [x] 构造 ToC 列表项 `<li><a>`, H2/H3 分别加 `--level-2/3` class
  - [x] 点击行为：
    - [x] 阻止默认跳转
    - [x] 平滑滚动到目标 heading (减去 sticky header + 额外 margin)
  - [x] Theme Editor 集成：
    - [x] `shopify:section:load` / `shopify:section:select` 时重建 ToC
  - [x] Scroll spy (当前章节高亮):
    - [x] 记录 headings + links 列表
    - [x] 监听 scroll，根据视窗顶部附近的 heading 计算当前索引
    - [x] 找到对应链接：
      - [x] 给其加上 `u-link-nav--active`
      - [x] 给其加上 `am-main-article__toc-link--active`
- [x] **样式**
  - [x] ToC 列表缩进 (H3 使用 padding-left 缩进)
  - [x] ToC block 卡片风: `am-main-article__sidebar-block--table-of-contents`
  - [x] hover / focus / active: ToC 链接 opacity 提升 + `u-link-nav` 下划线动效

#### 4. Promotion banner (营销位 / Sidebar)

- [x] **原始 Schema (block 级)**
  - [x] `promotion_banner` block:
    - [x] `show_promotion`
    - [x] `promotion_image`
    - [x] `promotion_caption`
    - [x] `promotion_heading`
    - [x] `promotion_text`
    - [x] `promotion_link_url` / `promotion_link_label`
- [x] **扩展 Schema: overlay + 对齐**
  - [x] 新增遮罩透明度：
    - [x] `promotion_overlay_opacity` (range, 0-100, step 5, default 30)
  - [x] 新增位置控制 (与首页 image banner 类似)：
    - [x] `promotion_horizontal_alignment` (select: left / center / right, default center)
    - [x] `promotion_vertical_alignment` (select: top / center / bottom, default center)
- [x] **模板改造：改为使用 am-image-banner 渲染**
  - [x] 删除旧的 `.am-main-article__promo` 结构和内联样式
  - [x] 在 `{% when 'promotion_banner' %}` 中调用 `am-image-banner` snippet，传入图片、overlay_opacity、content_alignment、horizontal、vertical、content_gap 等参数
- [x] **间距紧凑 & vertical alignment 明显**
  - [x] 在 `am-image-banner` 中将 caption/heading/text/button 间距统一由 gap 控制
  - [x] 为 snippet 新增 `content_gap` 参数 (px)，在 `<section>` style 中输出 `--am-image-banner-gap`
  - [x] sidebar promotion 调用时传 `content_gap: 2`，提升小卡片「紧凑感」和 vertical 对齐效果

#### 5. Article tags (当前文章 tags)

- [x] **Schema**
  - [x] `article_tags` block, 含 `tags_heading`
- [x] **模板**
  - [x] `article.tags` 非空时渲染 tags 列表
  - [x] 链接：`{{ blog.url }}/tagged/{{ tag | handle }}`
  - [x] 样式：`.button--pill-toggle--invert` 等 pill 风格

#### 6. Social sharing (复用 am-social-icons)

- [x] **Schema**
  - [x] `social_sharing` block:
    - [x] `show_label`
    - [x] `label_text`
- [x] **模板**
  - [x] Sidebar 渲染可选标题 + 分享按钮
  - [x] `{% render 'am-social-icons', url: article.url, title: article.title %}`

#### 7. Comments 区块 (Leave a comment)

- [x] **Schema**
  - [x] `show_comments` (checkbox, 默认 true)
  - [x] `comments_per_page` (range: 3-10, 默认 5)
- [x] **模板 (主内容区域底部)**
  - [x] 抽成 snippet: `snippets/am-article-comments.liquid`
  - [x] 外层容器：`<section class="am-article-comments">...`
  - [x] 标题：`am-article-comments__heading`
  - [x] **评论列表**:
    - [x] `article.comments_count > 0` 时渲染 `<ol class="am-article-comments__list">`
    - [x] 每条评论显示 author + date + content (content 复用 `.rte-article-body` 风格)
    - [x] 使用 paginate `article.comments` by `comments_per_page` 支持分页
    - [x] 分页导航：`{% render 'am-pagination', paginate: paginate, anchor_id: ... %}`
  - [x] **评论表单**:
    - [x] 仅在 `blog.comments_enabled?` 且 `show_comments` 为 true 时渲染
    - [x] 使用 `{% form 'new_comment', article %}`
    - [x] 字段：
      - [x] name (`components-input`)
      - [x] email (`components-input`, type="email")
      - [x] body (textarea, 复用 `components-input__field` 样式)
    - [x] 字段错误提示：
      - [x] 根据 `form.errors` for name/email 传入 `error_text`
    - [x] 成功提示：
      - [x] `form.posted_successfully?` 时渲染 `am-flash-success`
  - [x] **评论区域布局**
    - [x] PC (≥1024px): name / email 同行两列, textarea 独占一行
    - [x] textarea 只允许垂直 resize, 不允许横向位置
  - [x] **评论分页体验**
    - [x] 加入分页 (每页评论数可配置)
    - [x] 点击分页跳转后通过锚点滚动至评论顶部
    - [ ] TODO: 锚点滚动位置考虑 sticky header 高度，避免标题被遮挡 (后续优化)

#### 8. 成功提示 / Flash message (全局可复用)

- [x] **全局变量**
  - [x] 全局变量 (`base-v2.css`)
    - [x] `--color-success-rgb`
    - [x] `--color-success-bg-rgb`
    - [x] `--radius-flash-message`
  - [x] 全局类 (`base-v2.css`)
    - [x] `.flash-message`
    - [x] `.flash-message--success`
- [x] **成功提示 snippet**
  - [x] 新建 `snippets/am-flash-success.liquid`:
    - [x] 参数：`text_t` / text
    - [x] HTML: `<div class="am-flash-success flash-message flash-message--success" role="status">...`
  - [x] 样式：`.am-flash-success` 及子元素
- [x] **在 am-main-article 中使用**
  - [x] 评论成功时：`{% render 'am-flash-success', text_t: 'blogs.article.comment_posted' %}`

#### 9. SEO 细节 (Article 页)

- [x] **语义化进一步优化**
  - [x] 最外层使用 `<article itemscope itemtype="https://schema.org/Article">` 包裹
  - [x] 内层 `<article>` 标记 `itemprop="articleBody"`
- [x] **结构化数据**
  - [x] 在 section 中输出 Article JSON-LD (schema.org)
    - [x] headline
    - [x] description (优先 article.excerpt)
    - [x] image
    - [x] datePublished / dateModified
    - [x] author
    - [x] publisher
- [x] **内文 heading 层级**
  - [x] 模板自身只输出一个 `<h1>`
  - [x] 内文 H2/H3 来自 RTE 内容 + `.rte-article-body` 样式
- [ ] **面包屑 / Breadcrumb** (可选，后续再做)
  - [ ] Schema: 面包屑显示开关 / 文案
  - [ ] 逻辑：Home > Blog > Article
  - [ ] 渲染：可选 JSON-LD

#### 10. Typography & RTE 统一规范 (assets/base-v2.css)

- [x] **字体 & 工具类**
  - [x] 标题/正文变量 + `.heading--*` / `.text--*`
  - [x] `.u-text-block`, `.u-text-left/center/right`, `.u-flex-justify-*`
  - [x] `.u-block-stack` / `.u-block-stack--small`
- [x] **导航链接工具类**
  - [x] `.u-link-nav`
  - [x] `.u-link-nav--active`
- [x] **RTE 正文排版 (`.rte-article-body`)**
  - [x] 标题 / 段落 / 列表 / 图片 / 链接 / 表格 / hr / blockquote / code / strong/em 统一规范

#### 11. rich-text-v2 与 am-main-article 风格统一

- [x] **rich-text-v2**
  - [x] 使用 `content_alignment` -> `u-text-*` / `u-flex-justify-*`
  - [x] 正文块使用 `.rte-article-body`
- [x] **am-main-article**
  - [x] 标题 / meta / 正文使用同一套工具类
  - [x] 正文使用 `.rte-article-body`

#### 12. 通用 Image Banner Snippet: snippets/am-image-banner.liquid

- [x] **从 am-image-shell 重命名并扩展为 am-image-banner**
  - [x] 保留原有 image shell 功能 (desktop/mobile, height, overlay, alignment, offset)
  - [x] 新增文案与按钮参数: caption, heading, text, button_label, button_link, button_secondary
- [x] **结构 & 参数**
  - [x] 外层 `<section.am-image-banner>`, 支持 `wrapper_class`
  - [x] 可选 `color_scheme` (不传则沿用 scheme 类)
  - [x] `horizontal`: left / center / right
  - [x] `vertical`: top / center / bottom
  - [x] `content_alignment`: left / center / right
  - [x] `offset_x` / `offset_y`: 内容偏移 (px)
  - [x] `height_px`: 整体高度 (px)
  - [x] `overlay_opacity`: 0-100 (内部转换为透明度)
- [x] **排版与间距**
  - [x] `.am-image-banner__content-inner` 使用 gap 控制竖向间距
  - [x] 子元素 margin 清零 (caption / heading / text / buttons-wrapper)
  - [x] caption 不再 uppercase, 改小字号 + letter-spacing
- [x] **自定义内容间距**
  - [x] 新增 `content_gap` 参数, 控制 gap (px)
  - [x] 在 `<section>` style 中输出 `--am-image-banner-gap`
  - [x] `.am-image-banner__content-inner` 使用 gap: `var(--am-image-banner-gap, var(--spacing-block-small))`
- [x] **多场景复用**
  - [x] 首页 image banner 可用默认 gap, 文章 sidebar promotion 传 content_gap: 2
  - [x] (可选后续) 首页 image-banner-v2 也改为通过 `am-image-banner` 渲染，进一步统一

#### 13. Image Banner V2 (sections/image-banner-v2.liquid) 简化与对齐

- [x] **对齐逻辑简化**
  - [x] 删除原有 `content_alignment` setting
  - [x] 新增 Liquid 变量: `assign content_alignment = section.settings.horizontal_alignment | default: ...`
  - [x] `<section>` 上 class 改为: `image-banner-section--content-align-{{ content_alignment }}`
  - [x] 利用现有 `.image-banner-section--content-align-*` 样式，让内容对齐跟随 Horizontal alignment
- [x] **圆角 (section 层级)**
  - [x] 为 `.page-width.image-banner-section` 增加 `border-radius: var(--section-page-radius); overflow: hidden;`，使整体卡片有圆角
  - [x] (可选) 探索全宽 `.am-full-width.image-banner-section` 是否也需要圆角

## Iteration 9（M5 上半月）

**主题：** 性能优化 & a11y（第一轮）

**目标**

- 针对 Home/Product/Collection 三大页面做初步性能/a11y 调优
- 接近 Theme Store 要求的 Lighthouse 分数

**任务列表**

- ✅ 性能优化
  - [ ] 审查 JS：把与某 section 强绑定的逻辑尽量内联在该 section 中（减少全局 bundle）
  - [ ] 图片优化：
    - [ ] 统一用 image_url 控制尺寸
    - [ ] 首屏图片不 lazy，其余加 loading="lazy"
  - [ ] 避免重复加载 CSS/JS（同一资源不在多个 section 里重复引入）
- ✅ a11y 检查（第一轮）
  - [ ] Home / Product / Collection 页用 Lighthouse 跑一次 a11y 分数
  - [ ] 手动检查：
    - [ ] 键盘导航顺序合理
    - [ ] 可见的 focus 状态
    - [ ] 表单控件 label 完整
    - [ ] 主要文案对比度合格
- 🕒 Backlog：
  - [ ] 针对更多页面类型的性能优化
  - [ ] 更精细的 ARIA 属性（如复杂组件的 roles）

## Iteration 10（M5 下半月）

**主题：** i18n / 多语言 / Metafields 集成（第一批场景）

**目标**

- 确保所有文案都走 t，并且 key 管理清晰
- 使用 metafields 做 1–2 个典型场景（如产品信息表）

**任务列表**

- ✅ 国际化 & 多语言准备
  - [ ] 全局搜英文硬编码文案，改为 t 调用
  - [ ] 整理 locales/en.default.json 结构（分组：general/products/sections 等）
  - [ ] 测试第二语言下（如 fr）的渲染情况（可简单添加一份部分翻译）
- ✅ Metafields 第一批集成
  - [ ] 为产品详情设计 table_of_information block（可放入 TODO，但现在先定义 schema）
  - [ ] 实际接 1~2 个产品 metafield：
    - [ ] 材质/产地/洗涤方式
    - [ ] 额外属性（如保修期）
- 🕒 Backlog：
  - [ ] Markets 定制（不同市场/语言不同模板/section 配置）
  - [ ] 更复杂的 metafields 驱动布局（比如根据 metafield 决定显示哪个 section）

## Iteration 11（M6 上半月）

**主题：** 全局测试 & Bug 修复（围绕 Testing checklist）

**目标**

- 使用官方 Testing your theme for the Shopify Theme Store 全面跑一遍
- 修复所有明显问题

**任务列表**

- ✅ 首页测试
  - [ ] 按 checklist 组合出一个"重负载首页"（25 sections）
  - [ ] 测试多个 slideshow/featured products/collections/newsletter/video 等同时存在的情况
- ✅ 产品/集合/购物车/搜索测试
  - [ ] 产品页：多变体/无变体/有折扣/无图/有 metafield 等各种组合
  - [ ] 集合页：长 filter 列表、多页分页
  - [ ] Cart：各种边界（空/多商品/修改数量/删光）
  - [ ] Search：无结果/结果很多的情况
- ✅ Bugfix & 打磨
  - [ ] 针对测试中发现的布局错乱、交互异常、报错等，逐项修正
  - [ ] 再跑一次 Theme Check，保证无红色错误，warning 在可接受范围内

## Iteration 12（M6 下半月）

**主题：** 文档、Demo、主题个性化 & v1 收官

**目标**

- 整理开发文档、使用文档、Demo 配置
- 强化"主题的个性特色"（例如特定 hero、特定 text-with-icon 风格）
- 形成 v1 可交付版本，并整理 v1.1/v2 的 backlog

**任务列表**

- ✅ 文档
  - [ ] 在仓库写 README：
    - [ ] 主题定位（面向什么类型的店）
    - [ ] 主要特性 & 关键组件列表
    - [ ] 使用方式（如何安装、如何配置主要模板）
  - [ ] 在 /docs/ 目录补充：
    - [ ] main-product-v2.md
    - [ ] featured-product-v2.md
    - [ ] am-main-collection.md 等
- ✅ Demo & Presets
  - [ ] 为首页/产品页/集合页等设置合理的默认 Preset
  - [ ] 准备一套 Demo 数据 & 截图（方便未来展示或 Theme Store 提交）
- ✅ 主题独特性强化
  - [ ] 回顾：哪些组件是你受 Apple/Tesla/DTC 启发做出来的差异化模块？
    - [ ] product hero / text-with-icon 卖点带有你自己的一套视觉系统
  - [ ] 再优化 1–2 个"标志性组件"，确保不是简单的换皮，而是结构和体验本身独特
- ✅ v1.1 / v2 backlog 整理
  - [ ] 收集之前所有 Backlog/TODO
  - [ ] 评估优先级，分为：
    - [ ] 提升转化
    - [ ] 提升体验
    - [ ] 提升工程质量
