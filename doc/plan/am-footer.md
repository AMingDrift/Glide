<!-- 下面是你请求的 **Footer Block 优先级建议** 的 Markdown 格式整理。我按照你的要求，结合 Shopify 官方主题实践（如 Dawn），将这些模块分为了 **“必须做”、“建议优先做”** 和 **“可选后续做”** 三个层级，并保留了详细的理由和实现建议。 -->

---

### 🏗️ Footer 模块优先级规划建议

基于你当前的 Footer 结构（已有 menu, text, newsletter），以下是针对新 block 的优先级排序和设计建议：

#### 🔴 第一优先级：必须做 (v1 核心功能)

这些模块对转化率、信任度和导航至关重要，建议在第一版（v1）中必须包含。

1.  **Menu (导航菜单)**
    - **状态**： 已实现 (保持)
    - **理由**：Footer 是全站二级导航的关键位置。用户习惯在此寻找“关于我们、联系我们、FAQ、退换货政策”等信息。
    - **建议**：允许商家自由新增多个 Menu block（例如“Shop”、“About”、“Support”三列布局）。

2.  **Text / Custom Text (富文本)**
    - **状态**： 已实现 (建议增强)
    - **理由**：极其灵活，可用于放置品牌简介、小 Logo、承诺标语或简单图标。比专门做一个“放大店铺名”更通用。
    - **建议**：保留目前的富文本功能，名称可改为 `Custom text`。Merchant 可利用它插入图片和文字组合。

3.  **Newsletter (订阅表单)**
    - **状态**： 已实现 (保持)
    - **理由**：邮件订阅是 DTC 品牌电商的标配，对后期 EDM 营销帮助巨大。虽然也可以放在其他位置，但在通用主题的 Footer 中几乎是必须的。
    - **建议**：保持为默认 block，确保包含 Toast 提示等交互反馈。

---

#### 🟡 第二优先级：建议优先做 (v1.1 / v2 重要增强)

这些模块绝大多数正式上线的店铺都会需要，建议在核心功能稳定后尽快加入。

4.  **Contact Info (联系方式)**
    - **优先级**：⭐ 建议优先做
    - **理由**：提升信任度，特别是中小品牌。部分地区的法律或平台要求需展示公司信息。
    - **实现建议**：
      - 做成独立 block，包含字段：`company_name`、`address` (可拆分或富文本)、`phone`、`email`。
      - 可提供简单的 Icon + 文字布局，方便以后做结构化数据标记。

5.  **Social Icons (社交图标)**
    - **优先级**：⭐ 建议优先做
    - **理由**：几乎所有品牌站都需要，常见于 Header 或 Footer。Shopify 默认主题（如 Dawn）均有此配置。
    - **实现路径**：
      - **方案 A (简单)**：Footer block 内部直接配置 URL (如 Instagram, Facebook, TikTok)。
      - **方案 B (全局)**：读取全局 Settings 里的社交链接。
      - _推荐先做方案 A，保持 Footer 的独立性。_

6.  **Payment Icons (支付方式图标)**
    - **优先级**：⭐ 建议做
    - **理由**：在 Footer 底部展示 Visa/Mastercard/PayPal 等图标是直观的信任信号，尤其对跨境店用户。
    - **放置建议**：通常放在 `subfooter` 区域（最底部一行）。
    - **实现**：可作为独立 block，或作为 Subfooter 区域的一个开关配置项。

---

#### 🟢 第三优先级：可选后续做 (细分 / 高级需求)

这些属于“锦上添花”，针对特定行业或高级品牌需求，基础版本非必须。

7.  **Certifications (认证 / 可信徽章)**
    - **优先级**：⭐ 可选
    - **例子**：SSL 安全锁、环保认证、正品保证徽章。
    - **建议**：内容高度个性化，没有通用字段。**现阶段建议直接使用 `Text/Custom Text` block (插入图片)** 来实现，无需单独抽象成 block。

8.  **Subfooter (底部栏：语言/货币/版权)**
    - **优先级**：⭐ 可选合并设计
    - **包含内容**：Language & Currency, Copyright, Payment Icons。
    - **建议**：
      - **Copyright**：你目前已有固定代码，不一定要抽象成 block。
      - **Language & Currency**：通常放在 Header，Footer 里属于增强功能。
      - **策略**：当前阶段**不要**特意做一个 Subfooter block 类型。保持 Footer 底部为 Section 的固定结构（包含版权+支付图标），后期若要做“超灵活 Footer Builder”再考虑抽象。

9.  **Enlarged Store Name (放大店铺名)**
    - **优先级**：⭐ 不建议单列
    - **理由**：这属于视觉样式而非功能模块。
    - **替代方案**：完全可以用 `Text/Custom Text` block 实现。或者给 Text block 增加一个“大小/风格”选项（如 `large`），通过 CSS 控制字号即可。

---

### 📝 综合开发路线图 (Recommendation)

| 模块名称             | 优先级  | 推荐做法                          |
| :------------------- | :------ | :-------------------------------- |
| **Menu**             | 🔴 必须 | 保持现有，支持多列                |
| **Text/Custom Text** | 🔴 必须 | 保留富文本，支持插图              |
| **Newsletter**       | 🔴 必须 | 保持现有                          |
| **Contact Info**     | 🟡 建议 | **下一步重点设计**，独立 Block    |
| **Social Icons**     | 🟡 建议 | **下一步重点设计**，独立 Block    |
| **Payment Icons**    | 🟡 建议 | 放在底部区域，可随 Subfooter 显示 |
| **Certifications**   | 🟢 可选 | 暂用 Text Block 代替              |
| **Subfooter**        | 🟢 可选 | 暂做固定结构，不抽象为 Block      |
| **Enlarged Name**    | 🟢 可选 | 暂用 Text Block + CSS 样式代替    |

---

### 🚀 下一步行动建议

如果你准备开始实现新的 Block，我们可以从 **第二优先级** 开始：

1.  **设计 Schema**：确定 `Contact Info` 和 `Social Icons` 的字段结构 (Settings Schema)。
2.  **编写 Liquid**：将新的 Block 模板代码加入到 Footer Section 中，并对齐现有的 CSS 类名 (如 `am-footer__*`)。

**请告诉我：**

- **Contact Info** 需要包含哪些具体字段？（例如：公司名、详细地址、电话、邮箱、营业时间？）
- **Social Icons** 有没有优先支持的平台？（例如：Instagram, Facebook, TikTok, X, YouTube 等）
