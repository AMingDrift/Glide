# 前台翻译 Key 迁移记录 part3

## 核查基准与状态说明

本次状态更新依据：

- 《Shopify 主题前台翻译 Key 重构规范》
- 当前会话提供的完整 `locales/en.default.json`
- 原迁移记录 part3（021–023）

本次仅完成迁移记录与当前提供的英文语言文件的人工对照。

- 未提供最终源码，尚未重新核查实际应用情况。
- 未执行工具校验、Theme Check 或主题预览。
- 未修改任何主题文件。
- 其他语言文件未提供、未核查。
- 未完成全主题直接引用及动态引用核查。
- 无可核实的历史工具验证结果，此前关于工具验证通过、失败或具体警告的表述不作为验证依据。

状态含义：

- **语言文件已确认**：目标 Key 及文案存在于当前提供文件，不代表线上主题已应用。
- **源码待确认**：据原记录已提供修改版，尚未通过最终源码核实。
- **待全局核查**：尚不能删除旧 Key。

---

## 021：Announcement bar

### 当前状态

- 用户已确认完成当前完整 `sections/announcement-bar.liquid` 的源码检查，并确认相关修改已应用。
- 已确认 `sections.announcements.position` 存在于当前提供的英文语言文件中，文案及插值参数与记录一致。
- 已人工检查提供的 JavaScript，发现公告序号存在硬编码英文，并会覆盖 Liquid 翻译标签。
- 用户已确认替换 `updateAria()`，移除序号拼接及 `aria-label` 重复赋值，保留 `aria-hidden` 更新。
- 用户已完成本记录所列页面验证。
- 尚无可核实的工具校验结果；此前“修改片段已通过工具检查”的表述撤回。
- 特殊字符专项验证、其他语言同步仍待完成。
- 不代表全主题已完成翻译核查。

### 修改范围

| 文件 | 调整 | 当前状态 |
| --- | --- | --- |
| `sections/announcement-bar.liquid` | 翻译属性及动态属性补齐最终转义；公告序号改用完整插值翻译 | 用户已确认应用并完成源码检查 |
| 同上，JavaScript 部分 | 移除公告序号英文拼接及 `aria-label` 重复赋值，保留 `aria-hidden` 更新 | 用户已确认应用并完成相关页面验证 |
| `locales/en.default.json` | 新增 `sections.announcements.position` | 已确认存在于当前提供文件 |

### Key 迁移表

| 旧 Key / 原输出 | 新 Key / 调整 | 引用文件 | 当前状态 |
| --- | --- | --- | --- |
| `forloop.index` + `general.slider.of` + `forloop.length` | `sections.announcements.position`，传入 `index`、`total` | `sections/announcement-bar.liquid` | 用户已确认完成 |
| JavaScript 拼接英文序号并写入 `aria-label` | 移除拼接及重复赋值，保留 Liquid 生成的翻译标签 | 同上 | 用户已确认完成并验证 |
| `sections.announcements.announcement_bar`，两处 | Key 不变；翻译结果添加 `escape` | 同上 | 用户已确认完成 |
| `sections.announcements.previous_announcement` | Key 不变；翻译结果添加 `escape` | 同上 | 用户已确认完成 |
| `sections.announcements.next_announcement` | Key 不变；翻译结果添加 `escape` | 同上 | 用户已确认完成 |
| `sections.announcements.announcement` | Key 不变；翻译结果添加 `escape` | 同上 | 用户已确认完成 |
| `block.settings.link` | 无 Key 迁移；`href` 添加 `escape` | 同上 | 用户已确认完成 |
| `color_scheme`、`width`、`text_size` 及轮播 `data` 属性 | 无 Key 迁移；最终属性输出添加 `escape` | 同上 | 用户已确认完成 |

### 英文语言文件

| Key | 当前英文值 | 核对结果 |
| --- | --- | --- |
| `sections.announcements.position` | Announcement {{ index }} of {{ total }} | 已存在且与记录一致 |

- 原记录中“英文基准文件不存在此 Key”属于迁移时的历史状态。
- 当前无需重复新增该 Key。
- 插值参数为 `index`、`total`，不涉及复数或 HTML。
- 当前文件中其余公告翻译 Key 仍存在。
- 其他语言后续需同步处理并保留已有译文。

### 调整与兼容性

- 公告序号使用完整句子翻译，不再通过 `general.slider.of` 拼接。
- 公告项由 Liquid 输出翻译后的 `aria-label`，最终使用 `escape`。
- JavaScript 不再覆盖公告项的 `aria-label`，仍更新 `aria-hidden`。
- 本次 JavaScript 翻译调整无需新增 Key，也无需向脚本传递翻译字符串。
- `block.settings.text` 属于商家配置，不迁移为固定翻译。
- 保留布局、CSS 类名、轮播参数、链接条件、区块属性及业务逻辑。
- 保留设置 ID、block type、schema 和编辑器文案。
- 保留原有 sticky 初始化脚本逻辑。
- 属性转义在最终输出位置执行。

### 旧 Key 清理表

| 旧 Key | 当前文件是否保留 | 是否可删除 | 原因 |
| --- | --- | --- | --- |
| `general.slider.of` | 是 | 否，当前保留 | 用户确认现有 Dawn 代码仍在使用；后续是否沿用取决于实际版本及调用 |

- 本模块不再依赖 `general.slider.of`。
- 存在其他有效引用，因此当前不删除该 Key。
- 本次保留决定不代表已完成全主题翻译引用核查。
- 本轮不删除任何旧 Key。

### 验证结果

#### 人工对照与源码检查

- 已人工确认目标 Key、英文文案及 `index`、`total` 占位符。
- 未发现该目标路径与当前提供结构存在明显冲突。
- 已检查提供的公告项 Liquid，确认序号翻译及属性转义。
- 已检查提供的 JavaScript，识别出硬编码英文及翻译标签覆盖问题。
- 用户已确认完整 section 源码检查及修改应用。
- 用户已确认移除 JavaScript 中的序号拼接及 `aria-label` 重复赋值。

#### 页面验证

以下由用户确认完成：

- 初始化后公告项 `aria-label` 保留翻译结果。
- 按钮切换、滚动及自动播放后，公告项 `aria-label` 仍保留翻译结果。
- 单条／多条公告显示正常。
- 切换按钮、公告链接及读屏序号已验证。

#### 尚未完成

- 尚无可核实的工具校验结果。
- 特殊字符专项验证尚未完成。
- 其他语言文件尚未同步核查。
- 未完成全主题直接引用及动态引用核查。
- 页面验证不额外推定为线上发布确认。

### 待办

- [x] 确认 `sections.announcements.position` 存在于当前提供文件。
- [x] 确认 `general.slider.of` 仍保留。
- [x] 用户核查当前完整 `sections/announcement-bar.liquid`。
- [x] 核查相关 JavaScript，发现硬编码英文及翻译标签覆盖问题。
- [x] 确认公告项 Liquid 使用 `sections.announcements.position` 输出 `aria-label`，且使用 `escape`。
- [x] 提供 JavaScript 最小修改方案。
- [x] 用户确认已替换 `updateAria()`，移除序号拼接及 `aria-label` 重复赋值。
- [x] 用户验证初始化、按钮切换、滚动及自动播放后，公告项 `aria-label` 仍保留翻译结果。
- [x] 用户验证单条／多条公告、切换按钮、公告链接及读屏序号。
- [x] 根据用户确认的现有 Dawn 引用，决定当前保留 `general.slider.of`。
- [ ] 对最终文件执行可用工具检查。
- [ ] 验证包含特殊字符的公告文字及链接。
- [ ] 同步其他语言文件并保留已有译文。
- [ ] 在全主题清理阶段核查其他直接及动态翻译引用。

### 本模块结论

英文翻译迁移及 JavaScript 覆盖问题已由用户确认应用，并完成所列页面验证。

当前剩余事项为工具校验、特殊字符专项验证及其他语言同步。`general.slider.of` 因现有 Dawn 代码仍有引用而保留。

---

## 022：Collection list

### 当前状态

- 用户已确认本次修改的源码和实际网页测试通过。
- 目标 Key 已确认存在于此前提供的英文语言文件中，文案及复数结构与记录一致。
- 本次迁移按用户确认记录为已验证通过，不再标记为“源码应用待确认”。
- 本记录不代表完整 section、相关依赖或全主题均已完成核查。
- 本次未重新获取源码或执行工具检查；源码及网页通过状态来自用户确认。

### 修改范围

| 文件 | 调整 | 当前状态 |
| --- | --- | --- |
| `snippets/collection-list-content.liquid` | 迁移标题、查看全部按钮、未选择集合提示的 Key；翻译输出添加 `escape` | 用户确认源码及网页测试通过 |
| `snippets/collection-list-card.liquid` | 迁移商品数量 Key；保留 `count` 参数，翻译输出添加 `escape` | 用户确认源码及网页测试通过 |
| `locales/en.default.json` | 在 `collections.list` 下合入对应翻译 | 目标 Key、文案及复数结构已确认 |
| `sections/collection-list.liquid` | 原记录提供的 `render` 调用行无需修改 | 本轮功能测试通过；完整文件核查范围未单独确认 |
| `snippets/list-layout-wrapper.liquid` | 用户曾确认此前已重构 | 历史重构已确认；本轮未单独记录依赖文件核查结果 |

### Key 迁移表

| 旧 Key | 新 Key | 引用文件 | 当前状态 |
| --- | --- | --- | --- |
| `collection_listing.title` | `collections.list.general.title` | `snippets/collection-list-content.liquid` | 本次迁移源码及网页测试通过 |
| `collection_listing.view_all` | `collections.list.view_all` | 同上 | 本次迁移源码及网页测试通过 |
| `collection_listing.none_selected` | `collections.list.general.none_selected` | 同上 | 本次迁移源码及网页测试通过 |
| `collection_listing.product_count` | `collections.list.product_count` | `snippets/collection-list-card.liquid` | 本次迁移源码及网页测试通过 |

### 英文语言文件

| Key | 当前英文值 | 核对结果 |
| --- | --- | --- |
| `collections.list.general.title` | Collections | 已存在且一致 |
| `collections.list.general.none_selected` | No collections selected. | 已存在且一致 |
| `collections.list.view_all` | View all collections | 已存在且一致 |
| `collections.list.product_count.one` | {{ count }} product | 已存在且一致 |
| `collections.list.product_count.other` | {{ count }} products | 已存在且一致 |

- 原记录中“不存在 `collections.list`”属于迁移时的历史状态。
- 当前无需重复新增上述 Key。
- `collections.list.view_all` 不复用 `collections.general.view_all`，后者为“View all products”，语义不同。
- `product_count` 保留 `one` / `other` 复数结构，并通过 `count: item.all_products_count` 传入数量。
- 其他语言仍需确认是否同步，处理时保留已有译文。

### 调用关系

以下沿用原记录，作为后续回归测试的范围说明，不视为新增的完整源码审查结论：

- `collection-list` section 将 `section` 和 `section.settings.collections` 传给 `collection-list-content`。
- 非主列表分支由 `collection-list-content` 调用 `collection-list-card`。
- `collection-list-content` 在满足条件时调用 `list-layout-wrapper`。
- `collection-list-content` 支持 `is_main` 与 `rendered_items`。
- 主列表调用方及 `rendered_items` 生成代码未单独记录核查结果。
- `collection-list-card` 支持 `is_main`，本轮不改变参数传递或标题层级逻辑。

### 调整要求与兼容性

本轮迁移遵循以下范围，用户已确认源码及网页整体测试通过：

- 保留布局、CSS、类名、条件判断及业务逻辑。
- 保留 setting id、配置结构及已有 `render` 参数。
- `heading`、`subheading` 属于商家配置，不迁移。
- `item.title` 属于集合资源内容，不迁移。
- 四处翻译按普通文本输出，在 `t` 后添加 `escape`。
- 商品数量仍仅在 `item.all_products_count > 0` 时显示。
- 原记录未在所提供 snippet 中发现其他硬编码前台界面文案，该结论不覆盖未提供文件。
- section 的 schema 不纳入本轮编辑器翻译调整。
- 完整 section、共享依赖及其他调用入口不因本次通过而自动视为全部核查完成。

### 旧 Key 清理表

以下保留情况以此前提供的语言文件为准，未新增删除确认：

| 旧 Key | 此前文件是否保留 | 是否可删除 | 原因 |
| --- | --- | --- | --- |
| `collection_listing.title` | 是 | 待全局核查 | 其他文件或动态引用可能仍在使用 |
| `collection_listing.view_all` | 是 | 待全局核查 | 同上 |
| `collection_listing.none_selected` | 是 | 待全局核查 | 同上 |
| `collection_listing.product_count` | 是 | 待全局核查 | 同上 |

- 此前提供文件仍保留整个 `collection_listing` 对象。
- `collection_listing.empty`、`pagination`、`previous`、`next` 也仍存在。
- 上述其他 Key 未在原记录提供的源码中引用，不代表全主题未使用。
- 本轮不删除任何旧 Key；源码和网页测试通过不等于旧 Key 已可安全删除。

### 验证结果

- [x] 已核对目标英文 Key、文案、复数分支及 `count` 占位符。
- [x] 已确认此前提供文件中四项旧 Key 仍保留。
- [x] 用户已确认本次修改的源码测试通过。
- [x] 用户已确认实际网页测试通过。
- [ ] 尚未单独记录各边界场景的测试覆盖情况。
- [ ] 尚未确认其他语言同步情况。
- [ ] 尚未完成全主题旧 Key 引用核查。
- [ ] 本次未重新执行自动化工具检查。

### 建议进一步测试

以下为补充回归建议，不否定当前已通过的结果；如已覆盖，可直接勾选，无需重复测试。

#### 优先：翻译与显示边界

- [ ] 默认标题：未填写自定义标题时，正确显示“Collections”。
- [ ] 商家自定义内容：填写 `heading`、`subheading` 后，原内容正常显示，未被默认翻译覆盖。
- [ ] 查看全部按钮：满足显示条件时文案和链接正确；不满足时按原逻辑隐藏。
- [x] 未选择集合：在可触发该分支的场景中正确显示“No collections selected.”。
- [ ] 商品数量为 0：数量文案按原逻辑隐藏。
- [x] 商品数量为 1：显示“1 product”。
- [x] 商品数量大于 1：显示对应数量及“products”。
- [ ] 特殊字符：含 `&`、引号等字符的翻译正常显示，无 HTML 注入或重复转义。

#### 其次：调用入口与布局回归

- [ ] 分别覆盖主列表和非主列表入口，确认 `is_main` 分支正常。
- [ ] 覆盖使用 `rendered_items` 的入口，确认内容正常、无遗漏或重复。
- [ ] 覆盖调用 `list-layout-wrapper` 的布局，确认展示及交互未受影响。
- [ ] 检查移动端和桌面端，确认长文案不导致溢出或按钮布局异常。
- [ ] 在主题编辑器中切换集合及相关显示设置，确认预览更新正常。

#### 后续：多语言与清理

- [ ] 切换已发布语言，确认新 Key 均有对应译文，无缺失翻译提示。
- [ ] 按各语言的复数规则验证商品数量，不能统一假定只需要 `one` / `other`。
- [ ] 全主题搜索旧 Key 和 `collection_listing`，同时检查动态拼接引用。
- [ ] 确认无引用后，再单独安排旧 Key 删除与回归测试。

---

## 023：Main article

### 当前状态

- 用户已手动确认本次修改的源码和实际网页测试通过。
- 本次迁移不再标记为“源码应用待确认”。
- 四个目标 Key 已确认存在于此前提供的英文语言文件中，文案及作者插值与记录一致。
- 本次未重新获取最终源码或执行工具检查；源码及网页通过状态来自用户确认。
- 相关依赖的历史核查结论继续保留，不因本次通过而自动扩展为完整主题核查通过。

### 修改范围

| 文件 | 调整 | 当前状态 |
| --- | --- | --- |
| `sections/main-article.liquid` | 迁移作者文案与侧栏无障碍标签 Key；添加 `escape` | 用户确认本次源码及网页测试通过 |
| `snippets/am-article-toc.liquid` | 将目录无障碍标签的硬编码兜底文案迁移为翻译 Key | 用户确认本次源码及网页测试通过 |
| `am-article-toc` 内的 JavaScript | 检查固定界面文案及翻译传递需求 | 原记录为无需修改；未新增单独复核记录 |
| `snippets/am-image-banner.liquid` | 检查固定前台文案及翻译引用 | 原记录为无需修改；未新增单独复核记录 |
| `snippets/am-article-comments.liquid` | 迁移评论标题 Key；标题与提交按钮添加 `escape` | 用户确认本次源码及网页测试通过 |
| `snippets/am-article-related.liquid` | 检查固定前台文案及翻译引用 | 原记录为无需修改；未新增单独复核记录 |
| `snippets/am-article-card.liquid` | 用户曾确认此前已重构 | 保留历史确认；未新增单独核查记录 |
| `locales/en.default.json` | 在 `blogs.article` 下合入对应翻译 | 目标 Key、文案及作者插值已确认 |

### Key 迁移表

| 旧 Key / 硬编码文案 | 新 Key | 引用文件 | 当前状态 |
| --- | --- | --- | --- |
| `article.meta.by_author` | `blogs.article.meta.by_author` | `sections/main-article.liquid` | 本次迁移源码及网页测试通过 |
| `article.sidebar.aria_label` | `blogs.article.sidebar.aria_label` | 同上 | 本次迁移源码及网页测试通过 |
| Table of contents | `blogs.article.table_of_contents.title` | `snippets/am-article-toc.liquid` | 本次迁移源码及网页测试通过 |
| `articles.settings.comments_header` | `blogs.article.comments.title` | `snippets/am-article-comments.liquid` | 本次迁移源码及网页测试通过 |

### 英文语言文件

| Key | 当前英文值 | 核对结果 |
| --- | --- | --- |
| `blogs.article.meta.by_author` | By {{ author }} | 已存在且一致 |
| `blogs.article.sidebar.aria_label` | Article sidebar | 已存在且一致 |
| `blogs.article.table_of_contents.title` | Table of contents | 已存在且一致 |
| `blogs.article.comments.title` | Comments | 已存在且一致 |

- 当前无需重复新增上述 Key。
- 作者文案保留 `author` 插值，调用参数为 `author: article.author`。
- 此前提供文件中，`blogs.article.comments` 同时包含 `title`、`one`、`other`。
- 标题调用与评论数量调用应保持区分；不能仅凭该混合结构判定渲染错误。
- 本次标题迁移不改变既有评论数量复数逻辑。
- 其他语言同步情况尚未单独确认，处理时保留已有译文。

### Main article

本轮修改范围如下，用户已确认源码及网页整体测试通过：

- 作者文案使用 `blogs.article.meta.by_author`，保留 `author: article.author`，最终结果添加 `escape`。
- 侧栏 `aria-label` 使用 `blogs.article.sidebar.aria_label`，添加 `escape`。
- 文章标题、正文、作者名称及标签属于资源内容，不迁移。
- 商家配置的侧栏标题、推广文案、分享标题及相关文章标题不迁移。
- 保留布局、类名、条件判断、`render` 参数、标题层级、业务逻辑及 JSON-LD。
- 保留原有面包屑和侧栏位置待办，不在本轮实施。
- schema 不纳入本轮编辑器翻译调整；其完整核查状态未单独确认。
- 原有 `promo_color_scheme` 变量保持不变，不在本轮清理。

### Am-article-toc

本轮修改范围及沿用的历史结论：

- `toc_heading_fallback` 加载 `blogs.article.table_of_contents.title`。
- `aria-label` 优先使用商家填写的 `toc_heading`，空值时使用翻译兜底，最后统一 `escape`。
- 商家未填写标题时，不额外渲染 `h2`。
- `toc_heading` 属于商家配置，不迁移。
- JavaScript 目录文字来自正文标题，不迁移。
- JavaScript 中的 `section` 为锚点 ID 技术兜底值，不翻译。
- 原记录判断无需向 JavaScript 传递新增翻译；本次未新增独立 JavaScript 审查记录。
- 保留目录生成、滚动定位、活动项标记和主题编辑器事件逻辑。
- CSS 未单独记录核查结果。

### Am-image-banner

以下沿用历史核查结论，不扩展为所有调用方均已核查：

- 所提供的 HTML/Liquid 中没有需要迁移的固定前台文案。
- `caption`、`heading`、`text`、`button_label` 由调用方传入；原记录中的文章侧栏调用来自商家设置。
- 保留 `text` 的 HTML 输出。
- `desktop_image.alt` 属于图片资源内容，保留原有 `escape`。
- LiquidDoc 英文示例不在前台渲染，不迁移。
- 技术属性值不翻译。
- 其他调用方如传入硬编码界面文案，应在对应调用方处理。

### Am-article-comments

本轮修改范围如下，用户已确认源码及网页整体测试通过：

- 评论标题由 `articles.settings.comments_header` 迁移为 `blogs.article.comments.title`，添加 `escape`。
- 提交按钮继续使用 `blogs.article.post`，仅添加 `escape`。
- 以下已有 Key 保持不变：
  - `blogs.article.comment_posted`
  - `blogs.article.name`
  - `blogs.article.email`
  - `blogs.article.message`
  - `blogs.article.post`
- 评论作者、正文及日期属于资源内容，不迁移。
- 保留分页、表单字段、成功提示、错误处理及评论开关逻辑。
- 不新增评论数量插值或复数结构。
- `label_t`、`text_t` 关联组件的内部解析、参数与转义，未单独记录核查结果。

#### `articles.settings.comments_header` 状态澄清

- 该 Key 曾用于前台评论标题，不应笼统标记为“可能仅用于编辑器”。
- 当前状态：本轮前台替换已由用户确认源码及网页测试通过。
- 其他前台调用、编辑器用途及动态引用仍需全局核查，不能据此直接删除。
- `articles.settings.show_comments` 的实际用途仍待单独核查。

### Am-article-related

以下沿用历史核查结论：

- 所提供的 HTML/Liquid 中没有固定前台文案或直接翻译引用。
- `heading` 由商家设置传入，不迁移。
- 不增加默认标题，保留标题为空时不显示标题的行为。
- 保留同标签优先、同博客文章补齐及排除当前文章的逻辑。
- `am-article-card` 此前已重构的状态来自用户历史确认，本次未新增独立审查记录。

### 关联文件核查范围

| 文件 | 当前状态 |
| --- | --- |
| `snippets/am-ratio-image.liquid` | 本记录中未提供源码，未单独核查 |
| `snippets/am-article-toc.liquid` | 本轮迁移已由用户确认源码及网页测试通过；JavaScript 结论沿用原记录 |
| `snippets/am-image-banner.liquid` | 原记录无需翻译修改；其他调用方未完成核查 |
| `snippets/am-social-icons.liquid` | 本记录中未提供源码，未单独核查 |
| `snippets/am-article-comments.liquid` | 本轮迁移已由用户确认源码及网页测试通过 |
| `snippets/am-pagination.liquid` | 本条记录范围内未单独核查 |
| `snippets/am-flash-success.liquid` | `text_t` 内部处理未单独记录核查结果 |
| `snippets/components-input.liquid` | `label_t` 内部处理未单独记录核查结果 |
| `snippets/components-textarea.liquid` | `label_t` 内部处理未单独记录核查结果 |
| `snippets/am-article-related.liquid` | 原记录无需翻译修改；未新增独立审查记录 |
| `snippets/am-article-card.liquid` | 用户曾确认此前已重构；未新增独立审查记录 |

### 旧 Key 清理表

以下保留情况以此前提供的语言文件为准，未新增删除确认：

| 旧 Key | 此前文件是否保留 | 是否可删除 | 原因 |
| --- | --- | --- | --- |
| `article.meta.by_author` | 是 | 待全局核查 | 其他文件或动态引用可能仍在使用 |
| `article.sidebar.aria_label` | 是 | 待全局核查 | 同上 |
| `articles.settings.comments_header` | 是 | 待全局核查 | 本轮前台替换已通过，但其他前台或编辑器用途尚未确认 |

- 此前提供文件仍保留顶层 `article`、`articles` 及上述旧 Key。
- 本轮不删除任何旧 Key 或对象。
- Table of contents 原为硬编码文案，无旧 Key 可删除。
- `blogs.article.comment_posted` 与 `blogs.article.success` 此前文案相同，但引用及语义尚未完成核查，不据此合并。
- 本轮测试通过不等于旧 Key 已可安全删除。

### 验证结果

- [x] 已核对四个目标 Key、英文文案及 `author` 占位符。
- [x] 已确认此前提供文件中三项旧 Key 仍保留。
- [x] 已明确 `articles.settings.comments_header` 存在历史前台调用。
- [x] 用户已手动确认本次修改的源码测试通过。
- [x] 用户已手动确认实际网页测试通过。
- [ ] 各边界场景的覆盖情况尚未逐项记录。
- [ ] 关联组件内部的翻译解析及转义尚未单独记录核查结果。
- [ ] 其他语言同步情况尚未确认。
- [ ] 全主题旧 Key 引用核查尚未完成。
- [ ] 本次未重新执行自动化工具检查。

### 建议进一步测试

以下为补充回归建议，不否定当前已通过的结果；如已覆盖，可直接勾选，无需重复测试。

#### 优先：本轮翻译与无障碍输出

- [x] 作者文案：正常显示作者名称，无未替换的 `{{ author }}`。
- [ ] 特殊字符：作者名称和自定义标题含 `&`、引号等字符时，显示正确，无重复转义。
- [ ] 侧栏：开启与关闭状态正常；开启时检查实际 `aria-label`，不能仅通过视觉判断。
- [ ] 目录自定义标题：可见标题和无障碍标签均使用商家配置。
- [ ] 目录空标题：无障碍标签使用翻译兜底，不额外显示 `h2`。
- [x] 评论标题：正确显示“Comments”，无缺失翻译提示。
- [ ] 若存在评论数量调用：分别验证 0、1、多个评论，确认未误用标题 Key 或破坏复数逻辑。

#### 优先：评论表单状态

- [ ] 评论关闭、无评论和已有评论时，显示符合原逻辑。
- [ ] 表单姓名、邮箱、正文标签及提交按钮正常翻译。
- [ ] 必填校验、无效邮箱及提交错误提示可读，输入值回填正常。
- [ ] 提交成功提示及需要审核时的提示正常，无原始 Key 外露。
- [ ] 评论分页正常，翻页后文案及评论列表无异常。
- [ ] 检查 `label_t`、`text_t` 关联组件，确认翻译不会遗漏或重复转义。

#### 其次：目录与关联内容回归

- [ ] 分别覆盖无正文标题、仅有 `h2`、同时包含 `h2` / `h3` 的文章。
- [ ] 验证目录标题级别选项、锚点跳转、活动项标记及滚动定位。
- [ ] 在主题编辑器中修改目录设置，确认重新加载后正常。
- [ ] 相关文章标题为空及自定义标题时，展示符合原逻辑。
- [ ] 相关文章卡片、侧栏推广和分享组件未出现缺失翻译。
- [ ] 移动端及桌面端无长文案溢出、遮挡或布局异常。

#### 后续：多语言与清理

- [ ] 切换已发布语言，确认四个新 Key 均有对应译文。
- [ ] 验证作者插值在不同语言中的词序和标点。
- [ ] 按各语言规则验证已有评论数量复数调用。
- [ ] 全主题搜索三项旧 Key，并检查动态拼接引用和编辑器用途。
- [ ] 确认无引用后，再单独安排旧 Key 删除与回归测试。

### 结论

023：Main article 本次翻译 Key 迁移已由用户确认源码及实际网页测试通过。

后续重点为无障碍标签、评论表单状态、关联组件、多语言及旧 Key 清理核查；这些补充事项不影响本轮已通过的记录。

---

## Part3 当前汇总

| 记录 | 英文目标 Key | 对应旧 Key | 最终源码 | 工具校验 | 页面验证 |
| --- | --- | --- | --- | --- | --- |
| 021：Announcement bar | 已确认存在且与记录一致 | 已保留，Dawn 代码仍有引用 | 用户已核查并确认应用 | 未执行 | 用户已验证，特殊字符专项待补 |
| 022：Collection list | 已确认存在且与记录一致 | 已保留 | 用户已核查并确认通过 | 未执行 | 用户已测试通过，边界场景覆盖未逐项记录 |
| 023：Main article | 已确认存在且与记录一致 | 已保留 | 用户已核查并确认通过 | 未执行 | 用户已测试通过，边界场景覆盖未逐项记录 |

**结论：Part3 的目标英文翻译 Key 均已确认存在且与记录一致，三项记录的源码应用及页面验证均已获用户确认。工具校验尚未执行，关联组件、边界场景及多语言覆盖仍需按各条记录补充确认，不代表全主题核查完成。当前无可确认删除的旧 Key。**

## 官方参考

- [Shopify 前台语言文件、插值与复数](/docs/storefronts/themes/architecture/locales/storefront-locale-files)
- [Shopify Theme Check](/docs/storefronts/themes/tools/theme-check)