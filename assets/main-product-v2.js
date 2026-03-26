document.addEventListener('DOMContentLoaded', function () {
  var section = document.getElementById('MainProductV2-{{ section.id }}');
  if (!section) return;

  var viewer = section.querySelector('.main-product-v2__viewer');
  var thumbs = section.querySelectorAll('.main-product-v2__thumb');
  var mainWrapper = section.querySelector('[data-main-product-v2-main-media]');
  var mediaContainers = mainWrapper ? mainWrapper.querySelectorAll('.main-product-v2__image') : null;

  var prevArea = section.querySelector('[data-main-product-v2-prev-area]');
  var nextArea = section.querySelector('[data-main-product-v2-next-area]');
  var zoomArea = section.querySelector('[data-main-product-v2-zoom-area]');

  var customCursor = section.querySelector('.main-product-v2__cursor');
  var cursorIcon = customCursor ? customCursor.querySelector('.main-product-v2__cursor-icon') : null;

  // Modal 元素
  var modal = section.querySelector('.main-product-v2__modal');
  var modalImage = section.querySelector('[data-main-product-v2-modal-image]');
  var modalCloseEls = section.querySelectorAll('[data-main-product-v2-modal-close]');
  var modalPrev = section.querySelector('[data-main-product-v2-modal-prev]');
  var modalNext = section.querySelector('[data-main-product-v2-modal-next]');

  if (!thumbs.length || !mediaContainers || !mediaContainers.length || !viewer || !customCursor || !cursorIcon)
    return;

  var currentIndex = 0;
  var transitionToken = 0;

  // 是否为桌面精细指针设备（只在这种设备上启用自定义鼠标）
  var isDesktopPointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  function animateIn(newContainer, previousContainer, token) {
    if (!newContainer) return;

    newContainer.classList.add('is-active');
    newContainer.classList.remove('is-previous');

    newContainer.style.transition = 'none';
    newContainer.style.opacity = '0.4';
    newContainer.style.transform = 'scale(1.1)';
    void newContainer.offsetWidth;

    newContainer.style.transition = '';
    newContainer.style.opacity = '';
    newContainer.style.transform = '';

    function handleTransitionEnd(event) {
      if (event.propertyName !== 'opacity') return;
      if (token !== transitionToken) {
        newContainer.removeEventListener('transitionend', handleTransitionEnd);
        return;
      }

      if (previousContainer && previousContainer !== newContainer) {
        previousContainer.style.transition = 'none';
        previousContainer.classList.remove('is-previous');
        void previousContainer.offsetWidth;
        previousContainer.style.transition = '';
      }

      newContainer.removeEventListener('transitionend', handleTransitionEnd);
    }

    newContainer.addEventListener('transitionend', handleTransitionEnd);
  }

  // 切换时控制视频播放/暂停 & 循环 & 按钮图标
  function handleMediaPlayback(prevIdx, currIdx) {
    mediaContainers.forEach(function (container, index) {
      var video = container.querySelector('.main-product-v2__video');
      var toggleBtn = section.querySelector('.main-product-v2__video-toggle[data-media-index="' + index + '"]');
      if (!video) return;

      try {
        if (index === currIdx) {
          video.muted = true;
          video.playsInline = true;
          video.loop = true;
          video.autoplay = true;
          video.play().catch(function () {});
          if (toggleBtn) toggleBtn.textContent = '❚❚';
        } else {
          video.loop = true;
          video.pause();
          video.currentTime = 0;
          if (toggleBtn) toggleBtn.textContent = '▶';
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
      btn.classList.toggle('is-active', i === index);
    });

    var previousContainer = mediaContainers[previousIndex];
    var newContainer = mediaContainers[index];

    mediaContainers.forEach(function (el) {
      el.classList.remove('is-previous');
    });

    if (previousContainer && previousContainer !== newContainer) {
      previousContainer.classList.add('is-previous');
      previousContainer.classList.remove('is-active');
    }

    mediaContainers.forEach(function (el) {
      if (el !== newContainer) {
        el.classList.remove('is-active');
      }
    });

    if (newContainer) {
      animateIn(newContainer, previousContainer, token);
    }

    // 控制视频自动播放/停止（循环）
    handleMediaPlayback(previousIndex, currentIndex);

    // modal 打开时同步大图
    if (modal && modal.classList.contains('main-product-v2__modal--open')) {
      updateModalImage();
    }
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

  // Modal 相关
  function openModal() {
    if (!modal || !modalImage) return;
    updateModalImage();
    modal.classList.add('main-product-v2__modal--open');
    modal.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal || !modalImage) return;
    modal.classList.remove('main-product-v2__modal--open');
    modal.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
  }

  function updateModalImage() {
    if (!modalImage || !mediaContainers[currentIndex]) return;
    var container = mediaContainers[currentIndex];
    var largeSrc = container.getAttribute('data-large-src') || '';

    if (!largeSrc) {
      var innerImg = container.querySelector('img');
      if (innerImg) {
        largeSrc = innerImg.currentSrc || innerImg.src;
      }
    }

    modalImage.src = largeSrc;
    var innerImg2 = container.querySelector('img');
    modalImage.alt = innerImg2 ? innerImg2.alt || '' : '';
  }

  // 缩略图点击
  thumbs.forEach(function (btn, index) {
    btn.addEventListener('click', function () {
      setActive(index);
    });
  });

  // 主图左右半圆点击
  if (prevArea) {
    prevArea.addEventListener('click', function () {
      setActive(prevIndex());
    });
  }
  if (nextArea) {
    nextArea.addEventListener('click', function () {
      setActive(nextIndex());
    });
  }

  // 中间 zoom 区域点击
  if (zoomArea) {
    zoomArea.addEventListener('click', function () {
      openModal();
    });
  }

  // 自定义鼠标：只在桌面 pointer:fine 上启用
  if (isDesktopPointer) {
    viewer.addEventListener('mousemove', function (event) {
      var rect = viewer.getBoundingClientRect();
      var x = event.clientX - rect.left;
      var y = event.clientY - rect.top;
      customCursor.style.left = x + 'px';
      customCursor.style.top = y + 'px';
    });

    function showCustomCursor(type) {
      if (!customCursor || !cursorIcon) return;

      if (type === 'prev') {
        cursorIcon.textContent = '‹';
      } else if (type === 'next') {
        cursorIcon.textContent = '›';
      }

      customCursor.style.opacity = '1';
      viewer.style.cursor = 'none'; // 隐藏系统光标
    }

    function hideCustomCursor() {
      if (!customCursor) return;
      customCursor.style.opacity = '0';
      viewer.style.cursor = ''; // 恢复系统光标
    }

    if (prevArea) {
      prevArea.addEventListener('mouseenter', function () {
        showCustomCursor('prev');
      });
      prevArea.addEventListener('mouseleave', function () {
        hideCustomCursor();
      });
    }

    if (nextArea) {
      nextArea.addEventListener('mouseenter', function () {
        showCustomCursor('next');
      });
      nextArea.addEventListener('mouseleave', function () {
        hideCustomCursor();
      });
    }

    if (zoomArea) {
      zoomArea.addEventListener('mouseenter', function () {
        hideCustomCursor();
        viewer.style.cursor = 'zoom-in';
      });
      zoomArea.addEventListener('mouseleave', function () {
        viewer.style.cursor = '';
      });
    }
  }

  // 视频播放/暂停按钮点击（只保留一个按钮）
  var videoToggles = section.querySelectorAll('.main-product-v2__video-toggle');
  videoToggles.forEach(function (btn) {
    btn.addEventListener('click', function (event) {
      event.stopPropagation();
      var mediaIndex = parseInt(btn.getAttribute('data-media-index'), 10);
      var container = mainWrapper.querySelector('.main-product-v2__image[data-media-index="' + mediaIndex + '"]');
      if (!container) return;
      var video = container.querySelector('.main-product-v2__video');
      if (!video) return;

      video.loop = true;

      if (video.paused) {
        video.muted = true;
        video.playsInline = true;
        video.play().catch(function () {});
        btn.textContent = '❚❚';
      } else {
        video.pause();
        btn.textContent = '▶';
      }
    });
  });

  // Modal 关闭
  if (modalCloseEls) {
    modalCloseEls.forEach(function (el) {
      el.addEventListener('click', closeModal);
    });
  }

  // Modal prev/next
  if (modalPrev) {
    modalPrev.addEventListener('click', function (e) {
      e.stopPropagation();
      setActive(prevIndex());
    });
  }
  if (modalNext) {
    modalNext.addEventListener('click', function (e) {
      e.stopPropagation();
      setActive(nextIndex());
    });
  }

  // ESC 关闭 modal
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && modal && modal.classList.contains('main-product-v2__modal--open')) {
      closeModal();
    }
  });

  // 初始媒体如果是视频，也触发一次播放逻辑（循环）
  handleMediaPlayback(-1, currentIndex);
});