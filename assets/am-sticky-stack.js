// assets/am-sticky-stack.js
(function () {
  function updateStickyStack() {
    var stickySections = Array.from(document.querySelectorAll('.shopify-section[data-am-sticky-enabled="true"]'));

    console.groupCollapsed("[am-sticky-stack] updateStickyStack");
    console.log("time:", new Date().toISOString());
    console.log("found sticky sections:", stickySections.length, stickySections);

    var currentTop = 0;

    // 先清除之前的 sticky，按正常文档流重新计算高度
    stickySections.forEach(function (section) {
      section.style.position = "";
      section.style.top = "";
    });

    stickySections.forEach(function (section, index) {
      var id = section.id || "(no id)";
      var sectionInfo = section.getAttribute("data-section-type") || section.dataset.sectionType || "";

      // 量高度前的状态
      var beforeRect = section.getBoundingClientRect();
      console.log("[measure-before]", index, id, sectionInfo, {
        height: beforeRect.height,
        top: beforeRect.top,
        display: getComputedStyle(section).display,
        visibility: getComputedStyle(section).visibility,
        opacity: getComputedStyle(section).opacity,
      });

      var height = beforeRect.height || section.offsetHeight || 0;

      // 设置 sticky
      section.style.position = "sticky";
      section.style.top = currentTop + "px";

      console.log("[apply-sticky]", index, id, sectionInfo, {
        assignedTop: currentTop,
        measuredHeight: height,
        rectAfter: section.getBoundingClientRect(),
      });

      currentTop += height;
    });

    console.log("[final] total stack height:", currentTop);
    console.groupEnd();
  }

  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  // 初次：DOM 就绪后，稍微延迟两帧再算（避免布局未稳定）
  ready(function () {
    requestAnimationFrame(function () {
      requestAnimationFrame(updateStickyStack);
    });
  });

  // 所有资源加载完再矫正一次
  window.addEventListener("load", updateStickyStack);

  // 窗口尺寸变化
  window.addEventListener("resize", updateStickyStack);

  // Theme Editor 中 section 加载/选择/拖动时也重新计算
  document.addEventListener("shopify:section:load", updateStickyStack);
  document.addEventListener("shopify:section:select", updateStickyStack);
  document.addEventListener("shopify:section:deselect", updateStickyStack);
  document.addEventListener("shopify:section:reorder", updateStickyStack);
})();
