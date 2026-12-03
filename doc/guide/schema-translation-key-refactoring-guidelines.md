# Shopify 主题 Schema 翻译 Key 重构规范

## 1. 项目背景与目标

本主题基于 Dawn 开发，前台翻译与 Schema 翻译分别维护。

本规范用于：

- 统一 Section、Block、设置和预设的翻译路径。
- 将语义和上下文一致的重复编辑器文案整合到公共分类。
- 区分全局设置、公共设置和模块专属设置。
- 规范选项命名、设置族与共享词元。
- 保护配置兼容性和商家保存内容。
- 明确旧 key 清理、多语言同步和验证流程。

本文档是目标规范，不代表相关迁移已经完成。

此前生成的代码、迁移记录和验证描述不能代替实际文件检查。每次修改前必须读取当前文件。

## 2. 当前阶段与执行策略

### 第一阶段：模块归属整理

主要处理：

- 硬编码编辑器文案提取。
- 模块翻译路径整理。
- 位置编号选项改为语义 key。
- Schema 与语言文件配对。

### 第二阶段：公共翻译整合

主要处理：

- 检查多个 Section 和 Block 中的重复文案。
- 将语义、上下文一致的标签和选项整合到 sections.all。
- 保留模块专属默认内容和说明。
- 同步其他 Schema 语言。
- 全局核查后清理旧 key。

本轮公共化不是重新设计设置，也不是统一前台行为。

**核心原则：标签按语义共享，默认内容按模块保留；共享翻译不等于共享配置。**

## 3. 修改范围

### 纳入范围

- locales/en.default.schema.json。
- 已有的其他 locales/*.schema.json。
- config/settings_schema.json 中支持翻译的属性。
- sections/*.liquid 中支持翻译的 Schema 属性。
- blocks/*.liquid 中支持翻译的 Schema 属性，如项目存在。
- 上述范围内的硬编码编辑器文案。

### 默认不修改

- 前台语言文件和前台翻译调用。
- 商家填写并保存的内容。
- 商品、集合、文章等内容资源。
- 前台布局、样式及业务逻辑。
- 设置结构与配置标识符。
- Schema 内用于前台翻译的 locales 对象。
- settings_data.json。
- JSON 模板和 Section group 中的保存数据。

### 保存数据的例外

如果保存数据中存在明确的旧翻译引用，例如保存的 Section 名称引用旧预设 key，可以在确认必要性后定点迁移该字符串。

不得改动：

- 实例 ID。
- Section 或 Block type。
- 商家设置值。
- 保存数据结构。

不能对保存数据进行无差别字符串替换。

## 4. AI 执行要求

1. 先读取当前 Schema、对应语言子树和公共依赖。
2. 检查实际翻译引用及硬编码文案。
3. 核对目标属性是否支持 Schema 翻译。
4. 优先复用已有且语义、上下文合适的 key。
5. 同步修改 Schema 引用和语言文件。
6. 不把文案润色隐藏在 key 重构中。
7. 不修改 setting id、Block type、选项 value 或文件名。
8. 不修改设置类型、非文案默认值、范围、步长、顺序、数量限制或可见条件。
9. 不修改商家已保存内容。
10. 不为了消除 Dawn 痕迹而重命名合理的现有 key。
11. 文件不完整时，只输出局部补丁，不冒充完整文件。
12. 未实际执行的检查必须标记“未执行”。
13. 不继承上一轮或其他模块的验证结论。
14. 不声称完成全主题检查，除非实际获得并检查完整主题。
15. 输出迁移表、旧 key 清理状态、验证范围及待办。
16. 将“生成代码”“通过代码块验证”“写入主题”“编辑器验收”明确区分。
17. 目标路径是否存在尚未确认时，不静默覆盖。
18. 本次发现但不属于翻译重构的问题，单独列出，不顺手修改。

### 文件提供方式

每轮可以按模块或公共设置族提供：

- 一个或多个 Section 的完整 Schema。
- 对应英文语言子树。
- 使用的公共翻译子树。
- 已有其他语言的对应子树。
- 上一轮迁移记录，如有。

公共化时，应尽量一次提供同一候选设置的全部引用模块。

缺少依赖时，先列出准确路径，不猜测文案或声称已完成检查。

## 5. 文案归属原则

| 文案类型 | 处理方式 |
| --- | --- |
| 编辑器名称、标签、说明 | Schema 语言文件 |
| 支持翻译的选项标签及分组 | Schema 语言文件 |
| 支持翻译的占位符、单位 | 按属性及类型支持情况处理 |
| 支持翻译的默认文案 | 单独审查，通常保留模块上下文 |
| 商家保存的标题、正文 | 不修改 |
| 前台固定界面文案 | 按前台翻译规范处理 |
| 配置标识符和非文案配置值 | 不翻译 |
| 纯数字选项标签 | 通常保留原值 |
| 示例 URL、px、% 等 | 不强制提取，按实际价值判断 |

不能仅根据 key 中包含 settings、schema、label 等词判断归属。

必须检查实际文件位置、引用方式和用途。

## 6. 总体分类

| 路径 | 用途 |
| --- | --- |
| settings_schema.<group> | 主题全局设置 |
| sections.<section_key> | Section 自身及内部 Block 的专属文案 |
| sections.all | Section、Block 可复用的编辑器文案 |
| sections.all.settings | 公共设置及设置族 |
| blocks.<block_key> | 独立主题 Block 的专属文案 |

本项目沿用 sections.all：

- 不新增功能重复的 shared 顶层分类。
- 独立主题 Block 可复用 sections.all 下语义合适的公共设置。
- 不创建没有实际内容的空分类。
- 不为追求层级一致而移动所有已有公共节点。

这些路径是项目约定，不是 Shopify 强制结构。

## 7. 全局设置与 Section 公共设置的边界

### settings_schema

用于 config/settings_schema.json 中的主题全局设置。

例如：

- 全局页面宽度。
- 全局 Section 间距。
- 全局网格水平、垂直间距。
- 全局字体、配色等设置。

### sections.all

用于多个 Section 或 Block 可复用的编辑器文案。

例如：

- Section 宽度选择。
- 移动端列数。
- 通用标题标签。
- 轮播自动播放标签。
- 公共分页设置。

### sections.<section_key>

用于模块专属文案。

例如：

- Section 名称。
- 模块专属布局选项。
- 默认标题和副标题。
- 模块特有的限制说明。

### 不因相同单词跨层合并

全局“页面宽度数值”和 Section“页面宽度／全宽选择”是不同设置。

- 全局数值标签可保留在 settings_schema.layout。
- Section 宽度选择使用 sections.all.settings.width。
- Section 布局分组可复用已有 sections.all.layout。

设置读取全局配置，不代表其翻译必须引用 settings_schema。

共享翻译 key，也不代表共享设置值或作用范围。

本轮不主动将 settings_schema 下的翻译与 sections.all 合并。若确有跨层共享需求，应另行评估。

## 8. 公共化的判断标准

### 必须同时满足

1. 已有实际复用需求，而非假设以后会用。
2. 文案含义一致。
3. 翻译上下文一致。
4. 目标属性支持翻译。
5. 公共 key 的名称能准确描述全部引用。
6. 已检查已有译文及目标路径冲突。
7. 共享后不会丢失必要的上下文。

### 不能单独作为共享依据

- setting id 相同。
- 英文碰巧相同。
- 设置类型相同。
- 位于同一个布局分组。
- 前台视觉效果相似。
- 都包含 heading、width 或 autoplay 等单词。

### 复用范围

公共 key 可以服务：

- 多个 Section。
- 多个 Block。
- 同一模块内确有相同语义的重复设置。

通常优先整理多个实际引用点，不为单个设置预先建立公共体系。

## 9. 常见设置的公共化建议

| 设置 | 默认建议 | 前提 |
| --- | --- | --- |
| heading.label | 可公共化 | 都表示内容标题 |
| subheading.label | 可公共化 | 都表示副标题，不混用眉题、描述等概念 |
| columns_mobile.label | 可公共化 | 都表示移动端列数，文案一致 |
| columns_desktop.label | 可公共化 | 都表示桌面端列数，文案一致 |
| enable_autoplay.label | 按功能组成设置族 | 轮播与视频分开 |
| autoplay_interval.label | 按功能组成设置族 | 时间含义和标签单位一致 |
| heading.default | 通常模块专属 | 默认内容体现模块用途 |
| subheading.default | 通常模块专属 | 默认内容体现模块用途 |
| info | 逐项判断 | 常包含模块行为或限制 |
| placeholder | 逐项判断 | 输入用途和上下文必须一致 |

以下为候选路径，不代表已经创建或完成迁移：

| 用途 | 候选路径 |
| --- | --- |
| 标题标签 | sections.all.settings.heading.label |
| 副标题标签 | sections.all.settings.subheading.label |
| 移动端列数 | sections.all.settings.columns_mobile.label |
| 桌面端列数 | sections.all.settings.columns_desktop.label |
| 轮播自动播放 | sections.all.settings.carousel.enable_autoplay.label |
| 轮播切换间隔 | sections.all.settings.carousel.autoplay_interval.label |

新增前必须检查现有公共结构，优先复用合理节点。

## 10. 同一设置可拆分翻译归属

不要求一个设置的所有属性存放在同一子树。

例如：

- heading.label 引用公共标题标签。
- heading.default 保留模块专属默认标题。
- heading.info 根据实际含义决定公共或专属。

不得为了共享 label，把整个 heading 对象都移入公共分类。

不同模块使用相同 label 时，仍可以拥有不同的：

- 设置类型。
- 默认内容。
- 范围和步长。
- 选项 value。
- 前台表现。

只要标签本身在各上下文中准确，就不必统一这些配置。

## 11. 自动播放及其他功能设置族

### 轮播与视频分开

轮播自动播放和视频自动播放不是同一上下文，不共用同一个 autoplay key。

轮播设置可归入：

- sections.all.settings.carousel.enable_autoplay.label。
- sections.all.settings.carousel.autoplay_interval.label。

视频设置应使用独立的视频上下文，具体路径以实际结构为准。

### 时间设置必须区分

以下概念不能混用：

- 幻灯片停留或切换间隔。
- 切换动画持续时间。
- 自动播放启动延迟。

标签含单位时，必须检查单位一致。

如果单位由独立的 unit 属性显示，也要分别核对 label 和 unit 的支持情况及文案。

不能在 key 重构中顺便把“Auto-play interval (seconds)”改成“Interval”并新增 unit，除非作为明确批准的独立修改。

## 12. 模块专属路径

### Section

| 用途 | 推荐路径 |
| --- | --- |
| 名称 | sections.<section_key>.name |
| 设置标签 | sections.<section_key>.settings.<setting_key>.label |
| 设置说明 | sections.<section_key>.settings.<setting_key>.info |
| 默认文案 | sections.<section_key>.settings.<setting_key>.default |
| 单个预设名称 | sections.<section_key>.presets.name |
| 单个预设分类 | sections.<section_key>.presets.category |

多个预设可使用：

- sections.<section_key>.presets.<preset_key>.name。
- sections.<section_key>.presets.<preset_key>.category。

不为统一层级而强制迁移合理的现有单预设结构。

预设分类只有在实际重复、含义一致且已有规划时才抽公共，不自行猜测公共分类路径。

### Section 内部 Block

| 用途 | 推荐路径 |
| --- | --- |
| 名称 | sections.<section_key>.blocks.<block_key>.name |
| 设置标签 | sections.<section_key>.blocks.<block_key>.settings.<setting_key>.label |
| 设置说明 | sections.<section_key>.blocks.<block_key>.settings.<setting_key>.info |
| 默认文案 | sections.<section_key>.blocks.<block_key>.settings.<setting_key>.default |

设置 key 优先参考实际 setting id。

Block key 优先参考实际 Block type。

翻译 key 不必与标识符完全一致，但不得为统一路径而修改实际标识符。

### 无 id 的编辑器说明

Header、Paragraph 使用语义名称，例如：

- settings.media_content_header.content。
- settings.layout_header.content。
- settings.button_1_header.content。

不新增无上下文的 header_1、paragraph_2。

明确表示第一组、第二组按钮的数字可以保留。

## 13. 公共设置的两种模式

### 普通设置与 options

独立公共设置使用：

- sections.all.settings.<setting_key>.label。
- sections.all.settings.<setting_key>.info。
- sections.all.settings.<setting_key>.options.<option_key>.label。

例如宽度：

- sections.all.settings.width.label。
- sections.all.settings.width.options.page.label。
- sections.all.settings.width.options.full.label。

翻译 key 使用 page、full，不要求实际 value 与其一致。

实际 value 如 am-page-width、am-full-width 必须保留。

### 设置族与 tokens

多个同类设置共享稳定选项文案时，可以建立设置族：

- 设置族中保存各设置标签。
- tokens 保存共享选项文案。
- tokens 的叶子直接为字符串，不增加 label。

例如：

- sections.all.settings.font_size.heading_size.label。
- sections.all.settings.font_size.text_size.label。
- sections.all.settings.font_size.tokens.small。
- sections.all.settings.font_size.tokens.medium。
- sections.all.settings.font_size.tokens.large。

### tokens 使用约束

1. 仅在同类设置中共享。
2. 不同设置可以只使用词元子集。
3. 共享标签不代表共享 CSS 尺寸或配置值。
4. 不把图片大小、间距等文案放入 font_size.tokens。
5. 翻译上下文不同时应拆分。
6. 不创建暂时没有用途的词元。
7. 存在 Extra extra large 选项时，再按实际需求增加对应词元。
8. 修改共享词元前检查全部引用。

options 与 tokens 是不同用途的结构，不强行合并。

仅有多个 label 的设置族不必创建 tokens。

## 14. 选项语义化命名

### 不新增位置编号

不再新增：

- options__1。
- options__2。
- options__3。

推荐使用：

- options.subtitle.label。
- options.uppercase.label。
- options.carousel.label。
- options.grid.label。

位置编号不会自动绑定数组位置。

### 映射步骤

1. 核对实际选项 value。
2. 核对标签含义和设置用途。
3. 确定稳定语义名称。
4. 必要时转换为 snake_case。
5. 保留实际 value。
6. 不根据旧编号猜测映射。

### 数字选项

纯数字标签如 1、2，通常保留硬编码，不强制提取。

已有合理的 one、two 翻译路径不必仅为形式一致而回退；如果要简化，应作为明确迁移处理并核查旧引用。

有明确业务含义的编号，如 button_1、button_2，可以保留。

## 15. 已有公共结构的保护

下列既有结构可以继续使用：

- sections.all.padding。
- sections.all.colors。
- sections.all.layout。
- sections.all.settings.width。
- sections.all.settings.font_size。
- sections.all.settings.pagination。

不要求本轮全部移动到 sections.all.settings。

如果现有 sections.all.layout 是字符串，不能直接在它下面新增子节点。

需要布局设置族时，应选择不冲突的路径，例如 sections.all.settings.layout，并先确认实际需求。

同一路径不能同时是字符串和父对象。

公共化不是把所有布局相关词汇塞进同一个 layout 分类。

## 16. 已有模块约定

### Rich text

- 保留文件名 rich-text.liquid。
- 保留 sections.rich-text。
- 不为 snake_case 改成 rich_text。
- 不再以 rich-text-v2 作为当前目标分类。
- 当前 text_alignment 设置保留标签，不恢复旧下拉框选项。
- 宽度、字号、间距、配色和布局分组可继续复用既有公共路径。
- 所有候选旧 key 仍需全局核查后删除。

### 不同 Section 的边界

product-recommendations 与 related-products 等独立模块：

- 可以复用准确的公共标签。
- 不因功能相似而合并模块翻译子树。
- 不因新建模块 key 而删除另一个模块的翻译。
- 功能和代码是否重复，需另行检查实际实现。

## 17. 支持属性与格式规则

迁移前查阅 Shopify 当前文档，并结合具体设置类型检查。

常见支持范围包括：

- 全局设置组、Section 和 Block 的 name。
- 设置的 label、info。
- 选项标签及 select 支持的 group。
- 部分设置类型的 placeholder。
- range 的 unit。
- Header、Paragraph 的 content。
- 预设的 name、category。
- 部分设置类型的 default。

注意：

1. 不把所有 Schema 字符串替换为翻译引用。
2. 不给设置类型添加不支持的属性。
3. Schema 使用 t: 引用，不使用 Liquid t 过滤器。
4. 不套用前台插值、复数或 _html 命名规则。
5. 不在引用后添加 escape 或 json。
6. 保留目标属性支持的 Markdown、HTML 和链接格式。
7. 富文本默认内容仍须符合设置类型格式。
8. setting.default 与 Section 的 default 配置对象不同。
9. 不自动翻译 presets.settings 中的所有值。
10. 翻译引用能解析，不等于该属性支持翻译。

文本默认值改为翻译引用时：

- 保持英文解析后的原文不变。
- 单独检查新实例的默认内容。
- 不改写已有实例的保存内容。

## 18. 文案冲突处理

### 语义和英文均一致

可以共享，仍须检查其他语言译文。

### 语义一致但英文不同

例如：

- Mobile columns。
- Number of columns on mobile。

不在纯 key 重构中静默统一。

应选择：

- 暂时保留不同 key。
- 或明确提出文案统一方案，经确认后执行。

### 英文相同但上下文不同

保留独立 key。

不能仅靠英文全文相等判断可共享。

### 其他语言译文冲突

即使英文完全一致，其他语言也可能因上下文不同而采用不同译文。

必须：

1. 列出冲突路径和译文。
2. 判断是措辞差异还是语义差异。
3. 无法确认时保留独立 key。
4. 不以“英文一样”为由自动选取某个译文。

### 共享 key 文案修改

修改已有公共文案前，必须列出影响的引用范围。

不把影响多个模块的文案修改隐藏在某个 Section 的迁移中。

## 19. 路径与命名安全

### 新增 key

- 使用语义明确的英文。
- 新路径片段优先 snake_case。
- 末级通常对应 label、info、default、content 等属性。
- tokens 叶子直接保存字符串。
- 保留合理的已有模块名，如 rich-text。
- 不为形式统一进行大规模改名。

### 合并检查

- 不创建重复 JSON 键。
- 不创建第二个 sections、settings 或 blocks。
- 新增对象前检查目标路径。
- 目标路径已有不同文案时不静默覆盖。
- 同一路径不能既为字符串又为对象。
- 局部对象须明确合并位置。
- 无法确认完整文件时，不输出声称可以整文件覆盖的版本。

## 20. 多语言策略

当前计划优先维护：

- locales/en.default.schema.json。
- locales/zh-CN.schema.json。

Schema 语言文件只允许一个默认文件。

英文与中文的维护目标是：

- 对应 key 路径一致。
- 各语言译文准确。
- 不用英文覆盖中文或其他语言。
- 不因缺少翻译而伪称该语言已完成支持。

如主题中仍存在其他 *.schema.json：

1. 先列出实际语言文件。
2. 同步迁移已有译文。
3. 缺失译文如实记录。
4. 不未经确认删除整份语言文件。
5. 未同步的语言明确列为待办。
6. 英文含义改变时，标记对应译文需要审校。

可先讨论并稳定英文结构，但未同步其他现有语言前，不将整体迁移标记为完成。

Schema 翻译与前台语言支持独立，完成中英文 Schema 不代表前台已经完成双语。

## 21. 公共化迁移流程

1. 读取相关 Schema、语言子树和公共依赖。
2. 收集重复设置的实际引用位置。
3. 比较英文文案、属性、用途、单位和上下文。
4. 比较已提供语言的译文。
5. 分类为：
   - 可直接共享。
   - 需要确认文案统一。
   - 上下文不同，保留独立。
   - 信息不足，待核查。
6. 检查已有公共 key，避免重复建设。
7. 确定普通设置或功能设置族。
8. 添加或复用公共翻译。
9. 修改本轮实际提供模块的 Schema 引用。
10. 保留模块专属默认值和说明。
11. 对比非文案配置，确认兼容性。
12. 同步已提供的其他语言。
13. 检查剩余旧引用。
14. 满足清理条件后删除旧叶子 key。
15. 执行可用检查并更新迁移记录。

不必先重写整个语言文件，再开始逐组公共化。

## 22. 废弃翻译清理

### 基本原则

确认废弃的 key 直接删除，不再设计新命名。

但：

- 当前模块未使用，不等于全主题无引用。
- label 已公共化，不代表同对象下的 default 和 info 已废弃。
- 名称包含 deprecated，不代表已经无依赖。
- 翻译子树存在，不代表对应 Section 仍然存在或仍在使用。

### 可以删除的条件

1. 已核对当前 Schema。
2. 已搜索完整主题中的具体 key 和父路径。
3. 已检查其他 Section、Block 和全局设置。
4. 已检查保存数据中的翻译引用。
5. 已确认没有剩余依赖。
6. 其他 Schema 语言同步处理。
7. 删除父对象前确认全部子项均可删除。

搜索时匹配精确路径，避免把 settings.text 与 settings.text_style 混淆。

### 无法全局核查时

- 添加或复用目标 key。
- 修改当前模块引用。
- 暂时保留旧 key。
- 标记“待全局核查后删除”。

### 公共化后的局部删除

例如 heading.label 已迁移，但 heading.default 仍被使用：

- 只能删除确认无引用的 label 叶子。
- 必须保留 heading.default。
- 不删除整个 heading 对象。

## 23. 验证要求

### 静态检查

- JSON 可解析。
- 无重复键。
- 无路径类型冲突。
- Schema 结构有效。
- 翻译引用对应字符串。
- 目标属性支持翻译。
- 新增公共 key 没有不必要的重复。
- id、type、value 和配置结构未改变。
- 文案默认值解析后保持原意。

JSON 可解析本身不能证明没有重复键，应使用能检测重复键的方式单独检查。

### Theme Check

重点关注：

- ValidSchemaTranslations。
- MatchingSchemaTranslations。
- JSON 和 Schema 相关检查。

工具通过不代表：

- 所有译文准确。
- 所有属性都支持翻译。
- 所有旧 key 都可删除。
- 完整主题已经检查。
- 编辑器已经验收。

代码块验证、完整主题 Theme Check 和编辑器验证分别记录。

### 主题编辑器

检查：

- Section、Block 名称。
- 标签、说明和选项。
- 分组标题。
- 预设名称和分类。
- 新实例默认内容。
- 可见条件。
- 不同可用编辑器语言。
- 已有实例配置及保存内容。
- 相关前台功能未受影响。

### 历史检查记录

只有本轮实际执行并有结果的检查才能标记通过。

不能因为历史回复写过“已验证”，就认为当前文件或本轮补丁已经通过验证。

## 24. 每次修改的输出要求

### 24.1 文件状态

分别列出：

- 实际写入的文件。
- 已生成补丁但未写入的文件。
- 建议修改但尚未提供的文件。

未写入文件时，明确写“实际修改文件：无”。

### 24.2 代码交付

根据实际输入提供：

- 可替换的完整 Schema，或明确标注的局部修改。
- 标明合并位置的语言补丁。
- 不冒充完整语言文件。
- 不省略需要保留的配置后声称可以整段覆盖。

### 24.3 公共化决策表

| 候选设置 | 当前文案及用途 | 处理 | 原因 |
| --- | --- | --- | --- |
| 待填写 | 待填写 | 共享 / 保留 / 待确认 | 待填写 |

### 24.4 Key 迁移表

| 旧 key / 硬编码 | 新 key | 引用位置 | 状态 |
| --- | --- | --- | --- |
| 待填写 | 待填写 | 待填写 | 已修改 / 建议 / 待核查 |

“已修改”必须说明是生成补丁还是实际写入。

### 24.5 旧 key 清理表

| 旧 key | 清理结论 | 原因 |
| --- | --- | --- |
| 待填写 | 可删除 / 待全局核查 / 保留 / 不适用 | 待填写 |

明确区分：

- 仅删除 label。
- 保留 default 或 info。
- 整个对象是否可以删除。

### 24.6 文案与译文冲突

列出：

- 原路径及文案。
- 目标路径及已有文案。
- 受影响语言。
- 处理决定或待确认项。

无冲突仅在检查范围明确时声明。

### 24.7 验证结果

| 项目 | 状态 | 说明 |
| --- | --- | --- |
| JSON 解析 | 未执行 | 待填写 |
| 重复键与路径冲突检查 | 未执行 | 待填写 |
| Schema 结构检查 | 未执行 | 待填写 |
| 翻译引用检查 | 未执行 | 待填写 |
| 属性翻译支持核查 | 未执行 | 待填写 |
| 配置兼容性对比 | 未执行 | 待填写 |
| 多语言同步 | 未执行 | 待填写 |
| 代码块验证 | 未执行 | 待填写 |
| 完整主题 Theme Check | 未执行 | 待填写 |
| 编辑器验证 | 未执行 | 待填写 |
| 全主题旧引用核查 | 未执行 | 待填写 |

验证状态只使用：

- 通过。
- 发现问题。
- 未执行。
- 不适用。

每项必须说明检查范围，不能用局部通过代替整体通过。

### 24.8 待办

使用复选框列出未完成事项。

迁移记录应可直接复制保存，不把计划写成完成事实。

## 25. 本轮公共化的优先级

### 第一优先级：含义明确的重复标签

优先检查：

- Heading。
- Subheading。
- Mobile columns。
- Desktop columns。

前提是实际文案和上下文一致。

### 第二优先级：功能明确的设置族

例如：

- 轮播。
- 分页。
- 图片比例。
- 字号。

优先复用已经存在的结构。

### 第三优先级：说明与选项

逐项检查：

- 是否包含模块限制。
- 单位是否一致。
- 其他语言是否存在上下文差异。
- 是否值得使用 tokens。

### 通常保留在模块内部

- Section 名称。
- 模块身份明确的 Block 名称。
- 默认标题、正文和副标题。
- 专属帮助说明。
- 特殊布局和行为选项。

不以“公共 key 越多越好”为目标。

## 26. 官方参考

1. [Schema locale files：文件命名、支持属性与引用方式](/docs/storefronts/themes/architecture/locales/schema-locale-files)
2. [ValidSchemaTranslations：默认 Schema 语言引用检查](/docs/storefronts/themes/tools/theme-check/checks/valid-schema-translations)
3. [MatchingSchemaTranslations：Schema 语言文件一致性检查](/docs/storefronts/themes/tools/theme-check/checks/matching-schema-translations)