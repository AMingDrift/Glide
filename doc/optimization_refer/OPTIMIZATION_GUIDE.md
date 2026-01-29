# Rich Text V2 Section 优化总结

## 优化完成概览

根据 Shopify 官方最佳实践和 BEM 命名规范，`rich-text-v2.liquid` 已进行系统性的重构。优化重点在于：**统一命名规范、清晰的配置结构、可维护的样式管理**。

---

## 一、命名规范改进

### 前后对比

| 维度 | 优化前 | 优化后 | 说明 |
|------|--------|---------|------|
| **Block 名** | `rich-text`、`content-container` | `rich-text-section` | 统一前缀，易于搜索和维护 |
| **布局宽度** | `.rich-text--full-width` + `.page-width` (混杂) | `.rich-text-section--full_width`、`.rich-text-section--page_width` | 直接从 setting 值映射，一致性更强 |
| **对齐方式** | `.rich-text__wrapper--{{ alignment }}` | `.rich-text-section__inner--align-{{ alignment }}` | 明确指定作用在内容容器上 |
| **色板** | `color-{{ color_scheme }}` | `color-{{ section.settings.color_scheme }}` | 保持一致，全局控制 |
| **按钮组** | `.rich-text__buttons--multiple` | `.rich-text-section__buttons--stacked` | 语义更清晰（表示内容排列方式） |
| **标题大小** | `.{{ heading_size }}` (裸露) | `.rich-text-section__heading--{{ heading_size }}` | 强制命名空间，避免全局污染 |

### BEM 结构图

```
.rich-text-section (Block)
├── .rich-text-section--full_width (Modifier: 宽度)
├── .rich-text-section--page_width (Modifier: 宽度)
│
├── .rich-text-section__inner (Element)
│   ├── .rich-text-section__inner--align-left (Modifier: 对齐)
│   ├── .rich-text-section__inner--align-center (Modifier: 对齐)
│   └── .rich-text-section__inner--align-right (Modifier: 对齐)
│
├── .rich-text-section__heading (Element)
│   ├── .rich-text-section__heading--h0 (Modifier: 大小)
│   ├── .rich-text-section__heading--h1 (Modifier: 大小)
│   └── ... (h2, hxl, hxxl)
│
├── .rich-text-section__caption (Element)
│   ├── .rich-text-section__caption--subtitle (Modifier: 样式)
│   ├── .rich-text-section__caption--caption-with-letter-spacing (Modifier: 样式)
│   ├── .rich-text-section__caption--small (Modifier: 大小)
│   └── ... (medium, large)
│
├── .rich-text-section__text (Element)
│
└── .rich-text-section__buttons (Element)
    └── .rich-text-section__buttons--stacked (Modifier: 排列方式)
```

**关键原则**：
- 每个 modifier 只表达「单一维度的一种取值」
- 元素修饰符统一写在元素上（如对齐方式在 `__inner` 上）
- 从 setting 值直接映射到 class（无需额外的 if/elsif 判断）

---

## 二、Settings 结构优化

### 优化前的问题
- Settings 混杂在一起，没有逻辑分组
- `padding_top` 和 `padding_bottom` 分开，造成响应式计算复杂
- `full_width` checkbox + alignment + color scheme 无清晰区隔

### 优化后的结构

```json
{
  "settings": [
    // ==================== 第一组：布局相关 ====================
    {
      "type": "header",
      "content": "t:sections.all.layout"
    },
    {
      "type": "select",
      "id": "width",
      "label": "宽度设置",
      "options": [
        { "value": "page_width", "label": "页面宽度" },
        { "value": "full_width", "label": "全宽" }
      ],
      "default": "page_width"
    },
    {
      "type": "text_alignment",
      "id": "content_alignment",
      "label": "内容对齐",
      "default": "center"
    },
    {
      "type": "range",
      "id": "padding_block",
      "label": "上下间距",
      "default": 32
    },
    // ==================== 第二组：颜色相关 ====================
    {
      "type": "header",
      "content": "t:sections.all.colors.label"
    },
    {
      "type": "color_scheme",
      "id": "color_scheme",
      "label": "色板"
    }
  ]
}
```

**改进说明**：
1. **用 `header` 分组**：让商家一目了然「我现在在改布局/颜色」
2. **`padding_block` 单个值**：不再分离 padding-top/bottom，响应式由 CSS 变量 + media query 处理
3. **`text_alignment` 专用类型**：Shopify 原生类型，UI 更友好（自动渲染左中右按钮）
4. **`width` 改用 select**：取代 checkbox，值更清晰（`page_width` 对比 `full_width`）

### Setting 到 Class 的映射规则

| Setting | 类型 | 值 | Liquid 输出 | CSS 处理 |
|---------|------|-----|-----------|---------|
| `width` | select | `page_width` / `full_width` | `rich-text-section--{{ value }}` | 两个 modifier class |
| `content_alignment` | text_alignment | `left` / `center` / `right` | `rich-text-section__inner--align-{{ value }}` | 三个 modifier class |
| `padding_block` | range | 0-100 (px) | `style="--section-padding-block: {{ value }}px"` | CSS variable |
| `color_scheme` | color_scheme | `scheme-1` 等 | `color-{{ value }}` | 全局色板 class |

---

## 三、Liquid 模板优化

### Markup 简化

**优化前**：
```liquid
<div class="{% unless section.settings.full_width %} page-width{% endunless %}">
  <div class="rich-text content-container color-{{ section.settings.color_scheme }} gradient{% if section.settings.full_width %} rich-text--full-width content-container--full-width{% endif %} section-{{ section.id }}-padding">
    <div class="rich-text__wrapper rich-text__wrapper--{{ section.settings.content_alignment }}{% if section.settings.full_width %} page-width{% endif %}">
      <div class="rich-text__blocks {{ section.settings.content_alignment }}">
```

**优化后**：
```liquid
<section class="rich-text-section color-{{ section.settings.color_scheme }} rich-text-section--{{ section.settings.width }}" style="--section-padding-block: {{ section.settings.padding_block }}px">
  <div class="rich-text-section__inner rich-text-section__inner--align-{{ section.settings.content_alignment }}">
```

**改进点**：
1. ✅ 去掉了复杂的 if/unless 嵌套
2. ✅ 直接映射 setting 值到 class name（`width` → `rich-text-section--{{ width }}`）
3. ✅ 用 CSS 变量处理数值型 setting（padding）
4. ✅ 用 `<section>` 而非 `<div>`（语义化）
5. ✅ 减少 DOM 层级（原来是 3 层 div，现在是 section + div）

### Block 元素命名统一

**优化前**：
```liquid
<h2 class="rich-text__heading rte inline-richtext {{ heading_size }}">
<p class="rich-text__caption {{ text_style }} {{ text_style }}--{{ text_size }}">
<div class="rich-text__buttons{% if ... %} rich-text__buttons--multiple{% endif %}">
```

**优化后**：
```liquid
<h2 class="rich-text-section__heading rich-text-section__heading--{{ heading_size }}">
<p class="rich-text-section__caption rich-text-section__caption--{{ text_style }} rich-text-section__caption--{{ text_size }}">
<div class="rich-text-section__buttons{% if ... %} rich-text-section__buttons--stacked{% endif %}">
```

**改进点**：
1. ✅ 所有元素都冠以 `rich-text-section__` 前缀，避免全局命名污染
2. ✅ 修饰符分开写（不再混杂 text_style 和 heading_size 在一个 class）
3. ✅ `--multiple` 改为 `--stacked`（语义更清晰）

---

## 四、CSS 样式重组

### 响应式设计改进

**优化前**：
```css
.section-{{ section.id }}-padding {
  padding-top: {{ section.settings.padding_top | times: 0.75 | round: 0 }}px;
  padding-bottom: {{ section.settings.padding_bottom | times: 0.75 | round: 0 }}px;
}

@media screen and (min-width: 750px) {
  .section-{{ section.id }}-padding {
    padding-top: {{ section.settings.padding_top }}px;
    padding-bottom: {{ section.settings.padding_bottom }}px;
  }
}
```

**优化后**：
```css
.rich-text-section {
  padding-block: var(--section-padding-block, 2rem);
}
```

**改进点**：
1. ✅ 不再需要 Liquid 计算（times: 0.75），响应式在 CSS 中统一处理
2. ✅ 单一 padding-block 值（简化配置）
3. ✅ 用 CSS 变量实现动态值注入

### 布局类的组织

```css
/* 宽度修饰符 - 多属性组合 */
.rich-text-section--full_width {
  width: 100%;
}

.rich-text-section--page_width {
  max-width: min(72rem, 100% - 2rem);
  margin-inline: auto;
}

/* 对齐修饰符 - 多属性组合 */
.rich-text-section__inner--align-left {
  text-align: left;
  align-items: flex-start;
}

.rich-text-section__inner--align-center {
  text-align: center;
  align-items: center;
}

/* 大小修饰符 - 单属性 */
.rich-text-section__heading--h0 {
  font-size: clamp(2.5rem, 2rem + 2vw, 4rem);
}
```

**原则**：
- **多属性组合** → 用 class（布局、对齐、尺寸方案）
- **单属性数值** → 用 CSS 变量（padding、margin、gap、font-size）
  - 这里因为大小选项较多（h0-hxxl），所以仍用 class，但可考虑后续改为 CSS 变量

---

## 五、迁移和后续维护

### 如果要在其他 Section 复用这套规范

**模板示例**：

```liquid
<!-- 对于任何新 section，始终采用: section-name-section 作为 Block 名 -->
<section class="my-section color-{{ section.settings.color_scheme }} my-section--{{ section.settings.width }}">
  <div class="my-section__inner my-section__inner--align-{{ section.settings.content_alignment }}">
    <!-- content -->
  </div>
</section>

{% stylesheet %}
  .my-section {
    padding-block: var(--section-padding-block, 2rem);
  }

  .my-section--page_width {
    max-width: min(72rem, 100% - 2rem);
    margin-inline: auto;
  }

  .my-section__inner {
    display: flex;
    flex-direction: column;
  }

  .my-section__inner--align-left { text-align: left; align-items: flex-start; }
  .my-section__inner--align-center { text-align: center; align-items: center; }
  .my-section__inner--align-right { text-align: right; align-items: flex-end; }
{% endstylesheet %}
```

### Schema 模板

```json
{
  "settings": [
    {
      "type": "header",
      "content": "t:sections.all.layout"
    },
    {
      "type": "select",
      "id": "width",
      "options": [
        { "value": "page_width", "label": "..." },
        { "value": "full_width", "label": "..." }
      ],
      "default": "page_width"
    },
    {
      "type": "text_alignment",
      "id": "content_alignment",
      "default": "center"
    },
    {
      "type": "range",
      "id": "padding_block",
      "min": 0,
      "max": 100,
      "step": 4,
      "unit": "px",
      "default": 32
    },
    {
      "type": "header",
      "content": "t:sections.all.colors.label"
    },
    {
      "type": "color_scheme",
      "id": "color_scheme",
      "default": "scheme-1"
    }
  ]
}
```

---

## 六、检查清单（快速审视其他 Section）

复用本规范时，逐一检查：

- [ ] **命名统一性**：所有 Block class 都用 `component-section` 格式吗？
- [ ] **Modifier 单一性**：每个 modifier 只代表一个维度的一个取值吗？
- [ ] **Settings 分组**：用 header 把「布局」、「内容」、「颜色」分开了吗？
- [ ] **数值用变量**：padding、gap、font-size 是否用 CSS 变量而非为每个值造 class？
- [ ] **消除 if 嵌套**：setting 值直接映射到 class，最多一层条件判断吗？
- [ ] **语义化标记**：`<section>`、`<article>`、`<div>` 用对了吗？

---

## 七、相关文档

- 📖 [Shopify 官方 - 色板最佳实践](https://shopify.dev/docs/storefronts/themes/best-practices/design/color-system)
- 📖 [Shopify 官方 - Sections 架构](https://shopify.dev/docs/storefronts/themes/architecture/sections)
- 📖 [Shopify 官方 - Settings 类型参考](https://shopify.dev/docs/storefronts/themes/architecture/settings/input-settings)
- 🎨 [BEM 官网](http://getbem.com/)

---

## 总结

本优化将 `rich-text-v2.liquid` 从「零散的配置 + 复杂的 Liquid 条件」转变为：

✨ **规范的 BEM 命名** → 易读、易搜索、易维护  
✨ **清晰的 Settings 分组** → 商家体验更好  
✨ **直观的映射逻辑** → Setting 值 → Class name，无额外转换  
✨ **现代的样式管理** → CSS 变量 + Modifier class，职责分明  

这套规范可作为整个主题的标准模板，新增 Section 时直接复用，确保主题风格一致、代码可维护。
