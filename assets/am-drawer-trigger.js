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
    }

    handleClick(event) {
      const trigger = event.target.closest("button, a");
      if (!trigger || !this.contains(trigger)) return;

      const drawerId = this.getAttribute("data-drawer-id");
      if (!drawerId) return;

      const drawer = document.getElementById(drawerId);
      if (!drawer || typeof drawer.open !== "function") return;

      // 只针对 header drawer 做特殊处理
      if (drawerId === "am-header-drawer") {
        const headerEl = document.querySelector(".am-header");
        let offset = 0;

        if (headerEl) {
          const rect = headerEl.getBoundingClientRect();
          const bottom = rect.bottom;
          offset = bottom > 0 ? bottom : 0;
        }

        drawer.style.setProperty("--am-header-offset", offset + "px");

        // 仅针对 header drawer：Mobile 下无 overlay，PC 下有 overlay
        const isMobile = window.innerWidth <= 768;

        if (isMobile) {
          drawer.setAttribute("data-no-overlay", "true");
        } else {
          drawer.removeAttribute("data-no-overlay");
        }
      }

      event.preventDefault();
      drawer.open();
    }
  }

  customElements.define("am-drawer-trigger", AmDrawerTriggerElement);
})();
