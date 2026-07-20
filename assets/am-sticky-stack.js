// assets/am-sticky-stack.js
(function () {
  function updateStickyStack() {
    // 找到所有 sticky section wrapper（position: sticky，并且当前启用）
    var stickySections = Array.from(document.querySelectorAll(".shopify-section")).filter(function (section) {
      // 只考虑存在 sticky 定位的 wrapper
      var style = window.getComputedStyle(section);
      if (style.position !== "sticky") return false;

      // 如果内部有 data-am-sticky-enabled="false"，则视为未启用
      var innerSticky = section.querySelector("[data-am-sticky-enabled]");
      if (innerSticky) {
        var enabled = innerSticky.getAttribute("data-am-sticky-enabled");
        if (enabled === "false") return false;
      }

      return true;
    });

    var currentTop = 0;

    stickySections.forEach(function (section) {
      section.style.top = currentTop + "px";

      // 计算当前 section 的高度，作为下一个 sticky 的偏移量
      var rect = section.getBoundingClientRect();
      var height = rect.height || section.offsetHeight || 0;
      currentTop += height;
    });
  }

  // 初始加载
  document.addEventListener("DOMContentLoaded", function () {
    updateStickyStack();
  });

  // 窗口尺寸变化时重新计算
  window.addEventListener("resize", function () {
    updateStickyStack();
  });

  // 在 Theme Editor 中，section 调整、选择、加载时也重新计算
  document.addEventListener("shopify:section:load", function () {
    updateStickyStack();
  });
  document.addEventListener("shopify:section:select", function () {
    updateStickyStack();
  });
  document.addEventListener("shopify:section:deselect", function () {
    updateStickyStack();
  });
})();
