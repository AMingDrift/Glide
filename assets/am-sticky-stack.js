// assets/am-sticky-stack.js
(function () {
  console.log("am-sticky-stack.js loaded");
  function updateStickyStack() {
    // 找到所有开启 sticky 的 section wrapper
    var stickySections = Array.from(document.querySelectorAll('.shopify-section[data-am-sticky-enabled="true"]'));

    var currentTop = 0;

    console.log(stickySections);
    stickySections.forEach(function (section) {
      // 确保使用 sticky 定位
      section.style.position = "sticky";
      section.style.top = currentTop + "px";

      // 计算当前 section 的高度，作为下一个的偏移量
      var rect = section.getBoundingClientRect();
      var height = rect.height || section.offsetHeight || 0;
      currentTop += height;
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

  // Theme Editor 里 section 加载/选择/拖动时也重新计算
  document.addEventListener("shopify:section:load", updateStickyStack);
  document.addEventListener("shopify:section:select", updateStickyStack);
  document.addEventListener("shopify:section:deselect", updateStickyStack);
  document.addEventListener("shopify:section:reorder", updateStickyStack);
})();
