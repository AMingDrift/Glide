# 前台翻译 Key 清理计划

## 1. 当前状态

- en.default.json 已备份。
- part1、part2 中已记录的源码修改均已由用户确认应用。
- 尚未完成全主题直接引用及动态构造引用核查。
- “当前模块已迁移”不代表“旧 Key 在全主题中已无引用”。
- Key 来源于 Dawn，不构成删除依据。
- 本文为清理计划，不代表已执行删除。

## 2. 第一批候选删除 Key

以下 Key 已有明确迁移方向，优先进行全局引用核查。


| 候选旧 Key | 迁移目标 / 替代方式 | 当前状态 |
| --- | --- | --- |
| cart.toast.update_error | cart.errors.update_error | 可删除 |
| cart.toast.quantity_exceeds_stock | cart.errors.quantity_exceeds_stock | 可删除 |
| search.results.subtitle_one | search.results.subtitle，传入 count、terms | 可删除 |
| search.results.subtitle_other | search.results.subtitle，传入 count、terms | 可删除 |
| collections.controls.product_count_all_one | collections.controls.product_count_all，传入 count | 可删除 |
| collections.controls.product_count_all_other | collections.controls.product_count_all，传入 count | 可删除 |
| collections.controls.product_count_partial_one | collections.controls.product_count_partial，传入 count、total | 可删除 |
| collections.controls.product_count_partial_other | collections.controls.product_count_partial，传入 count、total | 可删除 |
| accessibility.close | general.accessibility.close | 旧key都是dawn主题代码中使用，我自己的代码都改为了新key。我认为可删除 |
| accessibility.breadcrumbs | general.accessibility.breadcrumbs | 可删除 |
| products.product.media.play_pause_video | products.product.media.play_video / pause_video，按状态使用 | 可删除 |
| footer.newsletter.email_placeholder | newsletter.email_placeholder | 可删除 |
| footer.newsletter.submit | newsletter.button.label | 可删除 |
| footer.newsletter.success | newsletter.success | 可删除 |

我确认dawn代码没有被模板、section 或 snippet 调用，接下来我发送你目前最新的en.default.json


## 3. 暂时不能整组删除的分类

| 分类 | 保留原因 |
| --- | --- |
| footer.newsletter | footer.newsletter.email_label 仍有已记录调用 |
| cart.items | subtotal、数量标签、删除等 Key 仍有已记录调用 |
| recipient.form | Main product 已迁移，不代表其他礼品卡组件已迁移 |
| templates | 搜索、联系表单、404 等调用尚未完成全局核查 |
| sections | 仍可能包含当前主题实际使用的前台文案 |
| accessibility | 部分 Key 已迁移，其他 Key 的调用尚未核查 |
| customer | 不能因当前未展示账户页面而认定无用 |
| gift_cards | 礼品卡模板及表单可能仍依赖这些 Key |
| products.facets | 可能同时服务集合与搜索，按现有兼容性规则保留 |

## 4. 特殊注意事项

### footer.newsletter

- 不可整组删除。
- footer.newsletter.email_label 仍用于订阅输入框可访问名称。
- footer.newsletter.button 等其他字段需单独检查，不能因英文相同直接认定可删除。

### cart.summary.subtotal

- 历史记录为已删除。
- 当时依据为全局搜索无直接引用。
- 仍需补查动态引用，不能将历史删除视为已完成安全性验证。

### products.product.placeholder.custom_text

- 历史结构为字符串。
- 当前源码已按记录迁移至 custom_text.heading 和 custom_text.content。
- 必须核对最新语言文件结构及其他调用。
- 同一路径不能同时保存字符串和子分类。

### 保留的 Dawn Key

- 不按来源批量删除。
- 区分当前正在使用、保留组件可能使用、确认无调用三种情况。
- 对动态引用或依赖不明确的 Key，暂时保留并记录原因。
- 不将“页面暂未看到”或“静态搜索未命中”单独作为删除依据。

## 5. 执行清理前需要的文件

1. 最新完整的 locales/en.default.json。
2. 最终主题 ZIP，包含：
   - layout/
   - templates/
   - sections/
   - blocks/，如有
   - snippets/
   - assets/
   - config/

此前提供的英文文件不一定反映最新 custom_text.heading / content 结构，不能直接以旧版本生成覆盖文件。

## 6. 全局核查范围

- Liquid 中直接使用 t 的翻译引用。
- 传给 snippet 或组件的翻译 Key 参数。
- append、capture、变量赋值等动态构造的翻译路径。
- 通过 JSON、data 属性等传入 JavaScript 的翻译。
- JavaScript 中的翻译读取及运行时占位符替换。
- 模板、section、block 及共享组件调用链。
- 当前主题保留但暂未展示的功能和模板。

## 7. 删除与验证流程

1. 读取最新语言文件与完整主题。
2. 逐项核对候选旧 Key 的直接及动态引用。
3. 确认迁移目标存在，插值和复数调用正确。
4. 仅删除已确认不再使用的 Key。
5. 保留无法排除动态引用或依赖不明确的 Key。
6. 对修改后的语言文件及相关代码执行可用工具检查。
7. 使用 Theme Check 的 TranslationKeyExists 等检查辅助发现缺失引用。
8. 更新实际删除清单及保留原因。
9. 页面验收按既定计划，在中文整理完成后统一执行。

工具无报错不代表所有动态引用均已安全验证。

官方参考：
[TranslationKeyExists 检查](/docs/storefronts/themes/tools/theme-check/checks/translation-key-exists)

## 8. 清理后的输出

- 可复制覆盖的精简版 en.default.json。
- 实际删除 Key 清单及删除依据。
- 因动态引用或依赖不明而保留的 Key 清单。
- 工具检查结果及尚未执行的验证项。
- 其他语言文件后续需要同步清理的记录。

## 9. 当前结论

目前仅凭迁移记录，尚不能确认上述候选 Key 在全主题中均可安全删除。

当前未执行删除。待取得最新语言文件及完整主题源码，完成引用核查后再生成实际精简版本。