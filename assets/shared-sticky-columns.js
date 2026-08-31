// assets/shared-sticky-columns.js
(function () {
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

      // force: true 时，直接认为它是激活的 sticky 元素
      if (item && item.force) {
        total += el.offsetHeight + extra;
        return;
      }

      var isStickyByClass = false;
      if (item && item.stickyClass) {
        isStickyByClass = el.classList.contains(item.stickyClass);
      }

      var style = window.getComputedStyle(el);
      var isStickyByPosition = style.position === "sticky" || style.position === "fixed";

      if (isStickyByClass || isStickyByPosition) {
        total += el.offsetHeight + extra;
      }
    });

    return total;
  }

  function setupStickyColumns(sectionEl, options) {
    var left = options.leftSelector ? sectionEl.querySelector(options.leftSelector) : null;
    var right = options.rightSelector ? sectionEl.querySelector(options.rightSelector) : null;

    if (!left || !right) return;

    var minWidth = options.minWidth || 1024;
    var isDesktop = window.innerWidth >= minWidth;
    var resizeObserver = null;

    function clearSticky() {
      left.classList.remove(options.stickyClass);
      right.classList.remove(options.stickyClass);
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

      // 根据目前页面状态计算顶部 offset
      var offsetTop = getStickyOffset(options);

      if (leftHeight < rightHeight) {
        left.classList.add(options.stickyClass);
        left.style.top = offsetTop + "px";
      } else if (rightHeight < leftHeight) {
        right.classList.add(options.stickyClass);
        right.style.top = offsetTop + "px";
      }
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

    window.addEventListener("resize", function () {
      var wasDesktop = isDesktop;
      isDesktop = window.innerWidth >= minWidth;
      if (wasDesktop !== isDesktop) {
        applySticky();
      }
    });

    applySticky();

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

  window.SharedStickyColumns = {
    setup: setupStickyColumns,
  };
})();
