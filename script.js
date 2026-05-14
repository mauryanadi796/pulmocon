/* ===================================================
   ARDS Inflammatory Phenotypes — Pulmocon Presentation
   script.js
   =================================================== */

(function () {
  'use strict';

  const slides     = document.querySelectorAll('.slide');
  const totalEl    = document.getElementById('totalSlides');
  const currentEl  = document.getElementById('currentSlide');
  const progressEl = document.getElementById('progressBar');
  const menuList   = document.getElementById('menuList');
  const navTitle   = document.getElementById('navTitle');

  let current = 0;
  const total = slides.length;

  // ---------- Initialise ----------

  function init() {
    totalEl.textContent = total;

    slides.forEach(function (slide, idx) {
      // Build menu list
      const li    = document.createElement('li');
      const numEl = document.createElement('span');
      numEl.className    = 'menu-num';
      numEl.textContent  = idx + 1;
      li.appendChild(numEl);
      li.appendChild(document.createTextNode(slide.dataset.title || 'Slide ' + (idx + 1)));
      li.addEventListener('click', function () { goToSlide(idx + 1); });
      menuList.appendChild(li);
    });

    renderSlide();
  }

  // ---------- Render ----------

  function renderSlide() {
    slides.forEach(function (s, i) {
      s.classList.toggle('active', i === current);
    });

    // Nav title
    const title = slides[current].dataset.title;
    navTitle.textContent = title || 'ARDS Inflammatory Phenotypes';

    // Counter
    currentEl.textContent = current + 1;

    // Progress bar
    const pct = total > 1 ? (current / (total - 1)) * 100 : 100;
    progressEl.style.width = pct + '%';

    // Menu highlight
    const items = menuList.querySelectorAll('li');
    items.forEach(function (li, i) { li.classList.toggle('active', i === current); });

    // Ensure active slide scrolls to top
    slides[current].scrollTop = 0;
  }

  // ---------- Navigation ----------

  function changeSlide(dir) {
    const next = current + dir;
    if (next < 0 || next >= total) return;
    current = next;
    renderSlide();
  }

  function goToSlide(num) {
    const idx = num - 1;
    if (idx < 0 || idx >= total) return;
    current = idx;
    renderSlide();
    closeMenu();
  }

  // Expose globally for inline onclick attributes
  window.changeSlide = changeSlide;
  window.goToSlide   = goToSlide;

  // ---------- Keyboard ----------

  document.addEventListener('keydown', function (e) {
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
      case ' ':
        e.preventDefault();
        changeSlide(1);
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        e.preventDefault();
        changeSlide(-1);
        break;
      case 'Home':
        e.preventDefault();
        goToSlide(1);
        break;
      case 'End':
        e.preventDefault();
        goToSlide(total);
        break;
    }
  });

  // ---------- Touch / Swipe ----------

  let touchStartX = 0;
  let touchStartY = 0;

  document.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
  }, { passive: true });

  document.addEventListener('touchend', function (e) {
    const dx = e.changedTouches[0].screenX - touchStartX;
    const dy = e.changedTouches[0].screenY - touchStartY;
    // Only trigger if predominantly horizontal swipe and minimum distance
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
      changeSlide(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  // ---------- Slide menu toggle ----------

  function openMenu() {
    document.body.classList.add('menu-open');
  }

  function closeMenu() {
    document.body.classList.remove('menu-open');
  }

  function toggleMenu() {
    if (document.body.classList.contains('menu-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  window.toggleMenu = toggleMenu;

  // ---------- Boot ----------

  init();
}());
