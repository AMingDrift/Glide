// assets/am-drawer-trigger.js
(function () {
  if (!window.customElements) return;
  if (customElements.get("am-drawer-trigger")) return;

  class AmDrawerTriggerElement extends HTMLElement {
    constructor() {
      super();
      this.handleClick = this.handleClick.bind(this);
    }

    connectedCallback() {
      if (this._initialized) return;
      this._initialized = true;

      // 监听自身的 click，使用事件委托捕获内部 button/a
      this.addEventListener("click", this.handleClick);
    }

    disconnectedCallback() {
      this.removeEventListener("click", this.handleClick);
      this._initialized = false;
    }

    handleClick(event) {
      const trigger = event.target.closest("button, a");
      if (!trigger || !this.contains(trigger)) return;

      if (this.hasAttribute("data-disabled")) {
        event.preventDefault();
        return;
      }

      const drawerId = this.getAttribute("data-drawer-id");
      if (!drawerId) return;

      const drawer = document.getElementById(drawerId);
      if (!drawer || typeof drawer.open !== "function") return;

      event.preventDefault();
      drawer.open(trigger);
    }
  }

  customElements.define("am-drawer-trigger", AmDrawerTriggerElement);
})();
