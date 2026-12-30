(() => {
  if (customElements.get("am-cart-drawer-form")) return;

  class AmCartDrawerForm extends HTMLElement {
    connectedCallback() {
      if (this.controller) return;

      this.controller = new AbortController();

      this.addEventListener("submit", this.onSubmit.bind(this), {
        signal: this.controller.signal,
      });
    }

    disconnectedCallback() {
      this.controller?.abort();
      this.controller = null;
    }

    clearError(form) {
      const container = form.querySelector("[data-cart-form-error]");
      const region = container?.querySelector(".am-flash-error");
      const text = region?.querySelector(".am-flash-error__text");

      if (!region || !text) return;

      region.hidden = true;
      text.textContent = "";
    }

    showError(form, message) {
      const container = form.querySelector("[data-cart-form-error]");
      const region = container?.querySelector(".am-flash-error");
      const text = region?.querySelector(".am-flash-error__text");

      if (!region || !text) return;

      text.textContent = message;
      region.hidden = !message;
    }

    getErrorMessage(data) {
      const messages = [];

      const collect = (value, label = "") => {
        if (typeof value === "string" && value.trim()) {
          messages.push(label ? `${label}: ${value}` : value);
        } else if (Array.isArray(value)) {
          value.forEach((item) => collect(item, label));
        } else if (value && typeof value === "object") {
          Object.entries(value).forEach(([key, item]) => collect(item, key));
        }
      };

      collect(data?.errors);
      collect(data?.description);

      if (!messages.length) collect(data?.message);

      return [...new Set(messages)].join("\n");
    }

    async onSubmit(event) {
      const form = event.target;

      if (!(form instanceof HTMLFormElement) || form.closest("am-cart-drawer-form") !== this) {
        return;
      }

      event.preventDefault();

      const productRoot = this.closest(".product-main");

      if (
        this.submitting ||
        productRoot?.dataset.productSubmitting === "true" ||
        productRoot?.dataset.variantLoading === "true" ||
        productRoot?.dataset.purchaseBlocked === "true"
      ) {
        return;
      }

      const button = event.submitter || form.querySelector("[data-add-to-cart]");

      this.clearError(form);

      if (button?.disabled || !form.reportValidity()) return;

      const formData = new FormData(form);
      formData.delete("inventory_quantity");

      formData.set("sections", "cart-drawer");
      formData.set("sections_url", window.location.pathname);

      const utils = window.themeUtils;
      const loadingButtons = new Set([button, ...(productRoot?.querySelectorAll("[data-gift-main-submit]") || [])]);

      loadingButtons.delete(null);
      loadingButtons.delete(undefined);

      const previousDisabledStates = new Map(Array.from(loadingButtons, (item) => [item, item.disabled]));

      const previousBusy = form.getAttribute("aria-busy");
      const locked = new Map();

      this.submitting = true;

      if (productRoot) {
        productRoot.dataset.productSubmitting = "true";

        productRoot.querySelectorAll("[data-variant-picker], .product-main__buy").forEach((element) => {
          locked.set(element, element.inert);
          element.inert = true;
        });
      }

      form.setAttribute("aria-busy", "true");

      try {
        loadingButtons.forEach((item) => {
          item.disabled = true;
          utils?.showButtonSpinner?.(item);
        });

        const root = window.Shopify?.routes?.root || "/";

        const response = await fetch(root + "cart/add.js", {
          method: "POST",
          headers: {
            Accept: "application/json",
            "X-Requested-With": "XMLHttpRequest",
          },
          body: formData,
        });

        const data = await response.json();

        if (!response.ok || Number(data?.status) >= 400) {
          const fallback = form.querySelector("[data-cart-form-error]")?.dataset.fallback;

          throw new Error(this.getErrorMessage(data) || fallback || response.statusText);
        }

        if (data.sections?.["cart-drawer"] && typeof window.updateCartDrawerFromSections === "function") {
          window.updateCartDrawerFromSections(data.sections, "cart-drawer");
        } else {
          const rendered =
            typeof window.updateCartDrawerFromSections === "function" &&
            window.updateCartDrawerFromSections(data.sections, "cart-drawer");

          if (!rendered) {
            window.location.assign(root + "cart");
          }
        }
      } catch (error) {
        console.error("Add to cart failed", error);

        const fallback = form.querySelector("[data-cart-form-error]")?.dataset.fallback;

        this.showError(
          form,
          fallback && (error instanceof TypeError || error instanceof SyntaxError)
            ? fallback
            : error.message || fallback || "",
        );
      } finally {
        this.submitting = false;

        if (productRoot) {
          delete productRoot.dataset.productSubmitting;
        }

        const blocked =
          productRoot?.dataset.variantLoading === "true" || productRoot?.dataset.purchaseBlocked === "true";

        locked.forEach((inert, element) => {
          element.inert = inert || (blocked && element.matches(".product-main__buy"));
        });

        if (previousBusy === null) {
          form.removeAttribute("aria-busy");
        } else {
          form.setAttribute("aria-busy", previousBusy);
        }

        previousDisabledStates.forEach((disabled, item) => {
          utils?.hideButtonSpinner?.(item);
          item.disabled = disabled || blocked;
        });

        const errorRegion = form.querySelector("[data-cart-form-error] .am-flash-error:not([hidden])");

        if (
          errorRegion &&
          productRoot?.querySelector("[data-gift-main-submit]") &&
          form.closest("[data-sticky-atc-anchor]")
        ) {
          form.scrollIntoView({
            block: "center",
            behavior: "auto",
          });

          errorRegion.focus({
            preventScroll: true,
          });
        }
      }
    }
  }

  customElements.define("am-cart-drawer-form", AmCartDrawerForm);
})();
