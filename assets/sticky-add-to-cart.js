(function () {
  if (window.productStickyAtcInitialized) return;
  window.productStickyAtcInitialized = true;

  const instances = new Map();

  function init(root) {
    if (instances.has(root)) return;

    const sticky = root.querySelector("[data-sticky-atc]");
    if (!sticky) return;

    const controller = new AbortController();
    const signal = controller.signal;
    let frame = 0;

    function update() {
      frame = 0;

      const anchor = root.querySelector("[data-sticky-atc-anchor]");
      const footer = document.querySelector("[data-sticky-atc-footer]");

      if (!anchor || !footer) {
        sticky.classList.remove("product-sticky-atc--visible");
        return;
      }

      const height = window.innerHeight;

      const offset = Array.from(document.querySelectorAll('.shopify-section[data-am-sticky-enabled="true"]')).reduce(
        (sum, element) => sum + element.offsetHeight,
        0,
      );

      const buyRect = anchor.getBoundingClientRect();
      const footerRect = footer.getBoundingClientRect();
      const center = height / 2 + offset;

      const inRange = center >= buyRect.top && center < footerRect.top;

      const buyVisible = buyRect.top < height && buyRect.bottom > offset;

      const footerVisible = footerRect.top < height && footerRect.bottom > 0;

      sticky.classList.toggle("product-sticky-atc--visible", inRange && !buyVisible && !footerVisible);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    window.addEventListener("scroll", schedule, {
      passive: true,
      signal,
    });

    window.addEventListener("resize", schedule, { signal });

    root.addEventListener("product:rendered", schedule, { signal });

    root.addEventListener("load", schedule, {
      capture: true,
      signal,
    });

    const observer = new ResizeObserver(schedule);

    observer.observe(root);

    const footer = document.querySelector("[data-sticky-atc-footer]");
    if (footer) observer.observe(footer);

    instances.set(root, function () {
      controller.abort();
      observer.disconnect();

      if (frame) cancelAnimationFrame(frame);
    });

    schedule();
  }

  function scan() {
    document.querySelectorAll(".product-main").forEach(init);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scan, {
      once: true,
    });
  } else {
    scan();
  }

  document.addEventListener("shopify:section:load", scan);
  document.addEventListener("shopify:section:reorder", scan);

  document.addEventListener("shopify:section:unload", (event) => {
    instances.forEach((destroy, root) => {
      if (event.target === root || event.target.contains(root)) {
        destroy();
        instances.delete(root);
      }
    });
  });
})();
