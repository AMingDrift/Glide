(function () {
  // 防止重复定义全局函数
  if (window.defineAmCartLineItemElement) return;

  /**
   * 全局函数：定义 <am-cart-line-item> 自定义元素
   *
   * - 只会定义一次（内部有 customElements.get 检查）
   * - 暴露为 window.defineAmCartLineItemElement，供各个 section 调用
   */
  function defineAmCartLineItemElement() {
    if (customElements.get("am-cart-line-item")) return;

    class AmCartLineItem extends HTMLElement {
      connectedCallback() {
        // 标记已初始化（如果以后需要）
        this.dataset.ready = "true";
      }

      get lineKey() {
        return this.getAttribute("data-line-key") || null;
      }

      set lineKey(value) {
        if (value == null) {
          this.removeAttribute("data-line-key");
        } else {
          this.setAttribute("data-line-key", String(value));
        }
      }

      get lineIndex() {
        const idx = parseInt(this.getAttribute("data-line-index") || "-1", 10);
        return Number.isNaN(idx) ? -1 : idx;
      }

      set lineIndex(value) {
        const idx = parseInt(value || "-1", 10);
        if (!Number.isNaN(idx)) {
          this.setAttribute("data-line-index", String(idx));
        }
      }

      get quantity() {
        const q = parseInt(this.getAttribute("data-line-quantity") || "0", 10);
        return Number.isNaN(q) ? 0 : q;
      }

      set quantity(value) {
        const q = parseInt(value || "0", 10);
        if (!Number.isNaN(q)) {
          this.setAttribute("data-line-quantity", String(q));
        }
      }

      get rowElement() {
        return this.closest("[data-cart-item]");
      }

      get quantityInputs() {
        const row = this.rowElement;
        if (!row) return [];
        return Array.from(row.querySelectorAll("[data-quantity-input]"));
      }

      get linePriceElement() {
        const row = this.rowElement;
        if (!row) return null;
        return row.querySelector("[data-line-price]");
      }

      setLoading(isLoading) {
        const row = this.rowElement;
        if (!row) return;
        if (isLoading) {
          row.classList.add("is-loading");
        } else {
          row.classList.remove("is-loading");
        }
      }
    }

    customElements.define("am-cart-line-item", AmCartLineItem);
  }

  window.defineAmCartLineItemElement = defineAmCartLineItemElement;
})();
