# 字体、对齐、间距与正文排版规范

## 一、字体系统与工具类

### 1. 基础变量（在 `base-v2.css` 中）

**标题基准字号：** `--heading-base-size: 2rem`

**正文字号基准：** `--body-base-size: 0.875rem`

**标题字号层级：**

- `--heading-font-size-small`
- `--heading-font-size-medium`
- `--heading-font-size-large`
- `--heading-font-size-extra-large`

**正文字号层级：**

- `--body-font-size`
- `--body-font-size-small`
- `--body-font-size-x-small`
- `--body-font-size-xx-small`
- `--body-font-size-large`

**行高：**

- 标题：`--line-height-heading`
- 正文：`--line-height-body`

这些变量通过 `--mobile-scale-heading-font` / `--mobile-scale-body-font` 做整体缩放，移动端再调 `--mobile-scale-*`。

### 2. 标题大小类（`heading--*`）

所有"设置里可选的标题大小"统一用这几个类：

| 类名                    | 对应变量                          |
| ----------------------- | --------------------------------- |
| `.heading--small`       | `--heading-font-size-small`       |
| `.heading--medium`      | `--heading-font-size-medium`      |
| `.heading--large`       | `--heading-font-size-large`       |
| `.heading--extra-large` | `--heading-font-size-extra-large` |

**用法示例：**

rich-text-v2 的 heading block：

```liquid
class="heading--{{ block.settings.heading_size }}"
```

am-main-article 的主标题：

```liquid
class="... heading--{{ section.settings.heading_size | default: 'large' }}"
```

### 3. 正文字号类（`text--*`）

正文相关统一用这三档：

| 类名            | 对应变量                       |
| --------------- | ------------------------------ |
| `.text--small`  | `--body-font-size-small`       |
| `.text--medium` | `--body-font-size`（默认正文） |
| `.text--large`  | `--body-font-size-large`       |

**用法示例：**

rich-text-v2 caption / 文本：

```liquid
class="... text--{{ block.settings.text_size }}"
```

am-main-article 正文：

```liquid
class="... text--{{ section.settings.text_size | default: 'medium' }}"
```

### 4. 通用文字行为类（`u-text-block`）

统一控制"文字的换行与字距"：

```css
.u-text-block {
  word-break: break-word;
  letter-spacing: normal;
}
```

**使用规范：**

所有真正的文本节点（标题、段落、span、time 等）都叠加 `u-text-block`：

rich-text-v2：

```liquid
<h2 ... u-text-block>
<p ... u-text-block>
<div class="rich-text-section__text ... u-text-block">
```

am-main-article：

```liquid
<h1 ... u-text-block>
<span class="am-main-article__author u-text-block">
<time class="am-main-article__date u-text-block">
<article ... u-text-block>
```

---

## 二、对齐（Alignment）规范

### 1. 工具类（`base-v2.css` 中）

**文本对齐：**

| 类名             | 对应样式             |
| ---------------- | -------------------- |
| `.u-text-left`   | `text-align: left`   |
| `.u-text-center` | `text-align: center` |
| `.u-text-right`  | `text-align: right`  |

**Flex 容器对齐（横向）：**

| 类名                     | 对应样式                                     |
| ------------------------ | -------------------------------------------- |
| `.u-flex-justify-left`   | `display: flex; justify-content: flex-start` |
| `.u-flex-justify-center` | `display: flex; justify-content: center`     |
| `.u-flex-justify-right`  | `display: flex; justify-content: flex-end`   |

### 2. rich-text-v2 的对齐逻辑

**Schema 中有：**

`content_alignment`（类型：`text_alignment`，值：`left` / `center` / `right`）

**顶部 Liquid 映射：**

根据 `section.settings.content_alignment` 计算：

- `text_align_class` → `u-text-left` / `u-text-center` / `u-text-right`
- `flex_align_class` → `u-flex-justify-left` / `u-flex-justify-center` / `u-flex-justify-right`

**HTML 用法：**

整个 section 的文本对齐：

```liquid
<section class="... {{ text_align_class }}">
```

需要 flex 对齐的容器：

```liquid
heading wrapper：class="rich-text-section__heading-wrapper {{ flex_align_class }} ..." 

text wrapper：class="rich-text-section__text-wrapper rte {{ flex_align_class }} ..." 

buttons wrapper：class="rich-text-section__buttons-wrapper {{ flex_align_class }} ..." 

media wrapper：class="rich-text-section__media {{ flex_align_class }} ..."
```

### 3. am-main-article 的标题对齐逻辑

**Schema 中新增：**

`heading_alignment`（类型：`text_alignment`，默认 `left`）

**顶部 Liquid 映射：**

根据 `section.settings.heading_alignment` 计算：

- `heading_text_align_class` → `u-text-left` / `u-text-center` / `u-text-right`
- `heading_meta_align_class` → `u-flex-justify-left` / `u-flex-justify-center` / `u-flex-justify-right`

**HTML 用法：**

header 容器：

```liquid
<header class="am-main-article__header {{ heading_text_align_class }}">
```

主标题：

```liquid
class="am-main-article__title ... u-text-block {{ heading_text_align_class }}"
```

作者+日期 meta 行，与标题保持一致对齐：

```liquid
class="am-main-article__meta {{ heading_meta_align_class }}"
```

**正文对齐规则：**

正文 `<article>` 固定左对齐，不受 `heading_alignment` 影响：

```liquid
class="am-main-article__content ... u-text-block u-text-left"
```

---

## 三、块间距（Block Spacing）规范

### 1. 工具类：`u-block-stack`

在 `base-v2.css` 中统一定义垂直块间距：

```css
.u-block-stack > * {
  margin-block: var(--block-gap, var(--spacing-block-small));
}
/* 首尾元素 margin-top/bottom 归零 */
```

```css
.u-block-stack--small > * {
  /* 使用 --block-gap-small 或 spacing_block_small * 0.6，整体更紧凑 */
}
```

### 2. rich-text-v2 中的用法

外层 block 容器：

```liquid
<div class="rich-text-section__inner u-block-stack">...</div>
```

不同 block 类型在 `{% style %}` 中调整各自的 `--block-gap`：

- heading / buttons：用 `--spacing-between-heading-and-content`
- caption / text / media：用 `--spacing-block-small`

**核心思想：** 所有子块间的垂直间距统一由 `u-block-stack` 控制，局部差异用 `--block-gap` 调整。

### 3. am-main-article 中的用法

标题区域（标题 + meta）：

```liquid
<div class="am-main-article__header-wrapper u-block-stack u-block-stack--small">
```

侧边栏复合块（promotion、tags、sharing）也可使用：

```liquid
<div class="am-main-article__promo u-block-stack u-text-left">
<div class="am-main-article__tags u-block-stack u-text-left">
<div class="am-main-article__sharing u-block-stack u-text-left">
```

---

## 四、正文内容（am-main-article 内局部规范）

这些目前只在 am-main-article 中生效，用来定义「文章正文风格」。

### 1. 正文内 h2 / h3 小标题

**h2：**

- 字号：`var(--body-font-size-large)`（比正文稍大）
- 行高：`1.5`
- 间距：`margin-top: 1.4em; margin-bottom: 0.6em;`

**h3：**

- 字号：`var(--body-font-size)`（接近正文）
- 行高：`1.5`
- 间距：`margin-top: 1.2em; margin-bottom: 0.5em;`

**段落后紧接的小标题：**

`p + h2/h3` 顶部间距约 `1.6em`，略大，开一个新小节的感觉。

### 2. 正文中的 table（覆盖 Dawn 默认样式）

**目标：** 只在 `.am-main-article__content` 区域改变 table 样式，不影响全站其他表格。

**选择器：** `.am-main-article__content table:not([class])`

**覆盖 Dawn 的内容：**

```css
.am-main-article__content table:not([class]) {
  table-layout: auto;
  border-collapse: separate;
  border-spacing: 0;
  font-size: var(--body-font-size-small);
  margin: 1.2em 0;

  /* 外边框 */
  border: 1px solid rgba(var(--color-foreground), 0.12);
  border-radius: 10px;
  overflow: hidden;

  /* 去掉 Dawn 的阴影 */
  box-shadow: none;
}
```

**行级边框：**

`tr` 底部加细线，最后一行无底线。

**单元格：**

`th` / `td` 设置 padding，`border: none` 来覆盖 Dawn 的单元格边框。

**斑马纹与头部背景：**

- `th` 背景略深
- 偶数行 `td` 背景更浅一点

**角落圆角兜底：**

通过首/尾行、首/尾列的 `th` / `td` 加 `border-radius`，兼容某些不裁剪 `overflow` 的浏览器。

---

## 五、未来统一正文富文本（`rte-article-body`）的预留

为了以后统一 rich-text-v2 和 am-main-article 的「富文本正文风格」，预留一个标记类：

**HTML：**

am-main-article：

```liquid
<article class="am-main-article__content ... u-text-block u-text-left rte-article-body">
```

rich-text-v2：

```liquid
<div class="rich-text-section__text ... u-text-block rte-article-body">
```

**CSS：**

```css
.rte-article-body {
  /* 今后统一列表、blockquote、code 等排版 */
}
```

将来如果要"用同样的正文排版风格写一个新 section/snippet"，只要遵守：

1. 标题用 `heading--*` + `u-text-block`
2. 正文用 `text--*` + `u-text-block`
3. 对齐通过 `text_alignment` → `u-text-*` / `u-flex-justify-*`
4. 垂直间距用 `u-block-stack`
5. 正文容器加 `rte-article-body`

就能按这份规范快速写出和 rich-text-v2 / am-main-article 一致的排版。
