## 产品主信息区（product-main）规范

- 统一使用 product-main 作为产品主信息区组件的根 class：
  - section 外壳：<section class="product-main main-product-v2 page-width-v2" ...>
  - 其它 section 可以通过组合语义类扩展：product-main featured-product-v2 page-width-v2。

- 内容结构与样式由 snippets/product-main-content.liquid 提供：
  - 布局：.product-main**inner + .product-main**media-column + .product-main**info-column + .product-main**column--sticky
  - 内容样式：.product-main\_\_vendor/title/price/stock-status/description/...
  - 通用操作区域：variant picker、buy buttons、View details 等。

- 行为逻辑由：

      - assets/product-main.js（变体切换、数量规则、库存状态、Sold out 按钮等）
      - assets/product-main-init.js（扫描 .product-main[data-has-variants] 并初始化 + sticky sidebar）

  提供。

- 布局和 card 视觉由 base-v2.css 提供的 utils 控制：
  - .page-width-v2：page-width 容器 + 统一左右 padding；
  - .page-card：统一 card 背景/圆角/阴影/内边距。

- color scheme 的挂载位置：
  - 在 card 上挂 color-scheme-{{ section_scheme_id }}，
  - 例如：`<div class="product-main__card page-card color-scheme-{{ section_scheme_id }}">`，
  - 用于承载 section 层级的色板（背景/前景变量）。
