# Shopify 主题 Section 优化清单

## 快速检查表 - 在开发新 Section 或优化现有 Section 时使用

### 📋 命名规范检查

- [ ] **Block 名统一**: 所有主要容器都用 `component-name-section` 命名吗?
  - 例: `rich-text-section`, `image-with-text-section`, `product-grid-section`
  - ❌ 避免: `rich-text`, `container`, `wrapper`, `content-main`

- [ ] **元素前缀**: 所有子元素都有命名空间吗?
  - 例: `rich-text-section__heading`, `rich-text-section__inner`
  - ❌ 避免: `.heading`, `.title`, `.text` (容易全局冲突)

- [ ] **修饰符单一性**: 每个 modifier 只代表一个维度吗?
  - ✅ 好: `.rich-text-section--full_width`, `.rich-text-section__inner--align-center`
  - ❌ 坏: `.rich-text-section--full-width-center-light` (混杂多个维度)

- [ ] **Modifier 命名风格**: 是否使用双连字符 `--` 分隔?
  - ✅ `.component-section--modifier`
  - ❌ `.component-section-modifier`

---

### ⚙️ Settings 结构检查

- [ ] **分组组织**: 是否用 `header` 类型分组相关 settings?
  - Group 1: 布局 (width, alignment, padding)
  - Group 2: 颜色 (color_scheme, background)
  - Group 3: 内容 (title, text, media)
  - ❌ 避免: 所有 settings 堆在一起无组织

- [ ] **width 设置**: 是否用 `select` 而非 `checkbox`?
  - ✅ `select` with options: `page_width`, `full_width`
  - ❌ `checkbox` for `full_width` (值不清晰)

- [ ] **对齐方式**: 是否用 Shopify 专用类型 `text_alignment`?
  - ✅ `"type": "text_alignment"` (自动渲染左中右按钮)
  - ❌ 自定义 select 选项

- [ ] **padding 设置**: 是否用单一 `range` 而非分离 padding-top/bottom?
  - ✅ `"id": "padding_block"` (数值 → CSS 变量)
  - ❌ 分离 `padding_top` 和 `padding_bottom` + Liquid 计算

- [ ] **Option 值**: 是否用下划线而非中划线?
  - ✅ `"value": "page_width"`, `"value": "full_width"`
  - ❌ `"value": "page-width"`, `"value": "full-width"`
  - (因为直接用值作为 class，下划线更易于 CSS 选择器)

---

### 💻 Liquid 模板检查

- [ ] **Section 标签**: 根节点是 `<section>` 还是 `<div>`?
  - ✅ `<section class="rich-text-section color-{{ ... }} rich-text-section--{{ ... }}">`
  - ❌ `<div class="section rich-text">`

- [ ] **Class 拼接**: 是否直接拼接 setting 值?
  - ✅ `rich-text-section--{{ section.settings.width }}`
  - ❌ `{% if section.settings.full_width %}rich-text--full-width{% else %}rich-text--page-width{% endif %}`

- [ ] **CSS 变量注入**: 是否用 style 属性注入数值?
  - ✅ `style="--section-padding-block: {{ section.settings.padding_block }}px"`
  - ❌ `{%- style -%}` 中计算复杂值

- [ ] **文本转义**: 是否对用户输入使用 `| escape`?
  - ✅ `{{ section.settings.title | escape }}`
  - ❌ `{{ section.settings.title }}`

- [ ] **空值判断**: 是否检查 `!= blank` 避免渲染空元素?
  - ✅ `{% if section.settings.heading != blank %}<h2>...</h2>{% endif %}`
  - ❌ 总是渲染，即使值为空

- [ ] **Block 循环**: 是否使用 `{%- for -%}` (带 dash) 移除空白?
  - ✅ `{%- for block in section.blocks -%}`
  - ❌ `{% for block in section.blocks %}` (可能生成多余空白)

---

### 🎨 CSS 样式检查

- [ ] **基础样式**: 是否定义了 Block 的基础样式?
  - ✅ `.rich-text-section { padding-block: var(...); }`
  - ❌ 所有样式都是 modifier

- [ ] **宽度样式**: 是否为 `--full_width` 和 `--page_width` 定义了样式?
  - ✅ `.rich-text-section--page_width { max-width: 72rem; margin: auto; }`
  - ❌ 混杂在 Liquid 中或缺失

- [ ] **对齐样式**: 是否对所有对齐选项定义了 text-align 和 align-items?
  - ✅ `.rich-text-section__inner--align-center { text-align: center; align-items: center; }`
  - ❌ 只写了 text-align

- [ ] **CSS 变量使用**: 是否用 `var()` 引用 Liquid 注入的变量?
  - ✅ `padding-block: var(--section-padding-block, 2rem);`
  - ❌ 在 CSS 中写死值

- [ ] **元素默认样式**: 是否清除了元素的 margin?
  - ✅ `.rich-text-section__heading { margin: 0; }`
  - ❌ 让浏览器默认 margin 干扰布局

- [ ] **响应式字体**: 是否用 `clamp()` 实现流体排版?
  - ✅ `font-size: clamp(1.5rem, 1.25rem + 1vw, 2rem);`
  - ❌ 写死字体大小或用多个 media query

- [ ] **色板变量使用**: 是否用 `var(--color-bg)` 等继承全局色板?
  - ✅ `background-color: var(--color-bg); color: var(--color-text);`
  - ❌ 在 section 中定义具体颜色值

---

### 📱 响应式设计检查

- [ ] **Mobile 优先**: CSS 是否遵循 mobile-first 原则?
  - ✅ 基础 CSS 为 mobile，然后在 @media (min-width: 750px) 中覆盖
  - ❌ 写大屏样式，再在 max-width media query 中缩小

- [ ] **Gap 和 Padding**: 在 mobile 和 desktop 是否有不同值?
  - ✅ `.rich-text-section { --section-padding-block: 1.5rem; }` + `@media` 中覆盖
  - ❌ 所有屏幕尺寸使用同一值

- [ ] **Flexbox 方向**: 按钮和内容在 narrow viewport 是否正确堆叠?
  - ✅ 默认 `flex-direction: column;`，或有 `--stacked` modifier
  - ❌ 在 narrow 屏幕上仍尝试水平排列

---

### 📝 Schema 和翻译检查

- [ ] **翻译密钥**: 所有用户可见文本是否使用翻译密钥?
  - ✅ `"label": "t:sections.rich-text-v2.settings.width.label"`
  - ❌ `"label": "Width"` (硬编码)

- [ ] **Preset**: 是否定义了 `presets` 让用户快速添加?
  - ✅ `"presets": [{ "name": "...", "blocks": [...] }]`
  - ❌ 没有 presets

- [ ] **Block Limit**: 是否限制了可添加的 block 数量?
  - ✅ `"limit": 3` (避免无限滚动)
  - ❌ 没有 limit，允许用户添加 100 个 heading

---

### 🧪 测试清单

- [ ] **不同宽度**: 在编辑器中测试所有宽度选项
  - [ ] page_width
  - [ ] full_width
  - [ ] (其他选项)

- [ ] **不同对齐**: 测试所有对齐方式
  - [ ] left
  - [ ] center
  - [ ] right

- [ ] **不同色板**: 测试所有可用色板
  - [ ] scheme-1
  - [ ] scheme-2
  - [ ] ... (其他色板)

- [ ] **Padding 极值**: 测试最小和最大 padding 值
  - [ ] 0px
  - [ ] 100px

- [ ] **多语言**: 测试翻译密钥是否正确
  - [ ] 英文
  - [ ] 其他支持的语言

- [ ] **响应式视图**: 在不同屏幕宽度测试
  - [ ] Mobile (375px)
  - [ ] Tablet (768px)
  - [ ] Desktop (1440px)

- [ ] **无障碍性**: 确认所有文本对比度充分
  - [ ] 使用浏览器 DevTools Lighthouse 审计
  - [ ] 测试键盘导航
  - [ ] 测试屏幕阅读器

---

## 从 "零散" Section 迁移到 "规范" Section 的步骤

### 1. 审视现有代码

```bash
# 找出所有 section 文件
find sections/ -name "*.liquid" | head -20

# 用 grep 搜索不规范的 class 命名
grep -r "\.content-container\|\.wrapper\|\.block" sections/
grep -r "rich-text--\|section-hero--" sections/  # 找出混杂的 modifier
```

### 2. 创建映射表

| 现有命名 | 新命名 | 原因 |
|---------|--------|------|
| `.content-container` | `.rich-text-section` | 统一前缀 |
| `.rich-text__wrapper--center` | `.rich-text-section__inner--align-center` | 明确元素职责 |
| `.section-{{ id }}-padding` | `style="--section-padding-block: ..."` | 避免 ID 污染，用 CSS 变量 |
| `rich-text--large-width` | `rich-text-section--page_width` | 简化且对应 setting 值 |

### 3. 逐步重构

**Stage 1**: 更新 Liquid 标记（保留 CSS 不变）
- 改 class 名
- 改 style 属性
- 测试DOM结构

**Stage 2**: 更新 CSS
- 重新组织样式
- 用 CSS 变量
- 保留旧 class 做兼容层

**Stage 3**: 更新 Settings
- 分组设置
- 改 checkbox → select
- 改分离 padding → 单一 padding_block

**Stage 4**: 清理
- 删除兼容层 CSS
- 验证翻译密钥

### 4. 验证

```bash
# 使用 Shopify CLI 验证主题
shopify theme check

# 在本地 dev store 测试
shopify theme dev

# 检查编辑器中的 UX
# - settings 是否清晰分组?
# - 所有 modifier 是否可见?
# - 没有宽度/对齐相关的生硬 checkbox?
```

---

## 常见问题

### Q: 为什么要用单一 `padding_block` 而不是分离 `padding_top/bottom`?
**A**: 
- 减少 setting 数量，降低商家认知负担
- Liquid 中不需要计算 (times: 0.75)
- 响应式由 CSS 统一管理，而不是在 Liquid 中
- 如果需要不同的 top/bottom 值，用 CSS 变量可轻易扩展

### Q: 为什么 Modifier 值用下划线而不是中划线?
**A**:
- Setting 值直接映射为 class，建议用下划线保持一致
- 中划线通常用于多词 element 名 (e.g. `.rich-text-section`)
- 下划线用于 modifier 值 (e.g. `.rich-text-section--full_width`)

### Q: 如何处理既有的 `asset_url` CSS 文件?
**A**:
- 对于 critical CSS，保留 `{{ 'section-rich-text.css' | asset_url | stylesheet_tag }}`
- 对于特定 section CSS，迁移到 `{% stylesheet %}...{% endstylesheet %}`
- 不要混杂两种方式

### Q: 能否在一个 section 中有多个色板?
**A**:
- 不推荐。color_scheme 是全局的，代表「这个 section 用的是哪套色板」
- 如果需要不同部分有不同颜色，可用 CSS 变量 + block level 覆盖
- 或者为特定 block 提供单独的 color 设置

---

## 参考资源

- [Shopify 官方 - Sections 架构](https://shopify.dev/docs/storefronts/themes/architecture/sections)
- [Shopify 官方 - Settings 类型](https://shopify.dev/docs/storefronts/themes/architecture/settings/input-settings)
- [Shopify 官方 - 色板最佳实践](https://shopify.dev/docs/storefronts/themes/best-practices/design/color-system)
- [BEM 方法论](http://getbem.com/)
- [CSS 变量 (Custom Properties)](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)
- [clamp() 流体排版](https://web.dev/min-max-clamp/)
