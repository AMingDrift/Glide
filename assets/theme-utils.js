// assets/theme-utils.js
// 通用的主题工具集：Section Rendering + Cart Ajax section 更新 + loading 状态控制
// 提供 window.themeUtils 对象

(function () {
  if (window.themeUtils) return;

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
   * 适用场景：
   *   - 购物车页面：数量变化后刷新 cart 列表 / 总价区域
   *   - 头部 cart 图标的 bubble 数量刷新
   *   - 侧边 mini cart / drawer cart 刷新
   *
   * config 参数：
   *   - endpoint:  可选，默认 '/cart/change.js'。也可以传 '/cart/add.js' 等。
   *   - payload:   发送给 Cart API 的 JSON 对象，包括 line / quantity / items / sections / sections_url 等
   *   - sectionWrappers: 数组，每个元素形如：
   *       {
   *         wrapperEl: 外层 .shopify-section 容器元素（例如 #shopify-section-template--xxx__main）
   *         sectionId: Cart API 返回 JSON.sections 中的 key（通常是去掉前缀后的 template ID，例如 'template--xxx__main'）
   *         onReinit:  (可选) 替换该 wrapper 后的回调，用于重新 init 对应 JS（仅在整块替换时调用）
   *         patchHandler: (可选) 局部更新回调。如果提供，则不会整块 innerHTML 替换，
   *                      而是交给 patchHandler 自己操作 DOM：
   *                      function ({ wrapperEl, newRoot, data }) { ... }
   *       }
   *   - onBeforeUpdate:  (可选) 发送请求前调用，例如加 loading 样式
   *   - onAfterUpdate:   (可选) 所有 section 更新完后调用，参数为 data（Cart Ajax 返回 JSON）
   *   - onErrorFallback: (可选) 出错兜底，默认行为：window.location.reload()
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
        if (!response.ok) throw new Error("Network response was not ok");
        return response.json();
      })
      .then(function (data) {
        if (!data.sections) {
          // 没有 sections，说明服务端没按预期返回，交给 fallback 处理
          onErrorFallback();
          return;
        }

        sectionWrappers.forEach(function (item) {
          if (!item) return;

          var id = item.sectionId;
          var wrapperEl = item.wrapperEl;
          var onReinit = item.onReinit || function () {};
          var patchHandler = item.patchHandler; // 新增：局部 patch 回调

          if (!id || !wrapperEl || !data.sections[id]) return;

          // 如果提供了 patchHandler，则交给它做局部 DOM 更新
          if (typeof patchHandler === "function") {
            // 1. 把返回的 section HTML 字符串解析成一个临时 DOM 树
            var temp = document.createElement("div");
            temp.innerHTML = data.sections[id];

            // 2. 交给调用方处理（调用方负责在 wrapperEl 上做局部修改）
            patchHandler({
              wrapperEl: wrapperEl,
              newRoot: temp,
              data: data,
            });

            // 局部 patch 一般不需要整体重新 init，如果需要，调用方可在 patchHandler 里自行处理
          } else {
            // 默认行为：整块 innerHTML 替换
            wrapperEl.innerHTML = data.sections[id];

            // 让调用方重新绑定事件、init section 脚本
            onReinit(wrapperEl);
          }
        });

        onAfterUpdate(data);
      })
      .catch(function (error) {
        console.error("Cart AJAX error:", error);
        onErrorFallback();
      });
  }

  // 暴露到全局
  window.themeUtils = {
    setSectionLoading: setSectionLoading,
    fetchAndReplaceSection: fetchAndReplaceSection,
    updateCartSections: updateCartSections,
  };
})();
