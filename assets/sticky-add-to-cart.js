// Sticky add to cart: show only between Buy buttons and footer group
// - Upper anchor:  [data-sticky-atc-anchor]  (main Buy buttons area)
// - Lower anchor:  [data-sticky-atc-footer]  (footer group)
// - Sticky bar:    [data-sticky-atc]
//
// Behavior:
// - Above anchor   → hide
// - Between        → show only when Buy buttons are off-screen and footer not visible
// - At/Below footer→ hide

(function () {
  var buyAnchor = document.querySelector("[data-sticky-atc-anchor]");
  var footer = document.querySelector("[data-sticky-atc-footer]");
  var stickyBar = document.querySelector("[data-sticky-atc]");

  if (!buyAnchor || !footer || !stickyBar) return;

  var isBuyVisible = false;
  var isFooterVisible = false;

  // Helper: get current scroll Y + viewport height for range checks
  function getViewport() {
    var scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    var vh = window.innerHeight || document.documentElement.clientHeight || 0;
    return { scrollY: scrollY, vh: vh };
  }

  // Helper: compute if we're between buyAnchor top and footer top
  function computeInRange() {
    var viewport = getViewport();
    var buyRect = buyAnchor.getBoundingClientRect();
    var footerRect = footer.getBoundingClientRect();

    var buyTopAbs = viewport.scrollY + buyRect.top;
    var footerTopAbs = viewport.scrollY + footerRect.top;

    var viewportCenter = viewport.scrollY + viewport.vh / 2;

    return viewportCenter >= buyTopAbs && viewportCenter < footerTopAbs;
  }

  function updateStickyVisibility() {
    var inRange = computeInRange();
    var showSticky = inRange && !isBuyVisible && !isFooterVisible;

    stickyBar.hidden = !showSticky;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.target === buyAnchor) {
          isBuyVisible = entry.isIntersecting;
        } else if (entry.target === footer) {
          isFooterVisible = entry.isIntersecting;
        }
      });
      updateStickyVisibility();
    },
    {
      root: null,
      threshold: 0.01,
    },
  );

  observer.observe(buyAnchor);
  observer.observe(footer);

  // Recalculate on resize/scroll for safety (e.g. dynamic heights)
  window.addEventListener("resize", updateStickyVisibility);
  window.addEventListener("scroll", updateStickyVisibility, { passive: true });

  // Initial state
  updateStickyVisibility();
})();
