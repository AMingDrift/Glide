// assets/am-sticky-stack.js
(function () {
  function updateStickyStack() {
    var wrappers = Array.from(document.querySelectorAll('.shopify-section[data-am-sticky-enabled="true"]'));

    console.groupCollapsed("[am-sticky-stack] updateStickyStack");
    console.log("time:", new Date().toISOString());
    console.log("found sticky sections:", wrappers.length, wrappers);

    var currentTop = 0;

    // 1) 先彻底清理所有可能残留的 sticky 样式
    wrappers.forEach(function (wrapper) {
      var announcement = wrapper.querySelector(".announcement-bar-v2");
      var header = wrapper.querySelector("header.am-header");

      // 外层 wrapper 也要清
      wrapper.style.position = "";
      wrapper.style.top = "";

      if (announcement) {
        announcement.style.position = "";
        announcement.style.top = "";
      }

      if (header) {
        header.style.position = "";
        header.style.top = "";
      }
    });

    // 2) 重新计算并设置 sticky
    wrappers.forEach(function (wrapper, index) {
      var id = wrapper.id || "(no id)";
      var sectionInfo = wrapper.getAttribute("data-section-type") || wrapper.dataset.sectionType || "";

      // 真正要 sticky 的元素：优先公告条，其次 header，否则退回 wrapper
      var announcement = wrapper.querySelector(".announcement-bar-v2");
      var header = wrapper.querySelector("header.am-header");
      var stickyTarget = announcement || header || wrapper;

      // 用来量高度的元素
      var heightTarget = stickyTarget;
      var announcementInner = wrapper.querySelector(".announcement-bar-v2__inner");

      if (announcementInner && announcement) {
        heightTarget = announcementInner;
      } else if (header) {
        heightTarget = header;
      }

      var rect = heightTarget.getBoundingClientRect();
      var height = rect.height || heightTarget.offsetHeight || 0;

      console.log("[measure]", index, id, sectionInfo, {
        usingInnerAnnouncement: !!announcementInner && !!announcement,
        isHeader: !!header,
        height: height,
        rectTop: rect.top,
      });

      stickyTarget.style.position = "sticky";
      stickyTarget.style.top = currentTop + "px";

      console.log("[apply-sticky]", index, id, sectionInfo, {
        targetTag: stickyTarget.tagName,
        assignedTop: currentTop,
        measuredHeight: height,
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
