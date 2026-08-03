
4.1 导航数据和层级
    1. 导航数据还是使用section.settings.main_menu，只有三级，因为shopify的menu设置只支持三级，不需要考虑更多
    2. 如果某个一级/二级 link 的 links.size == 0，就是叶子节点 → 点击后直接跳转，不再 drilldown
    3. URL 跳转行为：
       1. drilldown 面板中，所有叶子项都用 <a href="{{ link.url }}">
       2. 有子菜单的项在 drawer 里只是用作“入口”，不直接跳页
4.2 Drilldown 的交互和动画
    1. 进入下级菜单时的动画方向：当前面板保持不动（不是你说的向左移出），新面板从右滑入；返回上一级时：当前面板向右退回，上一级自然就浮现出来
    2. 返回方式：
       1. 每一层（除第一级）顶部有一个“<” icon
       2. 对于"移动端支持：用浏览器的物理 “back” 按键（Android）时能返回上一级而不是立即关闭 drawer？"，暂时不做，可以写个todo，等以后上线再考虑
    3. 标题显示：
       1. 不用写第一级面板标题
       2. 第二级标题用父 link 的 title；
       3. 第三级标题用上一级 link 的 title
       4. 只显示当前层级标题即可
       5. 标题和返回的“<” icon 在同一行，返回居左，标题居右
    4. 键盘和焦点行为：
       1. 暂时不需要很细的焦点恢复机制，我可以先做一个「最基础合理」版本：drilldown 后 focus 到新面板的返回按钮就好。
4.3 PC 和 Mobile 的差异
    1. PC 的 header drawer 也是 drilldown 结构，使用的就是am-header-nav-mobile
    2. PC 浏览情况下，用户主要入口仍然是 header 中部的 desktop nav（hover/mega menu），drawer 只是一个“次要导航入口”，例如点击左侧汉堡打开的那种；
    3. 请在样式上针对 @media (min-width: 768px) 进行样式调整（行高/paddings），因为我现在大多数使用了768px作为PC的阈值
    4. Mobile 上 drawer 占满视窗高度（height: calc(100vh - offset)），导航列表内部要支持滚动。
       1. 返回和标题不需要考虑列表滚动也保持可见，不需要header + scrollable list结构，保持正常的结构即可
       2. 暂时不考虑在 iOS 上避免滚动穿透 / 橡皮筋行为，可以先写个todo，上线后再考虑
4.4 其它边界行为
    1. drawer 关闭时导航状态：drawer 关闭后，再次打开时永远回到第一级