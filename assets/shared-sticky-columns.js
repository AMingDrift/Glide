// assets/shared-sticky-columns.js
// 通用的「左右列比较高度 + 单侧 sticky」工具
// 用法推荐：
// 1. 在 section 的 schema 里给需要占位的 sticky 区块（Header / Announcement bar 等）加上统一的 class
//    例如： "class": "am-header-section" / "class": "announcement-bar-section--v2"
// 2. 在具体页面（如 product-main-init.js）里用这些 class 写 selector，填到 stickySelectors 里

(function () {
  /**
   * 计算「所有会占据顶部空间的条」的总高度
   *
   * 推荐的使用方式：
   * - 在 schema 里给 wrapper 加类，例如：
   *   - Header: "class": "am-header-section"
   *   - Announcement bar: "class": "announcement-bar-section--v2"
   * - 在 stickySelectors 里直接写这些类：
   *   stickySelectors: [
   *     { selector: '.am-header-section[data-am-sticky-enabled="true"]' },
   *     { selector: '.announcement-bar-section--v2[data-am-sticky-enabled="true"]' }
   *   ]
   */
  function getStickyOffset(options) {
    var selectors = options && options.stickySelectors;
    if (!selectors || !selectors.length) return 0;

    var total = 0;

    selectors.forEach(function (item) {
      var selector = typeof item === "string" ? item : item.selector;
      var extra = typeof item === "string" ? 0 : item.extra || 0;
      if (!selector) return;

      var el = document.querySelector(selector);
      if (!el) return;

      // 只要元素存在，就认为它会占据顶部空间，计入当前高度
      total += el.offsetHeight + extra;
    });

    return total;
  }

  /**
   * 为某个 section 设置「左右列比高度，较矮的一列 sticky」的行为
   *
   * @param {HTMLElement} sectionEl - 当前 section 根元素（例如 .product-main）
   * @param {Object} options
   * @param {string} options.leftSelector  - 左列选择器（在 sectionEl 内查询）
   * @param {string} options.rightSelector - 右列选择器（在 sectionEl 内查询）
   * @param {string} options.stickyClass   - 加在被选中那一列上的 sticky 类名
   * @param {number} [options.minWidth=1024] - 启用 sticky 的最小视口宽度
   * @param {Array<{selector:string, extra?:number}>} [options.stickySelectors] - 所有需要计入顶部 offset 的「条」的选择器
   */
  function setupStickyColumns(sectionEl, options) {
    if (!sectionEl || !options) return;

    var left = options.leftSelector ? sectionEl.querySelector(options.leftSelector) : null;
    var right = options.rightSelector ? sectionEl.querySelector(options.rightSelector) : null;

    if (!left || !right) return;

    var stickyClass = options.stickyClass || "is-sticky";
    var minWidth = options.minWidth || 1024;
    var isDesktop = window.innerWidth >= minWidth;
    var resizeObserver = null;

    function clearSticky() {
      left.classList.remove(stickyClass);
      right.classList.remove(stickyClass);
      left.style.top = "";
      right.style.top = "";
    }

    function applySticky() {
      if (!isDesktop) {
        clearSticky();
        return;
      }

      clearSticky();

      var leftHeight = left.offsetHeight;
      var rightHeight = right.offsetHeight;
      if (!leftHeight || !rightHeight) return;

      // 计算当前页面顶部所有 sticky 区块（Header / Announcement bar 等）的总高度
      var offsetTop = getStickyOffset(options);

      if (leftHeight < rightHeight) {
        left.classList.add(stickyClass);
        left.style.top = offsetTop + "px";
      } else if (rightHeight < leftHeight) {
        right.classList.add(stickyClass);
        right.style.top = offsetTop + "px";
      }
      // 如果两边一样高，则都不 sticky
    }

    // 内容高度变化时重新计算（例如变体切换 / 富文本展开）
    if (window.ResizeObserver) {
      resizeObserver = new ResizeObserver(function () {
        if (isDesktop) {
          window.requestAnimationFrame(applySticky);
        }
      });
      resizeObserver.observe(left);
      resizeObserver.observe(right);
    }

    // 视口宽度跨过断点时，重算一次
    window.addEventListener("resize", function () {
      var wasDesktop = isDesktop;
      isDesktop = window.innerWidth >= minWidth;
      if (wasDesktop !== isDesktop) {
        applySticky();
      }
    });

    applySticky();

    // 返回控制句柄，方便将来需要手动销毁 / 重新计算
    return {
      destroy: function () {
        if (resizeObserver) {
          resizeObserver.disconnect();
        }
        clearSticky();
      },
      recalc: applySticky,
    };
  }

  // 暴露到全局，供各个 section 调用
  window.SharedStickyColumns = {
    setup: setupStickyColumns,
  };
})();
