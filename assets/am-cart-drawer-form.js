// assets/am-cart-drawer-form.js

(function () {
  if (!window.customElements) return;
  if (customElements.get("am-cart-drawer-form")) return;

  // 从全局工具集中获取 spinner 工具
  var showButtonSpinner =
    window.themeUtils && typeof window.themeUtils.showButtonSpinner === "function"
      ? window.themeUtils.showButtonSpinner
      : null;
  var hideButtonSpinner =
    window.themeUtils && typeof window.themeUtils.hideButtonSpinner === "function"
      ? window.themeUtils.hideButtonSpinner
      : null;

  class AmCartDrawerFormElement extends HTMLElement {
    constructor() {
      super();
      this._onClick = this._onClick.bind(this);
    }

    connectedCallback() {
      if (this._initialized) return;
      this._initialized = true;

      this.form = this.querySelector("form");
      if (!this.form) return;

      this.addEventListener("click", this._onClick);
    }

    disconnectedCallback() {
      this.removeEventListener("click", this._onClick);
    }

    async _onClick(event) {
      const button = event.target.closest("[data-add-to-cart]");
      if (!button) return;
      if (!this.form) return;

      event.preventDefault();

      // 避免重复点击
      if (button.dataset.loading === "true") {
        return;
      }

      if (showButtonSpinner) {
        showButtonSpinner(button);
      }

      const formData = new FormData(this.form);

      try {
        // 1. 读取当前 variant id 和本次数量
        const variantIdRaw = formData.get("id");
        const quantityRaw = formData.get("quantity") || "1";
        const variantId = variantIdRaw ? parseInt(variantIdRaw.toString(), 10) : NaN;
        let quantityToAdd = parseInt(quantityRaw.toString(), 10);
        if (Number.isNaN(quantityToAdd) || quantityToAdd < 1) {
          quantityToAdd = 1;
        }

        // 2. 读取库存
        const inventoryRaw = formData.get("inventory_quantity");
        const inventoryAvailable = inventoryRaw ? parseInt(inventoryRaw.toString(), 10) : NaN;

        // 3. 库存校验
        if (!Number.isNaN(variantId) && !Number.isNaN(inventoryAvailable)) {
          const cartResponse = await fetch("/cart.js", {
            method: "GET",
            headers: {
              Accept: "application/json",
            },
          });

          if (cartResponse.ok) {
            const cart = await cartResponse.json();
            const existingLine = Array.isArray(cart.items) ? cart.items.find((item) => item.id === variantId) : null;

            const existingQty = existingLine && typeof existingLine.quantity === "number" ? existingLine.quantity : 0;

            if (existingQty + quantityToAdd > inventoryAvailable) {
              if (hideButtonSpinner) {
                hideButtonSpinner(button);
              }

              if (typeof window.showToast === "function") {
                window.showToast("库存不足，无法添加更多该商品。", {
                  type: "error",
                  duration: 4000,
                });
              }

              return;
            }
          }
        }

        // 4. 调用 /cart/add.js
        const drawerSectionId = "am-cart-drawer";

        const response = await fetch(`/cart/add.js?sections=${encodeURIComponent(drawerSectionId)}`, {
          method: "POST",
          headers: {
            Accept: "application/json",
          },
          body: formData,
        });

        let data = null;
        try {
          data = await response.json();
        } catch (e) {
          data = null;
        }

        if (!response.ok) {
          console.error("Add to cart failed", data || response.status);

          if (hideButtonSpinner) {
            hideButtonSpinner(button);
          }
          if (typeof window.showToast === "function") {
            window.showToast("Unable to add to cart. Please try again.", {
              type: "error",
              duration: 4000,
            });
          }
          return;
        }

        if (data && data.sections && typeof window.updateCartDrawerFromSections === "function") {
          window.updateCartDrawerFromSections(data.sections, drawerSectionId);
        }
      } catch (error) {
        console.error("Add to cart error", error);
        if (hideButtonSpinner) {
          hideButtonSpinner(button);
        }
        window.location.reload();
        return;
      }

      if (hideButtonSpinner) {
        hideButtonSpinner(button);
      }
    }
  }

  customElements.define("am-cart-drawer-form", AmCartDrawerFormElement);
})();
