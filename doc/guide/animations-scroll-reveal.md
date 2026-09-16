### 滚动动画规范 (Scroll Animations)

#### 1. 核心原则与配置
*   **全局开关**：所有滚动触发动画受 `settings.animations_reveal_on_scroll` 控制。
*   **CSS 依赖**：依赖 `base-dawn.css` 中的 `.scroll-trigger`, `.animate--fade-in`, `.animate--slide-in` 等类。
*   **性能优先**：避免在滚动时触发重排（Reflow），仅使用 Transform 和 Opacity。

#### 2. 动画类型选择指南

| 场景 | 推荐类名 | 说明 |
| :--- | :--- | :--- |
| **整块内容显现** | `animate--fade-in` | 适用于 Section 容器、大图背景、不需要位移的元素。 |
| **子元素依次滑入** | `animate--slide-in` | 适用于标题、正文、按钮组等需要体现层级和顺序的元素。 |

#### 3. Section 容器级动画 (Container Level)
通常用于包裹整个 Section 内容的 `div`，作为第一层级进入视野。

**示例代码 (Liquid):**

```liquid
<div
  class="image-banner-section__inner{% if settings.animations_reveal_on_scroll %} scroll-trigger animate--fade-in{% endif %}"
  {% if settings.animations_reveal_on_scroll %}
    data-cascade
    style="--animation-order: 1;"
  {% endif %}
>
  ...
</div>
```

**关键点：**
*   使用 `data-cascade` 开启级联模式（允许内部子元素延迟播放）。
*   `--animation-order: 1` 确保它是最先播放的。

#### 4. Block / 子元素级联动画 (Cascade Level)
在 Section 内部，对具体的 Block（如标题、图片、按钮）使用 `slide-in`，并通过 `forloop.index` 实现依次播放。

**示例代码 (Liquid - image-banner-v2):**

```liquid
{%- for block in section.blocks -%}
  {%- case block.type -%}
    
    {%- when 'caption' -%}
      <p
        class="image-banner-section__caption {{ block.settings.text_style }} text--{{ block.settings.text_size }} leading--tight{% if settings.animations_reveal_on_scroll %} scroll-trigger animate--slide-in{% endif %}"
        {{ block.shopify_attributes }}
        {% if settings.animations_reveal_on_scroll %}
          data-cascade
          style="--animation-order: {{ forloop.index }};"
        {% endif %}
      >
        {{ block.settings.caption | escape }}
      </p>

    {%- when 'heading' -%}
      <div
        class="image-banner-section__heading-wrapper heading--{{ block.settings.heading_size }}{% if settings.animations_reveal_on_scroll %} scroll-trigger animate--slide-in{% endif %}"
        {{ block.shopify_attributes }}
        {% if settings.animations_reveal_on_scroll %}
          data-cascade
          style="--animation-order: {{ forloop.index }};"
        {% endif %}
      >
        ...
      </div>

    {%- when 'text' -%}
      <div
        class="image-banner-section__text-wrapper rte{% if settings.animations_reveal_on_scroll %} scroll-trigger animate--slide-in{% endif %}"
        {{ block.shopify_attributes }}
        {% if settings.animations_reveal_on_scroll %}
          data-cascade
          style="--animation-order: {{ forloop.index }};"
        {% endif %}
      >
        ...
      </div>

    {%- when 'buttons' -%}
      <div
        class="image-banner-section__buttons-wrapper{% if settings.animations_reveal_on_scroll %} scroll-trigger animate--slide-in{% endif %}"
        {{ block.shopify_attributes }}
        {% if settings.animations_reveal_on_scroll %}
          data-cascade
          style="--animation-order: {{ forloop.index }};"
        {% endif %}
      >
        ...
      </div>
      
  {%- endcase -%}
{%- endfor -%}
```

**关键点：**
*   **动态顺序**：利用 `style="--animation-order: {{ forloop.index }};"` 让元素按照它们在后台配置的顺序依次滑入。
*   **类名组合**：`scroll-trigger animate--slide-in` 必须同时存在。

#### 5. 复杂页面结构动画 (am-main-page)
对于包含多个独立区域（如面包屑、Header、Content）的页面，需要手动指定 Order 以保证逻辑顺序。

**示例代码 (Liquid):**

```liquid
<!-- 1. 外层容器淡入 -->
<div
  class="am-main-page__inner u-block-stack u-block-stack--small{% if settings.animations_reveal_on_scroll %} scroll-trigger animate--fade-in{% endif %}"
  {% if settings.animations_reveal_on_scroll %}
    data-cascade
    style="--animation-order: 1;"
  {% endif %}
>
  
  <!-- 2. 面包屑滑入 -->
  {% if section.settings.show_breadcrumbs %}
    <nav
      class="am-breadcrumbs{% if settings.animations_reveal_on_scroll %} scroll-trigger animate--slide-in{% endif %}"
      aria-label="{{ 'general.breadcrumbs' | t }}"
      {% if settings.animations_reveal_on_scroll %}
        data-cascade
        style="--animation-order: 2;"
      {% endif %}
    >
      ...
    </nav>
  {% endif %}

  <!-- 3. 页面标题滑入 -->
  <header
    class="am-main-page__header {{ heading_text_align_class }}{% if settings.animations_reveal_on_scroll %} scroll-trigger animate--slide-in{% endif %}"
    {% if settings.animations_reveal_on_scroll %}
      data-cascade
      style="--animation-order: 3;"
    {% endif %}
  >
    ...
  </header>

  <!-- 4. 正文内容滑入 -->
  <div
    class="am-main-page__content ...{% if settings.animations_reveal_on_scroll %} scroll-trigger animate--slide-in{% endif %}"
    {% if settings.animations_reveal_on_scroll %}
      data-cascade
      style="--animation-order: 4;"
    {% endif %}
  >
    {{ page.content }}
  </div>

</div>
```

#### 6. 总结与最佳实践
1.  **不要滥用**：仅在首屏或关键视觉区域使用复杂动画，避免全站长篇大论的滑动导致视觉疲劳。
2.  **性能检查**：确保没有因为动画导致页面加载时的布局偏移（CLS）。
3.  **无障碍访问**：尊重用户的 `prefers-reduced-motion` 设置（通常 Dawn 的基础 CSS 已包含此媒体查询）。
4.  **调试技巧**：开发时可以将 `settings.animations_reveal_on_scroll` 临时强制为 true，以便快速预览效果。
