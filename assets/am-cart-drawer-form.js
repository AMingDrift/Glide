(function () {
  if (!window.customElements || customElements.get("am-cart-drawer-form")) return;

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

    async onSubmit(event) {
      const form = event.target;

      if (!(form instanceof HTMLFormElement) || form.closest("am-cart-drawer-form") !== this) {
        return;
      }

      event.preventDefault();

      if (this.submitting || this.closest('[data-variant-loading="true"]')) {
        return;
      }

      const button = event.submitter || form.querySelector("[data-add-to-cart]");

      if (button?.disabled || !form.reportValidity()) return;

      const formData = new FormData(form);
      formData.set("sections", "cart-drawer");
      formData.set("sections_url", window.location.pathname);

      const utils = window.themeUtils;
      const previousDisabled = button?.disabled;

      this.submitting = true;
      form.setAttribute("aria-busy", "true");

      if (button) {
        button.disabled = true;
        utils?.showButtonSpinner?.(button);
      }

      try {
        const root = window.Shopify?.routes?.root || "/";

        const response = await fetch(root + "cart/add.js", {
          method: "POST",
          headers: {
            Accept: "application/json",
          },
          body: formData,
        });

        const data = await response.json();

        if (!response.ok) {
          const message = typeof data.description === "string" ? data.description : data.message;

          throw new Error(message || response.statusText);
        }

        if (data.sections?.["cart-drawer"] && typeof window.updateCartDrawerFromSections === "function") {
          window.updateCartDrawerFromSections(data.sections, "cart-drawer");
        } else {
          window.location.assign(root + "cart");
        }
      } catch (error) {
        console.error("Add to cart failed", error);

        if (typeof window.showToast === "function") {
          window.showToast(error.message, {
            type: "error",
            duration: 4000,
          });
        }
      } finally {
        this.submitting = false;
        form.removeAttribute("aria-busy");

        if (button) {
          utils?.hideButtonSpinner?.(button);
          button.disabled = previousDisabled;
        }
      }
    }
  }

  customElements.define("am-cart-drawer-form", AmCartDrawerForm);
})();
