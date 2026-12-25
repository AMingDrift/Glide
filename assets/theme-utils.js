// assets/theme-utils.js
// 通用的主题工具集：Section Rendering + Cart Ajax section 更新 + UI 辅助（spinner）
// 提供 window.themeUtils 对象
// TODO: 目前 theme-utils.js 里同时包含了 section、cart、UI 等通用工具，
//       暂时统一挂载在 window.themeUtils 平铺使用：
//         - window.themeUtils.setSectionLoading
//         - window.themeUtils.fetchAndReplaceSection
//         - window.themeUtils.updateCartSections
//         - window.themeUtils.showButtonSpinner / hideButtonSpinner
//       如果后续工具函数继续增多或逻辑变复杂，建议分层 / 模块化，例如：
//         window.themeUtils = {
//           section: { ... },
//           cart:    { ... },
//           ui:      { ... },
//         };
//       届时再考虑拆分到多个文件或引入打包工具进行管理。

(function () {
  if (window.themeUtils) return;

  // ===== Section 注册中心 =====
  if (!window.themeSectionRegistry) {
    const instances = new WeakMap();
    const selector = "[data-section-type]";

    const collect = (root = document) => {
      const containers = Array.from(root.querySelectorAll(selector));

      if (root instanceof Element && root.matches(selector)) {
        containers.unshift(root);
      }

      return containers;
    };

    const registry = {
      types: Object.create(null),

      register(type, hooks) {
        this.types[type] = hooks || {};
      },

      init(container) {
        if (!container || instances.has(container)) return;

        const hooks = this.types[container.getAttribute("data-section-type")];

        if (!hooks || typeof hooks.onLoad !== "function") return;

        instances.set(container, hooks);

        try {
          hooks.onLoad(container);
        } catch (error) {
          instances.delete(container);
          console.error("Section initialization failed", error);
        }
      },

      unload(container) {
        const hooks = instances.get(container);
        if (!hooks) return;

        instances.delete(container);

        try {
          hooks.onUnload?.(container);
        } catch (error) {
          console.error("Section cleanup failed", error);
        }
      },

      initAll(root = document) {
        collect(root).forEach((container) => this.init(container));
      },

      unloadAll(root = document) {
        collect(root)
          .reverse()
          .forEach((container) => this.unload(container));
      },
    };

    window.themeSectionRegistry = registry;

    document.addEventListener("shopify:section:load", (event) => {
      registry.initAll(event.target);
    });

    document.addEventListener("shopify:section:unload", (event) => {
      registry.unloadAll(event.target);
    });

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => registry.initAll(), { once: true });
    } else {
      registry.initAll();
    }
  }

  // ===== 通用：Section loading 状态 =====
  function setSectionLoading(sectionEl, options) {
    if (!sectionEl || !options) return;

    var areaSelector = options.areaSelector || null;
    var loadingClass = options.loadingClass || null;
    var isLoading = !!options.isLoading;

    if (!loadingClass) return;

    var target = sectionEl;
    if (areaSelector) {
      var area = sectionEl.querySelector(areaSelector);
      if (area) {
        target = area;
      }
    }

    if (isLoading) {
      target.classList.add(loadingClass);
    } else {
      target.classList.remove(loadingClass);
    }
  }

  // ===== 通用：Section Rendering API =====
  var sectionRequests = new WeakMap();

  function fetchAndReplaceSection(config) {
    if (!config) return;

    var url = config.url;
    var currentSectionEl = config.currentSectionEl;
    var sectionTypeSelector = config.sectionTypeSelector;
    if (!url || !currentSectionEl || !sectionTypeSelector) return;

    var onBeforeReplace = config.onBeforeReplace || function () {};
    var onAfterReplace = config.onAfterReplace || function () {};
    var onErrorFallback =
      config.onErrorFallback ||
      function (fallbackUrl) {
        window.location.assign(fallbackUrl);
      };

    var previousRequest = sectionRequests.get(currentSectionEl);
    if (previousRequest) previousRequest.controller.abort();

    var sectionId = currentSectionEl.getAttribute("data-section-id");
    if (!sectionId) {
      sectionRequests.delete(currentSectionEl);
      onErrorFallback(url.toString());
      return;
    }

    var request = { controller: new AbortController() };
    sectionRequests.set(currentSectionEl, request);

    function isCurrentRequest() {
      return sectionRequests.get(currentSectionEl) === request && !request.controller.signal.aborted;
    }

    return Promise.resolve()
      .then(function () {
        if (!isCurrentRequest() || !currentSectionEl.isConnected) return;

        var targetUrl = new URL(url.toString(), window.location.origin);
        targetUrl.searchParams.set("section_id", sectionId);
        onBeforeReplace();

        return fetch(targetUrl.toString(), {
          method: "GET",
          headers: { "X-Requested-With": "XMLHttpRequest" },
          signal: request.controller.signal,
        });
      })
      .then(function (response) {
        if (!response || !isCurrentRequest()) return;
        if (!response.ok) throw new Error("Network response was not ok");
        return response.text();
      })
      .then(function (html) {
        if (typeof html !== "string" || !isCurrentRequest() || !currentSectionEl.isConnected) return;

        var temp = document.createElement("div");
        temp.innerHTML = html;
        var newSection = temp.querySelector(sectionTypeSelector);
        if (!newSection) throw new Error("Section was not found in the response");

        var parent = currentSectionEl.parentNode;
        if (!parent) return;
        parent.replaceChild(newSection, currentSectionEl);
        window.history.replaceState({}, "", url.toString());
        onAfterReplace(newSection);
      })
      .catch(function (error) {
        if (!isCurrentRequest() || error.name === "AbortError") return;
        console.error("Section AJAX error:", error);
        onErrorFallback(url.toString());
      })
      .finally(function () {
        if (sectionRequests.get(currentSectionEl) === request) {
          sectionRequests.delete(currentSectionEl);
        }
      });
  }

  // ===== Cart 专用：通过 Cart Ajax 刷新 sections =====
  async function updateCartSections(config) {
    if (!config) return null;

    const endpoint = config.endpoint || `${window.Shopify?.routes?.root || "/"}cart/change.js`;
    const payload = config.payload || {};
    const items = config.sectionWrappers || [];

    let data = null;
    let status = 0;
    let phase = "before";
    let mutationConfirmed = false;

    try {
      await config.onBeforeUpdate?.();

      phase = "request";

      const response = await fetch(endpoint, {
        method: "POST",
        credentials: "same-origin",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      status = response.status;
      data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error("Cart request failed");
      }

      mutationConfirmed = true;
      phase = "render";

      if (!data || !data.sections) {
        throw new Error("Missing cart sections");
      }

      const updates = items.filter(Boolean).map((item) => {
        const id = item.sectionId;
        const wrapperEl = item.wrapperEl;
        const html = data.sections[id];

        if (!id || !wrapperEl?.isConnected || typeof html !== "string" || !html.trim()) {
          throw new Error("Cart section is unavailable");
        }

        const newRoot = document.createElement("div");
        newRoot.innerHTML = html;

        const incomingWrapper = Array.from(newRoot.children).find((element) => element.id === `shopify-section-${id}`);

        if (!incomingWrapper) {
          throw new Error("Missing Shopify section wrapper");
        }

        return { item, wrapperEl, newRoot, incomingWrapper };
      });

      for (const update of updates) {
        const { item, wrapperEl, newRoot, incomingWrapper } = update;

        if (typeof item.patchHandler === "function") {
          await item.patchHandler({ wrapperEl, newRoot, data });
        } else {
          await item.onBeforeReplace?.(wrapperEl, data);

          window.themeSectionRegistry?.unloadAll?.(wrapperEl);

          wrapperEl.replaceChildren(...Array.from(incomingWrapper.childNodes));

          try {
            await item.onReinit?.(wrapperEl, data);
          } finally {
            window.themeSectionRegistry?.initAll?.(wrapperEl);
          }
        }
      }

      phase = "after";

      if (Number.isInteger(data.item_count) && data.item_count >= 0) {
        document.dispatchEvent(
          new CustomEvent("cart:updated", {
            detail: {
              itemCount: data.item_count,
              cart: data,
            },
          }),
        );
      }

      await config.onAfterUpdate?.(data);

      return data;
    } catch (rawError) {
      const error = {
        status,
        data,
        rawError,
        phase,
        mutationConfirmed,
      };

      if (typeof config.onErrorFallback === "function") {
        await config.onErrorFallback(error);
      } else {
        window.location.reload();
      }

      return null;
    }
  }

  // ===== UI 工具：按钮 spinner =====
  function showButtonSpinner(button, options) {
    if (!button || button.dataset.loading === "true") {
      return;
    }

    var config = options || {};
    var mode = config.mode || "inline"; // 'inline' 或 'replace'

    button.dataset.loading = "true";
    button.setAttribute("disabled", "disabled");

    // 让按钮内部用 flex 对齐，方便 spinner 垂直居中
    button.classList.add("am-btn--with-spinner");

    // 如果是 replace 模式，需要在清空内容前，先锁定当前宽度
    if (mode === "replace") {
      // 只在第一次进入 loading 时记录原始内容和宽度
      if (!button.dataset.originalContent) {
        // 1. 记录原始内容
        button.dataset.originalContent = button.innerHTML;

        // 2. 记录并锁定当前宽度
        var rect = button.getBoundingClientRect();
        var currentWidth = rect && rect.width ? rect.width : button.offsetWidth;

        if (currentWidth) {
          button.dataset.originalWidth = String(currentWidth);
          // 加 px 单位锁定宽度，防止文字消失后按钮变窄
          button.style.width = currentWidth + "px";
        }

        // 3. 清空内容，准备只放 spinner
        button.innerHTML = "";
      }
    }

    var spinner = button.querySelector(".am-btn-spinner-inline");

    if (!spinner) {
      spinner = document.createElement("span");
      spinner.className = "am-btn-spinner-inline";
      spinner.setAttribute("aria-hidden", "true");

      if (mode === "inline") {
        // inline 模式：在现有内容前插入 spinner
        if (button.firstChild) {
          button.insertBefore(spinner, button.firstChild);
        } else {
          button.appendChild(spinner);
        }
      } else {
        // replace 模式：内容已被清空，直接 append 即可
        button.appendChild(spinner);
      }
    }
  }

  function hideButtonSpinner(button) {
    if (!button) return;

    button.dataset.loading = "false";
    button.removeAttribute("disabled");
    button.classList.remove("am-btn--with-spinner");

    // 如果有 originalContent，说明是 replace 模式
    if (button.dataset.originalContent !== undefined) {
      // 1. 还原内容
      button.innerHTML = button.dataset.originalContent;

      // 2. 还原宽度：移除强制宽度，让 CSS 接管
      if (button.dataset.originalWidth !== undefined) {
        // 清理内联样式
        button.style.width = "";
        delete button.dataset.originalWidth;
      }

      // 3. 删除原始内容记录
      delete button.dataset.originalContent;

      return;
    }

    // 否则是 inline 模式：只移除 spinner
    var spinner = button.querySelector(".am-btn-spinner-inline");
    if (spinner) {
      spinner.remove();
    }
  }

  const locks = new WeakMap();
  function acquireCartFormLock(form) {
    if (!form?.isConnected || locks.has(form) || form.inert || form.getAttribute("aria-busy") === "true") {
      return null;
    }

    const token = {};
    const previousBusy = form.getAttribute("aria-busy");
    const controls = Array.from(form.querySelectorAll("input, button, select, textarea"));
    const disabled = controls.map((control) => control.disabled);
    const accelerated = Array.from(form.querySelectorAll(".am-cart-accelerated-checkout"));
    const inert = accelerated.map((element) => element.inert);

    locks.set(form, token);
    form.setAttribute("aria-busy", "true");

    controls.forEach((control) => {
      control.disabled = true;
    });

    accelerated.forEach((element) => {
      element.inert = true;
    });

    return function release() {
      if (locks.get(form) !== token) return;

      locks.delete(form);

      if (previousBusy === null) {
        form.removeAttribute("aria-busy");
      } else {
        form.setAttribute("aria-busy", previousBusy);
      }

      controls.forEach((control, index) => {
        control.disabled = disabled[index];
      });

      accelerated.forEach((element, index) => {
        element.inert = inert[index];
      });
    };
  }

  // 暴露到全局，分“模块”挂在同一个对象下面
  window.themeUtils = {
    // section 相关
    setSectionLoading: setSectionLoading,
    fetchAndReplaceSection: fetchAndReplaceSection,
    // cart 相关
    updateCartSections: updateCartSections,
    acquireCartFormLock: acquireCartFormLock,
    // UI 相关
    showButtonSpinner: showButtonSpinner,
    hideButtonSpinner: hideButtonSpinner,
  };
})();
