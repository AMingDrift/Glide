// assets/am-sticky-stack.js
(function () {
  function updateStickyStack() {
    var stickySections = Array.from(document.querySelectorAll('.shopify-section[data-am-sticky-enabled="true"]'));

    var currentTop = 0;

    // 先清掉之前的 sticky，按正常流重新计算高度
    stickySections.forEach(function (section) {
      section.style.position = "";
      section.style.top = "";
    });

    // 再按正常流高度重新设置 sticky 堆叠
    stickySections.forEach(function (section) {
      var height = section.offsetHeight || 0;

      section.style.position = "sticky";
      section.style.top = currentTop + "px";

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

  // DOM 结构就绪时先跑一遍
  ready(function () {
    // 用两帧保证样式和脚本初始化完再量一次
    requestAnimationFrame(function () {
      requestAnimationFrame(updateStickyStack);
    });
  });

  // 所有资源（图片、字体等）加载完再矫正一次
  window.addEventListener("load", updateStickyStack);

  window.addEventListener("resize", updateStickyStack);

  document.addEventListener("shopify:section:load", updateStickyStack);
  document.addEventListener("shopify:section:select", updateStickyStack);
  document.addEventListener("shopify:section:deselect", updateStickyStack);
  document.addEventListener("shopify:section:reorder", updateStickyStack);
})();
