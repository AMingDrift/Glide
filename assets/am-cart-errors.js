// assets/am-cart-errors.js

(function () {
  if (!window.AmCartErrors) {
    window.AmCartErrors = {};
  }

  /**
   * 构建统一的购物车错误处理函数
   *
   * @param {Object} options
   * @param {Object} options.translations - 翻译对象，至少包含：
   *   - update_error
   *   - quantity_exceeds_stock (可包含 %{quantity})
   * @param {number|null} options.previousQuantity - 出错前的数量
   * @param {NodeList|Array<HTMLInputElement>} options.allQtyInputs - 同一行内需要回滚的数量输入
   * @returns {(error: any) => void}
   */
  function buildCartErrorHandler(options) {
    var translations = options.translations || {};
    var previousQuantity = options.previousQuantity;
    var allQtyInputs = options.allQtyInputs || [];

    var genericErrorMsg = translations.update_error || "Cart update failed. Please try again.";
    var stockErrorTemplate =
      translations.quantity_exceeds_stock || "The quantity you selected exceeds available stock.";

    return function onCartError(error) {
      console.error("Cart update error:", error);

      var userMessage = genericErrorMsg;

      if (error && error.data) {
        var data = error.data;

        if (data.description || data.message) {
          console.error("Cart update message:", data.description || data.message);
        }

        var rawMsg = data.description || data.message || "";
        var errors = data.errors || {};

        // 尝试解析 “Only 3 items were added…” 里的数字 3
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

      // 回滚数量（桌面 + 移动端 input 一起）
      if (typeof previousQuantity === "number") {
        Array.prototype.forEach.call(allQtyInputs, function (el) {
          el.value = String(previousQuantity);
        });
      }
    };
  }

  window.AmCartErrors.buildCartErrorHandler = buildCartErrorHandler;
})();
