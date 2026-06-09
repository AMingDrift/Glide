// assets/am-cart-drawer-trigger.js
document.addEventListener("DOMContentLoaded", () => {
  document.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-add-to-cart]");
    if (!button) return;

    const form = button.closest("form");
    if (!form) return;

    event.preventDefault();

    // 避免重复点击
    if (button.dataset.loading === "true") {
      return;
    }

    button.dataset.loading = "true";
    button.setAttribute("disabled", "disabled");

    let spinner = button.querySelector(".am-btn-spinner-inline");
    if (!spinner) {
      spinner = document.createElement("span");
      spinner.className = "am-btn-spinner-inline";
      spinner.setAttribute("aria-hidden", "true");

      if (button.firstChild) {
        button.insertBefore(spinner, button.firstChild);
      } else {
        button.appendChild(spinner);
      }
    }

    const formData = new FormData(form);

    try {
      // 这里的 'am-cart-drawer' 要和你的 section 里使用的 sectionId 对应
      const drawerSectionId = "am-cart-drawer";

      const response = await fetch(`/cart/add.js?sections=${encodeURIComponent(drawerSectionId)}`, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        console.error("Add to cart failed", data || response.status);

        restoreButton(button);
        if (typeof window.showToast === "function") {
          window.showToast("Unable to add to cart. Please try again.", {
            type: "error",
            duration: 4000,
          });
        }
        return;
      }

      // 用返回的 sections 更新 Drawer
      if (data && data.sections && typeof window.updateCartDrawerFromSections === "function") {
        window.updateCartDrawerFromSections(data.sections, drawerSectionId);
      }

      // 打开 Drawer
      if (typeof window.openMainCartDrawer === "function") {
        window.openMainCartDrawer();
      }
    } catch (error) {
      console.error("Add to cart error", error);
      restoreButton(button);
      window.location.reload();
      return;
    }

    restoreButton(button);
  });

  function restoreButton(button) {
    button.dataset.loading = "false";
    button.removeAttribute("disabled");

    const spinner = button.querySelector(".am-btn-spinner-inline");
    if (spinner) {
      spinner.remove();
    }
  }
});
