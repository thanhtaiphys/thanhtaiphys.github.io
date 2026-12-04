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

    // Offscreen cumulative VMAT dose-painting canvas (accumulates as gantry sweeps 0 -> 360 deg)
    const doseCanvas = document.createElement('canvas');
    doseCanvas.width = size;
    doseCanvas.height = size;
    const dctx = doseCanvas.getContext('2d');

    // Tumor (PTV) at isocenter; three adjacent OARs (posterior cord/rectum + two lateral OARs)
    const tx = cx;
    const ty = cy - 4;
    const oars = [
      { x: cx, y: cy + 16, rx: 6.5, ry: 5.5 },
      { x: cx - 20, y: cy - 3, rx: 7.5, ry: 9.5 },
      { x: cx + 20, y: cy - 3, rx: 7.5, ry: 9.5 },
    ];

    // Primary 6 MV photon packets streaming INWARD from gantry head -> phantom
    const photons = [];
    for (let i = 0; i < 12; i++) {
      photons.push({
        u: i / 12,
        lat: ((i % 5) - 2) * 0.34,
        speed: 0.012 + (i % 3) * 0.0025,
      });
    }

    // Multi-segment stochastic zig-zag Compton / secondary electron scattering tracks
    const scatters = [];
    function spawnScatter(ix, iy, beamAng) {
      const pts = [{ x: ix, y: iy }];
      let ang = beamAng + (Math.random() < 0.5 ? 1 : -1) * (0.35 + Math.random() * 0.55);
      let x = ix;
      let y = iy;
      const segs = 4 + Math.floor(Math.random() * 3); // 4–6 zig-zag steps
      for (let s = 0; s < segs; s++) {
        const stepLen = 3.2 + Math.random() * 3.8;
        x += Math.cos(ang) * stepLen;
        y += Math.sin(ang) * stepLen;
        pts.push({ x, y });
        // Stochastic multiple-scattering deflection at each vertex
        ang += (Math.random() - 0.5) * 1.45;
      }
      scatters.push({ pts, age: 0, maxAge: 28 + Math.floor(Math.random() * 18) });
      if (scatters.length > 26) scatters.shift();
    }

    const startTheta = -Math.PI / 2; // Start at Gantry 0 deg (top)
    let theta = startTheta;
    let arcRad = 0;       // Accumulated gantry rotation (0 .. 2*PI)
    let holdFrames = 0;   // Brief hold at 100% Rx before starting next arc
    let frameCount = 0;
    let lastDark = document.documentElement.getAttribute('data-theme') === 'dark';

    function clearDose() {
      dctx.clearRect(0, 0, size, size);
      arcRad = 0;
      holdFrames = 0;
    }

    function depositBeamletDose(gx, gy, ux, uy, px, py, halfExitW, isDark) {
      dctx.save();
      // Clip dose deposition strictly inside the patient body phantom
      dctx.beginPath();
      dctx.ellipse(cx, cy, 48, 35, 0, 0, Math.PI * 2);
      dctx.clip();

      // 1. Subtle low-dose entrance/exit bath along current beamlet
      const exitX = tx + ux * 58;
      const exitY = ty + uy * 58;
      const bathGrad = dctx.createLinearGradient(gx, gy, exitX, exitY);
      bathGrad.addColorStop(0, isDark ? 'rgba(125,211,252,0.022)' : 'rgba(27,54,93,0.018)');
      bathGrad.addColorStop(0.55, isDark ? 'rgba(125,211,252,0.014)' : 'rgba(27,54,93,0.012)');
      bathGrad.addColorStop(1, 'rgba(0,0,0,0)');

      dctx.beginPath();
      dctx.moveTo(gx + px * 3.5, gy + py * 3.5);
      dctx.lineTo(gx - px * 3.5, gy - py * 3.5);
      dctx.lineTo(exitX - px * halfExitW, exitY - py * halfExitW);
      dctx.lineTo(exitX + px * halfExitW, exitY + py * halfExitW);
      dctx.closePath();
      dctx.fillStyle = bathGrad;
      dctx.fill();

      // 2. High-dose conformal intersection buildup tightly sculpted on the PTV tumor
      const ptvGrad = dctx.createRadialGradient(tx, ty, 1, tx, ty, 14);
      ptvGrad.addColorStop(0, isDark ? 'rgba(229,190,118,0.032)' : 'rgba(180,83,9,0.028)');
      ptvGrad.addColorStop(0.65, isDark ? 'rgba(229,190,118,0.012)' : 'rgba(180,83,9,0.010)');
      ptvGrad.addColorStop(1, 'rgba(0,0,0,0)');
      dctx.beginPath();
      dctx.ellipse(tx, ty, 14, 11.5, -0.15, 0, Math.PI * 2);
      dctx.fillStyle = ptvGrad;
      dctx.fill();

      // 3. MLC OAR sparing: gently carve out dose over adjacent critical OARs
      dctx.globalCompositeOperation = 'destination-out';
      oars.forEach((oar) => {
        dctx.beginPath();
        dctx.ellipse(oar.x, oar.y, oar.rx - 0.5, oar.ry - 0.5, 0, 0, Math.PI * 2);
        dctx.fillStyle = 'rgba(0,0,0,0.22)';
        dctx.fill();
      });
      dctx.restore();
    }

    function drawFrame() {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark !== lastDark) {
        lastDark = isDark;
        clearDose();
      }
      const c = getThemeColors();
      ctx.clearRect(0, 0, size, size);

      // 1. Calibrated VMAT gantry ring & degree ticks
      ctx.beginPath();
      ctx.arc(cx, cy, gantryR, 0, Math.PI * 2);
      ctx.strokeStyle = c.ring;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Progress arc along gantry ring showing swept VMAT angle
      const arcFrac = reducedMotion ? 1 : Math.min(1, arcRad / (Math.PI * 2));
      ctx.beginPath();
      ctx.arc(cx, cy, gantryR, startTheta, startTheta + arcFrac * Math.PI * 2);
      ctx.strokeStyle = c.gold;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.globalAlpha = 1;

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
      const ux = dx / distGT;
      const uy = dy / distGT;
      const px = -uy;
      const py = ux;

      // Dynamic MLC modulation: narrow beam when passing near posterior OAR
      const oarAlignment = Math.abs(Math.sin(theta - Math.PI / 2));
      const halfExitW = 13.5 + 4.5 * oarAlignment;
      const exitX = tx + ux * 58;
      const exitY = ty + uy * 58;

      // Deposit cumulative dose on offscreen canvas as gantry sweeps
      if (!reducedMotion && holdFrames === 0) {
        depositBeamletDose(gx, gy, ux, uy, px, py, halfExitW, isDark);
      }

      // Draw accumulated conformal dose wash inside patient phantom!
      if (reducedMotion) {
        const doseGrad = ctx.createRadialGradient(tx, ty, 2, tx, ty, 22);
        doseGrad.addColorStop(0, c.tumorFill);
        doseGrad.addColorStop(0.6, c.iso50);
        doseGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.beginPath();
        ctx.arc(tx, ty, 22, 0, Math.PI * 2);
        ctx.fillStyle = doseGrad;
        ctx.fill();
      } else {
        ctx.drawImage(doseCanvas, 0, 0);
      }

      // Collimated 6 MV photon beam fan (active while delivering arc)
      if (holdFrames === 0 || reducedMotion) {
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
      }

      // 4. Progressive Isodose Contours growing crisper as Rx approaches 100%
      if (arcFrac > 0.15) {
        const isoAlpha = Math.min(1, (arcFrac - 0.15) / 0.75);
        ctx.save();
        ctx.globalAlpha = isoAlpha;
        ctx.beginPath();
        ctx.ellipse(tx, ty - 1, 17.5, 13, 0, 0, Math.PI * 2);
        ctx.strokeStyle = c.iso50;
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 2.5]);
        ctx.stroke();
        ctx.setLineDash([]);

        if (arcFrac > 0.40) {
          ctx.beginPath();
          ctx.ellipse(tx, ty - 0.5, 12.2, 9.2, 0, 0, Math.PI * 2);
          ctx.strokeStyle = c.iso80;
          ctx.lineWidth = 1.15;
          ctx.stroke();
        }
        ctx.restore();
      }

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

      // 6. Central Tumor (PTV) contour + intensifying prescription fill
      ctx.beginPath();
      ctx.ellipse(tx, ty, 8.2, 6.8, -0.15, 0, Math.PI * 2);
      ctx.fillStyle = c.tumorFill;
      ctx.globalAlpha = 0.25 + 0.75 * arcFrac;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = c.tumorStroke;
      ctx.lineWidth = 1.45;
      ctx.stroke();

      // Minimalist micro-labels inside phantom
      ctx.font = '700 7.2px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = c.tumorStroke;
      ctx.fillText('PTV', tx, ty + 2.5);
      ctx.fillStyle = c.oarStroke;
      ctx.fillText('OAR', cx, cy + 18.5);

      // 7. Primary 6 MV photons traveling INWARD + Stochastic Zig-Zag Compton Scattering
      if (holdFrames === 0) {
        const beamLen = distGT + 54;
        const beamAng = Math.atan2(uy, ux);
        photons.forEach((pt) => {
          if (!reducedMotion) {
            pt.u += pt.speed;
            if (pt.u > 1) pt.u -= 1;
          }
          const dNow = pt.u * beamLen;
          const spread = (3.5 + (halfExitW - 3.5) * pt.u) * pt.lat;
          const x0 = gx + ux * dNow + px * spread;
          const y0 = gy + uy * dNow + py * spread;
          const x1 = x0 + ux * 6;
          const y1 = y0 + uy * 6;

          const atten = pt.u < 0.65 ? 0.85 : Math.max(0.10, (1 - pt.u) * 2.0);
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(x1, y1);
          ctx.strokeStyle = c.photon;
          ctx.globalAlpha = atten;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        });

        // Spawn stochastic zig-zag Compton / secondary electron tracks inside the phantom
        if (!reducedMotion && frameCount % 4 === 0) {
          const uInt = 0.42 + Math.random() * 0.26; // inside body tissue / tumor region
          const dInt = uInt * beamLen;
          const latInt = (Math.random() - 0.5) * 1.4 * (3.5 + (halfExitW - 3.5) * uInt);
          const ix = gx + ux * dInt + px * latInt;
          const iy = gy + uy * dInt + py * latInt;
          // Verify interaction vertex lies inside the patient phantom ellipse
          if (Math.pow((ix - cx) / 46, 2) + Math.pow((iy - cy) / 33, 2) <= 1) {
            spawnScatter(ix, iy, beamAng);
          }
        }
      }

      // Render active stochastic zig-zag scattering tracks (progressive random walk)
      for (let i = scatters.length - 1; i >= 0; i--) {
        const sc = scatters[i];
        sc.age += 1;
        if (sc.age >= sc.maxAge) {
          scatters.splice(i, 1);
          continue;
        }
        const life = sc.age / sc.maxAge;
        const visVerts = Math.min(sc.pts.length, Math.max(2, Math.ceil(life * sc.pts.length * 1.8)));
        ctx.beginPath();
        ctx.moveTo(sc.pts[0].x, sc.pts[0].y);
        for (let k = 1; k < visVerts; k++) {
          ctx.lineTo(sc.pts[k].x, sc.pts[k].y);
        }
        ctx.strokeStyle = c.scatter;
        ctx.globalAlpha = (1 - life) * 0.85;
        ctx.lineWidth = 1.05;
        ctx.lineJoin = 'round';
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // 8. Rotating Linac Gantry Head + MLC jaws on outer ring
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(theta + Math.PI / 2);
      ctx.fillStyle = c.gantry;
      ctx.beginPath();
      ctx.roundRect(-10, -6, 20, 12, 3);
      ctx.fill();
      ctx.fillStyle = c.gold;
      ctx.fillRect(-7, 4, 4.5, 2.6);
      ctx.fillRect(2.5, 4, 4.5, 2.6);
      ctx.restore();

      // Corner telemetry readouts: Gantry Angle (left) & Cumulative Rx Dose % (right)
      const degDisplay = Math.round(((theta * 180) / Math.PI + 450) % 360);
      const rxPct = Math.round(arcFrac * 100);
      ctx.fillStyle = c.label;
      ctx.font = '600 8.8px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('G ' + String(degDisplay).padStart(3, '0') + '°', 6, size - 6);
      ctx.textAlign = 'right';
      ctx.fillStyle = rxPct >= 98 ? c.tumorStroke : c.label;
      ctx.fillText('Rx ' + rxPct + '%', size - 6, size - 6);

      if (!reducedMotion) {
        frameCount += 1;
        if (holdFrames > 0) {
          holdFrames -= 1;
          if (holdFrames === 0) {
            // Smoothly start next VMAT arc
            clearDose();
            theta = startTheta;
          }
        } else {
          const step = 0.0115;
          theta += step;
          arcRad += step;
          if (arcRad >= Math.PI * 2) {
            arcRad = Math.PI * 2;
            holdFrames = 95; // Hold ~1.6s at 100% conformal Rx dose so viewer admires it
          }
        }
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
    initHeroPhysicsCanvas();
    initHero3DThemeSync();
    initCounters();
  });
})();
