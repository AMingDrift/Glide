# 主题文档重构规范——适用于 Dawn 基础上的 am-\_ / \_-v2 清理

### 说明

这份规范用于后续整理你主题里所有 `am-*` 前缀、`*-v2` 后缀的文件，让命名回到「看起来像标准 Dawn 主题」，但在下一步：

- 不改功能、不改布局；
- 不改翻译 key；
- 不删 `visible_if`；
- 只处理「文件名 + JSON 里的 type/key 对应关系」。
- **在 presets 与「不可删除主 section」上，遵循 Dawn / Shopify 的行为约定。**

## 以后你再开新对话，把这份规范贴给我，我就按这套来继续重构

## 一、 总原则

1.  **功能保持不变**
    - 不改变现有界面表现和交互。
    - 所有 Liquid 逻辑、CSS、JS 保持原样。
2.  **当前阶段只做「命名重构」**
    - 重命名 section 文件：`am-*` / `*-v2` → 标准名字。
    - 调整 JSON 模板 / group 里的 type 和 section key 与新文件名对应。
    - 暂时不做 SEO/文案/翻译等后续优化。
3.  **明确不动的内容**
    - 不改 schema 里的翻译 key (`t:...` 或硬编码文案都不动)。
    - 不删、不改 `visible_if`。
    - 不改 schema 的 settings, blocks 的结构和字段 id。

---

## 二、 sections 文件：`am-*` / `*-v2` → 标准名字

**典型情况 (示例):**

- **原文件:**
  - `sections/am-header.liquid`
  - `sections/announcement-bar-v2.liquid`
  - `sections/am-main-blog.liquid`
  - `sections/am-footer.liquid`
- **目标文件名:**
  - `sections/header.liquid`
  - `sections/announcement-bar.liquid`
  - `sections/main-blog.liquid`
  - `sections/footer.liquid`

**操作规则:**

1.  新建标准名文件，把旧文件内容完整复制过去：
    - 允许在文件最上方加一句注释说明来源，例如：`{% comment %} sections/header.liquid (was sections/am-header.liquid) {% endcomment %}`
    - 其他 Liquid / JS / CSS / `{% schema %}` 全部原样复制。
    - 特别是 `visible_if`、翻译 key、presets 都原抄，不改。
2.  所有通过 `{% section 'am-xxx' %}` 静态引入的 section（如 `am-cart-drawer`, `am-search-drawer`），同样新建无前缀的标准名文件并在 layout 等 Liquid 中同步改为 `{% section 'xxx' %}`。
3.  确认所有引用都已经切到新文件名后，再删除旧的 `am-*` / `*-v2` 文件。
4.  主模板主 section 的显示名称一律在该 section 文件的 schema 中通过 `"name"` 字段规范，例如将 `"name": "am Main article"` 改为 `"name": "Main article"`；JSON 模板（如 `article.json`）只负责该实例的结构和默认配置，不用于定义或规范通用名称。

---

## 三、 JSON 模板：type 和 section 的对应

以 `blog` 为例：

1.  **原始 (使用 `am-main-blog`):**
    ```json
    "type": "am-main-blog"
    ```
2.  **重构后 (使用 `main-blog`):**
    ```json
    "type": "main-blog"
    ```
3.  **其它 settings 不变。**

**通用规则:**

- 只改 `"type": "xxx"` 的字符串值，使之与新 section 文件名一致（去掉扩展名 .liquid），settings 完全保持不变。
- 对已经去掉 `am-` / `-v2` 的 section，同步规范该 section 实例在 JSON 中的 key 与显示名，例如：`"collection_list_v2_bz9AYN"` → `"collection_list"`，`"name": "Collection list V2"` → `"name": "Collection list"`。

---

## 四、 Header / Footer Group 重构规则

这部分是和 Dawn 的 `header-group.json` / `footer-group.json` 对齐，让主题看起来像标准主题，同时继续用你的代码。

### 1. 文件名与 layout 引用

- **Header group:**
  - 文件名: `sections/header-group.json`
  - layout (`theme.liquid`) 中应为: `{% sections 'header-group' %}`
- **Footer group:**
  - 文件名: `sections/footer-group.json`
  - layout 中应为: `{% sections 'footer-group' %}`

_如果有 `am-header-group.json`, `am-footer-group.json`, `header-group-v2.json` 等:_

- 只用它们的内容，最后只保留 `header-group.json` 和 `footer-group.json` 两个。

### 2. Header group 的结构 (标准形态)

**目标形态 (仿例):**

```json
{
  "type": "header",
  "name": "...",
  "sections": {
    "announcement-bar": {
      "type": "announcement-bar",
      "blocks": { ... },
      "block_order": [ ... ],
      "settings": { ... }
    },
    "header": {
      "type": "header",
      "settings": { ... }
    }
  },
  "order": ["announcement-bar", "header"]
}
```

**具体约定:**

- 顶层 type 必须是 `"header"`。
- 组内两个关键 section:
  - **Announcement bar:** key 为 `"announcement-bar"`, type 为 `"announcement-bar"`。
  - **Header:** key 为 `"header"`, type 为 `"header"`。
- 你原有的 blocks, block_order, settings 内容保持不动，只在必要时重命名 section key (例如从 `"am_header_1"` 改成 `"header"`) 和 type (从 `"am-header"` 改成 `"header"`)。

### 3. Footer group 的结构 (标准形态)

**目标形态 (仿例，接近你现在的重构):**

```json
{
  "type": "footer",
  "name": "t:sections.footer.name",
  "sections": {
    "footer": {
      "type": "footer",
      "blocks": {
        "footer_newsletter": { "type": "newsletter", "settings": { ... } },
        "footer_menu":       { "type": "menu",       "settings": { ... } },
        "footer_text":       { "type": "text_with_image", "settings": { ... } }
      },
      "block_order": ["footer_newsletter", "footer_menu", "footer_text"],
      "name": "Footer",
      "settings": { ... }
    }
  },
  "order": ["footer"]
}
```

**具体约定:**

- 顶层 type 必须是 `"footer"`。
- **主 section:**
  - 键名为 `"footer"`, type 为 `"footer"`。
- **默认 block 组合可以来源于原来 `am-footer` 的 presets:**
  - 把 presets 里定义的默认 blocks (newsletter, menu, text_with_image) 迁移到 footer-group.json 的 blocks / block_order 里。
  - 保持 block 的 type 和 settings 结构原样。

### 4. 关于「不可删除」和 presets

- Header / Footer 这种固定区域是否能删除，与它们是否通过 group 来输出有关:
  - Header: 通过 `header-group.json` + `sections/header.liquid`
  - Footer: 通过 `footer-group.json` + `sections/footer.liquid`
- 如果你希望某个 group 内的 section (如 Header、Footer 本体) 不显示删除 icon，可以：
  - 删除该 section schema 中的 `presets` 段；
  - 并把原本 presets 中的默认内容搬到 group JSON 里的 blocks / settings。
- 在这个逻辑阶段：
  - 默认不改 presets；
  - 只有在你明确说「希望这个 section 行不可删除」时，才会执行：
    - 把 presets 的内容迁移到 group JSON；
    - 然后在 section schema 中删除 presets。

---

## 五、 翻译与 schema 字段处理规则

1.  **翻译相关**
    - 现阶段 **不修改任何翻译 key**：
      - 例如 `t:sections.header.settings.logo.label`, `t:blogs.settings.show_tags` 不变。
    - 硬编码文案 (如 `"Use custom color scheme"`, `"Announcement bar"`) 暂不改，也不强行改成 `t:`。
2.  **`visible_if` 相关**
    - 所有 `visible_if` 字段保留原样，例如：
      ```json
      "visible_if": "{{ section.settings.use_custom_color_scheme }}"
      ```
    - 不会因为 Theme Check 或「看起来不标准」等理由删掉。

---

## 六、 Presets 与「不可删除主 section」行为规则（与 Dawn 对齐）

1.  **理解 Shopify / Dawn 里的 presets 的基本行为**
    - **有 presets 的 section:**
      - 会出现在 Theme Editor 的「添加 section」列表中；
      - 商家可以在支持的模板 / section group 里自由添加、删除、排序。
    - **没有 presets 的 section:**
      - 不会出现在「添加 section」列表；
      - 只能通过 JSON 模板 / section group 的 `"type": "xxx"` 硬编码出现；
      - 作为模板中的「主 section」时，通常不会显示删除 icon，看起来「不可删除」。
    - **备注：** Shopify 没有「写死」哪些 section 必须不能删除。「不可删除」是通过「无 presets + 被模板硬编码引用」这种组合实现的，Dawn 里的 `main-product`, `main-collection` 等就是这样。

2.  **主模板主 section 的约定 (main-\*)**
    - 参考 Dawn 的约定，在你的主题里：
      - `main-product` 用于 `product.json`
      - `main-collection` 用于 `collection.json`
      - `main-cart` 用于 `cart.json`
      - `main-blog` / `main-article` / `main-page` 已按你现有规范重构
    - 对这类「主 section」的规则：
      1.  **在对应模板的 JSON 中，只保留唯一的主 section 引用，例如：**
          ```json
          {
            "sections": {
              "main": {
                "type": "main-collection",
                "settings": { ... }
              }
            },
            "order": ["main"]
          }
          ```
      2.  **如果你希望它在该模板中不可删除：**
          - 可以删除该 section schema 中的 `presets` 段；
          - 这样它不会出现在「添加 section」里，也不会显示删除 icon。
          - 例如，对于购物车主模板 section `main-cart-items`，如果希望在 Cart 模板中不可删除，则在该 section schema 中删除 `presets` 段，仅保留 settings / blocks 结构，并在 `cart.json` 中以 `"main"` 键引用 `"type": "main-cart-items"` 作为唯一主 section。
      3.  **如果你希望它既是主 section，又能在其他模板中被添加重用：**
          - 保留 `presets` 不动；
          - 它会出现在「添加 section」列表中；
          - 在它作为主 section 的模板里，仍然可以通过 group/json 的方式控制是否显示删除 icon (见下文 Header/Footer 的做法)。

3.  **与 Header / Footer group 的统一逻辑**
    - 结合你已经完成的 Header / Footer 重构：
      - **Header / Footer 主体:**
        - 通过 `header-group.json` / `footer-group.json` + `sections/header.liquid` / `sections/footer.liquid` 渲染；
        - 你已经选择删除它们的 presets 来隐藏删除 icon。
      - **其它主模板 section (如 main-collection, main-product 等) 如果你也希望「该模板内不可删」:**
        - 同样可以采用：
          - 在其 schema 中删除 presets;
          - 在对应 JSON 模板里只保留一份主 section 引用的方式。

    - **规范上的默认认定方法：**
      - 除非你明确说「希望这个 section 行不可删除」，否则本规范默认不去删 presets，只使命名与 JSON type 对应关系的重构。
      - 一旦你明确要求「不可删除」，才会执行：
        - 如有需要，把 presets 默认内容迁移到 group JSON 或模板 JSON 中；
        - 然后在 section schema 中删除 presets。

---

## 七、 每个模块的标准操作顺序

以后你指定要重构某一块时 (比如 `am-main-product` / `collection-list-v2` 等)，默认按此顺序：

1.  **确认关联文件:**
    - section 文件: `sections/am-xxx.liquid` 或 `sections/xxx-v2.liquid`
    - 对应模板 JSON: `templates/*.json`
    - 如涉及 header/footer, 还包括 `header-group.json` / `footer-group.json`
2.  **创建标准 section 文件:**
    - 新建 `sections/xxx.liquid` (标准名), 复制旧文件全部内容。
    - 只在顶部加一行注释说明来源, 其它不动。
3.  **修改 JSON 引用:**
    - 在模板 JSON 中, 把 `"type": "am-xxx"` / `"xxx-v2"` 改为 `"type": "xxx"`；
    - 在 group JSON 中, 把 section 键名从 `am_xxx` / `xxx-v2` 改成正式名 (例如 header, footer, announcement-bar), 并把 `"type"` 改成对应 section 文件名 (去掉 .liquid)。
4.  **如你需要「不可删除」效果 (可选):**
    - **如果是 Header/Footer:** 按现有做法：把 presets 内容迁到 group JSON，然后删除 section schema 中的 presets。
    - **如果是 main-\* 主模板 section:** 按本规范第六部分：
      - 看你需求决定是删除 presets，还是保留第六部分内容；
      - 目标是：模板主 section 不可删，但不影响其它模板的添加逻辑 (除非你明确要求完全不可添加)。
5.  **验证并清理旧文件:**
    - 在 Theme Editor 里确认页面可正常打开、布局正常。
    - 删除旧的 `am-*` / `*-v2` section / group 文件。

---

## 八、 以后新对话你需要提供什么

以后你再开新聊天, 要继续做类似重构, 只需要:

1.  把这份「重构规范」贴给我；
2.  告诉我要处理的模块, 并提供相关文件内容, 例如:
    - `sections/am-main-product.liquid`
    - 对应的 `templates/product.json`
    - 如果涉及 header/footer, 就再提供当前的 `header-group.json` / `footer-group.json`

我会在这套规则下:

- 只做命名与引用关系的清理；
- 保留所有翻译 key, `visible_if`, settings/blocks 结构；
- 只在你明确要求「要不可删除」时才做 presets 迁移。

---

## 九、 目前已经按这套规则重构完成的

(保持你原有的列表，只是把描述理解：这些已经同时满足「命名 + groups 对齐 + presets/不可删除行为」)

**Completed refactor (names + types + groups aligned; translation keys & visible_if preserved).**-cart-items

1.  **Header group**
    - `sections/header-group.json`:
      - 内部主 section key: `announcement-bar` (type: announcement-bar)、`header` (type: header)
    - `sections/header.liquid`: 由 `am-header.liquid` 拷贝而来
    - layout: `{% sections 'header-group' %}`
    - `sections/announcement-bar.liquid`: 由 `announcement-bar-v2.liquid` 拷贝而来
    - 如你所做：`header` / `announcement-bar` 的 presets 已被删除，以隐藏删除 icon。

2.  **Footer group**
    - `sections/footer-group.json`:
      - 顶层 type: "footer"
      - 内部主 section key: `footer` (type: footer)
      - 默认 blocks (newsletter/menu/text_with_image) 来源于原 `am-footer` 的 presets，已迁移到 blocks + block_order 中
    - `sections/footer.liquid`: 由 `am-footer.liquid` 拷贝而来
    - layout: `{% sections 'footer-group' %}`
    - 你删除了 `footer.liquid` 中的 presets，以隐藏 Footer 行的删除 icon。

3.  **Main blog**
    - `sections/main-blog.liquid`: 由 `am-main-blog.liquid` 拷贝而来
    - `templates/blog.json`: "type": "am-main-blog" → "type": "main-blog"
    - main-blog 本身在 blog 模板中是不可删除的，同时仍保留 schema 里的 presets，以便在其他模板中可添加该 section。

4.  **Main page**
    - `sections/main-page.liquid` created from `sections/am-main-page.liquid` (schema, visible_if, presets unchanged)
    - All JSON templates: "type": "am-main-page" → "type": "main-page"

5.  **Main search**
    - `sections/main-search.liquid`
    - `templates/search.json`

6.  **Main article**
    - `sections/main-article.liquid`
    - `templates/article.json`

7.  Main collection
    - `sections/main-collection.liquid`: 由 `am-main-collection.liquid` 拷贝而来，仅在文件顶部添加来源注释，保留原有 Liquid 逻辑、CSS、schema、visible_if 和 settings 结构；schema 中 `"name"` 已规范为 `"Product grid"`。
    - `templates/collection.json`: `"type": "am-main-collection"` / 其它旧命名（如 `collection-main-v2`）均已统一为 `"type": "main-collection"`，并在集合模板中作为主 section 使用。

8.  Cart drawer
    - `sections/cart-drawer.liquid`: 由 `am-cart-drawer.liquid` 拷贝而来，仅在文件顶部添加来源注释，内部 Liquid / JS / CSS / schema 保持不变。
    - `layout/theme.liquid` 等：`{% section 'am-cart-drawer' %}` → `{% section 'cart-drawer' %}`，其它对 `am-cart-drawer` 的静态引用也统一改为 `cart-drawer`。

9.  Search drawer
    - `sections/search-drawer.liquid`: 由 `am-search-drawer.liquid` 拷贝而来，仅在文件顶部添加来源注释，内部逻辑与样式不变。
    - `layout/theme.liquid` 等：`{% section 'am-search-drawer' %}` → `{% section 'search-drawer' %}`，清理所有旧引用。

10. Main cart items
    - `sections/main-cart-items.liquid`: 由 `am-main-cart-items.liquid` 拷贝而来，仅在顶部添加来源注释，并删除 schema 中的 `presets` 以保证该 section 在 Cart 模板中不可删除，settings / blocks / visible_if 结构保持不变。
    - `templates/cart.json`: `"type": "am-main-cart-items"` → `"type": "main-cart-items"`，并作为键名 `"main"` 的唯一主 cart section 使用。

11. Collection list (from collection-list-v2)
    - `sections/collection-list.liquid`: 由 `collection-list-v2.liquid` 拷贝而来，仅在文件顶部添加来源注释；保留原有 Liquid、CSS、schema、visible_if 结构，只将 schema 中 `"name"` 与 presets 中 `"name"` 从 `"Collection list V2"` 规范为 `"Collection list"`。
    - `templates/collection.json`: section 实例 key 从 `"collection_list_v2_..."` 规范为 `"collection_list"`，`"type": "collection-list-v2"` → `"type": "collection-list"`，`"name": "Collection list V2"` → `"name": "Collection list"`，其余 settings 不变。
    - `templates/index.json`: section 实例 key 从 `"collection_list_v2_9mhR73"` 规范为 `"collection_list"`，`"type": "collection-list-v2"` → `"type": "collection-list"`，`"name": "Collection list V2"` → `"name": "Collection list"`，并在 `order` 中同步更新 key。

12. Featured collection (from featured-collection-v2)
    - `sections/featured-collection.liquid`: 由 `featured-collection-v2.liquid` 拷贝而来，仅在文件顶部添加来源注释；保留原有 Liquid、CSS、schema 结构，只将 schema `"name"` 与 presets `"name"` 从 `"Featured collection V2"` 规范为 `"Featured collection"`。
    - `templates/index.json`: 原 `"featured_collection_v2_qCN8EJ"` section 的 `"type": "featured-collection-v2"` → `"type": "featured-collection"`，`"name": "Featured collection V2"` → `"name": "Featured collection"`，并将实例 key 规范为 `"featured_collection_custom"`（在 `sections` 与 `order` 中统一更新），settings 原样保留。

13. Featured product (from featured-product-v2)
    - `sections/featured-product.liquid`: 由 `featured-product-v2.liquid` 拷贝而来，仅在文件顶部添加来源注释；schema 与 blocks 结构保持不变，仅将 `"name": "Featured product v2"` 和 presets `"name"` 规范为 `"Featured product"`。
    - `templates/index.json`: 所有 `"type": "featured-product-v2"` 的实例统一改为 `"type": "featured-product"`，`"name": "Featured product v2"` → `"name": "Featured product"`；同时将实例 key 从 `featured_product_v2_...` 规范为语义化的 `"featured_product_main"`, `"featured_product_secondary"`, `"featured_product_tertiary"`，并在 `order` 数组中同步更新这些 key。

14. Rich text (from rich-text-v2)
    - `sections/rich-text.liquid`: 由 `rich-text-v2.liquid` 拷贝而来，仅在文件顶部添加来源注释；schema 中的翻译 key（例如 `"t:sections.rich-text-v2.*"`）全部保留，不做 `-v2` 替换。
    - `templates/index.json`: 原 `"rich_text_amd_UhYWef"` section 的 `"type": "rich-text-v2"` → `"type": "rich-text"`，实例 key 规范为 `"rich_text_custom"`，在 `sections` 与 `order` 中统一更新；`"name": "t:sections.rich-text-v2.presets.name"` 保持不变，其 blocks 与 settings 结构原样保留。

15. Image banner (from image-banner-v2)
    - `sections/image-banner.liquid`: 由 `sections/image-banner-v2.liquid` 拷贝而来，仅在文件顶部添加来源注释；保留原有 Liquid、CSS、schema、visible_if 结构，只将 schema 中 "name": "Image banner v2" 和 presets 中 "name": "Image banner v2" 统一规范为 "Image banner"。
    - `templates/index.json`
      - 原实例 "image_banner_v2_AQ9cbt" 的 "type": "image-banner-v2" → "type": "image-banner"，"name": "Image banner v2" → "name": "Image banner"；
      - 实例 key 规范为 "image_banner_custom"，并在 sections 与 order 中同步更新；
      - 保留该实例的 blocks、block_order 与 settings 结构不变；
      - 原 Dawn 自带 "image_banner" section 实例已从 sections 和 order 中删除，仅保留新的 "image_banner_custom"。

16. Main product (from main-product-v2)
    - sections/main-product.liquid: 由 sections/main-product-v2.liquid 拷贝而来，仅在文件顶部添加来源注释；保留原有 Liquid、CSS、JS、schema、visible_if 与 blocks/settings 结构不变，只将 schema 中 "name": "Main product v2" 规范为 "Main product"。
    - templates/product.json：
      - 原主 section 键 "main_product_v2_kPVd7m" → "main"；
      - "type": "main-product-v2" → "type": "main-product"；
      - "name": "Main product v2" → "name": "Main product"；
      - 保留该实例的 blocks、block_order 与 settings（包括 use_custom_color_scheme 等）不变，仍作为 product 模板唯一主 section 使用。

17. Product recommendations (from product-recommendations-v2)
    - sections/product-recommendations.liquid: 由 sections/product-recommendations-v2.liquid 拷贝而来，仅在文件顶部添加来源注释；保留原有 Liquid 结构（product-recommendations-v2 类名、懒加载 JS、CSS）、schema、enabled_on 与所有 settings 不变，schema 中 "name" 与 presets 中 "name" 已规范为 "Product recommendations"。
    - templates/product.json：
      - 原 "product_recommendations_v2_hDc6Ee" 的 "type": "product-recommendations-v2" → "type": "product-recommendations"；
      - 实例键规范为 "product_recommendations"，并在 sections 与 order 中同步更新；
      - "name": "Product recommendations" 与 settings（如 color_scheme, heading, subheading, products_to_show 等）保持不变；
      - 同时在该文件中，配合已有第 13 条规范，将原 "featured_product_v2_JLj9Kn" 实例更新为 "featured_product_product_page"，"type": "featured-product-v2" → "type": "featured-product"，"name": "Featured product v2" → "name": "Featured product"，其 blocks 与 settings 结构保持不变。
