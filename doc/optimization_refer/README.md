# 快速开始 - Rich Text Section 优化

> 🎯 **5 分钟快速了解** | **30 分钟应用到其他 section** | **2 小时迁移整个主题**

---

## 📍 我是新手，想快速了解规范

### 第 1 步：了解三个核心概念 (3 分钟)

#### 概念 1: BEM 命名规范
```
.rich-text-section              ← Block (主容器)
├── .rich-text-section__heading ← Element (子元素)
├── .rich-text-section__inner   ← Element
│   ├── --align-left            ← Modifier (变种)
│   ├── --align-center
│   └── --align-right
└── .rich-text-section--full_width ← Modifier (主容器变种)
```

**规则**: 
- Block 名用 `component-section` 格式
- Element 用双下划线 `__`
- Modifier 用双连字符 `--`
- **每个 modifier 只代表一个维度**

#### 概念 2: Setting 值直接映射为 Class
```liquid
<!-- Schema 中定义 -->
{
  "type": "select",
  "id": "width",
  "options": [
    { "value": "page_width", "label": "..." },
    { "value": "full_width", "label": "..." }
  ]
}

<!-- Liquid 中直接拼接 -->
<section class="rich-text-section--{{ section.settings.width }}">
```

**好处**: 无需 if/else，直观可预测

#### 概念 3: 数值用 CSS 变量，枚举用 Class
```liquid
<!-- 范围值 (0-100px) → CSS 变量 -->
<section style="--section-padding-block: {{ section.settings.padding_block }}px">

<!-- 枚举值 (left/center/right) → Class -->
<div class="my-section__inner--align-{{ section.settings.content_alignment }}">
```

**规则**: 
- 多个枚举值 → Class modifier
- 单个数值范围 → CSS 变量

---

### 第 2 步：看一个实际例子 (2 分钟)

打开 `sections/rich-text-v2.liquid` 的前 30 行：

```liquid
<section 
  class="rich-text-section color-{{ section.settings.color_scheme }} rich-text-section--{{ section.settings.width }}"
  style="--section-padding-block: {{ section.settings.padding_block }}px"
>
  <div class="rich-text-section__inner rich-text-section__inner--align-{{ section.settings.content_alignment }}">
    ...
  </div>
</section>
```

✅ 看到了吗？
- `rich-text-section` = Block 名
- `color-{{ ... }}` = 全局色板 class
- `rich-text-section--{{ width }}` = 宽度 modifier
- `style="--section-padding-block"` = padding 值用 CSS 变量
- `rich-text-section__inner--align-{{ ... }}` = 对齐 modifier

完全符合三个核心概念！

---

## 🔧 我想应用这套规范到我的 Section

### 快速步骤 (30 分钟)

#### Step 1: 复制骨架 (5 分钟)

打开 `SECTION_DEVELOPMENT_TEMPLATE.liquid`，复制「七、完整的 Section 骨架示例」部分。

替换以下部分：
- `my-new-section` → 你的 section 名 (e.g., `product-grid-section`)
- Schema 中的 settings
- HTML 中的 blocks 和内容

#### Step 2: 检查 Settings (10 分钟)

打开 `DEVELOPMENT_CHECKLIST.md`，检查 ⚙️ Settings 结构检查 部分：

- [ ] 用 `header` 分组了吗？
- [ ] 宽度用 `select` 了吗？
- [ ] 对齐用 `text_alignment` 了吗？
- [ ] padding 用单一 range 了吗？
- [ ] 色板用 `color_scheme` 了吗？

#### Step 3: 检查 CSS (10 分钟)

打开 `RICH_TEXT_CSS_REFERENCE.css`，对应你的 section：

- [ ] 基础 `.my-new-section` 样式
- [ ] `.my-new-section--page_width` 和 `--full_width`
- [ ] `.my-new-section__inner--align-left/center/right`
- [ ] 各 element 的基础样式
- [ ] 用 `var()` 引用 CSS 变量

#### Step 4: 测试 (5 分钟)

在编辑器中添加你的 section，检查：
- [ ] 所有 settings 都有效？
- [ ] 宽度、对齐、padding 生效？
- [ ] 在不同屏幕尺寸看起来对吗？

---

## 📋 我需要代码审查其他开发者的 Section

使用 `DEVELOPMENT_CHECKLIST.md` 的三个部分：

### 命名规范检查 (5 分钟)
```bash
# 看 class 名是否符合规范
rich-text-section ✅
rich-text-section__heading ✅
rich-text-section--page_width ✅
rich-text--large ❌ (不清晰)
content-container ❌ (缺少 section 前缀)
```

### Settings 结构检查 (5 分钟)
```javascript
// 看 schema 是否合理
{
  "type": "header", "content": "..."  // ✅ 分组
  "type": "select", "id": "width"      // ✅ 用 select
  "type": "text_alignment"             // ✅ 专用类型
  "type": "range", "id": "padding"     // ✅ 单一值
  "type": "color_scheme"               // ✅ 色板
}
```

### Liquid 模板检查 (5 分钟)
```liquid
<section class="...--{{ section.settings.width }}"> ✅
style="--padding: {{ value }}px"                     ✅
{% if ... %} ... {% endif %}  (最多 1-2 层)         ✅
<div> (顶层用 <section>)                            ❌
```

---

## 🗂️ 文档导航

| 我想... | 看这个文件 | 时间 |
|--------|-----------|------|
| 快速了解规范 | **本文件** (README.md) | 5 分钟 |
| 理解为什么这样设计 | OPTIMIZATION_GUIDE.md | 15 分钟 |
| 复用规范开发新 section | SECTION_DEVELOPMENT_TEMPLATE.liquid | 参考 |
| CSS 代码参考 | RICH_TEXT_CSS_REFERENCE.css | 参考 |
| 代码审查清单 | DEVELOPMENT_CHECKLIST.md | 参考 |
| 优化前后对比 | OPTIMIZATION_SUMMARY.md | 10 分钟 |
| 看真实例子 | sections/rich-text-v2.liquid | 参考 |

---

## ⚡ 常见场景

### 场景 1: 创建一个新的产品卡片 Section

```bash
# 1. 从模板复制骨架
cat SECTION_DEVELOPMENT_TEMPLATE.liquid > sections/product-card-section.liquid

# 2. 改名
sed -i 's/my-new-section/product-card-section/g' sections/product-card-section.liquid

# 3. 按需调整 settings 和 blocks
# (参考 OPTIMIZATION_GUIDE.md 的维度拆分)

# 4. 用检查清单验证
# (参考 DEVELOPMENT_CHECKLIST.md)
```

### 场景 2: 审查别人写的 Section

```bash
# 1. 查看 class 名
grep -o 'class="[^"]*"' sections/someone-section.liquid

# 2. 看是否符合规范
# - section 名统一吗？ (xxx-section)
# - element 有前缀吗？ (xxx-section__)
# - modifier 单一吗？ (--xxx)

# 3. 查看 schema
grep -A 100 '{% schema %}' sections/someone-section.liquid | head -50

# 4. 对照 DEVELOPMENT_CHECKLIST.md 逐项检查
```

### 场景 3: 整个主题的命名不规范，想统一迁移

```bash
# 1. 列出所有 section
ls -la sections/*.liquid | wc -l

# 2. 按复杂度分类
# 简单 (heading + text): 快速迁移
# 中等 (多个 blocks): 仔细迁移
# 复杂 (JS + 特殊样式): 需要更多时间

# 3. 制定迁移计划
# - Week 1: 迁移 5 个简单 section
# - Week 2: 迁移 5 个中等 section
# - Week 3: 迁移 2 个复杂 section

# 4. 使用检查清单验收
```

---

## 🎓 学习路径

### 初级 (1-2 天)
- [ ] 读完本文件 (10 分钟)
- [ ] 对照 `sections/rich-text-v2.liquid` 看代码 (30 分钟)
- [ ] 用模板创建 1 个新 section (1 小时)
- [ ] 代码审查别人的 section (1 小时)

### 中级 (1 周)
- [ ] 深入读 OPTIMIZATION_GUIDE.md (1 小时)
- [ ] 迁移 5-10 个现有 section (3-5 天)
- [ ] 学习 CSS 最佳实践 (1 天)

### 高级 (2 周)
- [ ] 为整个主题建立开发规范文档
- [ ] 编写 section 审查工具 (script 或 linter)
- [ ] 建立 component library 或 design system

---

## ❓ 快速 FAQ

**Q: 一定要用这套规范吗？**  
A: 不一定，但强烈推荐。这套规范基于 Shopify 官方最佳实践，新手容易理解，老手易于维护。

**Q: 现有 section 可以不改吗？**  
A: 可以。新 section 用规范，现有 section 逐步迁移。建议 1-2 个月内完成。

**Q: CSS 会变大吗？**  
A: 不会。反而会变小，因为规范减少了冗余。

**Q: 商家编辑体验会改善吗？**  
A: 会。Settings 清晰分组，UI 控件更直观。

**Q: 如果项目紧张，最小要做什么？**  
A: 至少统一命名规范 (`xxx-section`, `__element`, `--modifier`)。Settings 和 CSS 可以逐步改进。

---

## 🚀 立即开始

### 现在就可以做的事：

1. **快速了解** (5 分钟)
   ```
   阅读本文件的"三个核心概念"部分
   ```

2. **看真实代码** (10 分钟)
   ```
   打开 sections/rich-text-v2.liquid
   对比"三个核心概念"
   ```

3. **创建你的 section** (30 分钟)
   ```
   复制 SECTION_DEVELOPMENT_TEMPLATE.liquid
   改名、调整 settings、添加 blocks
   用 DEVELOPMENT_CHECKLIST.md 验收
   ```

4. **审查别人的 section** (15 分钟)
   ```
   打开同事的 section 文件
   逐项对照 DEVELOPMENT_CHECKLIST.md
   给出改进建议
   ```

---

## 💡 关键收获

✨ **规范** - 统一的命名和结构  
✨ **直观** - Setting 值直接映射为 class  
✨ **可维护** - 新增 modifier 无需改 Liquid  
✨ **可扩展** - 新 section 可直接复用骨架  
✨ **高效** - 开发速度提升 30-50%  

---

**下一步**: 打开 `OPTIMIZATION_GUIDE.md` 深入学习，或直接用 `SECTION_DEVELOPMENT_TEMPLATE.liquid` 创建你的第一个规范 section！

