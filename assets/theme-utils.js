// assets/theme-utils.js
// 通用的主题工具集：Section Rendering + Cart Ajax section 更新 + loading 状态控制
// 提供 window.themeUtils 对象

(function () {
  if (window.themeUtils) return;

  // TODO: 以后section尽量都用这个注册中心
  /**
   * 全局 Section 注册中心：
   * - 用于在各个 section 脚本中注册 onLoad/onUnload 等钩子
   * - 避免在每个 section 文件里重复定义
   */
  if (!window.themeSectionRegistry) {
    window.themeSectionRegistry = {
      types: {},
      /**
       * 注册一个 section 类型
       * @param {string} type - 比如 'am-main-cart-items'、'main-cart-drawer'
       * @param {{onLoad?: Function, onUnload?: Function}} hooks
       */
      register(type, hooks) {
        this.types[type] = hooks || {};
      },
      /**
       * 初始化指定容器（单个 section 实例）
       */
      init(container) {
        if (!container) return;
        var type = container.getAttribute("data-section-type");
        if (!type) return;
        var hooks = this.types[type];
        if (hooks && typeof hooks.onLoad === "function") {
          hooks.onLoad(container);
        }
      },
      /**
       * 卸载指定容器（在 theme editor 中 section 被卸载时使用）
       */
      unload(container) {
        if (!container) return;
        var type = container.getAttribute("data-section-type");
        if (!type) return;
        var hooks = this.types[type];
        if (hooks && typeof hooks.onUnload === "function") {
          hooks.onUnload(container);
        }
      },
      /**
       * 初始化当前文档中所有带 data-section-type 的容器
       * 可用于 DOMContentLoaded 之后一次性调用
       */
      initAll(root) {
        var scope = root || document;
        var containers = scope.querySelectorAll("[data-section-type]");
        for (var i = 0; i < containers.length; i++) {
          this.init(containers[i]);
        }
      },
    };

    // 通用事件绑定：针对 theme editor 的 section load/unload 事件
    document.addEventListener("shopify:section:load", function (event) {
      var container = event.target.querySelector("[data-section-type]");
      if (!container) return;
      window.themeSectionRegistry.init(container);
    });

    document.addEventListener("shopify:section:unload", function (event) {
      var container = event.target.querySelector("[data-section-type]");
      if (!container) return;
      window.themeSectionRegistry.unload(container);
    });

    // 首次页面加载时初始化所有 section 容器
    document.addEventListener("DOMContentLoaded", function () {
      window.themeSectionRegistry.initAll();
    });
  }

  /**
   * 通用工具：给某个 section 或它内部的某个区域加 / 去 loading 样式
   *
   * 使用方式：
   *   themeUtils.setSectionLoading(sectionEl, {
   *     areaSelector: '[data-products-area]',              // 可选，不传则作用于整个 section
   *     loadingClass: 'is-loading',
   *     isLoading: true
   *   });
   */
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

  /**
   * 通用工具：基于 Section Rendering API 拉取并替换单个 section
   *
   * 适用场景：
   *   - Collection / Blog / Search 等基于 URL 参数变化的列表刷新
   *   - 任意不涉及购物车数据修改，只是「根据 URL 重新渲染 section」的场景
   *
   * config 参数：
   *   - url:            最终希望地址栏显示的 URL（包括 query）
   *   - currentSectionEl: 当前 section 根节点（要求有 data-section-id）
   *   - sectionTypeSelector: 在返回 HTML 中找到新 section 的 selector
   *                          例如 '[data-section-type="main-collection-v2"]'
   *   - onBeforeReplace:  (可选) 替换前回调（例如设置 loading 状态、记录滤镜状态）
   *        function () { ... }
   *   - onAfterReplace:   (可选) 替换后回调，参数为 newSection 元素
   *        function (newSectionEl) { ... }
   *   - onErrorFallback:  (可选) 错误兜底，默认行为：window.location.assign(url)
   *        function (fallbackUrl) { ... }
   */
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

    var sectionId = currentSectionEl.getAttribute("data-section-id");
    if (!sectionId) {
      // 没有 data-section-id 就没法用 section_id 渲染
      onErrorFallback(url.toString());
      return;
    }

    var targetUrl = new URL(url.toString());
    targetUrl.searchParams.set("section_id", sectionId);

    onBeforeReplace();

    fetch(targetUrl.toString(), {
      method: "GET",
      headers: {
        "X-Requested-With": "XMLHttpRequest",
      },
    })
      .then(function (response) {
        if (!response.ok) throw new Error("Network response was not ok");
        return response.text();
      })
      .then(function (html) {
        var temp = document.createElement("div");
        temp.innerHTML = html;

        // 找到新渲染的 section
        var newSection = temp.querySelector(sectionTypeSelector);
        if (!newSection) return;

        var parent = currentSectionEl.parentNode;
        if (!parent) return;

        // 替换旧 section
        parent.replaceChild(newSection, currentSectionEl);

        // 更新地址栏
        window.history.replaceState({}, "", url.toString());

        // 让调用方有机会重新初始化 JS、恢复状态
        onAfterReplace(newSection);
      })
      .catch(function (error) {
        console.error("Section AJAX error:", error);
        onErrorFallback(url.toString());
      });
  }

  /**
   * Cart 专用：通过 Cart Ajax API（/cart/change.js, /cart/add.js, /cart/update.js）
   * 加上 bundled sections 来刷新一个或多个 section
   *
   * config 参数：
   *   - endpoint:  可选，默认 '/cart/change.js'
   *   - payload:   发送给 Cart API 的 JSON 对象
   *   - sectionWrappers: 数组，每个元素形如：
   *       {
   *         wrapperEl: 外层 .shopify-section 容器元素
   *         sectionId: data.sections 中的 key
   *         onReinit:  (可选) 整块替换后的回调
   *         patchHandler: (可选) 局部更新回调 function ({ wrapperEl, newRoot, data }) { ... }
   *       }
   *   - onBeforeUpdate:  (可选)
   *   - onAfterUpdate:   (可选) 成功后调用，参数为 data（Cart Ajax 返回 JSON）
   *   - onErrorFallback: (可选) 出错兜底，签名为 function (error) {}
   *                      error 形如：
   *                      {
   *                        status: number,         // HTTP 状态码
   *                        data: object|null,      // 后端返回的 JSON（如果能解析）
   *                        rawError: Error|null    // fetch/catch 中的 Error（如果有）
   *                      }
   *                      未传则默认整页刷新
   */
  function updateCartSections(config) {
    if (!config) return;

    var endpoint = config.endpoint || "/cart/change.js";
    var payload = config.payload || {};
    var sectionWrappers = config.sectionWrappers || [];

    var onBeforeUpdate = config.onBeforeUpdate || function () {};
    var onAfterUpdate = config.onAfterUpdate || function () {};
    var onErrorFallback =
      config.onErrorFallback ||
      function () {
        window.location.reload();
      };

    onBeforeUpdate();

    fetch(endpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    })
      .then(function (response) {
        // 1) 永远尝试解析 JSON
        return response
          .json()
          .catch(function () {
            return null;
          })
          .then(function (data) {
            // 2) 统一在这里判断是否成功，否则抛“结构化错误对象”
            if (!response.ok) {
              // 不在这里调用 onErrorFallback，只构造错误，交给 catch 统一处理
              throw {
                status: response.status,
                data: data,
                rawError: null,
              };
            }

            // 成功但没有 sections 字段，也视为异常
            if (!data || !data.sections) {
              throw {
                status: response.status,
                data: data,
                rawError: new Error("Missing sections in response"),
              };
            }

            // 正常情况
            return {
              response: response,
              data: data,
            };
          });
      })
      .then(function (result) {
        if (!result) return;
        var data = result.data;

        sectionWrappers.forEach(function (item) {
          if (!item) return;

          var id = item.sectionId;
          var wrapperEl = item.wrapperEl;
          var onReinit = item.onReinit || function () {};
          var patchHandler = item.patchHandler;

          if (!id || !wrapperEl || !data.sections[id]) return;

          if (typeof patchHandler === "function") {
            var temp = document.createElement("div");
            temp.innerHTML = data.sections[id];

            patchHandler({
              wrapperEl: wrapperEl,
              newRoot: temp,
              data: data,
            });
          } else {
            wrapperEl.innerHTML = data.sections[id];
            onReinit(wrapperEl);
          }
        });

        onAfterUpdate(data);
      })
      .catch(function (error) {
        // 只在这里统一调用 onErrorFallback，一次
        if (typeof onErrorFallback === "function") {
          // 如果是我们上面抛出的结构化错误对象，error.status / error.data 会存在
          if (error && (typeof error.status !== "undefined" || error.data || error.rawError)) {
            onErrorFallback(error);
          } else {
            // 对于其他未预期的异常，包一层
            onErrorFallback({
              status: 0,
              data: null,
              rawError: error,
            });
          }
        } else {
          console.error("Cart AJAX error:", error);
          window.location.reload();
        }
      });
  }

  // 暴露到全局
  window.themeUtils = {
    setSectionLoading: setSectionLoading,
    fetchAndReplaceSection: fetchAndReplaceSection,
    updateCartSections: updateCartSections,
  };
})();
