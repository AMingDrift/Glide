// main-collection-v2.js

(function () {
  var STORAGE_KEY = "facet-product-layout";
  var MOBILE_BREAKPOINT = 767;

  function isMobileView() {
    return window.matchMedia("(max-width: " + MOBILE_BREAKPOINT + "px)").matches;
  }

  function getSavedViewMode() {
    try {
      var value = window.localStorage.getItem(STORAGE_KEY);
      if (value === "grid" || value === "list") {
        return value;
      }
    } catch (e) {}
    return null;
  }

  function saveViewMode(mode) {
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch (e) {}
  }

  function getOpenFilterKeys(container) {
    var openFilterKeys = [];
    var openPills = container.querySelectorAll("popup-pill[open]");
    openPills.forEach(function (pillEl) {
      var filterEl = pillEl.closest(".collection-controls__filter");
      if (filterEl && filterEl.dataset.filterKey) {
        openFilterKeys.push(filterEl.dataset.filterKey);
      }
    });
    return openFilterKeys;
  }

  function setProductsLoading(container, isLoading) {
    if (!window.themeUtils) return;

    window.themeUtils.setSectionLoading(container, {
      areaSelector: "[data-products-area]",
      loadingClass: "is-loading",
      isLoading: isLoading,
    });
  }

  function fetchAndReplaceSection(fetchUrl, currentUrl, container, openFilterKeys) {
    if (!window.themeUtils) {
      window.location.assign(currentUrl.toString());
      return;
    }

    setProductsLoading(container, true);

    window.themeUtils.fetchAndReplaceSection({
      url: currentUrl,
      currentSectionEl: container,
      sectionTypeSelector: '[data-section-type="main-collection-v2"]',

      onBeforeReplace: function () {
        // 这里目前没额外处理也可以，只是预留扩展点
      },

      onAfterReplace: function (newSection) {
        newSection.__mainCollectionV2Initialized = false;
        initMainCollectionV2Section(newSection);

        // 恢复打开的 filters
        if (openFilterKeys && openFilterKeys.length > 0) {
          openFilterKeys.forEach(function (key) {
            var newFilterEl = newSection.querySelector('.collection-controls__filter[data-filter-key="' + key + '"]');
            if (!newFilterEl) return;

            var newPopup = newFilterEl.querySelector("popup-pill");
            if (newPopup) {
              newPopup.dataset.skipNextPopupAnimate = "true";
              newPopup.open = true;
            }
          });
        }

        setProductsLoading(newSection, false);
      },

      onErrorFallback: function (fallbackUrl) {
        window.location.assign(fallbackUrl);
      },
    });
  }

  function initMainCollectionV2Section(container) {
    if (!container) return;

    if (container.__mainCollectionV2Initialized) {
      return;
    }
    container.__mainCollectionV2Initialized = true;

    if (
      !container.classList.contains("main-collection-v2--view-list") &&
      !container.classList.contains("main-collection-v2--view-grid")
    ) {
      if (isMobileView()) {
        container.classList.add("main-collection-v2--view-grid");
      } else {
        container.classList.add("main-collection-v2--view-list");
      }
    }

    var listButton =
      container.querySelector(".collection-controls__view-button--list") ||
      container.querySelector(".main-collection-v2__view-button--list");

    var gridButton =
      container.querySelector(".collection-controls__view-button--grid") ||
      container.querySelector(".main-collection-v2__view-button--grid");

    function setViewMode(mode) {
      if (!listButton || !gridButton) return;

      if (isMobileView()) {
        mode = "grid";
      }

      if (mode === "grid") {
        container.classList.remove("main-collection-v2--view-list");
        container.classList.add("main-collection-v2--view-grid");

        gridButton.setAttribute("aria-pressed", "true");
        listButton.setAttribute("aria-pressed", "false");
      } else {
        container.classList.remove("main-collection-v2--view-grid");
        container.classList.add("main-collection-v2--view-list");

        listButton.setAttribute("aria-pressed", "true");
        gridButton.setAttribute("aria-pressed", "false");
      }

      saveViewMode(mode);
    }

    if (listButton && gridButton) {
      listButton.addEventListener("click", function () {
        if (isMobileView()) return;
        setViewMode("list");
      });

      gridButton.addEventListener("click", function () {
        if (isMobileView()) return;
        setViewMode("grid");
      });

      var initialMode = getSavedViewMode();
      if (isMobileView()) {
        initialMode = "grid";
      } else {
        if (!initialMode) {
          if (container.classList.contains("main-collection-v2--view-grid")) {
            initialMode = "grid";
          } else {
            initialMode = "list";
          }
        }
      }
      setViewMode(initialMode);
    }

    var productsArea = container.querySelector("[data-products-area]");

    if (productsArea) {
      productsArea.classList.remove("is-loading", "is-loading--initial");
    }

    var filtersForm = container.querySelector("[data-main-collection-filters]");
    if (!filtersForm) return;

    var autoSubmitTimeout = null;

    function handleAjaxSubmit(event) {
      console.log("handleAjaxSubmit");
      if (event) {
        event.preventDefault();
      }

      var openFilterKeys = getOpenFilterKeys(container);

      var formData = new FormData(filtersForm);
      var searchParams = new URLSearchParams(formData);

      searchParams.forEach(function (value, key) {
        if (value === "") {
          searchParams.delete(key);
        }
      });

      var currentUrl = new URL(window.location.href);
      currentUrl.search = searchParams.toString();

      fetchAndReplaceSection(currentUrl, currentUrl, container, openFilterKeys);
    }

    function scheduleAutoSubmit() {
      if (autoSubmitTimeout) {
        clearTimeout(autoSubmitTimeout);
      }

      autoSubmitTimeout = setTimeout(function () {
        handleAjaxSubmit();
      }, 450);
    }

    filtersForm.addEventListener("submit", function (event) {
      handleAjaxSubmit(event);
    });

    // 原来的 change 监听删掉，改为 document 委托
    // filtersForm.addEventListener("change", function () {
    //   scheduleAutoSubmit();
    // });

    filtersForm.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
      }
    });

    // 新增：通过 document 监听所有 change 事件，
    // 如果触发元素所属的 form === 这个 filtersForm，就触发自动提交。
    document.addEventListener("change", function (event) {
      var target = event.target;
      if (!target) return;

      // 只关注表单控件
      var tag = target.tagName;
      if (tag !== "INPUT" && tag !== "SELECT" && tag !== "TEXTAREA") return;

      // target.form 会优先使用元素的 form attribute（如果有），
      // 否则就是它 DOM 上最近的 <form> 祖先。
      if (target.form === filtersForm) {
        scheduleAutoSubmit();
      }
    });

    container.addEventListener("click", function (event) {
      console.log("container.click");
      var resetButton = event.target.closest("[data-filter-reset]");
      console.log("event.target", event.target);
      console.log("resetButton", resetButton);
      if (resetButton) {
        event.preventDefault();

        var resetType = resetButton.getAttribute("data-filter-reset");

        // 1. 先尝试老的方式：在 DOM 里向上找 popup-pill（适用于未 portal 的情况）
        var popupComponent = resetButton.closest("popup-pill");

        // 2. 如果没找到，很可能是 panel 已经被 portal 到 body 了，
        //    这时 resetButton 会在 .popup-pill__popup 里面，
        //    用我们在 popup 上挂的 __popupPillOwner 反向找到组件实例。
        if (!popupComponent) {
          var popupEl = resetButton.closest(".popup-pill__popup");
          console.log("popupEl", popupEl);
          if (popupEl && popupEl.__popupPillOwner) {
            popupComponent = popupEl.__popupPillOwner;
          }
        }

        if (!popupComponent) return;

        if (typeof popupComponent.reset === "function") {
          popupComponent.reset(resetType);
        }

        popupComponent.open = false;
        scheduleAutoSubmit();
        return;
      }

      var facetButton = event.target.closest(".active-facets__button");
      if (facetButton) {
        var facetHref = facetButton.getAttribute("href");
        if (!facetHref) return;

        event.preventDefault();

        var openFilterKeys = getOpenFilterKeys(container);
        var targetUrl = new URL(facetHref, window.location.origin);
        var currentUrl = new URL(targetUrl.toString());

        fetchAndReplaceSection(targetUrl, currentUrl, container, openFilterKeys);
        return;
      }

      var clearLink = event.target.closest(".collection-controls__clear");
      if (clearLink) {
        var clearHref = clearLink.getAttribute("href");
        if (!clearHref) return;

        event.preventDefault();

        var targetUrl = new URL(clearHref, window.location.origin);
        var currentUrl = new URL(targetUrl.toString());

        fetchAndReplaceSection(targetUrl, currentUrl, container, []);
      }
    });

    // ========= 新增：监听窗口 resize，跨断点时自动调整视图 =========
    var prevIsMobile = isMobileView();

    function handleResize() {
      var nowIsMobile = isMobileView();
      if (nowIsMobile === prevIsMobile) return;
      prevIsMobile = nowIsMobile;

      if (nowIsMobile) {
        // 桌面 → 移动：强制 grid
        setViewMode("grid");
      } else {
        // 移动 → 桌面：恢复保存的模式（如果有），否则保持当前
        var saved = getSavedViewMode();
        if (saved && saved !== "grid") {
          setViewMode(saved);
        }
      }
    }

    window.addEventListener("resize", handleResize);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var containers = document.querySelectorAll('[data-section-type="main-collection-v2"]');
    containers.forEach(initMainCollectionV2Section);
  });

  document.addEventListener("shopify:section:load", function (event) {
    var root = event.target;
    if (!root || !root.querySelector) return;

    var container = root.querySelector('[data-section-type="main-collection-v2"]');
    if (!container) return;

    initMainCollectionV2Section(container);
  });
})();
