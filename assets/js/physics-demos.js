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
     Exact Tables 5, 6, 7 data (Patients A, B, C; 12 fractions; Utrecht applicator)
     ======================================================================== */
  function initBrachyDemo() {
    const canvas = document.getElementById('demo-brachy-canvas');
    if (!canvas) return;
    const modeBtns = document.querySelectorAll('[data-brachy-mode]');
    const cohortBtns = document.querySelectorAll('[data-brachy-cohort]');
    const readout = document.getElementById('demo-brachy-readout');

    let mode = 'mc'; // 'tg43' or 'mc'
    let cohortKey = 'median';
    let phase = 0;

    // Exact published values from Tables 5, 6, 7 (Duong et al., JACMP 2025, 26:e70144)
    const cohorts = {
      median: {
        title: 'COHORT MEDIAN (12 FRACTIONS, TABLES 5–7)',
        desc: '12 192Ir HDR fractions across 3 cervical cancer patients (Utrecht plastic CT/MR applicator, 10^8 histories).',
        metrics: [
          { label: 'CTV D90', tps: 82.7, mc: 78.5, diff: '+7.9%', sub: 'IQR 6.4–9.8%' },
          { label: 'Rectum D2cc', tps: 60.6, mc: 57.2, diff: '+3.6%', sub: 'IQR 2.8–5.6%' },
          { label: 'Bladder D2cc', tps: 65.1, mc: 64.8, diff: '+0.7%', sub: 'IQR 0.4–2.3%' },
        ],
      },
      patientA: {
        title: 'PATIENT A — FX 1 (Dx = 650 cGy, TABLES 5–7)',
        desc: 'Patient A, Fraction 1 (650 cGy/fx): CTV D90 diff +6.6%, Rectum D2cc +5.6%, Bladder D2cc −9.4% (local heterogeneity).',
        metrics: [
          { label: 'CTV D90', tps: 105.2, mc: 98.7, diff: '+6.6%', sub: '4-fx range 6.6–10.4%' },
          { label: 'Rectum D2cc', tps: 53.6, mc: 50.7, diff: '+5.6%', sub: '4-fx range 2.7–5.6%' },
          { label: 'Bladder D2cc', tps: 89.4, mc: 98.6, diff: '−9.4%', sub: '4-fx range −9.4–4.8%' },
        ],
      },
      patientB: {
        title: 'PATIENT B — FX 1 (Dx = 500 cGy, TABLES 5–7)',
        desc: 'Patient B, Fraction 1 (500 cGy/fx): CTV D90 diff +8.7%, Rectum D2cc +6.4%, Bladder D2cc −3.3%.',
        metrics: [
          { label: 'CTV D90', tps: 86.8, mc: 79.9, diff: '+8.7%', sub: '4-fx range 6.7–10.3%' },
          { label: 'Rectum D2cc', tps: 89.8, mc: 84.4, diff: '+6.4%', sub: '4-fx range 3.9–6.4%' },
          { label: 'Bladder D2cc', tps: 60.2, mc: 62.2, diff: '−3.3%', sub: '4-fx range −3.3–5.4%' },
        ],
      },
      patientC: {
        title: 'PATIENT C — FX 4 (Dx = 750 cGy, TABLES 5–7)',
        desc: 'Patient C, Fraction 4 (750 cGy/fx): CTV D90 diff +7.6%, Rectum D2cc +2.8%, Bladder D2cc +0.4%.',
        metrics: [
          { label: 'CTV D90', tps: 86.4, mc: 80.2, diff: '+7.6%', sub: '4-fx range 0.4–7.6%' },
          { label: 'Rectum D2cc', tps: 63.2, mc: 61.4, diff: '+2.8%', sub: '4-fx range 0.9–3.3%' },
          { label: 'Bladder D2cc', tps: 100.0, mc: 99.6, diff: '+0.4%', sub: '4-fx range 0.4–1.8%' },
        ],
      },
    };

    function updateReadout() {
      if (!readout) return;
      const c = cohorts[cohortKey];
      if (mode === 'tg43') {
        readout.innerHTML =
          `<strong>AAPM TG-43 (Oncentra Brachy v4.3):</strong> Assumes an infinite homogeneous water medium, neglecting tissue-specific mass-energy absorption coefficients (μ<sub>en</sub>/ρ) and pelvic heterogeneities. <em>${c.desc}</em>`;
      } else {
        readout.innerHTML =
          `<strong>egs_brachy Monte Carlo (TG-186 DICOM-RT):</strong> Assigns air (&lt;0.604 g/cm³), female soft tissue (0.604–1.10 g/cm³), and cortical bone (&gt;1.10 g/cm³) with 10<sup>8</sup> histories (Type A &lt;2%, combined ~5% uncertainty). <em>${c.desc}</em>`;
      }
    }

    let mcPlaying = false;
    let mcProgress = 1;
    let mcStartTs = 0;
    const playBtn = document.getElementById('brachy-play-btn');

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.brachyMode;
        mcPlaying = false;
        mcProgress = 1;
        if (playBtn) { playBtn.classList.remove('is-playing'); playBtn.innerHTML = '▶ Visualize <sup>192</sup>Ir Particle Tracks'; }
        modeBtns.forEach((b) => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
        updateReadout();
      });
    });
    cohortBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        cohortKey = btn.dataset.brachyCohort;
        cohortBtns.forEach((b) => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
        updateReadout();
      });
    });
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        mode = 'mc';
        modeBtns.forEach((b) => { const act = b.dataset.brachyMode === 'mc'; b.classList.toggle('is-active', act); b.setAttribute('aria-pressed', String(act)); });
        updateReadout();
        mcPlaying = true;
        mcProgress = 0;
        mcStartTs = performance.now();
        playBtn.classList.add('is-playing');
        playBtn.textContent = 'Animating precomputed MC…';
      });
    }
    updateReadout();

    function draw() {
      const { ctx, w, h } = setupCanvas(canvas);
      const p = getPalette();
      const c = cohorts[cohortKey];
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = p.bg;
      ctx.fillRect(0, 0, w, h);

      const splitX = Math.round(w * 0.44);

      // Left panel: Technical Line-Art Pelvic Brachytherapy Cross-Section
      const cx = splitX * 0.50;
      const cy = h * 0.54;
      const rad = Math.min(splitX * 0.36, h * 0.35);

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

      if (mode === 'mc') {
        ctx.fillStyle = p.navySoft;
        ctx.strokeStyle = p.navy;
        ctx.lineWidth = 1.1;
        [-1, 1].forEach((dir) => {
          ctx.beginPath();
          ctx.ellipse(cx + dir * rad * 0.78, cy + 4, rad * 0.16, rad * 0.34, dir * 0.25, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });
        ctx.beginPath();
        ctx.ellipse(cx, cy - rad * 0.58, rad * 0.34, rad * 0.15, 0, 0, Math.PI * 2);
        ctx.fillStyle = p.water; ctx.fill(); ctx.strokeStyle = p.axis; ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(cx, cy + rad * 0.58, rad * 0.26, rad * 0.14, 0, 0, Math.PI * 2);
        ctx.fillStyle = p.bg; ctx.fill(); ctx.strokeStyle = p.gold; ctx.lineWidth = 1.3; ctx.stroke();
      } else {
        ctx.strokeStyle = p.axis; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.ellipse(cx, cy - rad * 0.58, rad * 0.34, rad * 0.15, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(cx, cy + rad * 0.58, rad * 0.26, rad * 0.14, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.beginPath();
      ctx.ellipse(cx, cy, rad * 0.36, rad * 0.28, 0, 0, Math.PI * 2);
      ctx.strokeStyle = p.gold; ctx.lineWidth = 1.6; ctx.stroke();

      const rayCount = 14;
      for (let i = 0; i < rayCount; i++) {
        const ang = (i / rayCount) * Math.PI * 2;
        const atten = mode === 'mc' && (Math.abs(Math.cos(ang)) > 0.72 || Math.sin(ang) > 0.75) ? 0.76 : 1.0;
        const maxR = rad * 0.96 * atten;
        const rStart = ((phase * 30 + i * 11) % maxR);
        const rEnd = Math.min(rStart + 13, maxR);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * rStart, cy + Math.sin(ang) * rStart);
        ctx.lineTo(cx + Math.cos(ang) * rEnd, cy + Math.sin(ang) * rEnd);
        ctx.strokeStyle = mode === 'mc' && atten < 1 ? p.gold : p.navy;
        ctx.globalAlpha = 0.55; ctx.lineWidth = 1.3; ctx.stroke();
      }
      ctx.globalAlpha = 1;

      ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fillStyle = p.gold; ctx.fill(); ctx.strokeStyle = p.navy; ctx.lineWidth = 1.4; ctx.stroke();

      ctx.fillStyle = p.muted; ctx.font = '600 9.5px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('BLADDER', cx, cy - rad * 0.58 + 3);
      ctx.fillText('RECTUM', cx, cy + rad * 0.58 + 3);
      ctx.fillStyle = p.text;
      ctx.fillText('192Ir · CTV', cx, cy + rad * 0.28 + 11);
      ctx.fillStyle = p.navy; ctx.font = '700 10px Inter, sans-serif';
      ctx.fillText(mode === 'tg43' ? 'HOMOGENEOUS WATER (TG-43)' : 'HETEROGENEOUS CT (MC)', cx, 18);

      ctx.beginPath(); ctx.moveTo(splitX, 14); ctx.lineTo(splitX, h - 14);
      ctx.strokeStyle = p.grid; ctx.lineWidth = 1; ctx.stroke();

      if (mcPlaying) {
        mcProgress = Math.min(1, (performance.now() - mcStartTs) / 2400);
        if (mcProgress >= 1) {
          mcPlaying = false;
          if (playBtn) { playBtn.classList.remove('is-playing'); playBtn.innerHTML = '↻ Replay Precomputed MC'; }
        }
      }
      const easeMC = 1 - Math.pow(1 - mcProgress, 3);

      // Right panel: Published % Prescribed Dose Comparison Bars (Tables 5–7)
      const rx = splitX + 18;
      const rw = w - rx - 16;
      ctx.textAlign = 'left';
      ctx.fillStyle = p.navy; ctx.font = '700 10px Inter, sans-serif';
      ctx.fillText(c.title, rx, 18);
      if (mcPlaying || (playBtn && playBtn.textContent.includes('Replay'))) {
        const expHist = 4 + 4 * easeMC;
        const histLabel = expHist >= 7.98 ? 'Precomputed 10⁸ histories · Type A < 2%' : 'Precomputed MC playback…';
        ctx.textAlign = 'right';
        ctx.fillStyle = p.gold;
        ctx.font = '700 9px Inter, sans-serif';
        ctx.fillText(histLabel, rx + rw, 18);
        ctx.textAlign = 'left';
      }

      const scaleMax = 110;
      const rowH = (h - 52) / c.metrics.length;
      c.metrics.forEach((m, idx) => {
        const y0 = 34 + idx * rowH;
        const jitter = mcPlaying ? Math.sin(phase * 14 + idx * 2.1) * (1 - easeMC) * 2.2 : 0;
        const mcLive = m.tps + (m.mc - m.tps) * easeMC + jitter;

        ctx.fillStyle = p.text; ctx.font = '600 10.5px Inter, sans-serif';
        ctx.fillText(m.label, rx, y0 + 10);

        ctx.fillStyle = p.gold; ctx.font = '700 10px Inter, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(`Δ ${m.diff} (${m.sub})`, rx + rw, y0 + 10);
        ctx.textAlign = 'left';

        const barY = y0 + 16;
        const barH = 10;
        ctx.fillStyle = p.navySoft; ctx.fillRect(rx, barY, rw, barH);
        ctx.fillStyle = mode === 'tg43' ? p.navy : p.axis;
        ctx.globalAlpha = mode === 'tg43' ? 0.92 : 0.38;
        ctx.fillRect(rx, barY, rw * Math.min(1, m.tps / scaleMax), barH);
        ctx.globalAlpha = 1;

        ctx.fillStyle = p.goldSoft; ctx.fillRect(rx, barY + barH + 3, rw, barH);
        ctx.fillStyle = mode === 'mc' ? p.gold : p.axis;
        ctx.globalAlpha = mode === 'mc' ? 0.92 : 0.42;
        ctx.fillRect(rx, barY + barH + 3, rw * Math.min(1, mcLive / scaleMax), barH);
        ctx.globalAlpha = 1;

        ctx.fillStyle = p.muted; ctx.font = '500 9px Inter, sans-serif';
        ctx.fillText(`TPS: ${m.tps.toFixed(1)}% Dx   |   egs_brachy MC: ${mcLive.toFixed(1)}% Dx`, rx, barY + barH * 2 + 13);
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

    // Realistic 6 MV 10x10 cm2 lateral beam profile (dx = 0.2 mm per AAPM TG-218 grid guidance)
    const N = 901;
    const xMin = -90, xMax = 90; // mm
    const dx = (xMax - xMin) / (N - 1);
    const xs = [];
    for (let i = 0; i < N; i++) xs.push(xMin + i * dx);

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

      const searchWin = Math.ceil((3.5 * dtaTol) / dx);
      for (let i = 0; i < N; i++) {
        if (ref[i] < 10) {
          gammas.push(null);
          continue;
        }
        evalCount++;
        let minG = Infinity;
        const jStart = Math.max(0, i - searchWin);
        const jEnd = Math.min(N - 1, i + searchWin);
        for (let j = jStart; j <= jEnd; j++) {
          const dr = (xs[j] - xs[i]) / dtaTol;
          const dd = (evalProf[j] - ref[i]) / ddTol;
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

    let rptProgress = 1;
    let rptPlaying = false;
    let rptStartTs = 0;
    const rptPlayBtn = document.getElementById('rpt-play-btn');

    function render() {
      const gbq = parseFloat(actInput.value);
      actVal.textContent = gbq.toFixed(1) + ' GBq';
      const prof = profiles[currentKey];

      const tMax = 33.5;
      const tCur = rptProgress * tMax;
      // Fraction of cumulative dose delivered by time tCur under exponential decay
      const fracDelivered = (1 - Math.exp(-lam * tCur)) / (1 - Math.exp(-lam * tMax));

      const dTumor = gbq * prof.tumorGyPerGBq * fracDelivered;
      const bedTumor = dTumor * (1 + (dTumor * G_factor) / alphaOverBeta); // Eq. 12 (Tt < Tk=56d => no repop loss)
      const dProstate = gbq * prof.prostateGyPerGBq * fracDelivered;
      const dMarrow = gbq * prof.marrowGyPerGBq * fracDelivered;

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

      const steps = Math.max(2, Math.round(100 * rptProgress));

      // Fill Tumor TIA area up to tCur
      ctx.beginPath();
      ctx.moveTo(tToPx(0), aToPy(0));
      for (let i = 0; i <= steps; i++) {
        const t = (i / 100) * tMax;
        ctx.lineTo(tToPx(t), aToPy(tac(t, peakTumor)));
      }
      ctx.lineTo(tToPx((steps / 100) * tMax), aToPy(0));
      ctx.closePath();
      ctx.fillStyle = p.navySoft;
      ctx.fill();

      // Plot 3 curves: Tumor, Normal Prostate, Bone Marrow up to tCur
      const series = [
        { peak: peakTumor, color: p.navy, width: 2.2, dash: [], name: 'Prostate Tumor (TIA = AUC)' },
        { peak: peakProstate, color: p.gold, width: 1.7, dash: [5, 3], name: 'Normal Prostate' },
        { peak: peakMarrow, color: p.fail, width: 1.6, dash: [2, 3], name: 'Bone Marrow (OAR)' },
      ];

      series.forEach((s) => {
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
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

      // Live scanning cursor when playing
      if (rptPlaying) {
        const cx = tToPx(tCur);
        ctx.strokeStyle = p.gold;
        ctx.lineWidth = 1.2;
        ctx.setLineDash([3, 2]);
        ctx.beginPath(); ctx.moveTo(cx, padT); ctx.lineTo(cx, padT + plotH); ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(cx, aToPy(tac(tCur, peakTumor)), 4.5, 0, Math.PI * 2);
        ctx.fillStyle = p.gold;
        ctx.fill();
        ctx.fillStyle = p.gold;
        ctx.font = '700 9.5px Inter, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('Day ' + tCur.toFixed(1) + ' / 33.5 d (' + Math.round(fracDelivered * 100) + '% dose)', w - padR, padT + 12);
      }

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

    function stepRPT() {
      if (!rptPlaying) return;
      rptProgress = Math.min(1, (performance.now() - rptStartTs) / 2400);
      render();
      if (rptProgress < 1) {
        requestAnimationFrame(stepRPT);
      } else {
        rptPlaying = false;
        if (rptPlayBtn) {
          rptPlayBtn.classList.remove('is-playing');
          rptPlayBtn.textContent = '↻ Replay 33.5-Day Kinetics';
        }
        render();
      }
    }

    if (rptPlayBtn) {
      rptPlayBtn.addEventListener('click', () => {
        rptPlaying = true;
        rptProgress = 0.02;
        rptStartTs = performance.now();
        rptPlayBtn.classList.add('is-playing');
        rptPlayBtn.textContent = 'Simulating 0 → 33.5 d…';
        requestAnimationFrame(stepRPT);
      });
    }

    avidityBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentKey = btn.dataset.rptAvidity;
        rptPlaying = false;
        rptProgress = 1;
        if (rptPlayBtn) { rptPlayBtn.classList.remove('is-playing'); rptPlayBtn.textContent = '▶ Play 33.5-Day Kinetics'; }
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

  /* ========================================================================
     DEMO 4: Small-Field Air-Cavity Dose Re-Buildup in JO-IMRT (RPOR 2019)
     Exact Fig. 7 & Fig. 8 physics: 6 MV Siemens Primus (6.04 MeV, EGSnrc),
     30x30x20 cm3 acrylic phantom with 4.0 cm air cavity at z = 2.5–6.5 cm
     ======================================================================== */
  function initAirCavityDemo() {
    const canvas = document.getElementById('demo-aircavity-canvas');
    if (!canvas) return;
    const fsBtns = document.querySelectorAll('[data-air-fs]');
    const outMin = document.getElementById('air-min-dose');
    const outRebuildup = document.getElementById('air-rebuildup');
    const outNote = document.getElementById('air-readout');

    let fsKey = '1x1';
    let phase = 0;

    // Digitized PDD curves from Fig. 7 & Fig. 8 (Duong et al., RPOR 24(2019):105–114)
    // Depth z (cm) from 0.5 to 9.5 cm
    const zGrid = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0, 9.5];
    const curves = {
      '1x1': {
        label: '1×1 cm² (Small JO-IMRT Segment)',
        mc:  [83, 98, 100, 98, 93, 52, 31, 23, 19, 17, 15, 14, 15, 56, 75, 77, 76, 75, 73],
        ccc: [82, 99, 100, 98, 95, 74, 48, 30, 22, 18, 13,  9, 11, 54, 74, 76, 75, 74, 73],
        minDose: '14%',
        rebuildup: '77% (at 7.5–8 cm)',
        jawGap: 10,
        note: '<strong>1×1 cm² Small Field (Fig. 7 &amp; Fig. 8):</strong> Severe lateral electronic disequilibrium inside the 4 cm air cavity drops central-axis dose to <strong>~14%</strong> before sharp dose re-buildup to ~77% at the distal tissue interface. Near head-and-neck air/bone interfaces in 15 JO-IMRT plans, EGSnrc vs. Panther CCC achieved <strong>93.3 ± 3.1%</strong> (3%/3 mm) gamma pass rate.',
      },
      '3x3': {
        label: '3×3 cm² (Intermediate Segment)',
        mc:  [83, 98, 100, 98, 95, 72, 57, 48, 42, 38, 35, 33, 35, 68, 78, 78, 76, 75, 73],
        ccc: [83, 98, 100, 98, 96, 78, 63, 53, 46, 41, 37, 34, 37, 68, 78, 78, 76, 75, 73],
        minDose: '33%',
        rebuildup: '78% (at 7.5 cm)',
        jawGap: 24,
        note: '<strong>3×3 cm² Intermediate Field (Fig. 7):</strong> Increased lateral electron scatter partially mitigates dose loss in the 4 cm air cavity (minimum <strong>~33%</strong> at 6.0 cm), with faster re-buildup at the distal acrylic interface.',
      },
      '5x5': {
        label: '5×5 cm² (Broader Field)',
        mc:  [83, 98, 100, 99, 96, 80, 74, 69, 65, 61, 59, 57, 58, 76, 81, 80, 78, 76, 74],
        ccc: [83, 98, 100, 99, 96, 82, 76, 71, 67, 63, 60, 58, 60, 77, 81, 80, 78, 76, 74],
        minDose: '57%',
        rebuildup: '81% (at 7.5 cm)',
        jawGap: 40,
        note: '<strong>5×5 cm² Broader Field (Fig. 7):</strong> Dose reduction inside the air cavity is markedly smaller (minimum <strong>~57%</strong>), confirming that air-cavity perturbation decreases as field size increases.',
      },
    };

    function updateInfo() {
      const c = curves[fsKey];
      if (outMin) outMin.textContent = c.minDose;
      if (outRebuildup) outRebuildup.textContent = c.rebuildup;
      if (outNote) outNote.innerHTML = c.note;
    }

    fsBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        fsKey = btn.dataset.airFs;
        fsBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        updateInfo();
      });
    });
    updateInfo();

    function draw() {
      const { ctx, w, h } = setupCanvas(canvas);
      const p = getPalette();
      const c = curves[fsKey];
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = p.bg;
      ctx.fillRect(0, 0, w, h);

      const splitX = Math.round(w * 0.36);

      // Left Panel: 6 MV Siemens Primus Jaws-Only Beam -> Acrylic Phantom with 4 cm Air Cavity
      const cx = splitX * 0.5;
      const topY = 26;
      const jawY = 52;
      const phTop = 76;
      const phH = h - phTop - 22;
      const phW = Math.min(130, splitX - 36);

      ctx.fillStyle = p.navy; ctx.font = '700 9.5px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('6 MV JO-IMRT JAWS', cx, 16);

      // Jaws blocks
      const halfGap = c.jawGap * 0.5;
      ctx.fillStyle = p.ink;
      ctx.fillRect(cx - phW * 0.52, jawY, phW * 0.52 - halfGap, 12);
      ctx.fillRect(cx + halfGap, jawY, phW * 0.52 - halfGap, 12);

      // Phantom box (0 to 10 cm depth)
      ctx.fillStyle = p.water;
      ctx.fillRect(cx - phW / 2, phTop, phW, phH);
      ctx.strokeStyle = p.ink; ctx.lineWidth = 1.2;
      ctx.strokeRect(cx - phW / 2, phTop, phW, phH);

      // 4 cm Air cavity (z = 2.5 to 6.5 cm)
      const cavY1 = phTop + (2.5 / 10) * phH;
      const cavY2 = phTop + (6.5 / 10) * phH;
      ctx.fillStyle = p.bg;
      ctx.fillRect(cx - phW * 0.38, cavY1, phW * 0.76, cavY2 - cavY1);
      ctx.strokeStyle = p.gold; ctx.lineWidth = 1.3; ctx.setLineDash([4, 3]);
      ctx.strokeRect(cx - phW * 0.38, cavY1, phW * 0.76, cavY2 - cavY1);
      ctx.setLineDash([]);

      // Animated photon rays through jaws & phantom
      const nRays = 5;
      for (let i = 0; i < nRays; i++) {
        const frac = nRays === 1 ? 0 : (i / (nRays - 1)) * 2 - 1;
        const xJaw = cx + frac * (halfGap - 1.5);
        const xBot = cx + frac * (halfGap * 1.35);
        const yOff = ((phase * 55 + i * 23) % (phH + 20));
        const yStart = jawY + 12 + yOff;
        const yEnd = Math.min(yStart + 18, phTop + phH);
        if (yStart < phTop + phH) {
          const t1 = (yStart - jawY) / (phTop + phH - jawY);
          const t2 = (yEnd - jawY) / (phTop + phH - jawY);
          ctx.beginPath();
          ctx.moveTo(xJaw + (xBot - xJaw) * t1, yStart);
          ctx.lineTo(xJaw + (xBot - xJaw) * t2, yEnd);
          ctx.strokeStyle = (yStart > cavY1 && yStart < cavY2) ? p.gold : p.navy;
          ctx.globalAlpha = 0.65; ctx.lineWidth = 1.4; ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;

      ctx.fillStyle = p.gold; ctx.font = '700 8.5px Inter, sans-serif';
      ctx.fillText('AIR CAVITY', cx, (cavY1 + cavY2) / 2 - 2);
      ctx.fillText('2.5–6.5 cm', cx, (cavY1 + cavY2) / 2 + 9);
      ctx.fillStyle = p.muted; ctx.font = '500 8.5px Inter, sans-serif';
      ctx.fillText('Acrylic (1.1 g/cm³)', cx, h - 7);

      // Divider
      ctx.beginPath(); ctx.moveTo(splitX, 14); ctx.lineTo(splitX, h - 14);
      ctx.strokeStyle = p.grid; ctx.lineWidth = 1; ctx.stroke();

      // Right Panel: PDD Curve (0 to 10 cm, Fig. 7 & Fig. 8)
      const padL = splitX + 42, padR = 16, padT = 26, padB = 28;
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;
      const zToPx = (z) => padL + (z / 10) * plotW;
      const dToPy = (d) => padT + plotH * (1 - d / 110);

      // Shaded air cavity band on plot
      ctx.fillStyle = p.goldSoft;
      ctx.fillRect(zToPx(2.5), padT, zToPx(6.5) - zToPx(2.5), plotH);

      // Grid lines
      ctx.strokeStyle = p.grid; ctx.lineWidth = 1;
      [0, 50, 100].forEach((d) => {
        const y = dToPy(d);
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
        ctx.fillStyle = p.muted; ctx.font = '500 9px Inter, sans-serif'; ctx.textAlign = 'right';
        ctx.fillText(d + '%', padL - 5, y + 3);
      });

      // MC curve (solid navy)
      ctx.beginPath();
      zGrid.forEach((z, i) => {
        const px = zToPx(z), py = dToPy(c.mc[i]);
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      });
      ctx.strokeStyle = p.lineRef; ctx.lineWidth = 2.2; ctx.stroke();

      // CCC TPS curve (dashed gold)
      ctx.beginPath();
      zGrid.forEach((z, i) => {
        const px = zToPx(z), py = dToPy(c.ccc[i]);
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      });
      ctx.strokeStyle = p.lineTest; ctx.lineWidth = 1.7; ctx.setLineDash([4, 3]); ctx.stroke();
      ctx.setLineDash([]);

      // Legend & axis labels
      ctx.textAlign = 'left'; ctx.font = '600 9.5px Inter, sans-serif';
      ctx.fillStyle = p.lineRef; ctx.fillText('— EGSnrc MC', padL + 4, 16);
      ctx.fillStyle = p.lineTest; ctx.fillText('--- Panther CCC', padL + 92, 16);
      ctx.fillStyle = p.gold; ctx.fillText('■ 4 cm Air Cavity', padL + 190, 16);

      ctx.fillStyle = p.muted; ctx.textAlign = 'center'; ctx.font = '500 9px Inter, sans-serif';
      [0, 2, 4, 6, 8, 10].forEach((cm) => ctx.fillText(cm + ' cm', zToPx(cm), h - 9));

      phase += 0.03;
      requestAnimationFrame(draw);
    }
    draw();
  }

  /* ========================================================================
     DEMO 5: Stratified Daily MV-CBCT Imaging Dose, NTCP & EAR Explorer
     Source: Tai et al., JACMP 2025; 26: e70414 (DOI: 10.1002/acm2.70414)
     & open-source repository thanhtaiphys/CBCT_Imaging_Analysis
     ======================================================================== */
  function initCBCTDemo() {
    const canvas = document.getElementById('demo-cbct-canvas');
    if (!canvas) return;

    const siteBtns = document.querySelectorAll('[data-cbct-site]');
    const ageInput = document.getElementById('cbct-age');
    const ageVal = document.getElementById('cbct-age-val');
    const outDose = document.getElementById('cbct-dose-stat');
    const outEar = document.getElementById('cbct-ear-stat');
    const outNtcp = document.getElementById('cbct-ntcp-stat');
    const outRec = document.getElementById('cbct-rec-stat');
    const readout = document.getElementById('cbct-readout');

    // Exact published cohort tables & text from Tai et al., JACMP 2025 (e70414)
    const sites = {
      breast: {
        name: 'Breast Cancer (n = 30 · 25 fx)',
        leadOar: 'Lung_IPSI',
        maxDose: 22,
        oars: [
          { label: 'Lung_IPSI', d5: 18.77, d10: 19.86 },
          { label: 'Heart', d5: 6.89, d10: 7.90 },
          { label: 'Lung_CNTR', d5: 3.91, d10: 4.66 },
          { label: 'Breast_CNTR', d5: 3.93, d10: 4.65 },
        ],
        doseStat: '18.8 → 19.9 Gy',
        earStat: '6.4 → 12.8 / 10k PY',
        ntcpStat: '0.0026% → 0.0032%',
        // Anchor curves to published cohort mean EAR & age-stratified spread (<40: >15, 40-60: moderate, >60: <0.05)
        ear5At35: 9.2,
        ear10At35: 18.4,
        maxEar: 60,
        summary: 'In Breast radiotherapy (25 fx, Halcyon MV-CBCT), 10 MU doubles Lung_IPSI EAR (6.4±3.1 → 12.8±5.9 cases/10,000 PY) and Breast_CNTR EAR (5.9±2.7 → 11.2±4.8; p < 0.001). Patients <40 yrs exceed 15 cases/10,000 PY under 10 MU, strongly favoring 5 MU Low-Dose protocols.',
      },
      pelvis: {
        name: 'Pelvic Cancer (n = 17 · 28 fx)',
        leadOar: 'Rectum',
        maxDose: 55,
        oars: [
          { label: 'Rectum', d5: 48.71, d10: 49.62 },
          { label: 'Bladder', d5: 36.22, d10: 37.41 },
          { label: 'Bowel_Bag', d5: 25.47, d10: 26.53 },
        ],
        doseStat: '48.7 → 49.6 Gy',
        earStat: '1.42 → 2.88 / 10k PY',
        ntcpStat: '0.0018% → 0.0042%',
        ear5At35: 2.0,
        ear10At35: 4.1,
        maxEar: 15,
        summary: 'In Pelvic radiotherapy (28 fx), 10 MU significantly raises OAR doses (p < 0.001) and roughly doubles Rectum EAR (1.42±0.59 → 2.88±1.11) and Bladder EAR (1.26±0.51 → 2.63±1.03 cases/10,000 PY), while absolute NTCP stays <0.5%.',
      },
      hn: {
        name: 'Head & Neck (n = 20 · 35 fx)',
        leadOar: 'Parotid_L',
        maxDose: 32,
        oars: [
          { label: 'Parotid_L', d5: 26.98, d10: 28.33 },
          { label: 'Parotid_R', d5: 24.19, d10: 25.49 },
          { label: 'SpinalCord', d5: 16.13, d10: 16.89 },
          { label: 'Brainstem', d5: 16.00, d10: 16.73 },
        ],
        doseStat: '27.0 → 28.3 Gy',
        earStat: '1.33 → 2.85 / 10k PY',
        ntcpStat: '0.0024% → 0.0067%',
        ear5At35: 1.9,
        ear10At35: 4.0,
        maxEar: 15,
        summary: 'In Head & Neck radiotherapy (35 fx), 10 MU elevates Parotid_L dose (26.98 → 28.33 Gy, p < 0.001) and doubles Parotid EAR (1.33±0.52 → 2.85±1.08), yet absolute NTCP (<0.01%) and overall EAR remain low—supporting 10 MU when setup precision requires high soft-tissue contrast.',
      },
    };

    let currentSite = 'breast';

    // Schneider age-modifying decay matching the paper's ~30x drop from <40 to >60 yrs
    function earAtAge(anchorAt35, age) {
      return anchorAt35 * Math.exp(-0.11 * (age - 35));
    }

    function getGuidance(siteKey, age) {
      if (age < 40) {
        return siteKey === 'breast' ? 'Prefer 5 MU Low-Dose' : 'Consider 5 MU if IQ suffices';
      }
      if (age <= 60) {
        return '5 MU (10 MU if IQ needed)';
      }
      return '10 MU Daily Justifiable';
    }

    function render() {
      const s = sites[currentSite];
      const age = parseInt(ageInput.value, 10);
      const stratum = age < 40 ? '< 40 yrs · High Sensitivity' : age <= 60 ? '40–60 yrs · Moderate' : '> 60 yrs · Low Risk';
      ageVal.textContent = age + ' yrs (' + stratum + ')';

      outDose.textContent = s.doseStat;
      outEar.textContent = s.earStat;
      outNtcp.textContent = s.ntcpStat;
      outRec.textContent = getGuidance(currentSite, age);

      const e5Now = earAtAge(s.ear5At35, age);
      const e10Now = earAtAge(s.ear10At35, age);
      if (readout) {
        readout.innerHTML =
          '<strong>' + s.name + ' · Age ' + age + ' yrs:</strong> Modeled <code>' + s.leadOar + '</code> EAR = <strong>' +
          e5Now.toFixed(2) + '</strong> (5 MU) vs. <strong>' + e10Now.toFixed(2) + '</strong> cases/10,000 PY (10 MU). ' + s.summary;
      }

      const p = getPalette();
      const { ctx, w, h } = setupCanvas(canvas);
      ctx.clearRect(0, 0, w, h);

      const splitX = Math.round(w * 0.49);

      // ---- LEFT PANEL: Published 5 MU vs 10 MU Mean OAR Dose (Gy) ----
      const lPadL = 78, lPadR = 56, lPadT = 28, lPadB = 34;
      const lPlotW = Math.max(80, splitX - lPadL - lPadR);
      const lPlotH = h - lPadT - lPadB;

      ctx.fillStyle = p.text;
      ctx.font = '700 10px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Mean OAR Dose (Gy) · p < 0.001', 10, 16);

      const rowH = lPlotH / s.oars.length;
      const barH = Math.min(12, Math.max(7, rowH * 0.28));

      s.oars.forEach((oar, idx) => {
        const cy = lPadT + idx * rowH + rowH / 2;
        const w5 = (oar.d5 / s.maxDose) * lPlotW;
        const w10 = (oar.d10 / s.maxDose) * lPlotW;

        ctx.fillStyle = p.text;
        ctx.font = '600 9.5px Inter, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(oar.label, lPadL - 6, cy + 3);

        // 5 MU bar
        ctx.fillStyle = p.navy;
        ctx.fillRect(lPadL, cy - barH - 1, w5, barH);
        // 10 MU bar
        ctx.fillStyle = p.gold;
        ctx.fillRect(lPadL, cy + 1, w10, barH);

        ctx.fillStyle = p.muted;
        ctx.font = '500 8.5px Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(oar.d5.toFixed(1) + ' / ' + oar.d10.toFixed(1), lPadL + Math.max(w5, w10) + 4, cy + 3);
      });

      // Left legend
      ctx.fillStyle = p.navy; ctx.fillRect(lPadL, h - 18, 9, 7);
      ctx.fillStyle = p.muted; ctx.font = '500 9px Inter, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('5 MU Low-Dose', lPadL + 13, h - 11);
      ctx.fillStyle = p.gold; ctx.fillRect(lPadL + 92, h - 18, 9, 7);
      ctx.fillStyle = p.muted; ctx.fillText('10 MU High-Quality', lPadL + 105, h - 11);

      // Panel divider
      ctx.strokeStyle = p.grid;
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(splitX + 2, 10); ctx.lineTo(splitX + 2, h - 10); ctx.stroke();

      // ---- RIGHT PANEL: Age-Stratified EAR Trajectory (25–75 yrs) ----
      const rPadL = splitX + 46, rPadR = 16, rPadT = 28, rPadB = 34;
      const rPlotW = Math.max(80, w - rPadL - rPadR);
      const rPlotH = h - rPadT - rPadB;
      const ageToPx = (a) => rPadL + ((a - 25) / 50) * rPlotW;
      const earToPy = (e) => rPadT + rPlotH - (Math.min(e, s.maxEar) / s.maxEar) * rPlotH;

      ctx.fillStyle = p.text;
      ctx.font = '700 10px Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Age-Stratified EAR (' + s.leadOar + ' · cases/10k PY)', splitX + 12, 16);

      // Shaded <40 High-Sensitivity zone
      ctx.fillStyle = p.goldSoft;
      ctx.fillRect(ageToPx(25), rPadT, ageToPx(40) - ageToPx(25), rPlotH);
      ctx.fillStyle = p.gold;
      ctx.font = '600 8.5px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('<40 yrs', (ageToPx(25) + ageToPx(40)) / 2, rPadT + 11);

      // Horizontal gridlines
      for (let g = 0; g <= 4; g++) {
        const val = (s.maxEar / 4) * g;
        const py = earToPy(val);
        ctx.strokeStyle = p.grid;
        ctx.beginPath(); ctx.moveTo(rPadL, py); ctx.lineTo(w - rPadR, py); ctx.stroke();
        ctx.fillStyle = p.muted;
        ctx.font = '500 8.5px Inter, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(val.toFixed(0), rPadL - 5, py + 3);
      }

      // 10 MU curve (solid gold)
      ctx.beginPath();
      for (let a = 25; a <= 75; a += 1) {
        const px = ageToPx(a), py = earToPy(earAtAge(s.ear10At35, a));
        a === 25 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.strokeStyle = p.gold; ctx.lineWidth = 2.2; ctx.stroke();

      // 5 MU curve (dashed navy)
      ctx.beginPath();
      for (let a = 25; a <= 75; a += 1) {
        const px = ageToPx(a), py = earToPy(earAtAge(s.ear5At35, a));
        a === 25 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.strokeStyle = p.lineRef; ctx.lineWidth = 2; ctx.setLineDash([4, 3]); ctx.stroke();
      ctx.setLineDash([]);

      // Active Age vertical marker & points
      const ax = ageToPx(age);
      ctx.strokeStyle = p.muted;
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 2]);
      ctx.beginPath(); ctx.moveTo(ax, rPadT); ctx.lineTo(ax, rPadT + rPlotH); ctx.stroke();
      ctx.setLineDash([]);

      [
        { y: earToPy(e10Now), col: p.gold },
        { y: earToPy(e5Now), col: p.lineRef },
      ].forEach((pt) => {
        ctx.beginPath();
        ctx.arc(ax, pt.y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = pt.col;
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      });

      // X-axis age labels (25–65y respecting 5-yr minimum latency before attained age a = 70)
      ctx.fillStyle = p.muted;
      ctx.font = '500 8.5px Inter, sans-serif';
      ctx.textAlign = 'center';
      [25, 35, 45, 55, 65].forEach((a) => {
        ctx.fillText(a + 'y', ageToPx(a), h - 16);
      });
      ctx.fillText('Patient Age at Exposure (attained age a = 70 · illustrative age-scaling)', rPadL + rPlotW / 2, h - 4);
    }

    siteBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentSite = btn.dataset.cbctSite;
        siteBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        render();
      });
    });

    ageInput.addEventListener('input', render);
    window.addEventListener('resize', render);
    const obs = new MutationObserver(render);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    render();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initBrachyDemo();
    initGammaDemo();
    initRPTDemo();
    initAirCavityDemo();
    initCBCTDemo();
  });
})();
