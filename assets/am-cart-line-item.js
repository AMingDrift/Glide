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
        // 标记已就绪；以后如果你要在这里做行级初始化，也可以加
        this.dataset.ready = "true";
      }

      // 若以后需要，可以在这里加行级工具方法，例如：
      // get lineKey() { ... }
      // get rowElement() { ... }
      // setLoading(isLoading) { ... }
    }

    customElements.define("am-cart-line-item", AmCartLineItem);
  }

  window.defineAmCartLineItemElement = defineAmCartLineItemElement;
})();
