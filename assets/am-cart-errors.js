(function () {
  if (!window.AmCartErrors) window.AmCartErrors = {};

  /**
   * translations:
   * - update_error
   * - quantity_exceeds_stock，运行时占位符为 %{quantity}
   * - quantity_exceeds_stock_fallback
   */
  function buildCartErrorHandler(options) {
    var translations = options.translations || {};
    var previousQuantity = options.previousQuantity;
    var allQtyInputs = options.allQtyInputs || [];

    var genericErrorMsg = translations.update_error || "";
    var stockErrorTemplate =
      translations.quantity_exceeds_stock || translations.quantity_exceeds_stock_fallback || genericErrorMsg;

    return function onCartError(error) {
      console.error("Cart update error:", error);

      var userMessage = genericErrorMsg;

      if (error && error.data) {
        var data = error.data;

        if (data.description || data.message) {
          console.error("Cart update message:", data.description || data.message);
        }

        var rawMsg = data.description || data.message || "";
        var matchAvailability = rawMsg.match(/Only\s+(\d+)\s+items?/i);

        if (matchAvailability && matchAvailability[1]) {
          var quantityAvailable = parseInt(matchAvailability[1], 10);

          userMessage = stockErrorTemplate.replace(/%\{quantity\}/g, String(quantityAvailable));
        }
      }

      if (userMessage && typeof window.showToast === "function") {
        window.showToast(userMessage, {
          type: "error",
          duration: 5000,
        });
      } else if (!userMessage) {
        console.error("Missing cart error translations.");
      }

      // 保留原有数量回滚逻辑。
      if (typeof previousQuantity === "number") {
        Array.prototype.forEach.call(allQtyInputs, function (el) {
          el.value = String(previousQuantity);
        });
      }
    };
  }

  window.AmCartErrors.buildCartErrorHandler = buildCartErrorHandler;
})();
