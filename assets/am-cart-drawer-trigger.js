// assets/main-cart-drawer-trigger.js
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

    // 保存原始内容（包含内部的 span/icon 等）
    const originalHtml = button.innerHTML;
    button.dataset.originalHtml = originalHtml;
    button.dataset.loading = "true";

    // 禁用按钮
    button.setAttribute("disabled", "disabled");

    // 用 spinner 替换内容
    button.innerHTML = '<div class="am-btn-spinner" aria-hidden="true"></div>';

    // const formData = new FormData(form);

    // try {
    //   const response = await fetch("/cart/add.js", {
    //     method: "POST",
    //     headers: {
    //       Accept: "application/json",
    //     },
    //     body: formData,
    //   });

    //   if (!response.ok) {
    //     const errorData = await response.json().catch(() => null);
    //     console.error("Add to cart failed", errorData || response.status);

    //     // 恢复按钮
    //     restoreButton(button);
    //     // 这里可以用你现有的 Toast
    //     if (typeof window.showToast === "function") {
    //       window.showToast("Unable to add to cart. Please try again.", {
    //         type: "error",
    //         duration: 4000,
    //       });
    //     }
    //     return;
    //   }

    //   // 添加成功后刷新并打开 Drawer
    //   if (typeof window.openMainCartDrawer === "function") {
    //     await window.openMainCartDrawer();
    //   }

    //   // Drawer 打开后再恢复按钮（如果你希望一直保持 loading 到 Drawer 出现）
    //   restoreButton(button);
    // } catch (error) {
    //   console.error("Add to cart error", error);
    //   restoreButton(button);
    //   window.location.reload();
    // }
  });

  function restoreButton(button) {
    const originalHtml = button.dataset.originalHtml;
    if (typeof originalHtml === "string") {
      button.innerHTML = originalHtml;
    }
    button.removeAttribute("disabled");
    button.dataset.loading = "false";
    delete button.dataset.originalHtml;
  }
});
