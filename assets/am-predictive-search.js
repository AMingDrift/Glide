(function () {
  if (window.AmPredictiveSearch && window.AmPredictiveSearch.__initialized) {
    document.dispatchEvent(new CustomEvent("am:predictive-ready"));
    return;
  }

  function createInstance(options) {
    var root = options.root;
    var input = options.input;
    var parsedLimit = parseInt(options.limit || root.dataset.predictiveLimit, 10);
    var limit = Number.isFinite(parsedLimit) ? Math.min(10, Math.max(1, parsedLimit)) : 6;
    var delay = Number.isFinite(options.debounce) ? Math.max(0, options.debounce) : 200;

    var timer = null;
    var controller = null;
    var version = 0;

    function notify(hasResults) {
      if (typeof options.onResultsChange === "function") {
        options.onResultsChange(hasResults);
      }
    }

    function invalidate() {
      clearTimeout(timer);
      timer = null;
      version += 1;

      if (controller) controller.abort();
      controller = null;

      root.removeAttribute("aria-busy");
    }

    function resetResults() {
      root.replaceChildren();
      notify(false);
    }

    function clear() {
      invalidate();
      resetResults();
    }

    async function refresh() {
      invalidate();

      var terms = input.value.trim();

      if (!terms) {
        resetResults();
        return;
      }

      var requestVersion = version;
      var currentController = new AbortController();

      controller = currentController;
      root.setAttribute("aria-busy", "true");

      try {
        var url = new URL(root.dataset.predictiveUrl, window.location.origin);

        url.searchParams.set("q", terms);
        url.searchParams.set("resources[type]", "query,product,page,article");
        url.searchParams.set("resources[limit]", String(limit));
        url.searchParams.set("resources[limit_scope]", "all");
        url.searchParams.set("section_id", "am-predictive-search-results");

        var response = await fetch(url, {
          headers: { Accept: "text/html" },
          signal: currentController.signal,
        });

        if (!response.ok) {
          throw new Error("Predictive search request failed");
        }

        var html = await response.text();

        if (requestVersion !== version || input.value.trim() !== terms) {
          return;
        }

        var documentFragment = new DOMParser().parseFromString(html, "text/html");

        var results = documentFragment.querySelector("[data-am-predictive-results]");

        if (!results) {
          throw new Error("Predictive search markup missing");
        }

        root.replaceChildren.apply(root, Array.from(results.childNodes));

        notify(Boolean(root.querySelector(".am-predictive-search__item")));
      } catch (error) {
        if (requestVersion !== version || error.name === "AbortError") {
          return;
        }

        resetResults();
      } finally {
        if (requestVersion === version) {
          controller = null;
          root.removeAttribute("aria-busy");
        }
      }
    }

    input.addEventListener("input", function () {
      clear();

      if (input.value.trim()) {
        timer = setTimeout(refresh, delay);
      }
    });

    return {
      refresh: refresh,
      clear: clear,
    };
  }

  window.AmPredictiveSearch = {
    __initialized: true,

    init: function (options) {
      if (!options || !options.root || !options.input) {
        return null;
      }

      if (options.root.__amPredictiveInstance) {
        return options.root.__amPredictiveInstance;
      }

      var instance = createInstance(options);
      options.root.__amPredictiveInstance = instance;

      return instance;
    },
  };

  document.addEventListener("click", function (event) {
    if (!(event.target instanceof Element)) return;

    var button = event.target.closest("[data-suggestion-button]");

    if (!button) return;

    var root = button.closest("[data-am-predictive-root]");
    if (!root) return;

    var rawUrl = button.getAttribute("data-url");
    if (!rawUrl) return;

    try {
      var url = new URL(rawUrl, window.location.origin);

      if (url.origin !== window.location.origin) return;

      var searchUrl = new URL(root.dataset.searchUrl, window.location.origin);

      if (url.pathname.replace(/\/$/, "") === searchUrl.pathname.replace(/\/$/, "")) {
        var terms = (url.searchParams.get("q") || button.textContent || "").trim();

        if (terms) {
          searchUrl.searchParams.set("q", terms);
          searchUrl.searchParams.set("type", "product");
          searchUrl.searchParams.set("options[prefix]", "last");
          searchUrl.searchParams.set("options[unavailable_products]", "last");

          url = searchUrl;
        }
      }

      window.location.assign(url.toString());
    } catch (error) {
      return;
    }
  });

  document.dispatchEvent(new CustomEvent("am:predictive-ready"));
})();
