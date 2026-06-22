# Page & Full Width Design

本文档说明本主题在 Dawn 基础上扩展的 **Page Width / Full Width 布局设计方案**，包括：

- 全局宽度设置（`am_page_width`）
- CSS 变量（`--am-page-width` 等）
- 容器类（`.am-page-width` / `.am-full-width`）
- Section 中的布局选项（`width` setting）

---

## 1. 设计目标

在继承 Dawn 原有设计的前提下，新增一套 **独立的布局系统**，特点如下：

1. 不修改 Dawn 原生 `--page-width` / `.page-width` 行为，保持兼容。
2. 新增 **自定义宽度设置**：`settings.am_page_width`（px 单位）。
3. 新增 **全局 CSS 变量**：`--am-page-width`，供自身布局系统使用（px）。
4. 新增两个通用容器类：
   - `.am-page-width`：居中 + 限宽 + 响应式 padding；
   - `.am-full-width`：满宽（100vw）+ 响应式 padding。
5. 在 section schema 中提供「Page width / Full width」选项，让商户在每个 section 上自由切换。

---

## 2. 全局 Layout 设置（`config/settings_schema.json`）

### 2.1 新增 `am_page_width`

在 `config/settings_schema.json` 的 `layout` 组中，新增一个 **range 类型** 的全局设置 `am_page_width`，并在原有 `page_width` 前面插入：

```jsonc
[
  {
    "name": "t:settings_schema.layout.name",
    "settings": [
      {
        "type": "range",
        "id": "am_page_width",
        "min": 1000,
        "max": 1600, // 上限与 Dawn 的 page_width 保持一致
        "step": 100,
        "default": 1600, // 默认 1600px
        "unit": "px",
        "label": "t:settings_schema.layout.settings.am_page_width.label"
      },
      {
        "type": "range",
        "id": "page_width",
        "min": 1000,
        "max": 1600,
        "step": 100,
        "default": 1200,
        "unit": "px",
        "label": "t:settings_schema.layout.settings.page_width_deprecated.label"
      }
      // 其他 layout 相关的 settings ...
    ]
  }
  // 其他 settings groups ...
]
```

说明：

- `am_page_width`：新系统使用的全局宽度（px），不会影响 Dawn 原生逻辑。
- `page_width`：保留原设置 ID 以兼容 Dawn，但 label 改为「deprecated」，提示不再推荐使用。

---

## 3. 翻译文案（`locales/en.default.schema.json`）

### 3.1 全局 Layout 设置文案

在 `locales/en.default.schema.json` 中，为 `am_page_width` 和 `page_width_deprecated` 添加翻译 label：

```jsonc
{
  "settings_schema": {
    "layout": {
      "name": "Layout",
      "settings": {
        "am_page_width": {
          "label": "Page width"
        },
        "page_width_deprecated": {
          "label": "Page width (deprecated)"
        }
      }
    }
    // 其他 theme-level schema 文案...
  }
}
```

对应关系：

- `t:settings_schema.layout.settings.am_page_width.label`
- `t:settings_schema.layout.settings.page_width_deprecated.label`

---

## 4. 全局 CSS 变量注入（`layout/theme.liquid`）

### 4.1 保留 Dawn 原有变量

Dawn 自带的 `theme.liquid` 通常在 `<head>` 中定义全局 CSS 变量，例如：

liquid
这部分 **保持不变**，用于兼容 Dawn 原有 `.page-width` 等布局。

### 4.2 新增 `--am-page-width` 变量

在同一个 `:root` 中新增 `--am-page-width`，取值来自 `settings.am_page_width`，单位为 px，不再除 10：

liquid

从此以后：

- Dawn 原生布局继续使用 `--page-width`（rem）。
- AM 布局系统使用 `--am-page-width`（px）。

---

## 5. AM 布局容器类（`assets/base-v2.css`）

### 5.1 全局基础变量

`assets/base-v2.css` 中定义一组通用变量，包括 mobile scale、padding 等：

```css
:root {
  --mobile-scale-section-padding: 1;
  --mobile-scale-block-spacing: 1;
  --mobile-scale-body-font: 1;
  --mobile-scale-heading-font: 1;

  /* 不在这里重复定义 page width，使用 theme.liquid 注入的 --am-page-width */
  --padding-content-page-width: 32px;
  --padding-content-full-width: 32px;

  /* 其他 typography / spacing 相关变量 ... */
}

@media screen and (max-width: 749px) {
  :root {
    --mobile-scale-section-padding: 0.5;
    --mobile-scale-block-spacing: 0.8;
    --mobile-scale-body-font: 0.9;
  }
}
```

说明：

- `--mobile-scale-section-padding`：控制小屏垂直与水平 padding 缩放（如 1 → 0.5）。
- `--padding-content-page-width` / `--padding-content-full-width`：Page / Full 模式下的基础左右 padding。

### 5.2 `.am-page-width` 容器（居中 + 限宽）

```css
.am-page-width {
  /* 上下内边距：跟随 scale 缩放 */
  padding-block: calc(24px * var(--mobile-scale-section-padding));

  /* 水平居中 */
  margin-inline: auto;

  /* 左右内边距：跟随 scale 缩放 */
  padding-inline: calc(
    var(--padding-content-page-width) * var(--mobile-scale-section-padding)
  );

  /* 容器最大宽度 = 固定内容宽度 + 缩放后的左右 padding 总和 */
  max-width: calc(
    var(--am-page-width) + 
    2 * var(--padding-content-page-width) * var(--mobile-scale-section-padding)
  );
}
```

行为示例（假设 `am_page_width = 1600`，`padding-content-page-width = 32px`）：

- 桌面（`scale = 1`）：
  - padding-inline = 32px
  - max-width = 1600 + 2 × 32 = 1664px
- 手机（`scale = 0.5`）：
  - padding-inline = 16px
  - max-width = 1600 + 2 × 32 × 0.5 = 1632px  
  （只缩小「白边」，不缩小内容宽度本身）

### 5.3 `.am-full-width` 容器（满宽 + 内边距）

```css
.am-full-width {
  /* 上下内边距与 am-page-width 一致 */
  padding-block: calc(24px * var(--mobile-scale-section-padding));

  /* 占满父级宽度，且不超过视口宽度 */
  width: 100%;
  max-width: 100vw;

  /* 左右 padding：使用 full-width 专用变量，并随 scale 缩放 */
  padding-inline: calc(
    var(--padding-content-full-width) * var(--mobile-scale-section-padding)
  );
}
```

行为特点：

- 满宽（100% / 100vw），适合 Banner / Slider 等需要 full-bleed 的场景。
- 保留一定左右内边距，避免内容贴边。

---

## 6. Section 布局选项：Page / Full

为每个需要布局切换的 section 提供一个 `select` 类型的 setting：

### 6.1 Schema 中的 `width` 设置（方案一）

在 `sections/your_section.liquid` 的 `{% schema %}` 中：

```jsonc
{
  "settings": [
    {
      "type": "select",
      "id": "width",
      "options": [
        {
          "value": "am-page-width",
          "label": "t:sections.all.settings.width.options.page.label"
        },
        {
          "value": "am-full-width",
          "label": "t:sections.all.settings.width.options.full.label"
        }
      ],
      "default": "am-page-width",
      "label": "t:sections.all.settings.width.label"
    }
    // 其他 section 设置...
  ]
}
```

说明：

- **方案一**：`options.value` 直接写成 CSS class 名字（`.am-page-width` / `.am-full-width`）。
- label 使用 `t:` 翻译 key，文案统一放在 `sections.all` 下，方便多 section 复用。

### 6.2 翻译文案（`locales/en.default.schema.json`）

在 `sections.all` 下面添加 `width` 相关文案：

```jsonc
{
  "sections": {
    "all": {
      "settings": {
        "width": {
          "label": "Width",
          "options": {
            "page": {
              "label": "Page width"
            },
            "full": {
              "label": "Full width"
            }
          }
        }
      }
    }
    // 其他 section-specific 文案...
  }
}
```

对应关系：

- `t:sections.all.settings.width.label` → "Width"
- `t:sections.all.settings.width.options.page.label` → "Page width"
- `t:sections.all.settings.width.options.full.label` → "Full width"

### 6.3 Section 模板中的使用方式（务必挂在根元素 class 上）

推荐用法有两种，核心原则是：**决定布局的类（`.am-page-width` / `.am-full-width`）一定要挂在 section 的根元素 `<section>` 的 `class` 上**。

#### 用法一：直接写死布局类到根元素

适用于你不需要让商户选择，只想让某个 section 固定为 page-width 或 full-width 的情况。

**固定为 Page width：**

```liquid
<section class="your-section am-page-width">
```

**固定为 Full width：**

```liquid
<section class="your-section am-full-width">
```

此时该 section 不需要 `width` setting，完全由开发者决定布局方式。

#### 用法二：通过用户配置挂载 `{{ section.settings.width }}` 到根元素

适用于希望在 Theme Editor 中给商户一个「Page width / Full width」选择的情况。

1. 在 schema 中定义 `width` setting（value 即为类名）：

```jsonc
{
  "type": "select",
  "id": "width",
  "options": [
    {
      "value": "am-page-width",
      "label": "t:sections.all.settings.width.options.page.label"
    },
    {
      "value": "am-full-width",
      "label": "t:sections.all.settings.width.options.full.label"
    }
  ],
  "default": "am-page-width",
  "label": "t:sections.all.settings.width.label"
}
```

2. 在 section 模板中，将 `{{ section.settings.width }}` **直接挂在根 `<section>` 的 class 上**：

**简单场景：**

```liquid
<section class="your-section {{ section.settings.width }}">
```

- 当商户选择 Page width → `section.settings.width == 'am-page-width'`  
  → `<section class="your-section am-page-width">`
- 当商户选择 Full width → `section.settings.width == 'am-full-width'`  
  → `<section class="your-section am-full-width">`

**如果根元素的 class 是通过 snippet 生成（例如配色系统）：**

原始写法（只有配色类）：

```liquid
<section class="{% render 'section-color-scheme', section: section, base_class: 'am-footer' %}"
```

改造后（加入布局类）：

```liquid
<section class="{% render 'section-color-scheme', section: section, base_class: 'am-footer' %} {{ section.settings.width }}">
  <!-- 内容 -->
</section>
```

**无论是直接写死 `.am-page-width` / `.am-full-width`，还是通过 `{{ section.settings.width }}` 让商户选择，这个布局类都应当出现在根 `<section>` 的 `class` 上，以便全局的 `.am-page-width` / `.am-full-width` 样式能够作用于整个 section。**

---

## 7. 总结

本方案在 Dawn 的基础上，新增了一套完全可配置、可扩展的布局系统：

1. **全局宽度控制**  
   - 新增 `settings.am_page_width`（1000–1600px），对应 CSS 变量 `--am-page-width`；
   - 保留 Dawn 原有 `settings.page_width` / `--page-width`，并标记为 deprecated。

2. **容器类**  
   - `.am-page-width`：居中、限宽、响应式 padding；
   - `.am-full-width`：满宽 + 响应式 padding。

3. **Section 级布局开关**  
   - `width` setting（select）：value = `"am-page-width"` / `"am-full-width"`；
   - 在容器上直接输出 `{{ section.settings.width }}` 作为 class；
   - 翻译文案集中放在 `sections.all` 下，方便多个 section 复用。
