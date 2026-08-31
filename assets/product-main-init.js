// assets/product-main-init.js
(function () {
  function setupStickySidebar(sectionEl) {
    console.log("setupStickySidebar");
    if (!window.SharedStickyColumns || !window.SharedStickyColumns.setup) return;

    // 这里配置 header / announcement-bar
    window.SharedStickyColumns.setup(sectionEl, {
      leftSelector: ".product-main__media-column",
      rightSelector: ".product-main__info-column",
      stickyClass: "product-main__column--sticky",
      minWidth: 1024,
      stickySelectors: [
        // Header：wrapper 上 data-am-sticky-enabled="true"，并且它本身是 sticky/fixed
        {
          selector: '#shopify-section-am-header, .shopify-section-group-am-header-group[data-am-sticky-enabled="true"]',
          force: true,
        },
        // Announcement bar：wrapper class + data-am-sticky-enabled
        {
          selector: '.announcement-bar-section[data-am-sticky-enabled="true"]',
          // 对 announcement-bar 不用判断 position，直接算高度
          force: true,
        },
      ],
    });
  }

  function disableStickySidebar(sectionEl) {
    var left = sectionEl.querySelector(".product-main__media-column");
    var right = sectionEl.querySelector(".product-main__info-column");
    if (left) {
      left.classList.remove("product-main__column--sticky");
      left.style.top = "";
    }
    if (right) {
      right.classList.remove("product-main__column--sticky");
      right.style.top = "";
    }
  }

  function initProductMainSections() {
    var sections = document.querySelectorAll(".product-main[data-has-variants]");
    if (!sections.length) return;

    sections.forEach(function (sectionEl) {
      if (sectionEl.dataset.productMainInitialized === "true") {
        return;
      }

      if (window.ProductMain && typeof window.ProductMain.init === "function") {
        try {
          window.ProductMain.init(sectionEl);
        } catch (e) {
          console.error("Error initializing product main section", e);
        }
      }

      var enableSticky = sectionEl.dataset.enableStickyColumns === "true";

      if (enableSticky) {
        setupStickySidebar(sectionEl);
      } else {
        disableStickySidebar(sectionEl);
      }

      sectionEl.dataset.productMainInitialized = "true";
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initProductMainSections);
  } else {
    initProductMainSections();
  }

  document.addEventListener("shopify:section:load", function () {
    initProductMainSections();
  });

  document.addEventListener("shopify:section:reorder", function () {
    initProductMainSections();
  });
})();
