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
      // 1. 读取当前 variant 和本次要添加的数量
      const variantIdRaw = formData.get("id");
      const quantityRaw = formData.get("quantity") || "1";
      const variantId = variantIdRaw ? parseInt(variantIdRaw.toString(), 10) : NaN;
      console.log(variantId);
      const quantityToAdd = parseInt(quantityRaw.toString(), 10) || 1;

      // 2. 从 form 的 data-inventory 读取库存（由 Liquid 模板提供）
      const inventoryRaw = form.dataset.inventory;
      const inventoryAvailable = inventoryRaw ? parseInt(inventoryRaw, 10) : NaN;

      // 只有在 variantId 和库存都有效时才做校验
      if (!Number.isNaN(variantId) && !Number.isNaN(inventoryAvailable)) {
        // 3. 读取当前购物车，查找同一个 variant 已有数量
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

          // 4. 如果 已有数量 + 本次数量 > 库存，阻止加车
          if (existingQty + quantityToAdd > inventoryAvailable) {
            restoreButton(button);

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

      // 通过库存校验，再正常调用 /cart/add.js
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

      // 用返回的 sections 更新 Drawer（内部会自己调用 drawerRoot.open()）
      if (data && data.sections && typeof window.updateCartDrawerFromSections === "function") {
        window.updateCartDrawerFromSections(data.sections, drawerSectionId);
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
