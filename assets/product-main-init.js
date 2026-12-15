// product-main-init.js

(function () {
  if (window.productMainInitRegistered) return;
  window.productMainInitRegistered = true;

  function initializeSections() {
    if (typeof window.ProductMain?.init !== "function") return;

    document.querySelectorAll(".product-main[data-has-variants]").forEach((root) => {
      if (root.dataset.productMainInitialized === "true") return;

      try {
        if (window.ProductMain.init(root) === true) {
          root.dataset.productMainInitialized = "true";
        }
      } catch (error) {
        console.error("[product-main] initialization failed", error);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeSections, { once: true });
  } else {
    initializeSections();
  }

  window.addEventListener("load", initializeSections, {
    once: true,
  });

  document.addEventListener("shopify:section:load", initializeSections);

  document.addEventListener("shopify:section:reorder", initializeSections);
})();
