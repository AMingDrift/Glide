// assets/am-header-nav-scroll.js
(function () {
  var SCROLL_AMOUNT = 160;
  var DESKTOP_QUERY = "(min-width: 1024px)";

  function enhanceCenter(center) {
    if (center.dataset.scrollEnhanced === "true") return;

    var nav = center.querySelector(".am-header__nav");
    if (!nav) return;

    var level1 = nav.querySelector(".am-header__nav-list--level-1");
    if (!level1) return;

    center.dataset.scrollEnhanced = "true";

    var wrapper = document.createElement("div");
    wrapper.className = "am-header__center-scroll-wrapper";

    var leftBtn = document.createElement("button");
    leftBtn.type = "button";
    leftBtn.className = "am-header__scroll-btn am-header__scroll-btn--left";
    leftBtn.setAttribute("aria-label", "Scroll navigation left");
    leftBtn.innerHTML = '<span aria-hidden="true">&#10094;</span>';

    var rightBtn = document.createElement("button");
    rightBtn.type = "button";
    rightBtn.className = "am-header__scroll-btn am-header__scroll-btn--right";
    rightBtn.setAttribute("aria-label", "Scroll navigation right");
    rightBtn.innerHTML = '<span aria-hidden="true">&#10095;</span>';

    var scrollArea = document.createElement("div");
    scrollArea.className = "am-header__center-scroll-area";

    nav.parentNode.insertBefore(wrapper, nav);
    scrollArea.appendChild(nav);
    wrapper.appendChild(leftBtn);
    wrapper.appendChild(scrollArea);
    wrapper.appendChild(rightBtn);

    function updateButtons() {
      // 只在桌面端算一次，移动端直接隐藏按钮
      if (!window.matchMedia(DESKTOP_QUERY).matches) {
        wrapper.classList.remove("am-header__center-scroll-wrapper--scrollable");
        leftBtn.disabled = true;
        rightBtn.disabled = true;
        return;
      }

      var maxScroll = scrollArea.scrollWidth - scrollArea.clientWidth;

      if (maxScroll <= 0) {
        leftBtn.disabled = true;
        rightBtn.disabled = true;
        wrapper.classList.remove("am-header__center-scroll-wrapper--scrollable");
        return;
      }

      wrapper.classList.add("am-header__center-scroll-wrapper--scrollable");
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

    // 等一帧，保证布局完成再计算
    requestAnimationFrame(updateButtons);
  }

  function initScrollableNav() {
    if (!window.matchMedia(DESKTOP_QUERY).matches) return;

    var centers = document.querySelectorAll(".am-header__center");
    centers.forEach(enhanceCenter);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initScrollableNav);
  } else {
    initScrollableNav();
  }

  document.addEventListener("shopify:section:load", initScrollableNav);
})();
