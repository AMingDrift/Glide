document.addEventListener("DOMContentLoaded", function () {
  var section = document.querySelector(".main-product-v2");
  if (!section) return;

  var viewer = section.querySelector(".main-product-v2__viewer");
  var thumbs = section.querySelectorAll(".main-product-v2__thumb");
  var mainWrapper = section.querySelector("[data-main-product-v2-main-media]");
  var mediaContainers = mainWrapper ? mainWrapper.querySelectorAll(".main-product-v2__image") : null;

  var zoomArea = section.querySelector("[data-main-product-v2-zoom-area]");

  var modal = section.querySelector("dialog[data-main-product-v2-modal]");
  var modalMediaContainer = section.querySelector("[data-main-product-v2-modal-media-container]");
  var modalCloseEls = section.querySelectorAll("[data-main-product-v2-modal-close]");
  var modalPrev = section.querySelector("[data-main-product-v2-modal-prev]");
  var modalNext = section.querySelector("[data-main-product-v2-modal-next]");

  var thumbsViewport = section.querySelector("[data-main-product-v2-thumbs-viewport]");
  var thumbsArrowUp = section.querySelector("[data-main-product-v2-thumbs-arrow-up]");
  var thumbsArrowDown = section.querySelector("[data-main-product-v2-thumbs-arrow-down]");

  if (!thumbs.length || !mediaContainers || !mediaContainers.length || !viewer) {
    return;
  }

  var currentIndex = 0;
  var modalIndex = 0;
  var transitionToken = 0;

  var thumbScrollStep = 60;

  function updateThumbArrows() {
    if (!thumbsArrowUp || !thumbsArrowDown) return;

    if (!thumbs.length || thumbs.length === 1) {
      thumbsArrowUp.classList.add("is-disabled");
      thumbsArrowDown.classList.add("is-disabled");
    } else {
      thumbsArrowUp.classList.remove("is-disabled");
      thumbsArrowDown.classList.remove("is-disabled");
    }
  }

  function initThumbCarousel() {
    if (!thumbsViewport || !thumbsArrowUp || !thumbsArrowDown) return;

    if (thumbs.length) {
      var firstThumbRect = thumbs[0].getBoundingClientRect();
      if (firstThumbRect.height) {
        thumbScrollStep = firstThumbRect.height + 6;
      }
    }

    thumbsArrowUp.addEventListener("click", function () {
      if (thumbsArrowUp.classList.contains("is-disabled")) return;
      setActive(prevIndex());
    });

    thumbsArrowDown.addEventListener("click", function () {
      if (thumbsArrowDown.classList.contains("is-disabled")) return;
      setActive(nextIndex());
    });

    thumbsViewport.addEventListener("scroll", updateThumbArrows);
    window.addEventListener("resize", updateThumbArrows);

    updateThumbArrows();
  }

  function animateIn(newContainer, previousContainer, token) {
    if (!newContainer) return;

    newContainer.classList.add("is-active");
    newContainer.classList.remove("is-previous");

    newContainer.style.transition = "none";
    newContainer.style.opacity = "0.4";
    newContainer.style.transform = "scale(1.1)";
    void newContainer.offsetWidth;

    newContainer.style.transition = "";
    newContainer.style.opacity = "";
    newContainer.style.transform = "";

    function handleTransitionEnd(event) {
      if (event.propertyName !== "opacity") return;
      if (token !== transitionToken) {
        newContainer.removeEventListener("transitionend", handleTransitionEnd);
        return;
      }

      if (previousContainer && previousContainer !== newContainer) {
        previousContainer.style.transition = "none";
        previousContainer.classList.remove("is-previous");
        void previousContainer.offsetWidth;
        previousContainer.style.transition = "";
      }

      newContainer.removeEventListener("transitionend", handleTransitionEnd);
    }

    newContainer.addEventListener("transitionend", handleTransitionEnd);
  }

  function handleMediaPlayback(prevIdx, currIdx) {
    mediaContainers.forEach(function (container, index) {
      var video = container.querySelector(".main-product-v2__video");
      var toggleBtn = section.querySelector('.main-product-v2__video-toggle[data-media-index="' + index + '"]');

      if (toggleBtn) {
        if (index === currIdx && video) {
          toggleBtn.classList.add("is-active");
        } else {
          toggleBtn.classList.remove("is-active");
        }
      }

      if (!video) return;

      try {
        if (index === currIdx) {
          video.muted = true;
          video.playsInline = true;
          video.loop = true;
          video.autoplay = true;
          video.play().catch(function () {});
          if (toggleBtn) toggleBtn.textContent = "❚❚";
        } else {
          video.loop = true;
          video.pause();
          video.currentTime = 0;
          if (toggleBtn) toggleBtn.textContent = "▶";
        }
      } catch (e) {}
    });
  }

  function setActive(index) {
    if (index < 0 || index >= thumbs.length) return;
    if (index === currentIndex) return;

    var previousIndex = currentIndex;
    currentIndex = index;
    var token = ++transitionToken;

    thumbs.forEach(function (btn, i) {
      btn.classList.toggle("is-active", i === index);
    });

    var previousContainer = mediaContainers[previousIndex];
    var newContainer = mediaContainers[index];

    mediaContainers.forEach(function (el) {
      el.classList.remove("is-previous");
    });

    if (previousContainer && previousContainer !== newContainer) {
      previousContainer.classList.add("is-previous");
      previousContainer.classList.remove("is-active");
    }

    mediaContainers.forEach(function (el) {
      if (el !== newContainer) {
        el.classList.remove("is-active");
      }
    });

    if (newContainer) {
      animateIn(newContainer, previousContainer, token);
    }

    handleMediaPlayback(previousIndex, currentIndex);

    if (thumbsViewport && thumbs[currentIndex]) {
      var thumbRect = thumbs[currentIndex].getBoundingClientRect();
      var viewportRect = thumbsViewport.getBoundingClientRect();
      var margin = 4;

      if (thumbRect.top < viewportRect.top + margin) {
        var deltaTop = thumbRect.top - (viewportRect.top + margin);
        thumbsViewport.scrollBy({
          top: deltaTop,
          behavior: "smooth",
        });
      } else if (thumbRect.bottom > viewportRect.bottom - margin) {
        var deltaBottom = thumbRect.bottom - (viewportRect.bottom - margin);
        thumbsViewport.scrollBy({
          top: deltaBottom,
          behavior: "smooth",
        });
      }
    }

    updateThumbArrows();
  }

  function nextIndex() {
    var next = currentIndex + 1;
    if (next >= thumbs.length) next = 0;
    return next;
  }

  function prevIndex() {
    var prev = currentIndex - 1;
    if (prev < 0) prev = thumbs.length - 1;
    return prev;
  }

  function initModalDrag(mediaEl) {
    if (!mediaEl || mediaContainers.length <= 1) return;

    var isDragging = false;
    var startX = 0;
    var currentX = 0;
    var previousMediaEl = null;
    var activePointerId = null;
    var hasMovedSignificantly = false;

    function startDrag(event) {
      if (event.pointerType === "mouse" && event.button !== 0) return;

      isDragging = true;
      hasMovedSignificantly = false;
      activePointerId = event.pointerId;
      startX = event.clientX;
      currentX = 0;

      if (mediaEl.setPointerCapture) {
        try {
          mediaEl.setPointerCapture(activePointerId);
        } catch (e) {}
      }

      mediaEl.style.transition = "none";
      mediaEl.style.transform = "translateX(0px)";

      if (modalIndex > 0) {
        previousMediaEl = createModalMedia(modalIndex - 1);
        previousMediaEl.style.position = "absolute";
        previousMediaEl.style.left = "-100%";
        previousMediaEl.style.top = "0";
        previousMediaEl.style.width = "100%";
        previousMediaEl.style.height = "100%";
        previousMediaEl.style.transform = "translateX(0px)";
        previousMediaEl.style.touchAction = "none";
        modalMediaContainer.appendChild(previousMediaEl);
      }

      if (event.cancelable) {
        event.preventDefault();
      }
    }

    function onMove(event) {
      if (!isDragging) return;
      if (event.pointerId !== activePointerId) return;

      if (event.cancelable) {
        event.preventDefault();
      }

      var deltaX = event.clientX - startX;
      currentX = deltaX;

      if (Math.abs(deltaX) >= 5) {
        hasMovedSignificantly = true;
      }

      var maxIndex = mediaContainers.length - 1;
      var atFirst = modalIndex === 0;
      var atLast = modalIndex === maxIndex;

      var resistance = 1;
      if ((atFirst && deltaX > 0) || (atLast && deltaX < 0)) {
        resistance = 0.35;
      }

      var adjustedX = currentX * resistance;
      mediaEl.style.transform = "translateX(" + adjustedX + "px)";

      if (previousMediaEl && deltaX > 0) {
        previousMediaEl.style.transform = "translateX(" + (adjustedX - previousMediaEl.offsetWidth) + "px)";
      }
    }

    function endDrag(event) {
      if (!isDragging) return;
      if (event.pointerId !== activePointerId) return;

      isDragging = false;

      if (mediaEl.releasePointerCapture && activePointerId != null) {
        try {
          mediaEl.releasePointerCapture(activePointerId);
        } catch (e) {}
      }
      activePointerId = null;

      var threshold = 80;
      var maxIndex = mediaContainers.length - 1;
      var atFirst = modalIndex === 0;
      var atLast = modalIndex === maxIndex;

      if (Math.abs(currentX) > threshold && hasMovedSignificantly) {
        var movedLeft = currentX < 0;

        if (movedLeft && !atLast) {
          var nextIdx = modalIndex + 1;
          var nextMediaEl = createModalMedia(nextIdx);

          nextMediaEl.style.position = "absolute";
          nextMediaEl.style.left = "100%";
          nextMediaEl.style.top = "0";
          nextMediaEl.style.width = "100%";
          nextMediaEl.style.height = "100%";
          nextMediaEl.style.transform = "translateX(0px)";
          nextMediaEl.style.touchAction = "none";
          modalMediaContainer.appendChild(nextMediaEl);

          void nextMediaEl.offsetWidth;

          mediaEl.style.transition = "transform 300ms ease-out";
          mediaEl.style.transform = "translateX(-" + mediaEl.offsetWidth + "px)";
          nextMediaEl.style.transition = "transform 300ms ease-out";
          nextMediaEl.style.transform = "translateX(-" + mediaEl.offsetWidth + "px)";

          setTimeout(function () {
            if (modalMediaContainer.contains(mediaEl)) {
              modalMediaContainer.removeChild(mediaEl);
            }
            if (previousMediaEl && modalMediaContainer.contains(previousMediaEl)) {
              modalMediaContainer.removeChild(previousMediaEl);
            }

            modalIndex = nextIdx;

            nextMediaEl.style.position = "static";
            nextMediaEl.style.transform = "translateX(0px)";
            nextMediaEl.style.transition = "none";

            initModalDrag(nextMediaEl);
          }, 300);

          return;
        } else if (!movedLeft && !atFirst) {
          var prevIdx = modalIndex - 1;
          var prevMediaEl = createModalMedia(prevIdx);

          prevMediaEl.style.position = "absolute";
          prevMediaEl.style.left = "-100%";
          prevMediaEl.style.top = "0";
          prevMediaEl.style.width = "100%";
          prevMediaEl.style.height = "100%";
          prevMediaEl.style.transform = "translateX(0px)";
          prevMediaEl.style.touchAction = "none";
          modalMediaContainer.appendChild(prevMediaEl);

          void prevMediaEl.offsetWidth;

          mediaEl.style.transition = "transform 300ms ease-out";
          mediaEl.style.transform = "translateX(" + mediaEl.offsetWidth + "px)";
          prevMediaEl.style.transition = "transform 300ms ease-out";
          prevMediaEl.style.transform = "translateX(" + mediaEl.offsetWidth + "px)";

          setTimeout(function () {
            if (modalMediaContainer.contains(mediaEl)) {
              modalMediaContainer.removeChild(mediaEl);
            }
            if (previousMediaEl && modalMediaContainer.contains(previousMediaEl)) {
              modalMediaContainer.removeChild(previousMediaEl);
            }

            modalIndex = prevIdx;

            prevMediaEl.style.position = "static";
            prevMediaEl.style.transform = "translateX(0px)";
            prevMediaEl.style.transition = "none";

            initModalDrag(prevMediaEl);
          }, 300);

          return;
        }
      }

      mediaEl.style.transition = "transform 180ms ease-out";
      mediaEl.style.transform = "translateX(0px)";

      if (previousMediaEl && modalMediaContainer.contains(previousMediaEl)) {
        previousMediaEl.style.transition = "transform 180ms ease-out";
        previousMediaEl.style.transform = "translateX(-" + previousMediaEl.offsetWidth + "px)";
        setTimeout(function () {
          if (modalMediaContainer.contains(previousMediaEl)) {
            modalMediaContainer.removeChild(previousMediaEl);
          }
        }, 180);
      }
    }

    mediaEl.addEventListener("pointerdown", startDrag, { passive: false });
    mediaEl.addEventListener("pointermove", onMove, { passive: false });
    mediaEl.addEventListener("pointerup", endDrag, { passive: false });
    mediaEl.addEventListener("pointercancel", endDrag, { passive: false });

    mediaEl.addEventListener("dragstart", function (event) {
      event.preventDefault();
    });
  }

  function createModalMedia(index) {
    if (!mediaContainers || !mediaContainers[index]) return null;

    var container = mediaContainers[index];
    var videoEl = container.querySelector(".main-product-v2__video");
    var el;

    if (videoEl) {
      var videoSrc = videoEl.getAttribute("src");
      if (!videoSrc) {
        var sourceEl = videoEl.querySelector("source");
        if (sourceEl) {
          videoSrc = sourceEl.getAttribute("src") || sourceEl.src;
        }
      }

      el = document.createElement("video");
      el.className = "main-product-v2__modal-image main-product-v2__modal-video";
      if (videoSrc) {
        el.src = videoSrc;
      }

      el.muted = true;
      el.playsInline = true;
      el.loop = true;
      el.controls = false;
      el.preload = "metadata";

      el.setAttribute("muted", "");
      el.setAttribute("playsinline", "");
      el.setAttribute("loop", "");
      el.removeAttribute("controls");

      var playPromise = el.play();
      if (playPromise && playPromise.catch) {
        playPromise.catch(function () {});
      }

      el.addEventListener("loadeddata", function () {
        el.classList.add("main-product-v2__modal-image--loaded");
      });
    } else {
      var largeSrc = container.getAttribute("data-large-src") || "";

      if (!largeSrc) {
        var innerImg = container.querySelector("img");
        if (innerImg) {
          largeSrc = innerImg.currentSrc || innerImg.src;
        }
      }

      el = document.createElement("img");
      el.className = "main-product-v2__modal-image";
      el.src = largeSrc || "";

      var innerImg2 = container.querySelector("img");
      el.alt = innerImg2 ? innerImg2.alt || "" : "";

      el.addEventListener("load", function () {
        el.classList.add("main-product-v2__modal-image--loaded");
      });
    }

    return el;
  }

  function updateModalImage() {
    if (!modalMediaContainer || !mediaContainers || !mediaContainers.length) return;

    var index = modalIndex;
    if (index < 0 || index >= mediaContainers.length) {
      index = 0;
    }

    var container = mediaContainers[index];

    modalMediaContainer.innerHTML = "";

    var videoEl = container.querySelector(".main-product-v2__video");
    var el;

    if (videoEl) {
      var videoSrc = videoEl.getAttribute("src");
      if (!videoSrc) {
        var sourceEl = videoEl.querySelector("source");
        if (sourceEl) {
          videoSrc = sourceEl.getAttribute("src") || sourceEl.src;
        }
      }

      el = document.createElement("video");
      el.className = "main-product-v2__modal-image main-product-v2__modal-video";
      if (videoSrc) {
        el.src = videoSrc;
      }

      el.muted = true;
      el.playsInline = true;
      el.loop = true;
      el.controls = false;
      el.preload = "metadata";

      el.setAttribute("muted", "");
      el.setAttribute("playsinline", "");
      el.setAttribute("loop", "");
      el.removeAttribute("controls");

      modalMediaContainer.appendChild(el);

      var playPromise = el.play();
      if (playPromise && playPromise.catch) {
        playPromise.catch(function () {});
      }

      el.addEventListener("loadeddata", function () {
        el.classList.add("main-product-v2__modal-image--loaded");
      });

      initModalDrag(el);
    } else {
      var largeSrc = container.getAttribute("data-large-src") || "";

      if (!largeSrc) {
        var innerImg = container.querySelector("img");
        if (innerImg) {
          largeSrc = innerImg.currentSrc || innerImg.src;
        }
      }

      el = document.createElement("img");
      el.className = "main-product-v2__modal-image";
      el.src = largeSrc || "";

      var innerImg2 = container.querySelector("img");
      el.alt = innerImg2 ? innerImg2.alt || "" : "";

      el.addEventListener("load", function () {
        el.classList.add("main-product-v2__modal-image--loaded");
      });

      modalMediaContainer.appendChild(el);

      initModalDrag(el);
    }
  }

  function openModal() {
    if (!modal || !modalMediaContainer) return;

    modalIndex = currentIndex;
    updateModalImage();

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    if (typeof modal.showModal === "function") {
      modal.showModal();
    } else {
      modal.setAttribute("open", "");
    }
  }

  function closeModal() {
    if (!modal) return;

    if (typeof modal.close === "function") {
      modal.close();
    } else {
      modal.removeAttribute("open");
    }

    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
  }

  thumbs.forEach(function (btn, index) {
    btn.addEventListener("click", function () {
      setActive(index);
    });
  });

  if (zoomArea) {
    zoomArea.addEventListener("click", function () {
      openModal();
    });
  }

  var videoToggles = section.querySelectorAll(".main-product-v2__video-toggle");
  videoToggles.forEach(function (btn) {
    btn.addEventListener("click", function (event) {
      event.stopPropagation();
      var mediaIndex = parseInt(btn.getAttribute("data-media-index"), 10);
      var container = mainWrapper.querySelector('.main-product-v2__image[data-media-index="' + mediaIndex + '"]');
      if (!container) return;
      var video = container.querySelector(".main-product-v2__video");
      if (!video) return;

      video.loop = true;

      if (video.paused) {
        video.muted = true;
        video.playsInline = true;
        video.play().catch(function () {});
        btn.textContent = "❚❚";
      } else {
        video.pause();
        btn.textContent = "▶";
      }
    });
  });

  if (modalCloseEls) {
    modalCloseEls.forEach(function (el) {
      el.addEventListener("click", closeModal);
    });
  }

  if (modalPrev) {
    modalPrev.addEventListener("click", function (e) {
      e.stopPropagation();
      if (!mediaContainers || !mediaContainers.length) return;
      modalIndex = modalIndex - 1;
      if (modalIndex < 0) modalIndex = mediaContainers.length - 1;
      updateModalImage();
    });
  }

  if (modalNext) {
    modalNext.addEventListener("click", function (e) {
      e.stopPropagation();
      if (!mediaContainers || !mediaContainers.length) return;
      modalIndex = modalIndex + 1;
      if (modalIndex >= mediaContainers.length) modalIndex = 0;
      updateModalImage();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modal && (modal.open || modal.classList.contains("main-product-v2__modal--open"))) {
      closeModal();
    }
  });

  initThumbCarousel();
  handleMediaPlayback(-1, currentIndex);
});
