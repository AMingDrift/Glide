
# Shopify 主题配色：全局 Color scheme + 可选自定义 Color scheme 标准范式

## 0. 总体架构回顾

当前主题的配色架构：

### 全局定义

`config/settings_schema.json` 配置：

```json
{
  "type": "color_scheme_group",
  "id": "color_schemes",
  ...
},
{
  "type": "color_scheme",
  "id": "default_color_scheme",
  "default": "scheme-1"
}
```

`settings_data.json` 保存每个配色方案具体色值：

```json
"color_schemes": {
  "scheme-1": { "settings": { "background": "#ffffff", ... } },
  "scheme-2": { "settings": { ... } },
  ...
}
```

### theme.liquid 统一生成 CSS 变量

在 `<head>` 内渲染所有配色方案的 CSS 类：

```liquid
{% for scheme in settings.color_schemes -%}
    {% assign scheme_classes = scheme_classes | append: ', .color-' | append: scheme.id %}
    {% if forloop.index == 1 -%}
      :root,
    {%- endif %}
    .color-{{ scheme.id }} {
      --color-background: {{ scheme.settings.background.red }},{{ scheme.settings.background.green }},{{ scheme.settings.background.blue }};
    {% if scheme.settings.background_gradient != empty %}
      --gradient-background: {{ scheme.settings.background_gradient }};
    {% else %}
      --gradient-background: {{ scheme.settings.background }};
    {% endif %}

    {% liquid
      assign background_color = scheme.settings.background
      assign background_color_brightness = background_color | color_brightness
      if background_color_brightness <= 26
        assign background_color_contrast = background_color | color_lighten: 50
      elsif background_color_brightness <= 65
        assign background_color_contrast = background_color | color_lighten: 5
      else
        assign background_color_contrast = background_color | color_darken: 25
      endif
    %}

    --color-foreground: {{ scheme.settings.text.red }},{{ scheme.settings.text.green }},{{ scheme.settings.text.blue }};
    --color-background-contrast: {{ background_color_contrast.red }},{{ background_color_contrast.green }},{{ background_color_contrast.blue }};
    --color-shadow: {{ scheme.settings.shadow.red }},{{ scheme.settings.shadow.green }},{{ scheme.settings.shadow.blue }};
    --color-button: {{ scheme.settings.button.red }},{{ scheme.settings.button.green }},{{ scheme.settings.button.blue }};
    --color-button-text: {{ scheme.settings.button_label.red }},{{ scheme.settings.button_label.green }},{{ scheme.settings.button_label.blue }};
    --color-secondary-button: {{ scheme.settings.background.red }},{{ scheme.settings.background.green }},{{ scheme.settings.background.blue }};
    --color-secondary-button-text: {{ scheme.settings.secondary_button_label.red }},{{ scheme.settings.secondary_button_label.green }},{{ scheme.settings.secondary_button_label.blue }};
    --color-link: {{ scheme.settings.secondary_button_label.red }},{{ scheme.settings.secondary_button_label.green }},{{ scheme.settings.secondary_button_label.blue }};
    --color-badge-foreground: {{ scheme.settings.text.red }},{{ scheme.settings.text.green }},{{ scheme.settings.text.blue }};
    --color-badge-background: {{ scheme.settings.background.red }},{{ scheme.settings.background.green }},{{ scheme.settings.background.blue }};
    --color-badge-border: {{ scheme.settings.text.red }},{{ scheme.settings.text.green }},{{ scheme.settings.text.blue }};
    --payment-terms-background-color: rgb({{ scheme.settings.background.rgb }});
}
{% endfor %}

{{ scheme_classes | prepend: 'body' }} { 
    color: rgba(var(--color-foreground), 1); 
    background-color: rgb(var(--color-background)); 
}
```

- `scheme.id` = `scheme-1` / `scheme-2`
- 对应 CSS 类：`.color-scheme-1` / `.color-scheme-2`

### 全局默认配色方案

`settings.default_color_scheme` 返回字符串（如 `scheme-4`），推荐挂载在 `<body>` 上：

```liquid
{% liquid
  assign default_scheme_handle = settings.default_color_scheme | default: 'scheme-1'
%}

<body
  class="
    gradient
    color-{{ default_scheme_handle }}
    {% if settings.animations_hover_elements != 'none' %}
      animate--hover-{{ settings.animations_hover_elements }}
    {% endif %}
  "
>
```

整站默认使用全局配色，局部 Section 可覆盖。

---

## 统一 Section 配色逻辑（已封装为 Snippet）

### `snippets/section-color-scheme.liquid`

```liquid
{% doc %}
  Computes the effective color scheme class for a section.

  Priority:
  1. Section's own `color_scheme` when `use_custom_color_scheme` is enabled
  2. Global `settings.default_color_scheme`
  3. Fallback to `scheme-1`

  @param {section} section
  @param {string} [base_class]
{% enddoc %}

{% liquid
  assign custom_scheme = blank

  if section.settings.use_custom_color_scheme and section.settings.color_scheme != blank
    assign custom_scheme = section.settings.color_scheme
  endif

  assign global_scheme = settings.default_color_scheme

  if custom_scheme != blank
    assign scheme_handle = custom_scheme
  elsif global_scheme != blank
    assign scheme_handle = global_scheme
  else
    assign scheme_handle = 'scheme-1'
  endif

  assign classes = ''

  if base_class != blank
    assign classes = base_class | append: ' '
  endif

  assign classes = classes | append: 'color-' | append: scheme_handle

  echo classes
%}
```

### 使用方式

```liquid
<div class="{% render 'section-color-scheme', section: section, base_class: 'product-main__card page-card' %}">...</div>
```

---

## 1. 设计/产品：哪些 Section 适合使用该范式？

### 1.1 判断标准

**只在版面级大 Section 使用，小组件不使用**

快速判断三原则：

1. **是否是「版块级」而非「小元件」？**
   - 整块背景、影响页面节奏 → 推荐使用
     - 产品主区、featured product/collection、hero、slideshow、全屏富文本
   - 局部组件、小信息块 → 不使用
     - vendor、SKU、分享按钮、按钮组

2. **是否需要在不同场景切换「氛围」？**
   - 需要反转色/深色背景 → 适合
   - 永远统一白底 → 不适合

3. **是否用于搭建一页式落地页？**
   - 多色块分区堆叠 → 适合
   - 配角模块、不分段 → 不适合

### 简化记忆

只给**大块版面**上色，不给**小元件**单独上色。

---

## 2. Section 分组建议（最新版）

### A 类：强烈推荐（全局 + 可覆盖）

**使用 Snippet + 标准 Schema**

- 产品/集合主展示区
  - main-product-v2、featured-product-v2、商品网格、推荐商品
- 强运营模块
  - hero、slideshow、公告条、促销条、全屏订阅、营销区块
- 结构性容器
  - 全屏背景区块（image-with-text、card grid、collage）

**实现规范**
Schema 标准配置：

```json
{
  "type": "checkbox",
  "id": "use_custom_color_scheme",
  "label": "Use custom color scheme",
  "default": false
},
{
  "type": "color_scheme",
  "id": "color_scheme",
  "label": "Color scheme",
  "default": "scheme-1",
  "visible_if": "{{ section.settings.use_custom_color_scheme }}"
}
```

模板使用：

```liquid
   <section
     class="{% render 'section-color-scheme', section: section, base_class: 'main-product-v2 product-main page-width-v2' %}"
     data-has-variants
     data-enable-sticky-columns="{{ section.settings.enable_sticky_columns }}"
   >
     ...
   </section>
```

### B 类：建议有配色（Header/Footer 骨架）

按需选择是否跟随全局，两种方案：

**方案 1：固定专用配色（不跟随全局）**

```json
{
  "type": "color_scheme",
  "id": "color_scheme",
  "label": "Color scheme",
  "default": "scheme-3"
}
```

```liquid
  {% liquid
    assign scheme_handle = section.settings.color_scheme | default: 'scheme-3'
  %}

  <footer class="site-footer color-{{ scheme_handle }}">
    ...
  </footer>
```

**方案 2：使用 Snippet（默认启用自定义）**

- 默认 `use_custom_color_scheme: true`
- 默认配色指定为 Footer 专用方案（如 `scheme-3`）

### C 类：不暴露配色设置（直接继承）

**小组件/弱视觉模块，直接继承父级/全局**

- 简单文本、FAQ、面包屑、小提示条
- 小徽章、分享按钮、SKU、评分、Footer 子模块

原则：不增加后台配置噪音，自动继承最近的配色父级。

---

## 3. 统一 Section Schema 范式（标准版）

```json
"settings": [
  {
    "type": "checkbox",
    "id": "use_custom_color_scheme",
    "label": "Use custom color scheme",
    "default": false
  },
  {
    "type": "color_scheme",
    "id": "color_scheme",
    "label": "Color scheme",
    "default": "scheme-1",
    "visible_if": "{{ section.settings.use_custom_color_scheme }}"
  }
  // 其他配置...
]
```

要点：

- `default` 必须为有效值（如 `scheme-1`）
- `visible_if` 必须为标准 Liquid 表达式
- 勾选后才显示配色选择器

---

## 4. 统一模板使用方式（使用 Snippet）

**不再每个 Section 手写逻辑**

```liquid
<!-- 方式1：直接给 section 加类 -->
<section class="{% render 'section-color-scheme', section: section, base_class: 'image-with-text' %}">

<!-- 方式2：给内层卡片加类 -->
<div class="{% render 'section-color-scheme', section: section, base_class: 'product-main__card' %}">
```

### 优先级统一

1. Section 自定义配色（开启后）
2. 全局默认配色
3. 兜底 `scheme-1`

---

## 5. 总结：标准使用指南

### 设计/产品阶段

- A 类：大版面、主视觉 → 全套范式
- B 类：Header/Footer → 可控配色
- C 类：小组件 → 直接继承

### 开发阶段

1. 按分类添加标准 Schema
2. 模板统一使用 `section-color-scheme` Snippet
3. `theme.liquid` 生成全局 CSS 变量
4. `<body>` 挂载全局默认配色

### 维护/扩展

- 新增 Section → 判断是否 A 类，按标准接入
- 修改规则 → 只改 Snippet，无需同步所有 Section

---

### 整理说明

1. 完整保留了你笔记**所有核心内容、代码、逻辑**
2. 规范了 Markdown 层级：标题、列表、代码块、分隔线
3. 优化了可读性：重点突出、结构清晰、排版整洁
4. 可直接用于文档、知识库、开发手册
