(function () {
  if (!window.AmCartQuantity) {
    window.AmCartQuantity = {};
  }

  function buildCartErrorHandler(options) {
    var translations = options.translations || {};
    var genericErrorMsg = translations.update_error || "Cart update failed. Please try again.";
    var stockErrorTemplate =
      translations.quantity_exceeds_stock || "The quantity you selected exceeds available stock.";

    var previousQuantity = options.previousQuantity; // number | null
    var allQtyInputs = options.allQtyInputs || []; // NodeList or Array of inputs
    var row = options.rowEl; // 行元素，用于移除 loading

    return function onErrorFallback(error) {
      console.error("Cart update error:", error);

      var userMessage = genericErrorMsg;

      if (error && error.data) {
        var data = error.data;

        if (data.description || data.message) {
          console.error("Cart update message:", data.description || data.message);
        }

        var rawMsg = data.description || data.message || "";
        var errors = data.errors || {};

        // 库存不足：尝试解析 “Only 3 items were added…” 里的数字 3
        var matchAvailability = rawMsg.match(/Only\s+(\d+)\s+items?/i);
        if (matchAvailability && matchAvailability[1]) {
          var quantityAvailable = parseInt(matchAvailability[1], 10);
          userMessage = stockErrorTemplate.replace("%{quantity}", String(quantityAvailable));
        } else if (rawMsg) {
          userMessage = genericErrorMsg;
        } else {
          userMessage = genericErrorMsg;
        }
      } else if (error && (error.rawError || error.status === 0)) {
        userMessage = genericErrorMsg;
      } else {
        userMessage = genericErrorMsg;
      }

      if (typeof window.showToast === "function") {
        window.showToast(userMessage, { type: "error", duration: 5000 });
      }

      // 回滚数量
      if (typeof previousQuantity === "number") {
        Array.prototype.forEach.call(allQtyInputs, function (el) {
          el.value = String(previousQuantity);
        });
      }

      if (row) {
        row.classList.remove("is-loading");
      }
    };
  }

  window.AmCartQuantity.buildCartErrorHandler = buildCartErrorHandler;
})();
