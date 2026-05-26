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
    var openPopups = container.querySelectorAll("details[data-popup-pill][open]");
    openPopups.forEach(function (detailsEl) {
      var filterEl = detailsEl.closest(".collection-controls__filter");
      if (filterEl && filterEl.dataset.filterKey) {
        openFilterKeys.push(filterEl.dataset.filterKey);
      }
    });
    return openFilterKeys;
  }

  function setProductsLoading(container, isLoading) {
    var productsArea = container.querySelector("[data-products-area]");
    if (!productsArea) return;
    if (isLoading) {
      productsArea.classList.add("main-collection-v2__results-wrapper--loading");
    } else {
      productsArea.classList.remove("main-collection-v2__results-wrapper--loading");
    }
  }

  function fetchAndReplaceSection(fetchUrl, currentUrl, container, openFilterKeys) {
    var sectionId = container.getAttribute("data-section-id");
    var urlWithSection = new URL(fetchUrl.toString());
    urlWithSection.searchParams.set("section_id", sectionId);

    setProductsLoading(container, true);

    fetch(urlWithSection.toString(), {
      method: "GET",
      headers: {
        "X-Requested-With": "XMLHttpRequest",
      },
    })
      .then(function (response) {
        if (!response.ok) throw new Error("Network response was not ok");
        return response.text();
      })
      .then(function (html) {
        var temp = document.createElement("div");
        temp.innerHTML = html;

        var newSection = temp.querySelector('[data-section-type="main-collection-v2"]');
        if (!newSection) return;

        var parent = container.parentNode;
        if (!parent) return;

        parent.replaceChild(newSection, container);

        window.history.replaceState({}, "", currentUrl.toString());

        if (typeof window.initAllPriceRangeFilters === "function") {
          window.initAllPriceRangeFilters(newSection);
        }

        if (typeof window.initCollectionControlsFilterToggles === "function") {
          window.initCollectionControlsFilterToggles(newSection);
        }

        if (typeof window.initPopupPills === "function") {
          window.initPopupPills(newSection);
        }

        newSection.__mainCollectionV2Initialized = false;
        initMainCollectionV2Section(newSection);

        if (openFilterKeys && openFilterKeys.length > 0) {
          openFilterKeys.forEach(function (key) {
            var newFilterEl = newSection.querySelector('.collection-controls__filter[data-filter-key="' + key + '"]');

            if (!newFilterEl) return;

            var newPopup = newFilterEl.querySelector("details[data-popup-pill]");
            if (newPopup) {
              newPopup.dataset.skipNextPopupAnimate = "true";
              newPopup.open = true;
            }
          });
        }
      })
      .catch(function (error) {
        console.error("Collection AJAX error:", error);
        window.location.assign(currentUrl.toString());
      })
      .finally(function () {
        setProductsLoading(container, false);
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
    if (productsArea && productsArea.classList.contains("main-collection-v2__results-wrapper--initial")) {
      productsArea.classList.remove("main-collection-v2__results-wrapper--initial");
    }

    var filtersForm = container.querySelector("[data-main-collection-filters]");
    if (!filtersForm) return;

    var autoSubmitTimeout = null;

    function handleAjaxSubmit(event) {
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

    filtersForm.addEventListener("change", function () {
      scheduleAutoSubmit();
    });

    filtersForm.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
      }
    });

    container.addEventListener("click", function (event) {
      var resetButton = event.target.closest("[data-filter-reset]");
      if (resetButton) {
        event.preventDefault();

        var resetType = resetButton.getAttribute("data-filter-reset");
        var popup = resetButton.closest("details[data-popup-pill]");
        if (!popup) return;

        if (resetType === "list") {
          var checkboxes = popup.querySelectorAll('input[type="checkbox"]');
          checkboxes.forEach(function (checkbox) {
            checkbox.checked = false;
          });
        } else if (resetType === "price") {
          var numberInputs = popup.querySelectorAll('input[type="number"]');
          numberInputs.forEach(function (input) {
            input.value = "";
          });
        }

        popup.open = false;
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

        fetchAndReplaceSection(targetUrl, currentUrl, []);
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
