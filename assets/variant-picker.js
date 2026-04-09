// assets/variant-picker.js

window.ShopThemeVariantPicker = (function () {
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

  /**
   * 根据当前选择上下文，对每个 value 判断：
   * 在「当前其它选项固定」的前提下，选择这个 value 是否存在可售的变体
   * 如果不存在，则在按钮上标记 .is-unavailable，并由样式画 "/"
   */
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

        // 先清除上一次的标记
        button.classList.remove("is-unavailable");

        // 构造「假设选择这个值」的 options
        var simulatedOptions = currentSelection.slice();
        simulatedOptions[index] = value;

        // 如果还有未选择的其它选项，先不判断这个值是否可用
        if (
          simulatedOptions.some(function (opt) {
            return typeof opt === "undefined" || opt === null;
          })
        ) {
          return;
        }

        // 查找是否存在至少一个 available 的变体匹配 simulatedOptions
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

  /**
   * rootEl: 某个产品区域的根元素
   * options:
   *   - variants: 可选，如果已提前提供 variants 数据，则不再从 DOM 读取 JSON
   */
  function init(rootEl, options) {
    if (!rootEl) return;

    var variantPickerEl = rootEl.querySelector("[data-variant-picker]");
    if (!variantPickerEl) return;

    var variants = (options && options.variants) || null;
    if (!variants) {
      var variantsScript = rootEl.querySelector("script[data-main-product-v2-variants]");
      if (!variantsScript) return;

      try {
        variants = JSON.parse(variantsScript.textContent);
      } catch (error) {
        return;
      }
    }

    if (!Array.isArray(variants) || !variants.length) return;

    // product form：这里默认查找 .main-product-v2__form，你也可以传入自定义选择器
    var form = rootEl.querySelector(".main-product-v2__form");
    if (!form) return;

    var idInput = form.querySelector('input[name="id"]');
    if (!idInput) return;

    var addToCartButton = form.querySelector(".main-product-v2__add-to-cart");

    function updateForSelection() {
      var selectedOptions = getSelectedOptions(variantPickerEl);
      if (!selectedOptions.length) return;

      var matchedVariant = findVariantByOptions(variants, selectedOptions);
      if (!matchedVariant) return;

      idInput.value = matchedVariant.id;

      if (addToCartButton) {
        addToCartButton.disabled = matchedVariant.available === false;
      }

      markUnavailableValues(variantPickerEl, variants);
    }

    variantPickerEl.addEventListener("change", function (event) {
      if (!event.target.classList.contains("variant-picker__select")) return;
      updateForSelection();
    });

    variantPickerEl.addEventListener("click", function (event) {
      var button = event.target.closest(".variant-picker__value");
      if (!button) return;
      if (button.classList.contains("is-unavailable")) return;

      var fieldset = button.closest("[data-variant-option]");
      if (!fieldset) return;

      var buttons = fieldset.querySelectorAll(".variant-picker__value");
      buttons.forEach(function (btn) {
        btn.classList.remove("is-selected");
      });

      button.classList.add("is-selected");
      updateForSelection();
    });

    // 初始化：基于当前默认选中值更新一次
    updateForSelection();
  }

  return {
    init: init,
  };
})();
