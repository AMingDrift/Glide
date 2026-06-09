// assets/am-cart-drawer-trigger.js
document.addEventListener("DOMContentLoaded", () => {
  document.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-add-to-cart]");
    if (!button) return;

    const form = button.closest("form");
    if (!form) return;

    event.preventDefault();

    // 如果已经在 loading 状态，直接忽略后续点击，避免重复请求
    if (button.classList.contains("is-loading")) {
      return;
    }

    // 加载中效果：复用 base-v2.css 中的 .is-loading
    button.classList.add("is-loading");
    // 可选：为了语义和无障碍，再加 disabled
    button.setAttribute("disabled", "disabled");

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

    //     // 失败时也要恢复按钮状态
    //     button.classList.remove("is-loading");
    //     button.removeAttribute("disabled");

    //     // 如果你有全局 toast，可以在这里调用 window.showToast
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
    // } catch (error) {
    //   console.error("Add to cart error", error);
    //   // 出错也不要忘了恢复按钮
    //   button.classList.remove("is-loading");
    //   button.removeAttribute("disabled");
    //   window.location.reload();
    //   return;
    // }

    // // 正常情况下：Drawer 已经刷新并打开，这里再清理 loading
    // button.classList.remove("is-loading");
    // button.removeAttribute("disabled");
  });
});
