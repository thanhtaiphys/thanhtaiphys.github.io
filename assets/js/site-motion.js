/* ==========================================================================
   Subtle Academic Motion & Hero Medical Physics Ambient Canvas
   Pure Vanilla JS · Zero Dependencies · Respects prefers-reduced-motion
   ========================================================================== */
(function () {
  'use strict';

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function getThemeColors() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    return dark
      ? {
          ring: 'rgba(125,211,252,0.22)',
          tick: 'rgba(148,163,184,0.45)',
          phantom: 'rgba(148,163,184,0.26)',
          isoOuter: 'rgba(125,211,252,0.20)',
          isoMid: 'rgba(125,211,252,0.36)',
          isoCore: 'rgba(229,190,118,0.55)',
          beamStart: 'rgba(125,211,252,0.30)',
          beamEnd: 'rgba(125,211,252,0.03)',
          gantry: '#7dd3fc',
          gold: '#e5be76',
          particle: 'rgba(229,190,118,0.72)',
          label: '#94a3b8',
        }
      : {
          ring: 'rgba(27,54,93,0.16)',
          tick: 'rgba(82,96,113,0.42)',
          phantom: 'rgba(27,54,93,0.22)',
          isoOuter: 'rgba(27,54,93,0.12)',
          isoMid: 'rgba(27,54,93,0.24)',
          isoCore: 'rgba(154,107,47,0.38)',
          beamStart: 'rgba(27,54,93,0.22)',
          beamEnd: 'rgba(27,54,93,0.02)',
          gantry: '#1b365d',
          gold: '#9a6b2f',
          particle: 'rgba(154,107,47,0.68)',
          label: '#526071',
        };
  }

  /* ------------------------------------------------------------------------
     1. Hero Ambient VMAT / Halcyon Gantry & Monte Carlo Photon Transport
     ------------------------------------------------------------------------ */
  function initHeroPhysicsCanvas() {
    const canvas = document.getElementById('hero-physics-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const size = 230;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = size + 'px';
    canvas.style.height = size + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = size / 2;
    const cy = size / 2;
    const gantryR = 86;

    // Seed deterministic Monte Carlo photon scatter tracks
    const particles = [];
    for (let i = 0; i < 16; i++) {
      particles.push({
        angle: (i / 16) * Math.PI * 2 + (i % 3) * 0.22,
        r: (i * 11) % 62,
        speed: 0.28 + (i % 5) * 0.08,
        len: 5 + (i % 4) * 2.5,
      });
    }

    let theta = -Math.PI / 3; // Gantry angle in radians

    function drawFrame() {
      const c = getThemeColors();
      ctx.clearRect(0, 0, size, size);

      // Outer calibrated gantry ring
      ctx.beginPath();
      ctx.arc(cx, cy, gantryR, 0, Math.PI * 2);
      ctx.strokeStyle = c.ring;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Dashed inner collimator track
      ctx.beginPath();
      ctx.setLineDash([3, 4]);
      ctx.arc(cx, cy, gantryR - 14, 0, Math.PI * 2);
      ctx.strokeStyle = c.ring;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);

      // Degree ticks (every 30 deg)
      for (let deg = 0; deg < 360; deg += 30) {
        const rad = (deg * Math.PI) / 180;
        const major = deg % 90 === 0;
        const r1 = gantryR + (major ? 2 : 3);
        const r2 = gantryR + (major ? 8 : 6);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(rad) * r1, cy + Math.sin(rad) * r1);
        ctx.lineTo(cx + Math.cos(rad) * r2, cy + Math.sin(rad) * r2);
        ctx.strokeStyle = c.tick;
        ctx.lineWidth = major ? 1.3 : 0.9;
        ctx.stroke();
      }

      // Axial body phantom contour (subtle ellipse)
      ctx.beginPath();
      ctx.ellipse(cx, cy, 48, 34, 0, 0, Math.PI * 2);
      ctx.strokeStyle = c.phantom;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Concentric isodose rings around central PTV
      const isoPulse = reducedMotion ? 0 : Math.sin(theta * 2) * 1.1;
      [
        { rx: 28 + isoPulse * 0.5, ry: 22 + isoPulse * 0.4, col: c.isoOuter },
        { rx: 18 + isoPulse * 0.3, ry: 15 + isoPulse * 0.3, col: c.isoMid },
      ].forEach((iso) => {
        ctx.beginPath();
        ctx.ellipse(cx, cy, iso.rx, iso.ry, 0.2, 0, Math.PI * 2);
        ctx.strokeStyle = iso.col;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      });

      // Collimated 6 MV photon beam fan from gantry head through isocenter
      const gx = cx + Math.cos(theta) * gantryR;
      const gy = cy + Math.sin(theta) * gantryR;
      const oppX = cx - Math.cos(theta) * (gantryR - 18);
      const oppY = cy - Math.sin(theta) * (gantryR - 18);
      const perpX = -Math.sin(theta);
      const perpY = Math.cos(theta);

      const grad = ctx.createLinearGradient(gx, gy, oppX, oppY);
      grad.addColorStop(0, c.beamStart);
      grad.addColorStop(0.55, c.beamStart);
      grad.addColorStop(1, c.beamEnd);

      ctx.beginPath();
      ctx.moveTo(gx + perpX * 4, gy + perpY * 4);
      ctx.lineTo(gx - perpX * 4, gy - perpY * 4);
      ctx.lineTo(oppX - perpX * 19, oppY - perpY * 19);
      ctx.lineTo(oppX + perpX * 19, oppY + perpY * 19);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Beam central axis (dashed)
      ctx.beginPath();
      ctx.setLineDash([3, 3]);
      ctx.moveTo(gx, gy);
      ctx.lineTo(oppX, oppY);
      ctx.strokeStyle = c.gantry;
      ctx.globalAlpha = 0.4;
      ctx.lineWidth = 0.9;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;

      // Monte Carlo photon/electron scatter tracks
      particles.forEach((pt) => {
        if (!reducedMotion) {
          pt.r += pt.speed;
          if (pt.r > 66) {
            pt.r = 4;
            pt.angle = theta + Math.PI + (Math.random() - 0.5) * 2.4;
          }
        }
        const x1 = cx + Math.cos(pt.angle) * pt.r;
        const y1 = cy + Math.sin(pt.angle) * pt.r;
        const x2 = cx + Math.cos(pt.angle) * (pt.r + pt.len);
        const y2 = cy + Math.sin(pt.angle) * (pt.r + pt.len);
        const alpha = Math.max(0, 1 - pt.r / 68);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = c.particle;
        ctx.globalAlpha = alpha * 0.85;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      });
      ctx.globalAlpha = 1;

      // Central PTV / Isocenter target
      ctx.beginPath();
      ctx.arc(cx, cy, 7.5, 0, Math.PI * 2);
      ctx.fillStyle = c.isoCore;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy, 2.4, 0, Math.PI * 2);
      ctx.fillStyle = c.gold;
      ctx.fill();

      // Rotating Linac Gantry Head
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(theta + Math.PI / 2);
      ctx.fillStyle = c.gantry;
      ctx.beginPath();
      ctx.roundRect(-9, -5.5, 18, 11, 3);
      ctx.fill();
      ctx.fillStyle = c.gold;
      ctx.fillRect(-4, 3.5, 8, 2.5);
      ctx.restore();

      // Subtle angle readout in bottom-right corner
      const degDisplay = Math.round(((theta * 180) / Math.PI + 450) % 360);
      ctx.fillStyle = c.label;
      ctx.font = '600 9px Inter, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('G ' + String(degDisplay).padStart(3, '0') + '°', size - 6, size - 6);

      if (!reducedMotion) {
        theta += 0.0085;
        requestAnimationFrame(drawFrame);
      }
    }

    const obs = new MutationObserver(function () {
      if (reducedMotion) drawFrame();
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    drawFrame();
  }

  /* ------------------------------------------------------------------------
     2. Animated Academic KPI Counters (tabular-nums, ease-out cubic)
     ------------------------------------------------------------------------ */
  function initCounters() {
    const els = Array.from(document.querySelectorAll('.metric-value[data-count]'));
    if (!els.length || reducedMotion) return;

    const runCount = (el) => {
      if (el.dataset.counted) return;
      el.dataset.counted = '1';
      const target = parseInt(el.dataset.count, 10);
      if (isNaN(target)) return;
      const startVal = target > 1000 ? target - 25 : 0;
      const duration = 900;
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

  document.addEventListener('DOMContentLoaded', function () {
    initHeroPhysicsCanvas();
    initCounters();
  });
})();
