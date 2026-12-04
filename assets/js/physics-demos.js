/* ==========================================================================
   Interactive Medical Physics Research Demos — Thanh-Tai Duong, Ph.D.
   Scientifically grounded in published papers:
   1. Beyond TG-43 HDR Brachytherapy (JACMP 2025 e70144; JACMP 2026 e70627)
   2. Open-Source 1D Gamma Index QA (J. King Saud Univ. Sci. 2023 102937)
   3. Personalized 177Lu-PSMA Dosimetry & BED (Frontiers in Oncology 2025 1600821)
   ========================================================================== */
(function () {
  'use strict';

  function getPalette() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    return dark
      ? {
          bg: '#111a2b',
          surface: '#162033',
          grid: 'rgba(148,163,184,0.16)',
          axis: '#94a3b8',
          text: '#e2e8f0',
          muted: '#94a3b8',
          navy: '#7dd3fc',
          navySoft: 'rgba(125,211,252,0.18)',
          gold: '#e5be76',
          goldSoft: 'rgba(229,190,118,0.20)',
          pass: '#4ade80',
          fail: '#f87171',
          lineRef: '#7dd3fc',
          lineTest: '#e5be76',
          ink: '#cbd5e1',
          water: 'rgba(56,189,248,0.12)',
          tissue: 'rgba(229,190,118,0.14)',
        }
      : {
          bg: '#fafbfc',
          surface: '#ffffff',
          grid: 'rgba(27,54,93,0.10)',
          axis: '#475569',
          text: '#1e293b',
          muted: '#526071',
          navy: '#1b365d',
          navySoft: 'rgba(27,54,93,0.12)',
          gold: '#9a6b2f',
          goldSoft: 'rgba(154,107,47,0.16)',
          pass: '#15803d',
          fail: '#b91c1c',
          lineRef: '#1b365d',
          lineTest: '#b45309',
          ink: '#334155',
          water: 'rgba(29,78,137,0.08)',
          tissue: 'rgba(180,83,9,0.10)',
        };
  }

  function setupCanvas(canvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, Math.round(rect.width || canvas.width));
    const h = Math.round(rect.height || canvas.height);
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  /* ========================================================================
     DEMO 1: Beyond TG-43 — egs_brachy MC vs. Oncentra TG-43 (JACMP 2025/2026)
     ======================================================================== */
  function initBrachyDemo() {
    const canvas = document.getElementById('demo-brachy-canvas');
    if (!canvas) return;
    const buttons = document.querySelectorAll('[data-brachy-mode]');
    const readout = document.getElementById('demo-brachy-readout');

    let mode = 'mc'; // 'tg43' or 'mc'
    let phase = 0;

    // Exact published median % differences (Oncentra TG-43 vs egs_brachy MC, 12 fractions, JACMP 2025 e70144)
    const metrics = [
      { label: 'CTV D90', tg43: 100.0, mc: 92.1, diff: '+7.9%', iqr: 'IQR 6.4–9.8%' },
      { label: 'Rectum D2cc', tg43: 100.0, mc: 96.4, diff: '+3.6%', iqr: 'IQR 2.8–5.6%' },
      { label: 'Bladder D2cc', tg43: 100.0, mc: 99.3, diff: '+0.7%', iqr: 'IQR 0.4–2.3%' },
    ];

    function updateReadout() {
      if (!readout) return;
      if (mode === 'tg43') {
        readout.innerHTML =
          '<strong>AAPM TG-43 Formalism:</strong> Assumes an infinite homogeneous water medium. Overlooks applicator attenuation, pelvic bone/air heterogeneities, and finite scatter—consistently overestimating CTV D<sub>90</sub> (median <strong>+7.9%</strong>) and Rectum D<sub>2cc</sub> (median <strong>+3.6%</strong>) in 12 HDR cervical fractions.';
      } else {
        readout.innerHTML =
          '<strong>egs_brachy Monte Carlo (DICOM-RT):</strong> Models patient-specific CT density, tissue composition, and applicator shielding. Median TG-43 vs. MC differences: <strong>CTV D<sub>90</sub> +7.9%</strong> (IQR 6.4–9.8%), <strong>Rectum D<sub>2cc</sub> +3.6%</strong> (IQR 2.8–5.6%), <strong>Bladder D<sub>2cc</sub> +0.7%</strong> (IQR 0.4–2.3%).';
      }
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.brachyMode;
        buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
        updateReadout();
      });
    });
    updateReadout();

    function draw() {
      const { ctx, w, h } = setupCanvas(canvas);
      const p = getPalette();
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = p.bg;
      ctx.fillRect(0, 0, w, h);

      const splitX = Math.round(w * 0.48);

      // Left panel: Technical Line-Art Pelvic Brachytherapy Cross-Section
      const cx = splitX * 0.50;
      const cy = h * 0.52;
      const rad = Math.min(splitX * 0.38, h * 0.38);

      // Medium backdrop
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, cy, rad * 1.15, rad * 0.92, 0, 0, Math.PI * 2);
      ctx.fillStyle = mode === 'tg43' ? p.water : p.tissue;
      ctx.fill();
      ctx.strokeStyle = p.ink;
      ctx.lineWidth = 1.25;
      ctx.setLineDash(mode === 'tg43' ? [5, 4] : []);
      ctx.stroke();
      ctx.restore();

      // Heterogeneities in MC mode (pelvic bone + rectal air pocket + applicator shielding)
      if (mode === 'mc') {
        // Pelvic bones (left & right)
        ctx.fillStyle = p.navySoft;
        ctx.strokeStyle = p.navy;
        ctx.lineWidth = 1.1;
        [-1, 1].forEach((dir) => {
          ctx.beginPath();
          ctx.ellipse(cx + dir * rad * 0.78, cy + 4, rad * 0.16, rad * 0.34, dir * 0.25, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });
        // Bladder (anterior/top)
        ctx.beginPath();
        ctx.ellipse(cx, cy - rad * 0.56, rad * 0.34, rad * 0.16, 0, 0, Math.PI * 2);
        ctx.fillStyle = p.water;
        ctx.fill();
        ctx.strokeStyle = p.axis;
        ctx.stroke();
        // Rectum with air pocket (posterior/bottom)
        ctx.beginPath();
        ctx.ellipse(cx, cy + rad * 0.56, rad * 0.26, rad * 0.15, 0, 0, Math.PI * 2);
        ctx.fillStyle = p.bg;
        ctx.fill();
        ctx.strokeStyle = p.gold;
        ctx.lineWidth = 1.3;
        ctx.stroke();
      } else {
        // Dashed water-equivalent organ outlines
        ctx.strokeStyle = p.axis;
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.ellipse(cx, cy - rad * 0.56, rad * 0.34, rad * 0.16, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(cx, cy + rad * 0.56, rad * 0.26, rad * 0.15, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // CTV contour around tandem & ovoids
      ctx.beginPath();
      ctx.ellipse(cx, cy, rad * 0.38, rad * 0.30, 0, 0, Math.PI * 2);
      ctx.strokeStyle = p.gold;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Animated 192Ir photon rays
      const rayCount = 14;
      for (let i = 0; i < rayCount; i++) {
        const ang = (i / rayCount) * Math.PI * 2;
        const atten = mode === 'mc' && (Math.abs(Math.cos(ang)) > 0.72 || Math.sin(ang) > 0.75) ? 0.76 : 1.0;
        const maxR = rad * 0.98 * atten;
        const rStart = ((phase * 32 + i * 11) % maxR);
        const rEnd = Math.min(rStart + 14, maxR);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * rStart, cy + Math.sin(ang) * rStart);
        ctx.lineTo(cx + Math.cos(ang) * rEnd, cy + Math.sin(ang) * rEnd);
        ctx.strokeStyle = mode === 'mc' && atten < 1 ? p.gold : p.navy;
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 1.35;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // 192Ir HDR source & tandem center
      ctx.beginPath();
      ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = p.gold;
      ctx.fill();
      ctx.strokeStyle = p.navy;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Labels on schematic
      ctx.fillStyle = p.muted;
      ctx.font = '600 10px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('BLADDER', cx, cy - rad * 0.56 + 3);
      ctx.fillText('RECTUM', cx, cy + rad * 0.56 + 3);
      ctx.fillStyle = p.text;
      ctx.fillText('192Ir HDR · CTV', cx, cy + rad * 0.30 + 13);
      ctx.fillStyle = p.navy;
      ctx.font = '700 10.5px Inter, sans-serif';
      ctx.fillText(mode === 'tg43' ? 'HOMOGENEOUS WATER (TG-43)' : 'HETEROGENEOUS CT + APPLICATOR (MC)', cx, 18);

      // Divider
      ctx.beginPath();
      ctx.moveTo(splitX, 14);
      ctx.lineTo(splitX, h - 14);
      ctx.strokeStyle = p.grid;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Right panel: Published DVH Dose Comparison Bars (JACMP 2025)
      const rx = splitX + 20;
      const rw = w - rx - 18;
      ctx.textAlign = 'left';
      ctx.fillStyle = p.navy;
      ctx.font = '700 10.5px Inter, sans-serif';
      ctx.fillText('PUBLISHED MEDIAN DOSE (TG-43 = 100%)', rx, 18);

      const rowH = (h - 56) / metrics.length;
      metrics.forEach((m, idx) => {
        const y0 = 36 + idx * rowH;
        ctx.fillStyle = p.text;
        ctx.font = '600 11px Inter, sans-serif';
        ctx.fillText(m.label, rx, y0 + 10);

        ctx.fillStyle = p.gold;
        ctx.font = '700 10.5px Inter, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(`TG-43 vs MC: ${m.diff} (${m.iqr})`, rx + rw, y0 + 10);
        ctx.textAlign = 'left';

        const barY = y0 + 18;
        const barH = 11;
        // TG-43 bar (100%)
        ctx.fillStyle = p.navySoft;
        ctx.fillRect(rx, barY, rw, barH);
        ctx.fillStyle = mode === 'tg43' ? p.navy : p.axis;
        ctx.globalAlpha = mode === 'tg43' ? 0.9 : 0.35;
        ctx.fillRect(rx, barY, rw, barH);
        ctx.globalAlpha = 1;

        // MC bar
        const mcW = rw * (m.mc / 100);
        ctx.fillStyle = mode === 'mc' ? p.gold : p.axis;
        ctx.globalAlpha = mode === 'mc' ? 0.92 : 0.4;
        ctx.fillRect(rx, barY + barH + 4, mcW, barH);
        ctx.globalAlpha = 1;

        ctx.fillStyle = p.muted;
        ctx.font = '500 9.5px Inter, sans-serif';
        ctx.fillText(`TG-43: 100%  |  egs_brachy MC: ${m.mc.toFixed(1)}%`, rx, barY + barH * 2 + 15);
      });

      phase += 0.03;
      requestAnimationFrame(draw);
    }
    draw();
  }

  /* ========================================================================
     DEMO 2: Interactive 1D Gamma Index QA Explorer (JKSUS 2023 102937)
     ======================================================================== */
  function initGammaDemo() {
    const canvas = document.getElementById('demo-gamma-canvas');
    if (!canvas) return;

    const shiftInput = document.getElementById('gamma-shift');
    const doseInput = document.getElementById('gamma-dose');
    const shiftVal = document.getElementById('gamma-shift-val');
    const doseVal = document.getElementById('gamma-dose-val');
    const passOut = document.getElementById('gamma-pass-rate');
    const maxOut = document.getElementById('gamma-max-val');
    const critBtns = document.querySelectorAll('[data-gamma-crit]');

    let ddTol = 3; // %
    let dtaTol = 2; // mm (AAPM TG-218 default)

    // Realistic 6 MV 10x10 cm2 lateral beam profile (error-function penumbra + slight horns)
    const N = 121;
    const xMin = -90, xMax = 90; // mm
    const xs = [];
    for (let i = 0; i < N; i++) xs.push(xMin + (i * (xMax - xMin)) / (N - 1));

    function erf(z) {
      const sign = z >= 0 ? 1 : -1;
      const a = Math.abs(z);
      const t = 1 / (1 + 0.3275911 * a);
      const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a);
      return sign * y;
    }

    function profile(xMm) {
      const halfField = 50; // 10 cm field -> +/- 50 mm
      const pen = 5.2; // mm penumbra width
      const base = 0.5 * (erf((halfField - xMm) / pen) + erf((halfField + xMm) / pen));
      const horn = 1 + 0.032 * Math.exp(-Math.pow((Math.abs(xMm) - 36) / 14, 2));
      return Math.max(0, base * horn * 100);
    }

    const refRaw = xs.map((x) => profile(x));
    const refMax = Math.max(...refRaw);
    const ref = refRaw.map((v) => (v / refMax) * 100);

    function render() {
      const shiftMm = parseFloat(shiftInput.value);
      const doseErrPct = parseFloat(doseInput.value);
      shiftVal.textContent = (shiftMm >= 0 ? '+' : '') + shiftMm.toFixed(1) + ' mm';
      doseVal.textContent = (doseErrPct >= 0 ? '+' : '') + doseErrPct.toFixed(1) + '%';

      const evalProf = xs.map((x) => {
        const val = profile(x - shiftMm) * (1 + doseErrPct / 100);
        return (val / refMax) * 100;
      });

      // Exact 1D Gamma Index (Low et al. / Duong et al. 2023), 10% low-dose threshold
      const gammas = [];
      let passCount = 0;
      let evalCount = 0;
      let maxG = 0;

      for (let i = 0; i < N; i++) {
        if (ref[i] < 10) {
          gammas.push(null);
          continue;
        }
        evalCount++;
        let minG = Infinity;
        for (let j = 0; j < N; j++) {
          const dr = (xs[i] - xs[j]) / dtaTol;
          const dd = (evalProf[i] - ref[j]) / ddTol;
          const g = Math.sqrt(dr * dr + dd * dd);
          if (g < minG) minG = g;
        }
        gammas.push(minG);
        if (minG <= 1.0) passCount++;
        if (minG > maxG) maxG = minG;
      }

      const passRate = evalCount ? (passCount / evalCount) * 100 : 100;
      passOut.textContent = passRate.toFixed(1) + '%';
      passOut.style.color = passRate >= 95 ? 'var(--acad-navy)' : '#b91c1c';
      maxOut.textContent = maxG.toFixed(2);

      const { ctx, w, h } = setupCanvas(canvas);
      const p = getPalette();
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = p.bg;
      ctx.fillRect(0, 0, w, h);

      const padL = 44, padR = 16, padT = 18, midY = Math.round(h * 0.65), padB = 26;
      const plotW = w - padL - padR;
      const topH = midY - padT - 12;
      const botTop = midY + 14;
      const botH = h - botTop - padB;

      const xToPx = (x) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
      const dToPy = (d) => padT + topH * (1 - Math.min(115, Math.max(0, d)) / 115);

      // Grid lines (top profile)
      ctx.strokeStyle = p.grid;
      ctx.lineWidth = 1;
      [0, 50, 100].forEach((d) => {
        const y = dToPy(d);
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
        ctx.fillStyle = p.muted;
        ctx.font = '500 9.5px Inter, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(d + '%', padL - 6, y + 3);
      });

      // Reference curve
      ctx.beginPath();
      xs.forEach((x, i) => {
        const px = xToPx(x), py = dToPy(ref[i]);
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      });
      ctx.strokeStyle = p.lineRef;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Measured / Evaluated curve
      ctx.beginPath();
      xs.forEach((x, i) => {
        const px = xToPx(x), py = dToPy(evalProf[i]);
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      });
      ctx.strokeStyle = p.lineTest;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([5, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Legend
      ctx.textAlign = 'left';
      ctx.font = '600 10px Inter, sans-serif';
      ctx.fillStyle = p.lineRef;
      ctx.fillText('— Reference TPS (6 MV 10×10 cm²)', padL + 6, padT + 10);
      ctx.fillStyle = p.lineTest;
      ctx.fillText('--- Evaluated / Measured', padL + 200, padT + 10);

      // Bottom subplot: Gamma index values with gamma = 1 threshold line
      const gMaxPlot = 2.5;
      const gToPy = (g) => botTop + botH * (1 - Math.min(gMaxPlot, g) / gMaxPlot);
      const yOne = gToPy(1.0);

      ctx.strokeStyle = p.fail;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(padL, yOne); ctx.lineTo(w - padR, yOne); ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = p.muted;
      ctx.textAlign = 'right';
      ctx.font = '500 9px Inter, sans-serif';
      ctx.fillText('γ=1', padL - 6, yOne + 3);
      ctx.fillText('0', padL - 6, botTop + botH + 3);

      const barW = Math.max(2, plotW / N);
      for (let i = 0; i < N; i++) {
        if (gammas[i] === null) continue;
        const px = xToPx(xs[i]) - barW / 2;
        const py = gToPy(gammas[i]);
        ctx.fillStyle = gammas[i] <= 1.0 ? p.pass : p.fail;
        ctx.globalAlpha = 0.85;
        ctx.fillRect(px, py, barW, botTop + botH - py);
      }
      ctx.globalAlpha = 1;

      // X-axis labels
      ctx.fillStyle = p.muted;
      ctx.textAlign = 'center';
      ctx.font = '500 9.5px Inter, sans-serif';
      [-80, -40, 0, 40, 80].forEach((mm) => {
        ctx.fillText(mm + ' mm', xToPx(mm), h - 8);
      });
    }

    critBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const [dd, dta] = btn.dataset.gammaCrit.split('/').map(Number);
        ddTol = dd;
        dtaTol = dta;
        critBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        render();
      });
    });

    shiftInput.addEventListener('input', render);
    doseInput.addEventListener('input', render);
    window.addEventListener('resize', render);
    const obs = new MutationObserver(render);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    render();
  }

  /* ========================================================================
     DEMO 3: Personalized 177Lu-PSMA-617 Dosimetry & BED (Frontiers 2025)
     Exact Table 1 parameters & Eq. 10 / Eq. 12 from Duong et al. 2025
     ======================================================================== */
  function initRPTDemo() {
    const canvas = document.getElementById('demo-rpt-canvas');
    if (!canvas) return;

    const actInput = document.getElementById('rpt-activity');
    const actVal = document.getElementById('rpt-activity-val');
    const avidityBtns = document.querySelectorAll('[data-rpt-avidity]');
    const outTumorD = document.getElementById('rpt-tumor-dose');
    const outTumorBED = document.getElementById('rpt-tumor-bed');
    const outProstate = document.getElementById('rpt-prostate-dose');
    const outMarrow = document.getElementById('rpt-marrow-dose');

    // Published Frontiers 2025 cohort spread: Tumor 10.4 ± 4.9 Gy/GBq, Prostate 5.1 ± 0.7, Marrow 1.0 ± 0.3
    const profiles = {
      low: { label: 'Low Avidity (Mean − 1 SD)', tumorGyPerGBq: 5.5, prostateGyPerGBq: 4.4, marrowGyPerGBq: 0.7 },
      mean: { label: 'Cohort Mean (6 Patients)', tumorGyPerGBq: 10.4, prostateGyPerGBq: 5.1, marrowGyPerGBq: 1.0 },
      high: { label: 'High Avidity (Mean + 1 SD)', tumorGyPerGBq: 15.3, prostateGyPerGBq: 5.8, marrowGyPerGBq: 1.3 },
    };
    let currentKey = 'mean';

    // Exact Table 1 constants (Frontiers in Oncology 2025, Article 1600821)
    const T_half_d = 6.67; // days (177Lu physical half-life)
    const T_rep_d = 1.5 / 24.0; // 1.5 h in days
    const T_t = 33.5; // days (treatment duration ~5 * T1/2)
    const alphaOverBeta = 3.0; // Gy
    const lam = Math.LN2 / T_half_d;
    const mu = Math.LN2 / T_rep_d;

    // Exact Lea-Catcheside factor G (Eq. 10)
    const term1 = (2 / (mu - lam)) * Math.pow(lam / (1 - Math.exp(-lam * T_t)), 2);
    const term2 = (Math.exp(-(mu + lam) * T_t) - 1) / (mu + lam) - (Math.exp(-2 * lam * T_t) - 1) / (2 * lam);
    const G_factor = Math.abs(term1 * term2); // ~0.00928 for 177Lu continuous low dose-rate

    function render() {
      const gbq = parseFloat(actInput.value);
      actVal.textContent = gbq.toFixed(1) + ' GBq';
      const prof = profiles[currentKey];

      const dTumor = gbq * prof.tumorGyPerGBq;
      const bedTumor = dTumor * (1 + (dTumor * G_factor) / alphaOverBeta); // Eq. 12 (Tt < Tk=56d => no repop loss)
      const dProstate = gbq * prof.prostateGyPerGBq;
      const dMarrow = gbq * prof.marrowGyPerGBq;

      outTumorD.textContent = dTumor.toFixed(1) + ' Gy';
      outTumorBED.textContent = bedTumor.toFixed(1) + ' Gy';
      outProstate.textContent = dProstate.toFixed(1) + ' Gy';
      outMarrow.textContent = dMarrow.toFixed(1) + ' Gy';

      const { ctx, w, h } = setupCanvas(canvas);
      const p = getPalette();
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = p.bg;
      ctx.fillRect(0, 0, w, h);

      const padL = 48, padR = 18, padT = 24, padB = 30;
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;
      const tMax = 33.5;
      const yMax = 165; // relative activity scale

      const tToPx = (t) => padL + (t / tMax) * plotW;
      const aToPy = (a) => padT + plotH * (1 - Math.min(yMax, a) / yMax);

      // Grid
      ctx.strokeStyle = p.grid;
      ctx.lineWidth = 1;
      [0, 50, 100, 150].forEach((val) => {
        const y = aToPy(val);
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
      });

      // Shaded Time-Integrated Activity (TIA = AUC) under Tumor TAC
      const peakTumor = (gbq / 7.4) * prof.tumorGyPerGBq * 9.5;
      const peakProstate = (gbq / 7.4) * prof.prostateGyPerGBq * 9.5;
      const peakMarrow = (gbq / 7.4) * prof.marrowGyPerGBq * 9.5;

      function tac(t, peak) {
        // Rapid uptake + effective exponential clearance over 5*T1/2
        return peak * (1 - Math.exp(-t / 0.35)) * Math.exp(-lam * t);
      }

      // Fill Tumor TIA area
      ctx.beginPath();
      ctx.moveTo(tToPx(0), aToPy(0));
      for (let i = 0; i <= 100; i++) {
        const t = (i / 100) * tMax;
        ctx.lineTo(tToPx(t), aToPy(tac(t, peakTumor)));
      }
      ctx.lineTo(tToPx(tMax), aToPy(0));
      ctx.closePath();
      ctx.fillStyle = p.navySoft;
      ctx.fill();

      // Plot 3 curves: Tumor, Normal Prostate, Bone Marrow
      const series = [
        { peak: peakTumor, color: p.navy, width: 2.2, dash: [], name: 'Prostate Tumor (TIA = AUC)' },
        { peak: peakProstate, color: p.gold, width: 1.7, dash: [5, 3], name: 'Normal Prostate' },
        { peak: peakMarrow, color: p.fail, width: 1.6, dash: [2, 3], name: 'Bone Marrow (OAR)' },
      ];

      series.forEach((s) => {
        ctx.beginPath();
        for (let i = 0; i <= 100; i++) {
          const t = (i / 100) * tMax;
          const px = tToPx(t), py = aToPy(tac(t, s.peak));
          i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.width;
        ctx.setLineDash(s.dash);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Legend & axis labels
      ctx.textAlign = 'left';
      ctx.font = '600 9.8px Inter, sans-serif';
      ctx.fillStyle = p.navy; ctx.fillText('— Tumor TAC (Shaded = TIA)', padL + 6, padT - 7);
      ctx.fillStyle = p.gold; ctx.fillText('--- Normal Prostate', padL + 195, padT - 7);
      ctx.fillStyle = p.fail; ctx.fillText('··· Bone Marrow', padL + 315, padT - 7);

      ctx.fillStyle = p.muted;
      ctx.textAlign = 'center';
      ctx.font = '500 9.5px Inter, sans-serif';
      [0, 6.7, 13.3, 20.0, 26.7, 33.5].forEach((d) => {
        ctx.fillText(d.toFixed(0) + ' d', tToPx(d), h - 10);
      });
      ctx.save();
      ctx.translate(14, padT + plotH / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText('177Lu Activity (a.u.)', 0, 0);
      ctx.restore();
    }

    avidityBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentKey = btn.dataset.rptAvidity;
        avidityBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        render();
      });
    });

    actInput.addEventListener('input', render);
    window.addEventListener('resize', render);
    const obs = new MutationObserver(render);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    render();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initBrachyDemo();
    initGammaDemo();
    initRPTDemo();
  });
})();
