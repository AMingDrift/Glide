// Debug: log sticky add to cart state based on scroll
// - Upper anchor:  [data-sticky-atc-anchor]  (main Buy buttons area)
// - Lower anchor:  [data-sticky-atc-footer]  (footer group)

(function () {
  var buyAnchor = document.querySelector("[data-sticky-atc-anchor]");
  var footer = document.querySelector("[data-sticky-atc-footer]");

  if (!buyAnchor || !footer) {
    console.log("[sticky-atc] Missing anchors", {
      hasBuyAnchor: !!buyAnchor,
      hasFooter: !!footer,
    });
    return;
  }

  console.log("[sticky-atc] Debug script initialized");

  var isBuyVisible = false;
  var isFooterVisible = false;

  function getViewport() {
    var scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    var vh = window.innerHeight || document.documentElement.clientHeight || 0;
    return { scrollY: scrollY, vh: vh };
  }

  function computeInRange() {
    var viewport = getViewport();
    var buyRect = buyAnchor.getBoundingClientRect();
    var footerRect = footer.getBoundingClientRect();

    var buyTopAbs = viewport.scrollY + buyRect.top;
    var footerTopAbs = viewport.scrollY + footerRect.top;
    var viewportCenter = viewport.scrollY + viewport.vh / 2;

    return viewportCenter >= buyTopAbs && viewportCenter < footerTopAbs;
  }

  function logState(source) {
    var inRange = computeInRange();
    console.log("[sticky-atc]", source, {
      inRange: inRange,
      isBuyVisible: isBuyVisible,
      isFooterVisible: isFooterVisible,
    });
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
      logState("intersection");
    },
    {
      root: null,
      threshold: 0.01,
    },
  );

  observer.observe(buyAnchor);
  observer.observe(footer);

  window.addEventListener("resize", function () {
    logState("resize");
  });

  window.addEventListener(
    "scroll",
    function () {
      logState("scroll");
    },
    { passive: true },
  );

  // Initial log
  logState("init");
})();
