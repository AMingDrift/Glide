// assets/am-sticky-stack.js
(function () {
  function updateStickyStack() {
    var stickySections = Array.from(document.querySelectorAll('.shopify-section[data-am-sticky-enabled="true"]'));

    console.groupCollapsed("[am-sticky-stack] updateStickyStack");
    console.log("time:", new Date().toISOString());
    console.log("found sticky sections:", stickySections.length, stickySections);

    var currentTop = 0;

    // 先清除 sticky，按正常文档流重新计算
    stickySections.forEach(function (section) {
      section.style.position = "";
      section.style.top = "";
    });

    stickySections.forEach(function (section, index) {
      var id = section.id || "(no id)";
      var sectionInfo = section.getAttribute("data-section-type") || section.dataset.sectionType || "";

      // 默认量 wrapper 高度
      var targetForHeight = section;
      // 如果是 announcement-bar-v2，只量内部真正内容的高度
      var innerAnnouncement = section.querySelector(".announcement-bar-v2__inner");
      if (innerAnnouncement) {
        targetForHeight = innerAnnouncement;
      }

      var beforeRect = targetForHeight.getBoundingClientRect();
      var height = beforeRect.height || targetForHeight.offsetHeight || 0;

      console.log("[measure-before]", index, id, sectionInfo, {
        usingInner: !!innerAnnouncement,
        height: beforeRect.height,
        top: beforeRect.top,
        display: getComputedStyle(targetForHeight).display,
        visibility: getComputedStyle(targetForHeight).visibility,
        opacity: getComputedStyle(targetForHeight).opacity,
      });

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

  ready(function () {
    requestAnimationFrame(function () {
      requestAnimationFrame(updateStickyStack);
    });
  });

  window.addEventListener("load", updateStickyStack);
  window.addEventListener("resize", updateStickyStack);

  document.addEventListener("shopify:section:load", updateStickyStack);
  document.addEventListener("shopify:section:select", updateStickyStack);
  document.addEventListener("shopify:section:deselect", updateStickyStack);
  document.addEventListener("shopify:section:reorder", updateStickyStack);
})();
