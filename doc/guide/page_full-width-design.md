# Page & Full Width 布局系统

本主题在 Dawn 基础上扩展了独立的布局系统，**不修改** Dawn 原生 `--page-width` / `.page-width`。

---

## 1. 全局设置（`config/settings_schema.json`）

在 `layout` 组中新增 `am_page_width`，插在原有 `page_width` 前面：

```jsonc
{
  "type": "range",
  "id": "am_page_width",
  "min": 1000,
  "max": 1600,
  "step": 100,
  "default": 1600,
  "unit": "px",
  "label": "t:settings_schema.layout.settings.am_page_width.label"
},
{
  "type": "range",
  "id": "page_width",          // 保留以兼容 Dawn，label 改为 deprecated
  "min": 1000,
  "max": 1600,
  "step": 100,
  "default": 1200,
  "unit": "px",
  "label": "t:settings_schema.layout.settings.page_width_deprecated.label"
}
```

## 2. 翻译文案（`locales/en.default.schema.json`）

```jsonc
{
  "settings_schema": {
    "layout": {
      "settings": {
        "am_page_width": { "label": "Page width" },
        "page_width_deprecated": { "label": "Page width (deprecated)" },
      },
    },
  },
  "sections": {
    "all": {
      "settings": {
        "width": {
          "label": "Width",
          "options": {
            "page": { "label": "Page width" },
            "full": { "label": "Full width" },
          },
        },
      },
    },
  },
}
```

## 3. CSS 变量注入（`layout/theme.liquid`）

在 `:root` 中新增（Dawn 原有变量保持不变）：

```liquid
--am-page-width: {{ settings.am_page_width }}px;
```

Dawn 原生布局使用 `--page-width`（rem），AM 布局系统使用 `--am-page-width`（px）。

## 4. 容器类（`assets/base-v2.css`）

```css
:root {
  --mobile-scale-section-padding: 1;
  --padding-content-page-width: 32px;
  --padding-content-full-width: 32px;
}

@media screen and (max-width: 749px) {
  :root {
    --mobile-scale-section-padding: 0.5;
  }
}

/* 居中 + 限宽 */
.am-page-width {
  margin-inline: auto;
  padding-block: calc(24px * var(--mobile-scale-section-padding));
  padding-inline: calc(var(--padding-content-page-width) * var(--mobile-scale-section-padding));
  max-width: calc(var(--am-page-width) + 2 * var(--padding-content-page-width) * var(--mobile-scale-section-padding));
}

/* 满宽 + 内边距 */
.am-full-width {
  width: 100%;
  max-width: 100vw;
  padding-block: calc(24px * var(--mobile-scale-section-padding));
  padding-inline: calc(var(--padding-content-full-width) * var(--mobile-scale-section-padding));
}
```

## 5. Section 使用方式

**核心原则：布局类必须挂在根 `<section>` 上。**

### 5.1 固定布局

无需添加 `width` setting，直接在根元素写死布局类：

```liquid
<section class="your-section am-page-width">
<section class="your-section am-full-width">
```

### 5.2 可配置布局（商户在 Theme Editor 中切换）

**Schema 中添加 `width` setting：**

```jsonc
{
  "type": "select",
  "id": "width",
  "options": [
    { "value": "am-page-width", "label": "t:sections.all.settings.width.options.page.label" },
    { "value": "am-full-width", "label": "t:sections.all.settings.width.options.full.label" },
  ],
  "default": "am-page-width",
  "label": "t:sections.all.settings.width.label",
}
```

**模板中输出布局类：**

```liquid
<section class="your-section {{ section.settings.width }}">
```

配合配色 snippet 时：

```liquid
<section class="{% render 'section-color-scheme', section: section, base_class: 'am-footer' %} {{ section.settings.width }}">
```

## 6. 固定 Page width + 可调节范围（Section 级覆盖）

适用于不适合 Full width（如「正文 + Sidebar」两列布局）的 section，但希望该 section 的 page 宽度可以与全局不同（比如文章页更宽、营销页更窄）。

### 6.1 Schema：新增「本 section 的 Page width」

在需要可调宽度的 section 中新增一个 range（示例以 article 为例）：

```jsonc
{
  "type": "range",
  "id": "section_page_width",
  "min": 1000,
  "max": 1600,
  "step": 100,
  "default": 1400,
  "unit": "px",
  "label": "t:sections.all.settings.width.options.page.label",
}
```

**说明：**

- 可以根据场景选择合适的 min / max / default（例如 1000–1600、默认 1400）。
- label 直接复用 `t:sections.all.settings.width.options.page.label`，与「Page width」选项文案保持一致。

### 6.2 模板：固定使用 `am-page-width`，不暴露 Full width

根 `<section>`：

```liquid
<section
  id="your-section-{{ section.id }}"
  class="your-section am-page-width"
>
  ...
</section>
```

**要点：**

- 不使用 `width` select，也不允许商家切到 `am-full-width`。
- 宽度由 `am-page-width` 容器 + 当前 section 的局部覆盖共同决定。

### 6.3 覆盖当前 section 下的 `--am-page-width`

在 section 模板中，用 `{% style %}` 局部注入 CSS 变量（注意用 section id 限定作用域）：

```liquid
{% style %}
  #your-section-{{ section.id }} {
    --am-page-width: {{ section.settings.section_page_width | default: settings.am_page_width }}px;
  }
{% endstyle %}
```

**说明：**

- 如果商家没动这个控制（为空），则退回到全局 `settings.am_page_width`。
- 所有使用 `.am-page-width` 的内部布局会自动继承这个值。

### 6.4 内部容器示例

内部容器不再自己 `max-width`，只需占满 `am-page-width` 宽度：

```css
.your-section__inner {
  width: 100%;
  margin-inline: auto;
  /* grid / flex 等布局在这里定义，但不要再加 max-width */
}
```

### 6.5 适用示例

- **am-main-article**：文章详情（正文 + sidebar），固定 page 布局，支持 1000–1600px 可调。
- **复杂营销页主模块**：例如有两列内容 / 多栏卡片，不希望拉到 full width，但希望比默认 page width 稍窄或稍宽。
- **带浮动导航的长文模块**：阅读体验敏感，不适合 full width，但可以为该模块单独设置更窄的阅读宽度。

### 6.6 三层统一规范总结

| 层级       | 设置项                        | 用途                                                                      |
| ---------- | ----------------------------- | ------------------------------------------------------------------------- |
| 全局       | `am_page_width`               | 默认 page 宽度（layout 设置）                                             |
| Section 级 | `width`（select）             | `am-page-width` / `am-full-width` 切换（用于 blog 列表等）                |
| Section 级 | `section_page_width`（range） | 在「固定 page 布局」前提下，单独调节 page 宽度（用于 article 两列阅读等） |

后续如果想把这个应用到其它 section，只要照上面 6.1–6.3 的模式复制即可。

---

文档整合好了，需要我帮你写一个实际的 section 示例（比如 article 模板）来验证这套规范吗？
