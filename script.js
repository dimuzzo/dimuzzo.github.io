(() => {
  'use strict';

  const THEME_KEY = 'ad_theme';
  const ENTER_KEY = 'ad_circle_enter';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Apply saved theme immediately before first paint
  const savedTheme = localStorage.getItem(THEME_KEY);
  const initialTheme = savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : 'light';
  document.documentElement.setAttribute('data-theme', initialTheme);

  // Prepare incoming circle-open transition if arriving from internal navigation
  if (!prefersReducedMotion && sessionStorage.getItem(ENTER_KEY) === '1') {
    sessionStorage.removeItem(ENTER_KEY);
    document.documentElement.classList.add('is-entering');
  }

  // Reveal page with outward circle animation once DOM is ready
  function revealPage() {
    if (document.documentElement.classList.contains('is-entering')) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.documentElement.classList.remove('is-entering');
        });
      });
    }
  }

  // Handle browser Back/Forward cache restoration
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      document.documentElement.classList.remove('is-entering');
      const viewport = document.querySelector('.page-viewport');
      const ring = document.querySelector('.circle-ring');
      if (viewport) viewport.classList.remove('is-closing');
      if (ring) ring.classList.remove('is-closing');
    }
  });

  // Light / Night Mode Switcher
  function initThemeToggle() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;

    const updateButtonUI = (theme) => {
      const isDark = theme === 'dark';
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to night mode');
      const icon = btn.querySelector('i');
      const label = btn.querySelector('.theme-label');
      if (icon) {
        icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
      }
      if (label) {
        label.textContent = isDark ? 'Light' : 'Night';
      }
    };

    updateButtonUI(document.documentElement.getAttribute('data-theme') || 'light');

    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem(THEME_KEY, next);
      updateButtonUI(next);
    });
  }

  // Mobile Side Drawer Navigation
  function initMobileDrawer() {
    const openBtn = document.getElementById('nav-drawer-toggle');
    const closeBtn = document.getElementById('nav-drawer-close');
    const drawer = document.getElementById('nav-drawer');
    const backdrop = document.getElementById('nav-backdrop');
    if (!openBtn || !drawer || !backdrop) return;

    const openDrawer = () => {
      drawer.classList.add('open');
      backdrop.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    };

    const closeDrawer = () => {
      drawer.classList.remove('open');
      backdrop.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    openBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        closeDrawer();
        openBtn.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && drawer.classList.contains('open')) {
        closeDrawer();
      }
    });
  }

  // Circle Wipe Page Transition on Navbar Links
  function initCircleTransitions() {
    const viewport = document.querySelector('.page-viewport');
    const ring = document.querySelector('.circle-ring');
    const navAnchors = document.querySelectorAll('.nav-links a, .drawer-links a, .nav-brand');

    navAnchors.forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        if (
          e.defaultPrevented ||
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey ||
          anchor.target === '_blank'
        ) {
          return;
        }

        const targetUrl = new URL(anchor.href, window.location.href);
        if (targetUrl.origin !== window.location.origin) return;

        // Close mobile drawer if open
        const drawer = document.getElementById('nav-drawer');
        const backdrop = document.getElementById('nav-backdrop');
        if (drawer && drawer.classList.contains('open')) {
          drawer.classList.remove('open');
          if (backdrop) backdrop.classList.remove('open');
          document.body.style.overflow = '';
        }

        // If already on the target page, smoothly scroll to top
        if (targetUrl.pathname === window.location.pathname) {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        if (prefersReducedMotion || !viewport) return;

        e.preventDefault();
        sessionStorage.setItem(ENTER_KEY, '1');
        viewport.classList.add('is-closing');
        if (ring) ring.classList.add('is-closing');

        window.setTimeout(() => {
          window.location.href = targetUrl.href;
        }, 600);
      });
    });
  }

  // Lightweight Domain-Warped Fluid Background Engine (Light & Night Modes)
  function initFluidBackground() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    // Low-res offscreen buffer upscaled smoothly for silk-like fluid motion at minimal CPU cost
    const simW = 144;
    const simH = 84;
    const offscreen = document.createElement('canvas');
    offscreen.width = simW;
    offscreen.height = simH;
    const offCtx = offscreen.getContext('2d', { alpha: false });
    const imgData = offCtx.createImageData(simW, simH);
    const data = imgData.data;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    let time = 0;
    let lastFrame = 0;

    function renderFluid(now) {
      if (!prefersReducedMotion) {
        requestAnimationFrame(renderFluid);
      }

      // Cap simulation update to ~36fps for ultra-lightweight performance
      if (now - lastFrame < 26 && lastFrame !== 0) return;
      lastFrame = now;
      time += 0.014;

      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

      // Subtle monochrome fluid tonal range: pure white (#ffffff) vs deep black (#09090b)
      const baseR = isDark ? 9 : 255;
      const baseG = isDark ? 9 : 255;
      const baseB = isDark ? 11 : 255;
      const delta = isDark ? 17 : -16;

      let ptr = 0;
      for (let y = 0; y < simH; y++) {
        const v = y / simH;
        for (let x = 0; x < simW; x++) {
          const u = x / simW;

          // Domain warping for organic liquid currents
          const warpX = Math.sin(u * 2.6 + time * 0.65) + Math.cos(v * 2.2 - time * 0.45);
          const warpY = Math.cos(u * 2.1 - time * 0.55) + Math.sin(v * 2.7 + time * 0.50);
          const flow =
            Math.sin(u * 3.1 + warpX * 1.15 + time * 0.35) *
            Math.cos(v * 2.9 + warpY * 1.15 - time * 0.30);

          // Normalize flow from [-1, 1] to smooth [0, 1] curve
          const norm = (flow + 1) * 0.5;
          const smooth = norm * norm * (3 - 2 * norm);

          data[ptr] = baseR + delta * smooth;
          data[ptr + 1] = baseG + delta * smooth;
          data[ptr + 2] = baseB + delta * smooth;
          data[ptr + 3] = 255;
          ptr += 4;
        }
      }

      offCtx.putImageData(imgData, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(offscreen, 0, 0, width, height);
    }

    requestAnimationFrame(renderFluid);
  }

  // Copy Email Utility on Contact Page
  function initCopyEmail() {
    const btn = document.getElementById('copy-email-btn');
    const status = document.getElementById('copy-status');
    if (!btn || !status) return;

    btn.addEventListener('click', async () => {
      const email = btn.dataset.email || 'ale03dex5@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        status.textContent = 'Copied to clipboard';
      } catch (_) {
        status.textContent = email;
      }
      window.setTimeout(() => {
        status.textContent = '';
      }, 2800);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    revealPage();
    initThemeToggle();
    initMobileDrawer();
    initCircleTransitions();
    initFluidBackground();
    initCopyEmail();
  });
})();