// assets/sticky-add-to-cart.js
(function () {
  var buyAnchor = document.querySelector("[data-sticky-atc-anchor]");
  var footer = document.querySelector("[data-sticky-atc-footer]");
  var stickyBar = document.querySelector("[data-sticky-atc]");

  if (!buyAnchor || !footer || !stickyBar) return;

  var isFooterVisible = false;

  function getViewport() {
    var scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    var vh = window.innerHeight || document.documentElement.clientHeight || 0;
    return { scrollY: scrollY, vh: vh };
  }

  function getStickyOffset() {
    var stickySections = Array.from(document.querySelectorAll('.shopify-section[data-am-sticky-enabled="true"]'));
    var total = 0;
    stickySections.forEach(function (section) {
      total += section.offsetHeight || 0;
    });
    return total;
  }

  function isBuyVisibleWithOffset() {
    var rect = buyAnchor.getBoundingClientRect();
    var viewport = getViewport();
    var stickyOffset = getStickyOffset();

    var topVisible = rect.top < viewport.vh;
    var bottomVisible = rect.bottom > stickyOffset;

    return topVisible && bottomVisible;
  }

  function computeInRange() {
    var viewport = getViewport();
    var buyRect = buyAnchor.getBoundingClientRect();
    var footerRect = footer.getBoundingClientRect();

    var buyTopAbs = viewport.scrollY + buyRect.top;
    var footerTopAbs = viewport.scrollY + footerRect.top;
    var stickyOffset = getStickyOffset();

    // 有效“视口中心”往下偏移 sticky 区域高度，避免被 header 遮挡
    var effectiveCenter = viewport.scrollY + viewport.vh / 2 + stickyOffset;

    return effectiveCenter >= buyTopAbs && effectiveCenter < footerTopAbs;
  }

  function updateState() {
    var inRange = computeInRange();
    var isBuyVisible = isBuyVisibleWithOffset();
    var showSticky = inRange && !isBuyVisible && !isFooterVisible;

    if (showSticky) {
      stickyBar.classList.add("product-sticky-atc--visible");
    } else {
      stickyBar.classList.remove("product-sticky-atc--visible");
    }
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.target === footer) {
          isFooterVisible = entry.isIntersecting;
        }
      });
      updateState();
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
      updateState();
    },
    { passive: true },
  );

  window.addEventListener("resize", updateState);

  updateState();
})();
