(() => {
  const api = window.AmCartErrors || {};

  function readTranslations(sectionId) {
    const element = document.getElementById(`cart-translations-${sectionId}`);

    try {
      return JSON.parse(element?.textContent || "{}");
    } catch (error) {
      console.error("Invalid cart translations", error);
      return {};
    }
  }

  function buildCartErrorHandler(options = {}) {
    const translations = options.translations || {};
    const generic = translations.update_error || "";

    return (error) => {
      console.error("Cart update error", error);

      let message = generic;
      const raw = error?.data?.description || error?.data?.message;
      const match = typeof raw === "string" ? raw.match(/Only\s+(\d+)\s+items?/i) : null;

      if (match) {
        const template = translations.quantity_exceeds_stock || translations.quantity_exceeds_stock_fallback || generic;

        message = template.replace(/%\{quantity\}/g, match[1]);
      }

      if (message) {
        window.showToast?.(message, {
          type: "error",
          duration: 5000,
        });
      }

      if (Number.isSafeInteger(options.previousQuantity) && options.previousQuantity >= 0) {
        Array.from(options.allQtyInputs || []).forEach((input) => {
          input.value = String(options.previousQuantity);
        });
      }
    };
  }

  function handleUpdateError(error, options = {}) {
    const rejected =
      error?.phase === "request" &&
      !error.mutationConfirmed &&
      error.status >= 400 &&
      error.status < 500 &&
      error.status !== 408;

    const beforeRequest = error?.phase === "before";

    buildCartErrorHandler({
      ...options,
      previousQuantity: rejected || beforeRequest ? options.previousQuantity : undefined,
    })(error);

    if (!rejected && !beforeRequest) {
      window.location.reload();
    }
  }

  api.buildCartErrorHandler = buildCartErrorHandler;
  api.readTranslations = readTranslations;
  api.handleUpdateError = handleUpdateError;

  window.AmCartErrors = api;
})();
