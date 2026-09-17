// assets/am-sticky-stack.js
(function () {
  function updateStickyStack() {
    // 找到所有标记为启用 sticky 的 section wrapper
    var stickySections = Array.from(document.querySelectorAll('.shopify-section[data-am-sticky-enabled="true"]'));

    // 调试用
    // console.log('sticky sections:', stickySections);

    var currentTop = 0;

    stickySections.forEach(function (section) {
      // 使用 sticky 定位
      section.style.position = "sticky";
      section.style.top = currentTop + "px";
      console.log(section.style.top);

      // 计算当前 section 的高度，用于下一个 section 的 top 偏移
      var rect = section.getBoundingClientRect();
      var height = rect.height || section.offsetHeight || 0;
      currentTop += height;

      console.log(section, height);
    });
  }

  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  ready(updateStickyStack);
  window.addEventListener("resize", updateStickyStack);

  // Theme Editor 中 section 加载/选择/拖动时也重新计算
  document.addEventListener("shopify:section:load", updateStickyStack);
  document.addEventListener("shopify:section:select", updateStickyStack);
  document.addEventListener("shopify:section:deselect", updateStickyStack);
  document.addEventListener("shopify:section:reorder", updateStickyStack);
})();
