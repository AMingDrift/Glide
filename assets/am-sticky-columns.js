// assets/am-sticky-columns.js
// 通用 Web Component：左右列比较高度，较矮一列在桌面端 sticky，自动考虑 Header / Announcement bar 的高度。

(function () {
  // 工具：解析 data-sticky-selectors（JSON 字符串或逗号分隔字符串）
  function parseStickySelectors(attrValue) {
    if (!attrValue) return [];
    try {
      // 推荐写成 JSON 字符串
      var parsed = JSON.parse(attrValue);
      if (Array.isArray(parsed)) {
        return parsed.map(function (item) {
          return typeof item === "string" ? { selector: item } : item;
        });
      }
    } catch (e) {
      // 退化支持：逗号分隔字符串
      return attrValue
        .split(",")
        .map(function (s) {
          return s.trim();
        })
        .filter(Boolean)
        .map(function (selector) {
          return { selector: selector };
        });
    }
    return [];
  }

  function getStickyOffset(stickySelectors) {
    if (!stickySelectors || !stickySelectors.length) return 0;

    var total = 0;

    stickySelectors.forEach(function (item) {
      var selector = typeof item === "string" ? item : item.selector;
      var extra = typeof item === "string" ? 0 : item.extra || 0;
      if (!selector) return;

      var el = document.querySelector(selector);
      if (!el) return;

      // 只要元素存在，就把当前高度计入 offset
      total += el.offsetHeight + extra;
    });

    return total;
  }

  class AmStickyColumns extends HTMLElement {
    constructor() {
      super();
      this._cleanup = null;
    }

    connectedCallback() {
      // 防止重复初始化
      if (this._initialized) return;

      // 关键：如果父级 section 显式关闭 sticky，则不初始化
      var parentSection = this.closest("[data-enable-sticky-columns]");
      if (parentSection && parentSection.dataset.enableStickyColumns === "false") {
        return;
      }

      this._initialized = true;

      var left = this.querySelector('[data-slot="left"]');
      var right = this.querySelector('[data-slot="right"]');
      if (!left || !right) return;

      var minWidthAttr = this.getAttribute("data-min-width");
      var minWidth = minWidthAttr ? parseInt(minWidthAttr, 10) || 1024 : 1024;

      var stickySelectorsAttr = this.getAttribute("data-sticky-selectors");
      var stickySelectors = parseStickySelectors(stickySelectorsAttr);

      var stickyClass = this.getAttribute("data-sticky-class") || "am-sticky-columns--sticky";

      var isDesktop = window.innerWidth >= minWidth;
      var resizeObserver = null;

      var self = this;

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

        var offsetTop = getStickyOffset(stickySelectors);

        if (leftHeight < rightHeight) {
          left.classList.add(stickyClass);
          left.style.top = offsetTop + "px";
        } else if (rightHeight < leftHeight) {
          right.classList.add(stickyClass);
          right.style.top = offsetTop + "px";
        }
        // 高度相等：都不 sticky
      }

      if (window.ResizeObserver) {
        resizeObserver = new ResizeObserver(function () {
          if (isDesktop) {
            window.requestAnimationFrame(applySticky);
          }
        });
        resizeObserver.observe(left);
        resizeObserver.observe(right);
      }

      function handleResize() {
        var wasDesktop = isDesktop;
        isDesktop = window.innerWidth >= minWidth;
        if (wasDesktop !== isDesktop) {
          applySticky();
        }
      }

      window.addEventListener("resize", handleResize);

      applySticky();

      // 保存清理函数
      this._cleanup = function () {
        if (resizeObserver) {
          resizeObserver.disconnect();
        }
        window.removeEventListener("resize", handleResize);
        clearSticky();
        self._initialized = false;
      };
    }

    disconnectedCallback() {
      if (typeof this._cleanup === "function") {
        this._cleanup();
        this._cleanup = null;
      }
    }
  }

  if (!window.customElements.get("am-sticky-columns")) {
    window.customElements.define("am-sticky-columns", AmStickyColumns);
  }
})();
