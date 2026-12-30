(() => {
  const api = window.AmCartErrors || {};
  let waitingForConnection = false;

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
    return (error) => {
      console.error("Cart update error", error);

      const data = error?.data;
      const message = [data?.description, data?.message, options.translations?.update_error].find(
        (value) => typeof value === "string" && value.trim(),
      );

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

    if (!rejected && !beforeRequest && navigator.onLine === false) {
      Array.from(options.allQtyInputs || []).forEach((input) => {
        const form = input.closest("form");

        if (form) form.inert = true;
      });

      if (!waitingForConnection) {
        waitingForConnection = true;

        window.addEventListener("online", () => window.location.reload(), { once: true });
      }

      buildCartErrorHandler({
        ...options,
        previousQuantity: undefined,
      })(error);

      return;
    }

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
