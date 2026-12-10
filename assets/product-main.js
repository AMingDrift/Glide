// assets/product-main.js

window.ProductMain = (function () {
  function getSelectedOptions(variantPickerEl) {
    var options = [];
    var optionFieldsets = variantPickerEl.querySelectorAll("[data-variant-option]");

    optionFieldsets.forEach(function (fieldset) {
      var position = parseInt(fieldset.getAttribute("data-option-position"), 10) || 0;
      var selectedValue = null;

      var select = fieldset.querySelector(".variant-picker__select");
      if (select) {
        selectedValue = select.value;
      } else {
        var selectedButton = fieldset.querySelector(".variant-picker__value.is-selected");
        if (selectedButton) {
          selectedValue = selectedButton.getAttribute("data-option-value");
        }
      }

      if (position > 0) {
        options[position - 1] = selectedValue;
      }
    });

    return options;
  }

  function findVariantByOptions(variants, selectedOptions) {
    return (
      variants.find(function (variant) {
        if (!variant.options || variant.options.length !== selectedOptions.length) {
          return false;
        }

        for (var i = 0; i < selectedOptions.length; i += 1) {
          if (variant.options[i] !== selectedOptions[i]) {
            return false;
          }
        }

        return true;
      }) || null
    );
  }

  function markUnavailableValues(variantPickerEl, variants) {
    var fieldsets = variantPickerEl.querySelectorAll("[data-variant-option]");
    if (!fieldsets.length) return;

    var currentSelection = getSelectedOptions(variantPickerEl);

    fieldsets.forEach(function (fieldset) {
      var position = parseInt(fieldset.getAttribute("data-option-position"), 10) || 0;
      if (!position) return;
      var index = position - 1;

      var buttons = fieldset.querySelectorAll(".variant-picker__value");
      if (!buttons.length) return;

      buttons.forEach(function (button) {
        var value = button.getAttribute("data-option-value");

        button.classList.remove("is-unavailable");

        var simulatedOptions = currentSelection.slice();
        simulatedOptions[index] = value;

        var hasUnselected = simulatedOptions.some(function (opt) {
          return typeof opt === "undefined" || opt === null;
        });
        if (hasUnselected) {
          return;
        }

        var hasAvailable = variants.some(function (variant) {
          if (!variant.options || typeof variant.available === "undefined") {
            return false;
          }
          if (!variant.available) return false;
          if (variant.options.length !== simulatedOptions.length) return false;

          for (var i = 0; i < simulatedOptions.length; i += 1) {
            if (variant.options[i] !== simulatedOptions[i]) {
              return false;
            }
          }

          return true;
        });

        if (!hasAvailable) {
          button.classList.add("is-unavailable");
        }
      });
    });
  }

  function setupPickupUpdates(rootEl) {
    var pickupRequest = null;

    async function updatePickupAvailability(variant) {
      var region = rootEl.querySelector("[data-pickup-region]");
      if (!region) return;

      if (pickupRequest) pickupRequest.abort();

      var controller = new AbortController();
      pickupRequest = controller;

      if (region.dataset.renderedVariantId === String(variant.id) && !region.hidden) {
        return;
      }

      region.querySelectorAll("am-drawer.am-main-drawer--open").forEach(function (drawer) {
        if (typeof drawer.close === "function") drawer.close();
      });

      region.hidden = true;

      try {
        var url = new URL(region.dataset.productUrl, window.location.origin);
        url.searchParams.set("section_id", region.dataset.sectionId);
        url.searchParams.set("variant", String(variant.id));

        var response = await fetch(url.toString(), {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Pickup section request failed: " + response.status);
        }

        var html = await response.text();

        if (controller.signal.aborted || !region.isConnected) return;

        var doc = new DOMParser().parseFromString(html, "text/html");
        var nextRegion = doc.getElementById(region.id);

        if (!nextRegion || nextRegion.dataset.renderedVariantId !== String(variant.id)) {
          throw new Error("Pickup region missing or variant mismatch");
        }

        region.innerHTML = nextRegion.innerHTML;
        region.dataset.renderedVariantId = String(variant.id);
        region.hidden = false;
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("[product-main] pickup update failed", error);
        }
      } finally {
        if (pickupRequest === controller) pickupRequest = null;
      }
    }

    return updatePickupAvailability;
  }

  function init(rootEl, options) {
    if (!rootEl) return;

    var updatePickupAvailability = setupPickupUpdates(rootEl);

    // variant picker 容器
    var variantPickerEl = rootEl.querySelector("[data-variant-picker]");
    if (!variantPickerEl) return;

    // 获取变体数据
    var variants = (options && options.variants) || null;
    if (!variants) {
      var variantsScript = rootEl.querySelector("script[data-product-main-variants]");
      if (!variantsScript) return;

      try {
        variants = JSON.parse(variantsScript.textContent);
      } catch (error) {
        console.error("Error parsing product variants JSON", error);
        return;
      }
    }

    if (!Array.isArray(variants) || !variants.length) return;

    var form = rootEl.querySelector(".product-main__form");
    if (!form) return;

    var idInput = form.querySelector('input[name="id"]');
    if (!idInput) return;

    // 新增：获取库存隐藏字段
    var inventoryInput = form.querySelector('input[name="inventory_quantity"]');

    var addToCartButton = form.querySelector(".product-main__add-to-cart");
    if (!addToCartButton) return;

    var dynamicCheckout = rootEl.querySelector("[data-dynamic-checkout]");

    var quantityComponent = form.querySelector("am-quantity-input");
    if (!quantityComponent) return;

    var quantityInput = quantityComponent.querySelector("[data-quantity-input]");
    if (!quantityInput) return;

    function applyQuantityRuleForVariant(variant) {
      if (!variant || !variant.quantity_rule) return;

      var rule = variant.quantity_rule;
      var min = typeof rule.min === "number" ? rule.min : 1;
      if (min < 1) min = 1;

      var max = typeof rule.max === "number" ? rule.max : null;
      var increment = typeof rule.increment === "number" ? rule.increment : 1;
      if (increment < 1) increment = 1;

      var normalizedRule = {
        min: min,
        max: max,
        increment: increment,
      };

      // 优先使用组件 API（组件已准备好时）
      if (quantityComponent && typeof quantityComponent.applyRule === "function") {
        quantityComponent.applyRule(normalizedRule, { resetToMin: true });
        return;
      }

      // 组件尚未初始化完成时的兜底逻辑：
      // 这里不是兼容旧 layout，而是处理“实例上暂时还没有 applyRule”这种时序。
      if (!quantityInput) return;

      quantityInput.setAttribute("data-quantity-min", String(min));
      quantityInput.setAttribute("data-quantity-max", max !== null ? String(max) : "");
      quantityInput.setAttribute("data-quantity-increment", String(increment));

      quantityInput.min = String(min);
      quantityInput.step = String(increment);
      if (max !== null) {
        quantityInput.max = String(max);
      } else {
        quantityInput.removeAttribute("max");
      }

      // 当前策略：变体切换时重置到最小值
      quantityInput.value = String(min);
    }

    function updateStockStatus(variant) {
      if (!variant) return;

      var stockEl = rootEl.querySelector("[data-product-stock]");
      if (!stockEl) return;

      var thresholdAttr = stockEl.getAttribute("data-low-stock-threshold");
      var lowThreshold = parseInt(thresholdAttr, 10);
      if (isNaN(lowThreshold)) lowThreshold = 5;

      var hasInventoryManagement = !!variant.inventory_management;
      var inventoryQty =
        hasInventoryManagement && typeof variant.inventory_quantity === "number" ? variant.inventory_quantity : null;

      var isAvailable = !!variant.available;

      stockEl.classList.remove("product-stock-status--in", "product-stock-status--low", "product-stock-status--out");

      var textEl = stockEl.querySelector(".product-stock-status__text");
      var textIn = stockEl.getAttribute("data-text-in");
      var textLow = stockEl.getAttribute("data-text-low");
      var textOut = stockEl.getAttribute("data-text-out");
      var newText = "";

      if (!isAvailable) {
        stockEl.classList.add("product-stock-status--out");
        newText = textOut;
      } else if (inventoryQty !== null && inventoryQty > 0 && inventoryQty <= lowThreshold) {
        stockEl.classList.add("product-stock-status--low");
        newText = textLow;
      } else {
        stockEl.classList.add("product-stock-status--in");
        newText = textIn;
      }

      if (textEl) textEl.textContent = newText || "";
    }

    function updatePrice(variant) {
      if (!variant) return;

      var priceWrapper = rootEl.querySelector("[data-product-price]");
      if (!priceWrapper) return;

      var target = rootEl.querySelector('[data-product-price-for-variant-id="' + variant.id + '"]');
      if (!target) return;

      priceWrapper.innerHTML = target.innerHTML;
    }

    function updateForSelection() {
      console.log("[product-main] updateForSelection");
      var selectedOptions = getSelectedOptions(variantPickerEl);
      if (!selectedOptions.length) return;

      var matchedVariant = findVariantByOptions(variants, selectedOptions);
      if (!matchedVariant) return;

      // 更新表单中的变体 id
      idInput.value = matchedVariant.id;

      // 新增：同步更新库存隐藏字段
      if (inventoryInput) {
        if (typeof matchedVariant.inventory_quantity === "number") {
          inventoryInput.value = String(matchedVariant.inventory_quantity);
        } else {
          inventoryInput.value = "";
        }
      }

      // 广播变体变更事件，携带 featured_media_id
      try {
        var variantChangeEvent = new CustomEvent("product:variant-change", {
          detail: {
            variantId: matchedVariant.id,
            featuredMediaId: matchedVariant.featured_media_id || null,
          },
          bubbles: true,
        });
        rootEl.dispatchEvent(variantChangeEvent);
      } catch (e) {
        // IE 等不支持 CustomEvent 的环境可以忽略或做降级（视需求而定）
      }

      var defaultLabel = addToCartButton.getAttribute("data-default-label") || addToCartButton.textContent;
      var soldOutLabel = addToCartButton.getAttribute("data-sold-out-label") || defaultLabel;

      addToCartButton.setAttribute("data-default-label", defaultLabel);

      if (matchedVariant.available === false) {
        addToCartButton.disabled = true;
        addToCartButton.textContent = soldOutLabel;
        addToCartButton.classList.add("is-sold-out");
        if (dynamicCheckout) {
          dynamicCheckout.style.display = "none";
        }
      } else {
        addToCartButton.disabled = false;
        addToCartButton.textContent = defaultLabel;
        addToCartButton.classList.remove("is-sold-out");
        if (dynamicCheckout) {
          dynamicCheckout.style.display = "";
        }
      }

      // TODO: // 某种联动逻辑里：更新规则，但尽量保留当前数量（只 clamp）
      // applyQuantityRuleForVariant(matchedVariant, { resetToMin: false });

      applyQuantityRuleForVariant(matchedVariant, { resetToMin: true });
      markUnavailableValues(variantPickerEl, variants);
      updateStockStatus(matchedVariant);
      updatePrice(matchedVariant);
      updatePickupAvailability(matchedVariant);
    }

    // 监听 dropdown 变体选择
    variantPickerEl.addEventListener("change", function (event) {
      if (!event.target.classList.contains("variant-picker__select")) return;
      updateForSelection();
    });

    // 监听按钮式变体选择
    variantPickerEl.addEventListener("click", function (event) {
      var button = event.target.closest(".variant-picker__value");
      if (!button) return;

      var fieldset = button.closest("[data-variant-option]");
      if (!fieldset) return;

      var buttons = fieldset.querySelectorAll(".variant-picker__value");
      buttons.forEach(function (btn) {
        btn.classList.remove("is-selected");
      });

      button.classList.add("is-selected");
      updateForSelection();
    });

    // 初始化一次
    // TODO: 需要继续测试，进入不同变体时，是否更新为对应变体的图片
    setTimeout(function () {
      updateForSelection();
    }, 0);
  }

  return {
    init: init,
  };
})();
