// assets/am-resource-results.js
(function () {
  var STORAGE_KEY = "facet-product-layout";
  var MOBILE_BREAKPOINT = 767;

  window.addEventListener("resize", function () {
    document.querySelectorAll('[data-section-type="am-main-collection"]').forEach(function (container) {
      if (typeof container.__amHandleViewResize === "function") {
        container.__amHandleViewResize();
      }
    });
  });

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
    if (isMobileView()) return;

    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch (e) {}
  }

  function getOpenFilterKeys(container) {
    var openFilterKeys = [];
    var openPills = container.querySelectorAll("popup-pill[open]");
    openPills.forEach(function (pillEl) {
      var filterEl = pillEl.closest(".controls__filter");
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

    var sectionType = container.getAttribute("data-section-type");

    setProductsLoading(container, true);

    window.themeUtils.fetchAndReplaceSection({
      url: url,
      currentSectionEl: container,
      sectionTypeSelector: '[data-section-type="' + sectionType + '"]',

      onBeforeReplace: function () {},

      onAfterReplace: function (newSection) {
        newSection.__amResourceResultsInitialized = false;
        initResourceResultsSection(newSection);

        if (openFilterKeys && openFilterKeys.length > 0) {
          openFilterKeys.forEach(function (key) {
            var newFilterEl = newSection.querySelector('.controls__filter[data-filter-key="' + key + '"]');
            if (!newFilterEl) return;

            var newPopup = newFilterEl.querySelector("popup-pill");
            if (newPopup) {
              newPopup.dataset.skipNextPopupAnimate = "true";
              newPopup.open = true;
            }
          });
        }

        // 如果是搜索主 section，重新初始化 tabs 和其它前端逻辑
        if (sectionType === "am-main-search") {
          if (window.amInitMainSearch) {
            window.amInitMainSearch(newSection);
          }
        }

        setProductsLoading(newSection, false);
      },

      onErrorFallback: function (fallbackUrl) {
        window.location.assign(fallbackUrl);
      },
    });
  }

  // 每个 form 自己的自动提交定时器（避免多个 section 相互影响）
  var autoSubmitTimeouts = new WeakMap();

  var priceRangeKeys = new Set([
    "ArrowLeft",
    "ArrowRight",
    "ArrowUp",
    "ArrowDown",
    "Home",
    "End",
    "PageUp",
    "PageDown",
  ]);

  var heldPriceRangeKeys = new WeakMap();

  function isPriceRangeSlider(target) {
    return (
      target instanceof HTMLInputElement &&
      target.type === "range" &&
      target.matches('[data-role="price-slider-min"], [data-role="price-slider-max"]') &&
      !!target.closest("[data-price-range-filter]")
    );
  }

  function shouldPausePriceChange(target) {
    if (!isPriceRangeSlider(target)) return false;

    var keys = heldPriceRangeKeys.get(target);
    return !!keys && keys.size > 0;
  }

  function finishPriceRangeKeyboard(target) {
    if (!isPriceRangeSlider(target)) return;

    var keys = heldPriceRangeKeys.get(target);
    if (!keys || keys.size === 0) return;

    heldPriceRangeKeys.delete(target);

    var form = target.form;
    if (!form || !form.matches("form[data-resource-filters]")) return;

    var container = form.closest("[data-section-type]");

    if (container && form.isConnected) {
      scheduleAutoSubmitFor(container, form);
    }
  }

  document.addEventListener("keydown", function (event) {
    var target = event.target;

    if (!isPriceRangeSlider(target) || !priceRangeKeys.has(event.key)) return;

    var form = target.form;
    if (!form || !form.matches("form[data-resource-filters]")) return;

    var keys = heldPriceRangeKeys.get(target);

    if (!keys) {
      keys = new Set();
      heldPriceRangeKeys.set(target, keys);
    }

    keys.add(event.key);

    var pending = autoSubmitTimeouts.get(form);

    if (pending !== undefined) {
      clearTimeout(pending);
      autoSubmitTimeouts.delete(form);
    }
  });

  document.addEventListener("keyup", function (event) {
    var target = event.target;

    if (!isPriceRangeSlider(target) || !priceRangeKeys.has(event.key)) return;

    var keys = heldPriceRangeKeys.get(target);
    if (!keys) return;

    keys.delete(event.key);
    if (keys.size > 0) return;

    heldPriceRangeKeys.delete(target);

    var form = target.form;
    if (!form || !form.matches("form[data-resource-filters]")) return;

    var container = form.closest("[data-section-type]");

    if (container && form.isConnected) {
      scheduleAutoSubmitFor(container, form);
    }
  });

  document.addEventListener("focusout", function (event) {
    finishPriceRangeKeyboard(event.target);
  });

  window.addEventListener("blur", function () {
    finishPriceRangeKeyboard(document.activeElement);
  });

  function handleAjaxSubmitFor(container, form) {
    if (!container || !form) return;

    var sectionType = container.getAttribute("data-section-type") || "";
    var openFilterKeys = getOpenFilterKeys(container);

    // 在构造 FormData 前：如果价格区间等于默认范围，就清空输入，不让它出现在 URL 中
    var priceFilters = form.querySelectorAll("[data-price-range-filter]");
    priceFilters.forEach(function (el) {
      var defaultMin = parseFloat(el.getAttribute("data-default-min"));
      var defaultMax = parseFloat(el.getAttribute("data-default-max"));

      if (isNaN(defaultMin) || isNaN(defaultMax)) return;

      var minInput = el.querySelector('[data-role="price-min-display"]');
      var maxInput = el.querySelector('[data-role="price-max-display"]');

      if (!minInput && !maxInput) return;

      var minVal = minInput ? parseFloat(minInput.value) : NaN;
      var maxVal = maxInput ? parseFloat(maxInput.value) : NaN;

      // 没填视为默认；只要两端都等于默认，就认为「没有价格过滤」，清空它们
      var isMinDefault = isNaN(minVal) || minVal === defaultMin;
      var isMaxDefault = isNaN(maxVal) || maxVal === defaultMax;

      if (isMinDefault && isMaxDefault) {
        if (minInput) minInput.value = "";
        if (maxInput) maxInput.value = "";
      }
    });

    // 1. 先从当前 URL 读出 options[...]（如果有的话）
    var currentSearchParams = new URLSearchParams(window.location.search);
    var prefixOption = currentSearchParams.get("options[prefix]");
    var unavailableOption = currentSearchParams.get("options[unavailable_products]");

    var formData = new FormData(form);
    var searchParams = new URLSearchParams(formData);

    // 2. 清理空 value（避免 filter.v.price.lte= 这样的空参数）
    searchParams.forEach(function (value, key) {
      if (value === "") {
        searchParams.delete(key);
      }
    });

    // 3. 把 options[...] 写回（若当前 URL 没有，可给默认值，比如 'last'）
    if (prefixOption) {
      searchParams.set("options[prefix]", prefixOption);
    } else {
      // 如果你希望始终像 Vigor 那样用 last，可以解开这一行：
      // searchParams.set("options[prefix]", "last");
    }

    if (unavailableOption) {
      searchParams.set("options[unavailable_products]", unavailableOption);
    } else {
      // 同理，如果希望默认行为固定：
      // searchParams.set("options[unavailable_products]", "last");
    }

    var actionUrl = form.getAttribute("action") || window.location.pathname;
    var currentUrl = new URL(actionUrl, window.location.origin);
    currentUrl.search = searchParams.toString();

    fetchAndReplaceSection(container, currentUrl, openFilterKeys);
  }

  function scheduleAutoSubmitFor(container, form) {
    if (!container || !form) return;

    var prevTimeout = autoSubmitTimeouts.get(form);
    if (prevTimeout !== undefined) {
      clearTimeout(prevTimeout);
    }

    var timeoutId = setTimeout(function () {
      autoSubmitTimeouts.delete(form);

      if (!container.isConnected || !form.isConnected || !container.contains(form)) {
        return;
      }

      handleAjaxSubmitFor(container, form);
    }, 450);

    autoSubmitTimeouts.set(form, timeoutId);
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
            setViewMode(getSavedViewMode() || "list");
          }
        }

        container.__amHandleViewResize = handleResize;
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

    filtersForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var pendingTimeout = autoSubmitTimeouts.get(filtersForm);
      if (pendingTimeout) {
        clearTimeout(pendingTimeout);
        autoSubmitTimeouts.delete(filtersForm);
      }

      handleAjaxSubmitFor(container, filtersForm);
    });
  }

  // ========= 全局一次性事件：变更表单控件时自动提交 =========
  var documentChangeBound = false;
  if (!documentChangeBound) {
    document.addEventListener("change", function (event) {
      var target = event.target;
      if (!target) return;

      if (shouldPausePriceChange(target)) return;

      var tag = target.tagName;
      if (tag !== "INPUT" && tag !== "SELECT" && tag !== "TEXTAREA") return;

      var form = target.form;
      if (!form) return;

      // 找到最近的「资源筛选表单」（外层带 data-resource-filters 的 form）
      var resourceForm = form.closest("form[data-resource-filters]");
      if (!resourceForm) {
        return; // 顶部搜索框的小 form 等情况都会被排除
      }

      var container = resourceForm.closest("[data-section-type]");
      if (!container) return;

      scheduleAutoSubmitFor(container, resourceForm);
    });
    documentChangeBound = true;
  }
  // ========= 全局一次性事件：collection filters 中的 reset 按钮（popup-pill） =========
  var documentResetBound = false;
  if (!documentResetBound) {
    document.addEventListener("click", function (event) {
      var resetButton = event.target.closest("[data-filter-reset]");
      if (!resetButton) return;

      var popupEl = resetButton.closest(".popup-pill__popup");
      if (!popupEl) return;

      var popupComponent = popupEl.__popupPillOwner;
      if (!popupComponent) return;

      var container = popupComponent.closest("[data-section-type]");
      if (!container) return;

      var form =
        container.querySelector("[data-resource-filters]") || container.querySelector("[data-main-collection-filters]");
      if (!form) return;

      event.preventDefault();

      var resetType = resetButton.getAttribute("data-filter-reset") || "list";

      if (typeof popupComponent.reset === "function") {
        popupComponent.reset(resetType);
      }

      popupComponent.open = false;
      scheduleAutoSubmitFor(container, form);
    });
    documentResetBound = true;
  }

  // Web Component：每个 section 初始化一次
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

        // active facets & clear all，绑定在当前 section 上即可
        container.addEventListener("click", function (event) {
          var sectionType = container.getAttribute("data-section-type") || "";

          var facetButton = event.target.closest(".active-facets__button");
          if (facetButton) {
            var facetHref = facetButton.getAttribute("href");
            if (!facetHref) return;

            event.preventDefault();

            var openFilterKeys = getOpenFilterKeys(container);

            var targetUrl = new URL(facetHref, window.location.origin);
            var currentUrl = new URL(targetUrl.toString());

            fetchAndReplaceSection(container, currentUrl, openFilterKeys);
            return;
          }

          var clearLink = event.target.closest(".resource-controls__clear");

          if (clearLink) {
            var clearHref = clearLink.getAttribute("href");
            if (!clearHref) return;

            event.preventDefault();

            var targetUrl = new URL(clearHref, window.location.origin);
            fetchAndReplaceSection(container, targetUrl, []);
          }
        });
      }
    }

    customElements.define("am-resource-results", AmResourceResultsElement);
  }
})();
