// assets/am-resource-results.js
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
      var filterEl = pillEl.closest(".collection-controls__filter, .search-controls__filter");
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

  function fetchAndReplaceSection(container, url, openFilterKeys) {
    if (!window.themeUtils) {
      window.location.assign(url.toString());
      return;
    }

    var sectionType = container.getAttribute("data-section-type") || "am-main-collection";

    setProductsLoading(container, true);

    window.themeUtils.fetchAndReplaceSection({
      url: url,
      currentSectionEl: container,
      sectionTypeSelector: '[data-section-type="' + sectionType + '"]',

      onBeforeReplace: function () {},

      onAfterReplace: function (newSection) {
        newSection.__amResourceResultsInitialized = false;
        initResourceResultsSection(newSection);

        if (sectionType === "am-main-collection" && openFilterKeys && openFilterKeys.length > 0) {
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

  function initResourceResultsSection(container) {
    if (!container) return;
    if (container.__amResourceResultsInitialized) return;
    container.__amResourceResultsInitialized = true;

    var sectionType = container.getAttribute("data-section-type") || "";

    // ========= 视图切换：只对 am-main-collection 生效 =========
    var listButton = null;
    var gridButton = null;

    if (sectionType === "am-main-collection") {
      if (
        !container.classList.contains("am-main-collection--view-list") &&
        !container.classList.contains("am-main-collection--view-grid")
      ) {
        if (isMobileView()) {
          container.classList.add("am-main-collection--view-grid");
        } else {
          container.classList.add("am-main-collection--view-list");
        }
      }

      listButton =
        container.querySelector(".collection-controls__view-button--list") ||
        container.querySelector(".am-main-collection__view-button--list");

      gridButton =
        container.querySelector(".collection-controls__view-button--grid") ||
        container.querySelector(".am-main-collection__view-button--grid");

      function setViewMode(mode) {
        if (!listButton || !gridButton) return;

        if (isMobileView()) {
          mode = "grid";
        }

        if (mode === "grid") {
          container.classList.remove("am-main-collection--view-list");
          container.classList.add("am-main-collection--view-grid");

          gridButton.setAttribute("aria-pressed", "true");
          listButton.setAttribute("aria-pressed", "false");
        } else {
          container.classList.remove("am-main-collection--view-grid");
          container.classList.add("am-main-collection--view-list");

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
            if (container.classList.contains("am-main-collection--view-grid")) {
              initialMode = "grid";
            } else {
              initialMode = "list";
            }
          }
        }
        setViewMode(initialMode);

        var prevIsMobile = isMobileView();

        function handleResize() {
          var nowIsMobile = isMobileView();
          if (nowIsMobile === prevIsMobile) return;
          prevIsMobile = nowIsMobile;

          if (nowIsMobile) {
            setViewMode("grid");
          } else {
            var saved = getSavedViewMode();
            if (saved && saved !== "grid") {
              setViewMode(saved);
            }
          }
        }

        window.addEventListener("resize", handleResize);
      }
    }

    // ========= 通用：加载状态 =========
    var productsArea = container.querySelector("[data-products-area]");
    if (productsArea) {
      productsArea.classList.remove("is-loading", "is-loading--initial");
    }

    // ========= 通用：filters 表单（collection + search） =========
    var filtersForm =
      container.querySelector("[data-resource-filters]") ||
      container.querySelector("[data-main-collection-filters]") ||
      container.querySelector("[data-main-search-filters]");

    if (!filtersForm) return;

    var autoSubmitTimeout = null;

    function handleAjaxSubmit(event) {
      if (event) {
        event.preventDefault();
      }

      var openFilterKeys = sectionType === "am-main-collection" ? getOpenFilterKeys(container) : [];

      var formData = new FormData(filtersForm);
      var searchParams = new URLSearchParams(formData);

      searchParams.forEach(function (value, key) {
        if (value === "") {
          searchParams.delete(key);
        }
      });

      var actionUrl = filtersForm.getAttribute("action") || window.location.pathname;
      var currentUrl = new URL(actionUrl, window.location.origin);
      currentUrl.search = searchParams.toString();

      fetchAndReplaceSection(container, currentUrl, openFilterKeys);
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

    filtersForm.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
      }
    });

    document.addEventListener("change", function (event) {
      var target = event.target;
      if (!target) return;

      var tag = target.tagName;
      if (tag !== "INPUT" && tag !== "SELECT" && tag !== "TEXTAREA") return;

      if (target.form === filtersForm) {
        scheduleAutoSubmit();
      }
    });

    // ========= collection: reset 按钮（popup-pill）逻辑 =========
    if (sectionType === "am-main-collection") {
      document.addEventListener("click", function (event) {
        var resetButton = event.target.closest("[data-filter-reset]");
        if (!resetButton) return;

        var popupEl = resetButton.closest(".popup-pill__popup");
        if (!popupEl) return;

        var popupComponent = popupEl.__popupPillOwner;
        if (!popupComponent) return;

        var sectionRoot = popupComponent.closest('[data-section-type="am-main-collection"]');
        if (sectionRoot !== container) {
          return;
        }

        event.preventDefault();

        var resetType = resetButton.getAttribute("data-filter-reset") || "list";

        if (typeof popupComponent.reset === "function") {
          popupComponent.reset(resetType);
        }

        popupComponent.open = false;
        scheduleAutoSubmit();
      });
    }

    // ========= 通用：active facets & clear all =========
    container.addEventListener("click", function (event) {
      var facetButton = event.target.closest(".active-facets__button");
      if (facetButton) {
        var facetHref = facetButton.getAttribute("href");
        if (!facetHref) return;

        event.preventDefault();

        var openFilterKeys = sectionType === "am-main-collection" ? getOpenFilterKeys(container) : [];

        var targetUrl = new URL(facetHref, window.location.origin);
        var currentUrl = new URL(targetUrl.toString());

        fetchAndReplaceSection(container, currentUrl, openFilterKeys);
        return;
      }

      var clearLink =
        event.target.closest(".collection-controls__clear") || event.target.closest(".search-controls__clear");

      if (clearLink) {
        var clearHref = clearLink.getAttribute("href");
        if (!clearHref) return;

        event.preventDefault();

        var targetUrl = new URL(clearHref, window.location.origin);
        var currentUrl = new URL(targetUrl.toString());

        fetchAndReplaceSection(container, targetUrl, []);
      }
    });
  }

  // ========= Web Component 定义 =========
  if (window.customElements && !customElements.get("am-resource-results")) {
    class AmResourceResultsElement extends HTMLElement {
      constructor() {
        super();
        this._initialized = false;
      }

      connectedCallback() {
        if (this._initialized) return;
        this._initialized = true;

        var container = this.closest("[data-section-type]");
        if (!container) return;

        initResourceResultsSection(container);
      }
    }

    customElements.define("am-resource-results", AmResourceResultsElement);
  }
})();
