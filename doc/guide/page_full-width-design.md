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
