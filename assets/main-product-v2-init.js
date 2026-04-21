(function () {
  function setupStickySidebar(sectionEl) {
    var left = sectionEl.querySelector(".main-product-v2__left");
    var right = sectionEl.querySelector(".main-product-v2__right");
    if (!left || !right) return;

    var isDesktop = window.innerWidth >= 1024;
    var resizeObserver = null;

    function applySticky() {
      if (!isDesktop) {
        left.classList.remove("main-product-v2__side--sticky");
        right.classList.remove("main-product-v2__side--sticky");
        return;
      }

      left.classList.remove("main-product-v2__side--sticky");
      right.classList.remove("main-product-v2__side--sticky");

      var leftHeight = left.offsetHeight;
      var rightHeight = right.offsetHeight;

      if (!leftHeight || !rightHeight) return;

      if (leftHeight < rightHeight) {
        left.classList.add("main-product-v2__side--sticky");
      } else if (rightHeight < leftHeight) {
        right.classList.add("main-product-v2__side--sticky");
      }
    }

    if (window.ResizeObserver) {
      resizeObserver = new ResizeObserver(function () {
        if (isDesktop) {
          window.requestAnimationFrame(applySticky);
        }
      });
      resizeObserver.observe(left);
      resizeObserver.observe(right);
    }

    window.addEventListener("resize", function () {
      var wasDesktop = isDesktop;
      isDesktop = window.innerWidth >= 1024;
      if (wasDesktop !== isDesktop) {
        applySticky();
      }
    });

    applySticky();
  }

  function initMainProductSections() {
    var sections = document.querySelectorAll(".main-product-v2[data-has-variants]");
    if (!sections.length) return;

    sections.forEach(function (sectionEl) {
      // 防止重复初始化
      if (sectionEl.dataset.mainProductV2Initialized === "true") {
        return;
      }

      // 调用你现有的 main-product-v2 逻辑（变体、库存、按钮等）
      if (window.ShopThemeMainProductV2 && typeof window.ShopThemeMainProductV2.init === "function") {
        try {
          window.ShopThemeMainProductV2.init(sectionEl);
        } catch (e) {
          console.error("Error initializing main product v2 section", e);
        }
      }

      // 设置 sticky sidebar
      setupStickySidebar(sectionEl);

      // 标记已初始化，避免重复
      sectionEl.dataset.mainProductV2Initialized = "true";
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMainProductSections);
  } else {
    initMainProductSections();
  }
})();
