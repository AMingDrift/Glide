# 当前策略

## 开发策略

1. 每个 section 优先完成结构、基础样式和必要交互，保证符合 Shopify 规范，并能在 Theme Editor 中正常使用和配置。
2. 开发阶段所有文案统一使用英文硬编码，等整体结构稳定后，再在最后统一替换为翻译 key（`{{ '...' | t }}`），并补全 `locales/en.default.json`。
3. 当某块内容是可重复、可排序或需要多处复用时，将其拆分为 block（供商家在 Theme Editor 中配置）或 snippet（供开发在模板中复用）。
4. Theme Editor 中只提供影响布局和核心内容的关键设置，尽量通过 select 等方式合并选项，避免引入过多细碎开关，保证配置面板简洁。
5. 全局统一接入 `shopify:section:load` 等 Theme Editor 事件，并通过统一的注册方式在各 section 中初始化和清理 JavaScript 逻辑，避免重复绑定和内存泄漏。
6. 对有独立交互逻辑的 UI 组件，优先封装为 Web Component（Custom Element），通过 `class Xxxx extends HTMLElement` + `customElements.define` 的方式，将结构、状态与行为绑定到单一标签（如 `<price-range>`）上，只在组件内部操作子元素，避免依赖全局脚本 + data attributes 的扫描初始化模式。
7. 所有需要翻译的文案统一以「传 key 给组件（如 label_t: 'cart.summary.discount_code_label'），由组件内部统一调用 | t 解析」的方式实现，这样既便于后期集中整理翻译，又保证各处文案处理逻辑一致可控。

## 重构schema策略

1. schema中重构时不要删除visible_if 语法，因为目前这个语法是生效的
2. 对于一些main-product，main-search等section而言，不要有presets
3. 目前开发阶段不要使用翻译key，等最后上线前统一替换为翻译key
4. 对于`Use custom color scheme`和`Show breadcrumbs`不需要加header，直接放theme editor开头