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
          phantom: 'rgba(148,163,184,0.28)',
          phantomFill: 'rgba(148,163,184,0.05)',
          iso50: 'rgba(125,211,252,0.22)',
          iso80: 'rgba(125,211,252,0.40)',
          iso95: 'rgba(229,190,118,0.65)',
          tumorFill: 'rgba(229,190,118,0.38)',
          tumorStroke: '#e5be76',
          oarFill: 'rgba(56,189,248,0.16)',
          oarStroke: '#7dd3fc',
          beamStart: 'rgba(125,211,252,0.34)',
          beamMid: 'rgba(125,211,252,0.16)',
          beamEnd: 'rgba(125,211,252,0.02)',
          gantry: '#7dd3fc',
          gold: '#e5be76',
          photon: 'rgba(125,211,252,0.92)',
          scatter: 'rgba(229,190,118,0.75)',
          label: '#94a3b8',
        }
      : {
          ring: 'rgba(27,54,93,0.16)',
          tick: 'rgba(82,96,113,0.42)',
          phantom: 'rgba(27,54,93,0.24)',
          phantomFill: 'rgba(27,54,93,0.025)',
          iso50: 'rgba(27,54,93,0.16)',
          iso80: 'rgba(27,54,93,0.32)',
          iso95: 'rgba(154,107,47,0.58)',
          tumorFill: 'rgba(180,83,9,0.24)',
          tumorStroke: '#9a6b2f',
          oarFill: 'rgba(29,78,137,0.12)',
          oarStroke: '#1b365d',
          beamStart: 'rgba(27,54,93,0.26)',
          beamMid: 'rgba(27,54,93,0.12)',
          beamEnd: 'rgba(27,54,93,0.015)',
          gantry: '#1b365d',
          gold: '#9a6b2f',
          photon: 'rgba(27,54,93,0.85)',
          scatter: 'rgba(154,107,47,0.78)',
          label: '#526071',
        };
  }

  /* ------------------------------------------------------------------------
     1. Hero Ambient VMAT Gantry: Inward 6 MV Photon Beam, Conformal Tumor
        Dose Distribution, Adjacent OAR Sparing & Forward Compton Scatter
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

    // Tumor (PTV) at isocenter; two adjacent OARs (e.g., posterior cord & lateral OAR)
    const tx = cx;
    const ty = cy - 4;
    const oars = [
      { x: cx, y: cy + 16, rx: 6.5, ry: 5.5, tag: 'OAR' },      // posterior critical OAR (e.g., spinal cord / rectum)
      { x: cx - 20, y: cy - 3, rx: 7.5, ry: 9.5, tag: '' },     // lateral OAR (e.g., parotid / heart)
      { x: cx + 20, y: cy - 3, rx: 7.5, ry: 9.5, tag: '' },     // contralateral OAR
    ];

    // Primary 6 MV photon packets streaming INWARD from gantry head -> phantom -> exit
    const photons = [];
    for (let i = 0; i < 14; i++) {
      photons.push({
        u: (i / 14),                      // 0 = gantry head, 1 = exit side
        lat: ((i % 5) - 2) * 0.36,        // lateral offset inside collimated fan
        speed: 0.011 + (i % 3) * 0.0022,
        scatterAt: 0.38 + (i % 4) * 0.09, // interaction depth inside phantom
        scatterSign: i % 2 === 0 ? 1 : -1,
        scatterAng: 0.35 + (i % 3) * 0.22 // forward-peaked Compton angle (rad)
      });
    }

    let theta = -Math.PI / 3; // Gantry angle (rad)

    function drawFrame() {
      const c = getThemeColors();
      ctx.clearRect(0, 0, size, size);

      // 1. Calibrated VMAT gantry ring & degree ticks
      ctx.beginPath();
      ctx.arc(cx, cy, gantryR, 0, Math.PI * 2);
      ctx.strokeStyle = c.ring;
      ctx.lineWidth = 1.25;
      ctx.stroke();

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

      // 2. Axial patient phantom contour
      ctx.beginPath();
      ctx.ellipse(cx, cy, 48, 35, 0, 0, Math.PI * 2);
      ctx.fillStyle = c.phantomFill;
      ctx.fill();
      ctx.strokeStyle = c.phantom;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // 3. Rotating Linac Gantry beam geometry (from gantry head INWARD through tumor)
      const gx = cx + Math.cos(theta) * gantryR;
      const gy = cy + Math.sin(theta) * gantryR;
      const dx = tx - gx;
      const dy = ty - gy;
      const distGT = Math.hypot(dx, dy);
      const ux = dx / distGT; // unit vector pointing INWARD from gantry -> tumor
      const uy = dy / distGT;
      const px = -uy;         // perpendicular to beam axis
      const py = ux;

      // Dynamic MLC modulation: slightly narrow beam when aligned near posterior OAR
      const oarAlignment = Math.abs(Math.sin(theta - Math.PI / 2));
      const halfExitW = 14 + 4.5 * oarAlignment;
      const exitX = tx + ux * 60;
      const exitY = ty + uy * 60;

      // Collimated 6 MV photon beam fan (strongest at entrance/tumor, attenuated at exit)
      const grad = ctx.createLinearGradient(gx, gy, exitX, exitY);
      grad.addColorStop(0, c.beamStart);
      grad.addColorStop(0.58, c.beamMid);
      grad.addColorStop(1, c.beamEnd);

      ctx.beginPath();
      ctx.moveTo(gx + px * 3.5, gy + py * 3.5);
      ctx.lineTo(gx - px * 3.5, gy - py * 3.5);
      ctx.lineTo(exitX - px * halfExitW, exitY - py * halfExitW);
      ctx.lineTo(exitX + px * halfExitW, exitY + py * halfExitW);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // 4. Conformal VMAT Dose Distribution (tightly sculpting around tumor, sparing posterior OAR)
      const doseGrad = ctx.createRadialGradient(tx, ty, 2, tx, ty, 24);
      doseGrad.addColorStop(0, c.tumorFill);
      doseGrad.addColorStop(0.55, c.iso50);
      doseGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.beginPath();
      ctx.arc(tx, ty, 24, 0, Math.PI * 2);
      ctx.fillStyle = doseGrad;
      ctx.fill();

      // 50% and 80% conformal isodose contours (slightly concave near posterior OAR)
      ctx.beginPath();
      ctx.ellipse(tx, ty - 1, 18, 13.5, 0, 0, Math.PI * 2);
      ctx.strokeStyle = c.iso50;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 2.5]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.ellipse(tx, ty - 0.5, 12.5, 9.5, 0, 0, Math.PI * 2);
      ctx.strokeStyle = c.iso80;
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // 5. Adjacent Healthy Organs at Risk (OARs) — clearly spared beside the tumor
      oars.forEach((oar) => {
        ctx.beginPath();
        ctx.ellipse(oar.x, oar.y, oar.rx, oar.ry, 0, 0, Math.PI * 2);
        ctx.fillStyle = c.oarFill;
        ctx.fill();
        ctx.strokeStyle = c.oarStroke;
        ctx.lineWidth = 1.15;
        ctx.stroke();
      });

      // 6. Central Tumor (PTV) + 95% prescription isodose wrap
      ctx.beginPath();
      ctx.ellipse(tx, ty, 8.2, 6.8, -0.15, 0, Math.PI * 2);
      ctx.fillStyle = c.tumorFill;
      ctx.fill();
      ctx.strokeStyle = c.tumorStroke;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Minimalist micro-labels inside phantom (PTV & OAR)
      ctx.font = '700 7.2px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = c.tumorStroke;
      ctx.fillText('PTV', tx, ty + 2.5);
      ctx.fillStyle = c.oarStroke;
      ctx.fillText('OAR', cx, cy + 18.5);

      // 7. Primary 6 MV photons traveling INWARD from gantry + forward Compton scatter in tissue
      const beamLen = distGT + 56;
      photons.forEach((pt) => {
        if (!reducedMotion) {
          pt.u += pt.speed;
          if (pt.u > 1) pt.u -= 1;
        }
        const dNow = pt.u * beamLen;
        const spread = (3.5 + (halfExitW - 3.5) * pt.u) * pt.lat;
        const x0 = gx + ux * dNow + px * spread;
        const y0 = gy + uy * dNow + py * spread;
        const x1 = x0 + ux * 6.5;
        const y1 = y0 + uy * 6.5;

        // Primary photon ray (fades slightly past tumor due to attenuation)
        const atten = pt.u < 0.65 ? 0.85 : Math.max(0.12, (1 - pt.u) * 2.1);
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.strokeStyle = c.photon;
        ctx.globalAlpha = atten;
        ctx.lineWidth = 1.25;
        ctx.stroke();

        // Forward-peaked Compton scatter branching off once photon enters tissue (u > scatterAt)
        if (pt.u > pt.scatterAt && pt.u < pt.scatterAt + 0.30) {
          const sProg = (pt.u - pt.scatterAt) / 0.30;
          const dInt = pt.scatterAt * beamLen;
          const sSpread = (3.5 + (halfExitW - 3.5) * pt.scatterAt) * pt.lat;
          const ix = gx + ux * dInt + px * sSpread;
          const iy = gy + uy * dInt + py * sSpread;
          const baseAng = Math.atan2(uy, ux) + pt.scatterSign * pt.scatterAng;
          const sx = ix + Math.cos(baseAng) * (sProg * 16);
          const sy = iy + Math.sin(baseAng) * (sProg * 16);

          ctx.beginPath();
          ctx.moveTo(ix + Math.cos(baseAng) * (sProg * 7), iy + Math.sin(baseAng) * (sProg * 7));
          ctx.lineTo(sx, sy);
          ctx.strokeStyle = c.scatter;
          ctx.globalAlpha = (1 - sProg) * 0.85;
          ctx.lineWidth = 1.05;
          ctx.stroke();
        }
      });
      ctx.globalAlpha = 1;

      // 8. Rotating Linac Gantry Head + MLC jaws on outer ring
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(theta + Math.PI / 2);
      ctx.fillStyle = c.gantry;
      ctx.beginPath();
      ctx.roundRect(-10, -6, 20, 12, 3);
      ctx.fill();
      // MLC aperture leaves on inner face
      ctx.fillStyle = c.gold;
      ctx.fillRect(-7, 4, 4.5, 2.6);
      ctx.fillRect(2.5, 4, 4.5, 2.6);
      ctx.restore();

      // Subtle gantry angle readout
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
