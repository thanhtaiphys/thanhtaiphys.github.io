/* ==========================================================================
   Subtle Academic Motion: KPI Counters & Hero 3D Theme Sync
   Pure Vanilla JS · Zero Dependencies · Respects prefers-reduced-motion
   ========================================================================== */
(function () {
  'use strict';

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initCounters() {
    const els = Array.from(document.querySelectorAll('.metric-value[data-count]'));
    if (!els.length || reducedMotion) return;

    const runCount = (el) => {
      if (el.dataset.counted) return;
      el.dataset.counted = '1';
      const target = parseInt(el.dataset.count, 10);
      if (isNaN(target)) return;
      const startVal = target > 1000 ? target - 25 : 0;
      const duration = 850;
      const startTime = performance.now();

      function tick(now) {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = Math.round(startVal + (target - startVal) * eased);
        el.textContent = String(current);
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              runCount(entry.target);
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.35 }
      );
      els.forEach((el) => io.observe(el));
    } else {
      els.forEach(runCount);
    }
  }

  function initHero3DThemeSync() {
    const iframe = document.getElementById('hero-3d-iframe');
    if (!iframe) return;
    const sync = () => {
      const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      try {
        if (iframe.contentWindow) {
          iframe.contentWindow.postMessage({ type: 'set-theme', theme }, '*');
        }
      } catch (e) {}
    };
    iframe.addEventListener('load', sync);
    const obs = new MutationObserver(sync);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHero3DThemeSync();
    initCounters();
  });
})();
