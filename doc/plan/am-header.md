这是为你整理的 **Header v2 规划** Markdown 文档。整体结构参照了你之前 `am-footer` 的标准化体系，层级清晰，非常适合直接作为开发文档或需求说明书使用：

---

# 🚀 Header v2 规划（适配当前 am-footer 标准）

**目标**：打造一个可配置、结构清晰的 Header v2。与 `am-footer` 保持一致，具备良好的分层、可复用的 snippet，以及对桌面/移动端都友好的交互（Drawer / Collapsible）。首版质量力求超越许多主题的默认 Header。

---

## 🔴 第一优先级：必须做 (v1 核心功能)

> 完成这些，就已经可以自信上线一版可用的 Header v2。

### 1. 主 Header 结构与基础布局

- **创建主 Section**：`sections/am-header.liquid`
- **通用设置**：
  - 支持宽度设置（复用 footer 的 `am-page-width` / `am-full-width`）。
  - 支持 Color Scheme 设置（复用 `section-color-scheme`）。
- **基本结构划分**：
  - **左**：Logo 区域
  - **中**：主导航（桌面端）
  - **右**：功能图标（搜索、购物车、账户、菜单触发）
- **布局行为**：
  - **桌面端**：水平布局（Logo 居左，导航居中，功能图标居右）。
  - **平板/移动端**：Logo + 图标行，主导航通过 Drawer 展开。

### 2. Logo & 品牌区域

- **Logo 设置**：
  - `image_picker`：主 Logo。
  - `text_fallback`：当没上传 Logo 时使用店铺名称。
  - 可选：`logo_max_width` (range)。
- **创建 Snippet**：`snippets/am-header-logo.liquid`
  - 根据 `section.settings.logo` 和 `shop.name` 渲染 `<a href="{{ routes.root_url }}">...</a>`。
  - 支持 `aria-label`（使用 `shop.name`）及响应式尺寸控制。

### 3. 主导航（桌面）

- **基于 link_list 的主菜单**：在 `am-header` schema 中选择主菜单 `main_menu`。
- **Desktop 渲染**：一级导航渲染为水平菜单。
- **二级 Dropdown**：对有子菜单的链接，鼠标 hover / focus 时展示 dropdown（初版简单版，不做复杂 Mega Menu）。Dropdown 列表支持第二级链接（文本 + 链接）。
- **创建 Snippet**：`snippets/am-header-nav-desktop.liquid`
  - **输入**：`menu`（来自 `section.settings.main_menu`）。
  - **输出**：`<nav>` + `<ul>` 结构，支持二级 dropdown。
  - **样式命名**：`am-header__nav`, `am-header__nav-item`, `am-header__nav-link`, `am-header__nav-dropdown` 等。

### 4. 移动端导航 Drawer

- **触发器**：使用 `<button>` 图标作为「汉堡菜单」触发，类名如 `am-header__icon am-header__icon--menu`。
- **Drawer 结构**：全屏覆盖层 / 侧边抽屉（从左/右滑出），包含：
  - Logo（小版）
  - 可搜索入口（如果搜索启用）
  - 主菜单（层级导航，支持展开/收起二级）
  - Locale 切换（可选，后续第二优先级增强）
- **创建 Snippet**：`snippets/am-header-nav-mobile.liquid`
  - **输入**：`menu` 与一些开关（如是否显示 locale）。
  - 使用 `collapsible-block` 或内联 JS 实现二级菜单展开/折叠。

### 5. 搜索入口

- **位置**：Header 右侧增加搜索图标 `am-header__icon am-header__icon--search`。
- **初版行为（简单版）**：点击图标 → 跳转到 Shopify 默认搜索页 `{{ routes.search_url }}`。
- _注：初版暂不做 inline 输入，Predictive Search 留在第二优先级。_

### 6. 购物车入口图标

- **位置**：Header 右侧增加购物车图标 `am-header__icon am-header__icon--cart`。
- **行为**：点击 → 跳转到 `{{ routes.cart_url }}` 或打开 drawer（初版直接跳转即可）。
- **可选展示数量**：从 `cart.item_count` 获取数量（初版若渲染拿不到 cart 对象也可先不显示）。

### 7. 账户入口（可选但推荐）

- **位置**：Header 右侧 `am-header__icon am-header__icon--account`。
- **行为**：不区分复杂逻辑，根据 `customer` 是否存在，点击跳转到 `{{ routes.account_login_url }}` 或 `{{ routes.account_url }}`。
- _注：若暂时不想做，可留到第二优先级。_

### 8. 与 Announcement Bar 的基本协同

- 确保在页面上 Header v2 + `announcement-bar-v2` 的垂直组合正常。
- Announcement Bar 位于 Header 上方（Sticky 行为后续再做）。
- 确保不同 screen width 下高度不冲突，不挡住 Header 的点击区域。

---

## 🟡 第二优先级：建议优先做 (v1.1 / v2 重要增强)

> 这些不是首版必须，但会显著提升体验和高级感，建议在 Header 稳定后尽快加入。

### 1. Sticky Header & Announcement 联动

- **Sticky 行为**：Header 在滚动时固定在顶部（`position: sticky` 或 `fixed`）。
- **Announcement Bar 联动**：决定滚动时是只保留 Header，还是同时 Sticky Announcement + Header。
- **控制 Setting**：`sticky_behavior`（`none` / `header_only` / `header_and_announcement`）。
- **注意事项**：处理 Sticky 时的高度和 `z-index` 问题，避免遮挡页面首屏重要元素；Drawer / Overlay 需考虑 Sticky Header 的 `z-index` 叠加。

### 2. Predictive Search / 搜索浮层

- **升级搜索入口**：点击搜索图标 → Header 下方弹出搜索输入条（Overlay）。
- **搜索逻辑**：输入时调用 Shopify 的 Predictive Search Endpoint（较复杂），或至少在浮层中显示一个简单的 `<form>` 搜索输入。
- **创建 Snippet**：`snippets/am-header-search.liquid`
  - 包含搜索图标 + Overlay 结构。
  - 包含 Overlay 样式、关闭按钮（X）、Esc 键关闭等小交互。

### 3. 更高级的 Navigation（Mega Menu）

- **配置方式**：为有特定 handle/tag 的菜单项，允许在 Header Section 的 Blocks 中配置为「Mega Menu」（配置列数、图文内容）。
- **结构实现**：多列链接，可选插入 Image 或 Badge。
- _注：工作量较大，适合作为 v2 或更后期增强，不建议卡在 v1 上。_

### 4. Localized Elements in Mobile Drawer

- 在移动导航 Drawer 中加入：
  - Country / Region Selector
  - Language Selector
  - Social Icons（`am-social-icons`，links 模式）
- **目标**：形成「移动端全局控制中心」，用户不必滚动到 Footer 就能切换地区/语言或找到社交账号。

---

## 🟢 第三优先级：可选后续做 (细分 / 高级需求)

> 这些是更「锦上添花」的特性，可视主题定位和时间安排再考虑。

### 1. Header 透明 / 叠加 Banner 模式

- 在首页或特定模板上，提供 `header_transparent` 选项，让 Header 背景透明，叠加在 Hero/Banner 上。
- 滚动一定距离后恢复为有底色 Header。

### 2. 不同页面的 Header Variant

- 为不同模板提供不同 Header 样式：
  - **Product 页**：简化导航、突出搜索/购物车。
  - **Landing Page**：隐藏主菜单，只保留 Logo + CTA。

### 3. 更细的图标 / 状态控制

- **购物车图标状态**：Empty vs Non-empty 显示不同图标或 Badge。
- **账户图标状态**：
  - 未登录：Outline 人头图标。
  - 已登录：实心或带小圆点标识。

### 4. Header 组件可复用到其它 Section

- 将 Logo、Nav、Icons 等抽象为更细的 Snippets（如 `am-header-icon-list`, `am-header-utility-bar`）。
- 让别的 Section（例如 Promotion Bar、Special Landing）也能使用同一套视觉语言。
