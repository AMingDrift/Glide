// assets/am-sticky-stack.js
(function () {
  function updateStickyStack() {
    var wrappers = Array.from(document.querySelectorAll('.shopify-section[data-am-sticky-enabled="true"]'));

    console.groupCollapsed("[am-sticky-stack] updateStickyStack");
    console.log("time:", new Date().toISOString());
    console.log("found sticky sections:", wrappers.length, wrappers);

    var currentTop = 0;

    // 先清 sticky 状态
    wrappers.forEach(function (wrapper) {
      var announcement = wrapper.querySelector(".announcement-bar-v2");
      var header = wrapper.querySelector("header.am-header");

      var stickyTarget = announcement || header || wrapper;

      stickyTarget.style.position = "";
      stickyTarget.style.top = "";
    });

    wrappers.forEach(function (wrapper, index) {
      var id = wrapper.id || "(no id)";
      var sectionInfo = wrapper.getAttribute("data-section-type") || wrapper.dataset.sectionType || "";

      // 1) 找到真正要 sticky 的元素
      var announcement = wrapper.querySelector(".announcement-bar-v2");
      var header = wrapper.querySelector("header.am-header");
      var stickyTarget = announcement || header || wrapper;

      // 2) 找到用来量高度的元素
      var heightTarget = stickyTarget;
      var announcementInner = wrapper.querySelector(".announcement-bar-v2__inner");

      if (announcementInner && announcement) {
        // announcement-bar-v2：量 inner，而不是整个 wrapper
        heightTarget = announcementInner;
      } else if (header) {
        // header：量 header 本身即可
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

      // 3) 把 sticky 行为加到 stickyTarget 上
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

  // 初次：DOM 就绪后，两帧再算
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
