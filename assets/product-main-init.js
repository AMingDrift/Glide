// assets/product-main-init.js

(function () {
  function setupStickySidebar(sectionEl) {
    var left = sectionEl.querySelector(".product-main__media-column");
    var right = sectionEl.querySelector(".product-main__info-column");
    if (!left || !right) return;

    var isDesktop = window.innerWidth >= 1024;
    var resizeObserver = null;

    function applySticky() {
      if (!isDesktop) {
        left.classList.remove("product-main__column--sticky");
        right.classList.remove("product-main__column--sticky");
        return;
      }

      left.classList.remove("product-main__column--sticky");
      right.classList.remove("product-main__column--sticky");

      var leftHeight = left.offsetHeight;
      var rightHeight = right.offsetHeight;

      if (!leftHeight || !rightHeight) return;

      if (leftHeight < rightHeight) {
        left.classList.add("product-main__column--sticky");
      } else if (rightHeight < leftHeight) {
        right.classList.add("product-main__column--sticky");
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

  function initProductMainSections() {
    var sections = document.querySelectorAll(".product-main[data-has-variants]");
    if (!sections.length) return;

    sections.forEach(function (sectionEl) {
      // 防止重复初始化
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

      setupStickySidebar(sectionEl);

      sectionEl.dataset.productMainInitialized = "true";
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initProductMainSections);
  } else {
    initProductMainSections();
  }
})();
