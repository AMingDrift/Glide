(() => {
  if (customElements.get("am-product-sticky-atc")) return;

  class AmProductStickyAtc extends HTMLElement {
    connectedCallback() {
      if (this.controller) return;

      this.root = this.closest(".product-main");
      if (!this.root) return;

      this.controller = new AbortController();
      this.frame = 0;

      const { signal } = this.controller;
      const schedule = () => this.schedule();

      window.addEventListener("scroll", schedule, {
        passive: true,
        signal,
      });

      window.addEventListener("resize", schedule, { signal });

      this.root.addEventListener("product:rendered", schedule, {
        signal,
      });

      this.root.addEventListener("load", schedule, {
        capture: true,
        signal,
      });

      document.addEventListener("shopify:section:reorder", schedule, {
        signal,
      });

      this.observer = new ResizeObserver(schedule);
      this.observer.observe(this.root);

      const footer = document.querySelector("[data-sticky-atc-footer]");
      if (footer) this.observer.observe(footer);

      this.setVisible(false);
      this.schedule();
    }

    disconnectedCallback() {
      this.controller?.abort();
      this.observer?.disconnect();

      if (this.frame) cancelAnimationFrame(this.frame);

      this.controller = null;
      this.observer = null;
      this.frame = 0;
      this.root = null;

      this.setVisible(false);
    }

    schedule() {
      if (!this.controller || this.frame) return;

      this.frame = requestAnimationFrame(() => {
        this.frame = 0;
        this.update();
      });
    }

    setVisible(visible) {
      this.classList.toggle("product-sticky-atc--visible", visible);
      this.inert = !visible;
      this.setAttribute("aria-hidden", String(!visible));
    }

    update() {
      if (!this.isConnected || !this.root) return;

      const anchor = this.root.querySelector("[data-sticky-atc-anchor]");
      const footer = document.querySelector("[data-sticky-atc-footer]");

      if (!anchor || !footer) {
        this.setVisible(false);
        return;
      }

      const height = window.innerHeight;

      const offset = Array.from(document.querySelectorAll('.shopify-section[data-am-sticky-enabled="true"]')).reduce(
        (sum, element) => sum + element.offsetHeight,
        0,
      );

      const buyRect = anchor.getBoundingClientRect();
      const footerRect = footer.getBoundingClientRect();
      const center = height / 2 + offset;

      const inRange = center >= buyRect.top && center < footerRect.top;
      const buyVisible = buyRect.top < height && buyRect.bottom > offset;
      const footerVisible = footerRect.top < height && footerRect.bottom > 0;

      this.setVisible(inRange && !buyVisible && !footerVisible);
    }
  }

  customElements.define("am-product-sticky-atc", AmProductStickyAtc);
})();
