window.ProductMain = (function () {
  function init(root) {
    if (!root || root.dataset.variantControllerReady === "true") return;

    const data = root.querySelector("[data-product-main-variants]");
    if (!data) return;

    let variants;

    try {
      variants = JSON.parse(data.textContent);
    } catch (error) {
      console.error(error);
      return;
    }

    if (!Array.isArray(variants)) return;

    root.dataset.variantControllerReady = "true";

    let request;
    let revision = 0;

    const disabledStates = new Map();
    const purchaseStates = new Map();
    const status = document.createElement("p");

    status.setAttribute("role", "status");
    status.hidden = true;
    root.append(status);

    function setLoading(loading) {
      root.dataset.variantLoading = String(loading);

      if (loading) {
        root.setAttribute("aria-busy", "true");

        root.querySelectorAll(".product-main__buy").forEach((region) => {
          if (!purchaseStates.has(region)) {
            purchaseStates.set(region, {
              inert: region.inert,
              busy: region.getAttribute("aria-busy"),
            });
          }

          region.inert = true;
          region.setAttribute("aria-busy", "true");
        });

        root.querySelectorAll("[data-add-to-cart]").forEach((button) => {
          if (!disabledStates.has(button)) {
            disabledStates.set(button, button.disabled);
          }

          button.disabled = true;
        });
      } else {
        root.removeAttribute("aria-busy");

        purchaseStates.forEach((state, region) => {
          region.inert = state.inert;

          if (state.busy === null) {
            region.removeAttribute("aria-busy");
          } else {
            region.setAttribute("aria-busy", state.busy);
          }
        });

        purchaseStates.clear();

        disabledStates.forEach((disabled, button) => {
          if (button.isConnected) button.disabled = disabled;
        });

        disabledStates.clear();
      }
    }

    function selectedOptions(picker) {
      const values = [];

      picker.querySelectorAll("[data-variant-option]").forEach((fieldset) => {
        const index = Number(fieldset.dataset.optionPosition) - 1;
        const select = fieldset.querySelector(".variant-picker__select");
        const button = fieldset.querySelector(".variant-picker__value.is-selected");

        values[index] = select ? select.value : button?.dataset.optionValue;
      });

      return values;
    }

    function saveInputs(region) {
      return Array.from(region.querySelectorAll("input, textarea, select"))
        .filter((field) => field.name === "quantity" || field.name?.startsWith("properties["))
        .map((field) => ({
          name: field.name,
          value: field.value,
          checked: field.checked,
          type: field.type,
        }));
    }

    function restoreInputs(region, fields) {
      const inputs = Array.from(region.querySelectorAll("input, textarea, select"));

      fields.forEach((saved) => {
        const field = inputs.find((input) => input.name === saved.name && input.type === saved.type);

        if (!field) return;

        if (saved.name === "quantity") {
          const min = Number(field.min || field.dataset.quantityMin || 1);

          const increment = Number(field.step || field.dataset.quantityIncrement || 1);

          const maximum = field.max || field.dataset.quantityMax;
          const max = maximum ? Number(maximum) : Infinity;

          let value = min;

          value = min + Math.floor((value - min) / increment) * increment;

          const alignedMax = Number.isFinite(max) ? min + Math.floor((max - min) / increment) * increment : Infinity;

          field.value = String(Math.max(min, Math.min(value, alignedMax)));
        } else {
          field.value = saved.value;

          if (saved.type === "checkbox" || saved.type === "radio") {
            field.checked = saved.checked;
          }
        }
      });
    }

    function syncGiftState(container) {
      container.querySelectorAll(".product-main__gift-recipient").forEach((recipient) => {
        const toggle = recipient.querySelector('[name="properties[Send as a gift]__toggle"]');

        if (!toggle) return;

        const fields = recipient.querySelector(".product-main__gift-recipient-fields");

        if (fields) {
          fields.hidden = !toggle.checked;

          fields.querySelectorAll("input, textarea, select").forEach((field) => {
            field.disabled = !toggle.checked;
          });
        }

        const checkout = recipient.closest("form")?.querySelector("[data-dynamic-checkout]");

        if (checkout) checkout.hidden = toggle.checked;
      });
    }

    function captureFocus() {
      const active = document.activeElement;

      if (!root.contains(active)) return null;

      const region = active.closest("[data-product-update-region]");

      if (!region) return null;

      return {
        key: region.dataset.productUpdateRegion,
        position: active.closest("[data-variant-option]")?.dataset.optionPosition,
        value: active.dataset.optionValue,
        id: active.id,
        name: active.name,
        select: active.matches(".variant-picker__select"),
      };
    }

    function restoreFocus(focus) {
      if (!focus) return;

      const region = Array.from(root.querySelectorAll("[data-product-update-region]")).find(
        (el) => el.dataset.productUpdateRegion === focus.key,
      );

      if (!region) return;

      const target = Array.from(region.querySelectorAll("button, input, select, textarea, a[href]")).find((el) => {
        if (focus.position) {
          if (el.closest("[data-variant-option]")?.dataset.optionPosition !== focus.position) {
            return false;
          }

          return focus.select ? el.matches(".variant-picker__select") : el.dataset.optionValue === focus.value;
        }

        return focus.id ? el.id === focus.id : focus.name && el.name === focus.name;
      });

      target?.focus({ preventScroll: true });
    }

    async function renderSelection(picker) {
      const version = ++revision;

      request?.abort();

      const controller = new AbortController();
      request = controller;

      const values = selectedOptions(picker);

      const variant = variants.find(
        (item) =>
          item.options?.length === values.length && item.options.every((value, index) => value === values[index]),
      );

      status.hidden = true;
      setLoading(true);

      if (!variant) {
        status.textContent = root.dataset.variantUnavailableText;
        status.hidden = false;
        return;
      }

      try {
        const url = new URL(root.dataset.productUrl, window.location.origin);

        url.searchParams.set("section_id", root.dataset.sectionId);
        url.searchParams.set("variant", String(variant.id));

        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Section request failed: " + response.status);
        }

        const html = await response.text();

        if (version !== revision || !root.isConnected) return;

        const doc = new DOMParser().parseFromString(html, "text/html");

        const nextRoot = Array.from(doc.querySelectorAll(".product-main")).find(
          (el) => el.dataset.sectionId === root.dataset.sectionId,
        );

        if (!nextRoot) {
          throw new Error("Product section missing");
        }

        const nextRegions = new Map(
          Array.from(nextRoot.querySelectorAll("[data-product-update-region]")).map((el) => [
            el.dataset.productUpdateRegion,
            el,
          ]),
        );

        const pairs = Array.from(root.querySelectorAll("[data-product-update-region]")).map((region) => {
          const next = nextRegions.get(region.dataset.productUpdateRegion);

          if (!next) {
            throw new Error("Update region missing: " + region.dataset.productUpdateRegion);
          }

          return { region, next };
        });

        const focus = captureFocus();

        pairs.forEach(({ region }) => {
          region.querySelectorAll("am-drawer.am-main-drawer--open").forEach((drawer) => drawer.close?.());
        });

        pairs.forEach(({ region, next }) => {
          const saved = saveInputs(region);

          region.replaceChildren(...Array.from(next.childNodes).map((node) => document.importNode(node, true)));

          restoreInputs(region, saved);
        });

        syncGiftState(root);
        setLoading(false);
        restoreFocus(focus);

        if (root.dataset.updateVariantUrl === "true") {
          const address = new URL(window.location.href);
          address.searchParams.set("variant", String(variant.id));

          window.history.replaceState(window.history.state, "", address);
        }

        root.dispatchEvent(
          new CustomEvent("product:variant-change", {
            bubbles: true,
            detail: {
              variantId: variant.id,
              featuredMediaId: variant.featured_media_id || null,
            },
          }),
        );

        root.dispatchEvent(
          new CustomEvent("product:rendered", {
            bubbles: true,
            detail: {
              variantId: variant.id,
            },
          }),
        );
      } catch (error) {
        if (error.name === "AbortError" || version !== revision || !root.isConnected) {
          return;
        }

        console.error("[product-main]", error);

        setLoading(false);

        root.querySelectorAll(".product-main__buy").forEach((region) => {
          purchaseStates.set(region, {
            inert: region.inert,
            busy: region.getAttribute("aria-busy"),
          });

          region.inert = true;
        });

        root.querySelectorAll("[data-add-to-cart]").forEach((button) => {
          disabledStates.set(button, button.disabled);
          button.disabled = true;
        });

        status.textContent = root.dataset.variantErrorText;
        status.hidden = false;
      }
    }

    root.addEventListener(
      "submit",
      (event) => {
        if (root.dataset.variantLoading !== "true") return;

        event.preventDefault();
        event.stopImmediatePropagation();
      },
      true,
    );

    root.addEventListener("change", (event) => {
      const picker = event.target.closest("[data-variant-picker]");

      if (picker && event.target.matches(".variant-picker__select")) {
        renderSelection(picker);
      }

      if (event.target.name === "properties[Send as a gift]__toggle") {
        syncGiftState(root);
      }
    });

    root.addEventListener("click", (event) => {
      const button = event.target.closest(".variant-picker__value");

      if (!button || button.disabled) return;

      const picker = button.closest("[data-variant-picker]");
      const fieldset = button.closest("[data-variant-option]");

      if (!picker || !fieldset) return;

      fieldset.querySelectorAll(".variant-picker__value").forEach((el) => {
        const selected = el === button;

        el.classList.toggle("is-selected", selected);
        el.setAttribute("aria-pressed", String(selected));
      });

      renderSelection(picker);
    });

    syncGiftState(root);

    return true;
  }

  return { init: init };
})();
