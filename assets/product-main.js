// product-main.js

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

    function syncStickyPresentation(region, next) {
      if (!region.closest("[data-sticky-atc]")) return;

      const pill = region.querySelector(".product-sticky-atc__pill");
      const nextPill = next.querySelector(".product-sticky-atc__pill");

      if (!pill || !nextPill) {
        throw new Error("Sticky purchase content missing");
      }

      const thumb = pill.querySelector(".product-sticky-atc__thumb");
      const nextThumb = nextPill.querySelector(".product-sticky-atc__thumb");

      if (thumb && nextThumb) {
        thumb.replaceWith(document.importNode(nextThumb, true));
      } else if (thumb) {
        thumb.remove();
      } else if (nextThumb) {
        pill.prepend(document.importNode(nextThumb, true));
      }

      const info = pill.querySelector(".product-sticky-atc__info");
      const nextInfo = nextPill.querySelector(".product-sticky-atc__info");

      if (!info || !nextInfo) {
        throw new Error("Sticky product information missing");
      }

      info.replaceWith(document.importNode(nextInfo, true));
    }

    function syncPurchaseRegion(region, next) {
      const form = region.querySelector("form");
      const nextForm = next.querySelector("form");
      const idInput = form?.querySelector('input[name="id"]');
      const nextIdInput = nextForm?.querySelector('input[name="id"]');

      if (!form || !nextForm || !idInput || !nextIdInput) {
        throw new Error("Product purchase form missing");
      }

      const button = form.querySelector("[data-add-to-cart]");
      const nextButton = nextForm.querySelector("[data-add-to-cart]");

      if (button && nextButton) {
        button.textContent = nextButton.textContent;
        button.disabled = nextButton.disabled;
        disabledStates.set(button, nextButton.disabled);
      }

      const inventory = form.querySelector('input[name="inventory_quantity"]');
      const nextInventory = nextForm.querySelector('input[name="inventory_quantity"]');

      if (inventory && nextInventory) {
        inventory.value = nextInventory.value;
        inventory.setAttribute("value", nextInventory.value);
      }

      const quantity = form.querySelector('input[name="quantity"]');
      const nextQuantity = nextForm.querySelector('input[name="quantity"]');

      if (quantity && nextQuantity) {
        const rule = {
          min: Number(nextQuantity.dataset.quantityMin || nextQuantity.min || nextQuantity.value || 1),
          max:
            nextQuantity.dataset.quantityMax || nextQuantity.max
              ? Number(nextQuantity.dataset.quantityMax || nextQuantity.max)
              : null,
          increment: Number(nextQuantity.dataset.quantityIncrement || nextQuantity.step || 1),
        };

        const component = quantity.closest("am-quantity-input");

        if (component && typeof component.applyRule === "function") {
          component.applyRule(rule, { resetToMin: true });
        } else {
          quantity.value = String(rule.min);
          quantity.min = String(rule.min);
          quantity.step = String(rule.increment);
          quantity.dataset.quantityMin = String(rule.min);
          quantity.dataset.quantityIncrement = String(rule.increment);

          if (rule.max === null) {
            quantity.removeAttribute("max");
            delete quantity.dataset.quantityMax;
          } else {
            quantity.max = String(rule.max);
            quantity.dataset.quantityMax = String(rule.max);
          }
        }

        quantity.setAttribute("value", String(rule.min));
      }

      const checkout = form.querySelector("[data-dynamic-checkout]");
      const nextCheckout = nextForm.querySelector("[data-dynamic-checkout]");

      if (checkout && nextCheckout) {
        checkout.hidden = false;
      } else if (checkout) {
        checkout.hidden = true;
      } else if (nextCheckout) {
        form.append(document.importNode(nextCheckout, true));
      }

      const pickup = region.querySelector("[data-pickup-region]");
      const nextPickup = next.querySelector("[data-pickup-region]");

      if (pickup && nextPickup) {
        pickup.replaceWith(document.importNode(nextPickup, true));
      } else if (pickup) {
        pickup.remove();
      } else if (nextPickup) {
        region.querySelector(".product-main__buy")?.append(document.importNode(nextPickup, true));
      }

      return { input: idInput, value: nextIdInput.value };
    }

    async function renderSelection(values) {
      if (root.dataset.productSubmitting === "true") return;

      root.dataset.purchaseBlocked = "true";
      const version = ++revision;

      request?.abort();

      const controller = new AbortController();
      request = controller;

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

        if (version !== revision || !root.isConnected || root.dataset.productSubmitting === "true") {
          return;
        }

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

        const variantInputs = [];

        pairs.forEach(({ region, next }) => {
          if (region.querySelector(".product-main__buy form")) {
            variantInputs.push(syncPurchaseRegion(region, next));
            syncStickyPresentation(region, next);
            return;
          }

          const saved = saveInputs(region);

          region.replaceChildren(...Array.from(next.childNodes).map((node) => document.importNode(node, true)));

          restoreInputs(region, saved);
        });

        variantInputs.forEach(({ input, value }) => {
          input.value = value;
          input.setAttribute("value", value);
        });

        syncGiftState(root);
        root.dataset.purchaseBlocked = "false";
        setLoading(false);

        variantInputs.forEach(({ input }) => {
          input.dispatchEvent(new Event("change", { bubbles: true }));
        });

        window.Shopify?.PaymentButton?.init?.();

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
        if (
          root.dataset.variantLoading !== "true" &&
          root.dataset.purchaseBlocked !== "true" &&
          root.dataset.productSubmitting !== "true"
        ) {
          return;
        }

        event.preventDefault();
        event.stopImmediatePropagation();
      },
      true,
    );

    root.addEventListener("product:option-change", (event) => {
      const picker = event.target;

      if (!(picker instanceof Element)) return;
      if (!picker.matches("am-variant-picker[data-variant-picker]")) return;
      if (picker.closest(".product-main") !== root) return;

      const values = event.detail?.options;

      if (!Array.isArray(values)) return;

      renderSelection(values);
    });

    root.addEventListener("change", (event) => {
      if (event.target.name === "properties[Send as a gift]__toggle") {
        syncGiftState(root);
      }
    });

    syncGiftState(root);

    return true;
  }

  return { init: init };
})();
