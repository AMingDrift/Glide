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

    button.dataset.loading = "true";

    // 禁用按钮
    button.setAttribute("disabled", "disabled");

    // 如果按钮内部已经有 spinner，就不要重复插入
    let spinner = button.querySelector(".am-btn-spinner-inline");
    if (!spinner) {
      spinner = document.createElement("span");
      spinner.className = "am-btn-spinner-inline";
      spinner.setAttribute("aria-hidden", "true");

      // 插入到按钮内容最前面
      if (button.firstChild) {
        button.insertBefore(spinner, button.firstChild);
      } else {
        button.appendChild(spinner);
      }
    }

    const formData = new FormData(form);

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

    //     restoreButton(button);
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

    //   // Drawer 打开后恢复按钮
    //   restoreButton(button);
    // } catch (error) {
    //   console.error("Add to cart error", error);
    //   restoreButton(button);
    //   window.location.reload();
    // }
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
