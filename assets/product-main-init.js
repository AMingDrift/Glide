// assets/product-main-init.js

(function () {
  function initProductMainSections() {
    // 选中所有带 data-has-variants 的 product-main section
    var sections = document.querySelectorAll(".product-main[data-has-variants]");
    if (!sections.length) return;

    sections.forEach(function (sectionEl) {
      // 避免重复初始化
      if (sectionEl.dataset.productMainInitialized === "true") {
        return;
      }

      // 调用全局 ProductMain.init 做变体切换、价格更新等逻辑
      if (window.ProductMain && typeof window.ProductMain.init === "function") {
        try {
          window.ProductMain.init(sectionEl);
        } catch (e) {
          console.error("Error initializing product main section", e);
        }
      }

      sectionEl.dataset.productMainInitialized = "true";
    });
  }

  // 首次加载
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initProductMainSections);
  } else {
    initProductMainSections();
  }

  // Theme Editor 中 section 相关事件
  document.addEventListener("shopify:section:load", function () {
    initProductMainSections();
  });

  document.addEventListener("shopify:section:reorder", function () {
    initProductMainSections();
  });
})();
