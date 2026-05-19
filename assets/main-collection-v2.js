(function () {
  var STORAGE_KEY = "facet-product-layout";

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
    console.log("[getOpenFilterKeys] openPopups:", openPopups);

    openPopups.forEach(function (detailsEl) {
      var filterEl = detailsEl.closest(".collection-controls__filter");
      if (filterEl && filterEl.dataset.filterKey) {
        console.log("[getOpenFilterKeys] found open filterKey:", filterEl.dataset.filterKey);
        openFilterKeys.push(filterEl.dataset.filterKey);
      } else {
        console.warn("[getOpenFilterKeys] open popup-pill but no data-filter-key wrapper:", detailsEl);
      }
    });
    console.log("[getOpenFilterKeys] result keys:", openFilterKeys);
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

        // 更新地址栏为当前 filters 对应的 URL
        window.history.replaceState({}, "", currentUrl.toString());

        // 4. 重新初始化价格区间（新 DOM）
        if (typeof window.initAllPriceRangeFilters === "function") {
          window.initAllPriceRangeFilters(newSection);
        }

        // 5. 重新初始化 collection-controls 中的 Filter toggle（新 DOM）
        if (typeof window.initCollectionControlsFilterToggles === "function") {
          window.initCollectionControlsFilterToggles(newSection);
        }

        if (typeof window.initPopupPills === "function") {
          window.initPopupPills(newSection);
        }

        // 清理标记，允许对新节点再次初始化
        newSection.__mainCollectionV2Initialized = false;
        initMainCollectionV2Section(newSection);

        // 恢复之前打开的 popup（Reset 已经主动关闭的不会重新打开）
        if (openFilterKeys && openFilterKeys.length > 0) {
          console.log("[restore] openFilterKeys to restore:", openFilterKeys);

          openFilterKeys.forEach(function (key) {
            var newFilterEl = newSection.querySelector('.collection-controls__filter[data-filter-key="' + key + '"]');
            console.log("[restore] trying key:", key, "foundEl:", newFilterEl);

            if (!newFilterEl) return;

            var newPopup = newFilterEl.querySelector("details[data-popup-pill]");
            console.log("[restore] popup for key:", key, "=>", newPopup);

            if (newPopup) {
              newPopup.dataset.skipNextPopupAnimate = "true";
              newPopup.open = true;
            }
          });
        }
      })
      .catch(function (error) {
        console.error("Collection AJAX error:", error);
        // 回退到整页刷新
        window.location.assign(currentUrl.toString());
      })
      .finally(function () {
        // 注意：这里的 container 可能已经被替换了，但移除旧容器上的 loading 也无妨
        setProductsLoading(container, false);
      });
  }

  function initMainCollectionV2Section(container) {
    if (!container) return;

    if (container.__mainCollectionV2Initialized) {
      return;
    }
    container.__mainCollectionV2Initialized = true;

    // 如果没有视图类，默认 list 视图
    if (
      !container.classList.contains("main-collection-v2--view-list") &&
      !container.classList.contains("main-collection-v2--view-grid")
    ) {
      container.classList.add("main-collection-v2--view-list");
    }

    var listButton =
      container.querySelector(".collection-controls__view-button--list") ||
      container.querySelector(".main-collection-v2__view-button--list");

    var gridButton =
      container.querySelector(".collection-controls__view-button--grid") ||
      container.querySelector(".main-collection-v2__view-button--grid");

    function setViewMode(mode) {
      if (!listButton || !gridButton) return;

      if (mode === "grid") {
        container.classList.remove("main-collection-v2--view-list");
        container.classList.add("main-collection-v2--view-grid");

        gridButton.classList.add("is-active");
        gridButton.setAttribute("aria-pressed", "true");

        listButton.classList.remove("is-active");
        listButton.setAttribute("aria-pressed", "false");
      } else {
        container.classList.remove("main-collection-v2--view-grid");
        container.classList.add("main-collection-v2--view-list");

        listButton.classList.add("is-active");
        listButton.setAttribute("aria-pressed", "true");

        gridButton.classList.remove("is-active");
        gridButton.setAttribute("aria-pressed", "false");
      }

      saveViewMode(mode);
    }

    if (listButton && gridButton) {
      listButton.addEventListener("click", function () {
        setViewMode("list");
      });

      gridButton.addEventListener("click", function () {
        setViewMode("grid");
      });

      var initialMode = getSavedViewMode();
      if (!initialMode) {
        if (container.classList.contains("main-collection-v2--view-grid")) {
          initialMode = "grid";
        } else {
          initialMode = "list";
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
      }, 300);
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

    // 事件委托：Reset 按钮 + Active facets 按钮 + Clear all
    container.addEventListener("click", function (event) {
      // Reset：清空当前 filter + 关闭 popup，再触发 Ajax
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

      // Active facets：拦截点击，使用 Ajax 按链接的 URL 刷新当前 section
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

      // Clear all：拦截点击，只刷新当前 section，清空所有筛选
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
  }

  document.addEventListener("DOMContentLoaded", function () {
    var containers = document.querySelectorAll('[data-section-type="main-collection-v2"]');
    containers.forEach(initMainCollectionV2Section);
  });

  document.addEventListener("shopify:section:load", function (event) {
    var root = event.target;
    if (!root || !root.querySelector) return;

    // 在这个 section 包裹元素内部找到真正的 main-collection-v2 section
    var container = root.querySelector('[data-section-type="main-collection-v2"]');
    if (!container) return;

    initMainCollectionV2Section(container);
  });
})();
