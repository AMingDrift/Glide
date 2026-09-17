// assets/am-header-nav-scroll.js
(function () {
  var SCROLL_AMOUNT = 160;
  var DESKTOP_QUERY = "(min-width: 1024px)";

  function initNav(nav) {
    if (nav.dataset.scrollEnhanced === "true") return;

    var scrollArea = nav.querySelector(".am-header__center-scroll-area");
    var leftBtn = nav.querySelector(".am-header__scroll-btn--left");
    var rightBtn = nav.querySelector(".am-header__scroll-btn--right");

    if (!scrollArea || !leftBtn || !rightBtn) return;

    nav.dataset.scrollEnhanced = "true";

    function updateButtons() {
      if (!window.matchMedia(DESKTOP_QUERY).matches) {
        leftBtn.hidden = true;
        rightBtn.hidden = true;
        return;
      }

      var maxScroll = scrollArea.scrollWidth - scrollArea.clientWidth;

      if (maxScroll <= 0) {
        leftBtn.hidden = true;
        rightBtn.hidden = true;
        return;
      }

      leftBtn.hidden = false;
      rightBtn.hidden = false;

      leftBtn.disabled = scrollArea.scrollLeft <= 0;
      rightBtn.disabled = scrollArea.scrollLeft >= maxScroll - 1;
    }

    leftBtn.addEventListener("click", function () {
      scrollArea.scrollBy({ left: -SCROLL_AMOUNT, behavior: "smooth" });
    });

    rightBtn.addEventListener("click", function () {
      scrollArea.scrollBy({ left: SCROLL_AMOUNT, behavior: "smooth" });
    });

    scrollArea.addEventListener("scroll", updateButtons);
    window.addEventListener("resize", updateButtons);

    requestAnimationFrame(updateButtons);
  }

  function initScrollableNav() {
    if (!window.matchMedia(DESKTOP_QUERY).matches) return;

    document.querySelectorAll(".am-header__nav").forEach(initNav);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initScrollableNav);
  } else {
    initScrollableNav();
  }

  document.addEventListener("shopify:section:load", initScrollableNav);
})();
