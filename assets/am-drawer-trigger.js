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
      // 可以限制只响应 button 或带特定 data 属性的元素，这里简单写成「任何点击」
      const trigger = event.target.closest("button, a");
      if (!trigger || !this.contains(trigger)) return;

      const drawerId = this.getAttribute("data-drawer-id");
      if (!drawerId) return;

      const drawer = document.getElementById(drawerId);
      if (!drawer || typeof drawer.open !== "function") return;

      // 对 header drawer，在打开前根据当前 header 位置动态设置 offset
      if (drawerId === "am-header-drawer") {
        const headerEl = document.querySelector(".am-header");
        let offset = 0;

        if (headerEl) {
          const rect = headerEl.getBoundingClientRect();
          const bottom = rect.bottom;

          // 只要 header 还有一部分在视口内（bottom > 0），就从这个 bottom 开始
          if (bottom > 0) {
            offset = bottom;
          } else {
            // header 完全滚出视口时，退化为 0（drawer 从顶部开始）
            offset = 0;
          }
        }

        drawer.style.setProperty("--am-header-offset", offset + "px");
      }

      event.preventDefault();
      drawer.open();
    }
  }

  customElements.define("am-drawer-trigger", AmDrawerTriggerElement);
})();
