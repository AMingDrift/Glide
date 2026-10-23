
## 通用 Breadcrumb 接入规范（开发文档）

> 这是一份给「未来的你 / 其他开发者」看的内部使用文档，专门规范如何在任意 section 里接入通用 breadcrumb。以后在新会话里只要把这份文档贴过来，我就能按照它为任何 section 加上 breadcrumb。

### 0. 前置：全局约定

**1. 已存在的通用 snippet：`snippets/am-breadcrumb.liquid`**

- 负责：
  - 自动根据当前资源对象（`product` / `collection` / `article` / `page`）输出面包屑路径
  - 使用全局 color scheme（`--color-foreground` 等）
  - 自己不控制宽度，不带 `am-page-width`，只当成一个内容块
- HTML 结构（简化）：

```liquid
<nav class="am-breadcrumb u-text-block" aria-label="{{ 'accessibility.breadcrumbs' | t }}">
  <ol class="am-breadcrumb__list">…</ol>
</nav>
```

**2. 布局约定**

- 「Page width」由外层 section 或布局决定：常用类是 `am-page-width`。
- breadcrumb 只能放在已经是 page-width 的容器内部，自己不再套一层 `am-page-width`。

**3. 样式约定（snippet 内部）**

- 颜色：继承当前 color scheme
- 背景与圆角：

```css
.am-breadcrumb__list {
  display: flex;
  flex-wrap: wrap;
  width: 100%;
  gap: 0.25rem;
  list-style: none;
  margin: 0;
  padding: 0.75rem 1rem;
  border-radius: 12px;
  background-color: rgba(var(--color-foreground), 0.1);
}
```

### 1. 适用场景（在哪些 section 应该接入）

优先在这些「主内容 section」接入 breadcrumb：

- 产品详情主 section：`main-product-v2`（已接入，可作为范例）
- 集合主 section：例如 `main-collection-v2`
- 博客文章主 section：例如 `main-article-v2`
- 重要 page 主体：例如 `am-main-page`（已接入）

不建议在这些地方接入：

- 首页主 section（index）
- Cart、密码页等系统页
- 小组件类 section（纯文本、单按钮等）

### 2. 模板层：如何在 section 中插入 breadcrumb

#### 2.1 基本插入位置

通用规则：放在 section 的内容顶部、标题或主卡片之前。

**示例 1：已接入的 `am-main-page`（结构参考）：**

```liquid
<section
  id="am-main-page-{{ section.id }}"
  class="am-main-page am-page-width"
>
  <div class="am-main-page__inner u-block-stack u-block-stack--small">
    {%- if section.settings.show_breadcrumbs -%}
      {% render 'am-breadcrumb', resource: page %}
    {%- endif -%}

    <!-- 下面是标题和正文 -->
    <header>…</header>
    <div>…</div>
  </div>
</section>
```

**示例 2：`main-product-v2` 的接入方式（已实现）：**

```liquid
<section
  class="product-main main-product-v2 am-page-width"
  data-has-variants
  data-enable-sticky-columns="{{ section.settings.enable_sticky_columns }}"
>
  {%- if section.settings.show_breadcrumbs -%}
    {% render 'am-breadcrumb', resource: product %}
  {%- endif -%}

  <div class="{% render 'section-color-scheme', section: section, base_class: 'product-main__card page-card' %}">
    {% render 'product-main-content', product: product, section: section %}
  </div>
</section>
```

#### 2.2 resource 参数约定

根据 section 所在模板类型，传入对应对象：

- 产品主 section：`resource: product`
- 集合主 section：`resource: collection`
- 博客文章主 section：`resource: article`
- 一般 page 主体：`resource: page`

写法：

```liquid
{% render 'am-breadcrumb', resource: product %}
{% render 'am-breadcrumb', resource: collection %}
{% render 'am-breadcrumb', resource: article %}
{% render 'am-breadcrumb', resource: page %}
```

如果不传 `resource`，snippet 会自动用当前页的全局对象推断，但在主 section 中推荐显式传入，避免一些边界情况（如某些嵌套）。

### 3. schema 层：如何在 Theme Editor 中添加开关

所有接入 breadcrumb 的 section，都需要在 settings 中添加一个统一的 header + checkbox：

```json
{
  "type": "header",
  "content": "Breadcrumbs"
},
{
  "type": "checkbox",
  "id": "show_breadcrumbs",
  "label": "Show breadcrumbs",
  "default": true
}
```

- 对于某些 page 主体（如 `am-main-page`），可以把 `default` 设为 `false`（按需开启）。
- 其它主内容（产品 / 集合 / 文章）推荐 `default: true`。

**集成位置建议：**

- 放在布局 / 配色设置之后，功能设置之前。

示例（产品页 `main-product-v2`）：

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
  },

  {
    "type": "header",
    "content": "Breadcrumbs"
  },
  {
    "type": "checkbox",
    "id": "show_breadcrumbs",
    "label": "Show breadcrumbs",
    "default": true
  },

  {
    "type": "checkbox",
    "id": "enable_sticky_columns",
    "label": "Enable sticky columns",
    "default": true
  }
]
```

### 4. 间距与排版规范

1. 外层容器如果使用了 `.u-block-stack` / `.u-block-stack--small`：
   - breadcrumb 会默认获得统一的上下间距。
   - 如需单独调整，比如在某 section 中让 breadcrumb 与下方标题拉开，应在该 section 的 `{% stylesheet %}` 内做局部选择器覆盖，而不是在 snippet 中写死：

```liquid
{% stylesheet %}
.am-main-page__inner > .am-breadcrumb {
  margin-top: 0;
  margin-bottom: 2rem;
}
{% endstylesheet %}
```

2. 不要在 snippet 内使用 `!important` 去硬压间距，所有页面级微调应在 section 里通过更具体的选择器完成。

### 5. 接入流程 Checklist（给未来添加 breadcrumb 时用）

假设现在要在一个新的 section（比如 `main-collection-v2`）里接入 breadcrumb：

**1. 确认场景**

- 这是一个主内容 section（集合、产品、文章或重要 page）吗？确定需要显示 breadcrumb。

**2. 在模板顶部插入渲染逻辑**

- 找到顶层 `<section>` 内部的第一个内容容器，在最前面插入：

```liquid
{%- if section.settings.show_breadcrumbs -%}
  {% render 'am-breadcrumb', resource: collection %}
{%- endif -%}
```

- 把 `collection` 换成对应的资源对象（`product` / `article` / `page`）。

**3. 在 schema 中添加设置项**

- 在 `"settings"` 数组中加入：

```json
{
  "type": "header",
  "content": "Breadcrumbs"
},
{
  "type": "checkbox",
  "id": "show_breadcrumbs",
  "label": "Show breadcrumbs",
  "default": true
}
```

**4. 根据布局微调间距（如需要）**

- 如果外层用了 `.u-block-stack`，观察 breadcrumb 与下方内容的间距是否合适。如需调节，在该 section 的 `{% stylesheet %}` 中添加类似：

```liquid
.main-collection-v2 > .am-breadcrumb {
  margin-bottom: 1.5rem;
}
```

**5. 验证**

- 在 Theme Editor 中切换 `Show breadcrumbs` 开关，看 UI 是否按预期出现 / 隐藏。
- 在产品 / 集合 / 文章等页面实际访问，确认路径和样式正确，且跟全局 color scheme 一致。

---

有了这份文档，之后在新的对话里你只要：把某个 section 的代码贴出来，再附上这份「Breadcrumb 接入规范」，我就会按上面的步骤只对那一个 section：① 加上 `show_breadcrumbs` 的 schema 项；② 在合适的位置渲染（`{% render 'am-breadcrumb', resource: ... %}`）；③ 如有需要，补一小段本 section 专用的间距样式。
