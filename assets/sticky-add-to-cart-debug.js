// assets/sticky-add-to-cart-debug.js
// Debug helper for planning sticky add to cart behavior.
//
// Concept:
// - Upper anchor:  [data-sticky-atc-anchor]  (main Buy buttons area)
// - Lower anchor:  [data-sticky-atc-footer]  (footer group)
// - Sticky bar:    [data-sticky-atc]
//
// Behavior (target):
// - Above anchor (e.g. hero/single image area)          → hide
// - Between anchor and footer group:
//     - Buy buttons visible (after sticky headers)      → hide
//     - Buy buttons not visible (after sticky headers)  → show
// - At/Below footer group                               → hide
//
// Extra constraint:
// - Header / announcement bar may be sticky and overlap the top of viewport.
//   They have `.shopify-section[data-am-sticky-enabled="true"]` and their
//   heights are managed by `am-sticky-stack.js`. We must subtract their
//   stacked height when checking Buy visibility.

(function () {
  var buyAnchor = document.querySelector("[data-sticky-atc-anchor]");
  var footer = document.querySelector("[data-sticky-atc-footer]");
  var stickyBar = document.querySelector("[data-sticky-atc]");

  if (!buyAnchor || !footer) {
    console.log("[sticky-atc] Missing anchors", {
      hasBuyAnchor: !!buyAnchor,
      hasFooter: !!footer,
    });
    return;
  }

  if (!stickyBar) {
    console.log("[sticky-atc] No [data-sticky-atc] element found (debug mode: logs only).");
  } else {
    stickyBar.hidden = true;
  }

  console.log("[sticky-atc] Debug script initialized");

  var isFooterVisible = false;

  function getViewport() {
    var scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    var vh = window.innerHeight || document.documentElement.clientHeight || 0;
    return { scrollY: scrollY, vh: vh };
  }

  // Sum of current sticky stack heights (announcement bar + header, etc.)
  function getStickyOffset() {
    var stickySections = Array.from(document.querySelectorAll('.shopify-section[data-am-sticky-enabled="true"]'));

    var total = 0;
    stickySections.forEach(function (section) {
      // `am-sticky-stack.js` already set `position: sticky; top: ...`
      // We only care about their visible height.
      total += section.offsetHeight || 0;
    });

    return total;
  }

  // Check if buyAnchor is visible in viewport, considering sticky header offset
  function isBuyVisibleWithOffset() {
    var rect = buyAnchor.getBoundingClientRect();
    var viewport = getViewport();
    var stickyOffset = getStickyOffset();

    var topVisible = rect.top < viewport.vh; // below bottom of viewport
    var bottomVisible = rect.bottom > stickyOffset; // below sticky stack top

    return topVisible && bottomVisible;
  }

  // Check if viewport center is between buy top and footer top (raw positions)
  function computeInRange() {
    var viewport = getViewport();
    var buyRect = buyAnchor.getBoundingClientRect();
    var footerRect = footer.getBoundingClientRect();

    var buyTopAbs = viewport.scrollY + buyRect.top;
    var footerTopAbs = viewport.scrollY + footerRect.top;

    var stickyOffset = getStickyOffset();

    // 用「视口中心 + stickyOffset」作为“有效视口中心”
    var effectiveCenter = viewport.scrollY + viewport.vh / 2 + stickyOffset;

    return effectiveCenter >= buyTopAbs && effectiveCenter < footerTopAbs;
  }

  function updateState(source) {
    var inRange = computeInRange();
    var isBuyVisible = isBuyVisibleWithOffset();
    var showSticky = inRange && !isBuyVisible && !isFooterVisible;

    console.log("[sticky-atc]", source, {
      inRange: inRange,
      isBuyVisible: isBuyVisible,
      isFooterVisible: isFooterVisible,
      stickyOffset: getStickyOffset(),
      showSticky: showSticky,
    });

    if (stickyBar) {
      stickyBar.hidden = !showSticky;
    }
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.target === footer) {
          isFooterVisible = entry.isIntersecting;
        }
      });
      updateState("intersection");
    },
    {
      root: null,
      threshold: 0.01,
    },
  );

  observer.observe(footer);

  window.addEventListener(
    "scroll",
    function () {
      updateState("scroll");
    },
    { passive: true },
  );

  window.addEventListener("resize", function () {
    updateState("resize");
  });

  // Initial state
  updateState("init");
})();
