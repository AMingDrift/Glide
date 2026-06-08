// assets/am-cart-drawer-trigger.js
document.addEventListener("DOMContentLoaded", () => {
  document.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-add-to-cart]");
    if (!button) return;

    const form = button.closest("form");
    if (!form) return;

    event.preventDefault();

    const formData = new FormData(form);

    try {
      const response = await fetch("/cart/add.js", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        console.error("Add to cart failed", errorData || response.status);
        // 这里你可以使用现有的 window.showToast 显示错误
        return;
      }

      // 添加成功后刷新并打开 Drawer
      if (typeof window.openMainCartDrawer === "function") {
        await window.openMainCartDrawer();
      }
    } catch (error) {
      console.error("Add to cart error", error);
      window.location.reload();
    }
  });
});
