---
layout: single
title: "177Lu & 161Tb Theranostics Dosimetry: STP Hänscheid, MTP & BED"
permalink: /research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/
author_profile: true
og_image: "labs/3d-177lu-psma-voxel-dosimetry.jpg"
description: "Interactive 177Lu & 161Tb theranostics dosimetry workbench: MTP SPECT TAC & MIRD dose, STP Hänscheid & Madsen error map, and Lea–Catcheside BED + EBRT."
---

<nav aria-label="Breadcrumb" class="rpt-breadcrumb">
  <a href="/">Home</a> <span aria-hidden="true">/</span>
  <a href="/research/">Research</a> <span aria-hidden="true">/</span>
  <span><sup>177</sup>Lu &amp; <sup>161</sup>Tb Theranostics Dosimetry Workbench</span>
</nav>

<p class="section-kicker">RADIOTHERANOSTICS &amp; NUCLEAR MEDICINE DOSIMETRY · THANH-TAI DUONG, PH.D. · THERAPEUTIC MEDICAL PHYSICIST</p>

<div class="rpt-wb">
  <div class="rpt-disclaimer" role="note" aria-label="Educational and non-clinical regulatory notice">
    <strong>Educational &amp; Non-Clinical Regulatory Notice:</strong> This interactive workbench is provided strictly for nuclear medicine physics education, research demonstration, and methodology comparison aligned with published <strong>EANM (2022)</strong>, <strong>MIRD Pamphlets 20 &amp; 21</strong>, <strong>ICRP 107</strong>, <strong>Hänscheid (2018)</strong>, and <strong>Madsen (2018)</strong> literature. It is <strong>not</strong> a medical device or Software as a Medical Device (SaMD), is <strong>not</strong> CE-marked under EU MDR (Regulation (EU) 2017/745) or FDA-cleared, and must <strong>never</strong> be used for clinical patient dose calculation, treatment planning, or administered activity prescription. Clinical radiopharmaceutical dosimetry must always be performed using locally commissioned and QA-validated clinical software (per EANM guidelines and EU Council Directive 2013/59/Euratom) under an authorized nuclear medicine physician and Qualified Medical Physicist / Medical Physics Expert (QMP / MPE).
  </div>

  <div class="research-note">
    <strong>Answer-First Physics Summary:</strong> Quantitative <sup>177</sup>Lu-PSMA-617, <sup>177</sup>Lu-DOTATATE, and emerging <sup>161</sup>Tb radiopharmaceutical therapy (RPT) dosimetry links time–activity kinetics (<em>&Atilde;</em>, <em>T</em><sub>eff</sub>) to MIRD absorbed dose (<em>D = &Atilde; &times; S</em>) and biologically effective dose via the Lea–Catcheside protraction factor (<em>G = T</em><sub>rep</sub> / [<em>T</em><sub>rep</sub> + <em>T</em><sub>eff</sub>]). When multi-time-point (MTP) SPECT/CT is impractical, <strong>Hänscheid's single-time-point (STP) approximation</strong> (<code>&Atilde; = (2 / ln 2) &middot; A(t) &middot; t</code>) remains strictly within <strong>&plusmn;10%</strong> of exact mono-exponential integration across <strong><code>0.764 &le; t / T<sub>eff</sub> &le; 2.437</code></strong> (exact 0% error at <em>t = T</em><sub>eff</sub> and <em>t = 2T</em><sub>eff</sub>; peak +6.15% at <em>t = 1.443 T</em><sub>eff</sub>). Nuclear data constants (ICRP 107 / NuDat 3 / Durán 2020): <strong><sup>177</sup>Lu</strong> <em>T</em><sub>1/2</sub> = <code>6.6443 d</code> (159.46 h), &Delta;<sub>np</sub> = <code>0.1479 MeV/decay</code> (<code>85.31 mGy&middot;g/[MBq&middot;h]</code>); <strong><sup>161</sup>Tb</strong> <em>T</em><sub>1/2</sub> = <code>6.953 d</code> (166.87 h), &Delta;<sub>np</sub> = <code>0.2025 MeV/decay</code> (<code>116.80 mGy&middot;g/[MBq&middot;h]</code>, +36.9% macroscopic local electron energy). Companion to our <a href="/3d-rpt/">3D <sup>177</sup>Lu-PSMA Voxel Dosimetry Studio →</a> and <a href="/research/177lu-psma-personalized-voxel-dosimetry/">Dynamic PET + <code>egs_mird</code> Research Synthesis →</a>.
  </div>

  <nav class="lab-jump-nav" aria-label="Section navigation">
    <a class="lab-jump-pill" href="#rpt-workbench">Interactive Workbench (3 Tabs)</a>
    <a class="lab-jump-pill" href="#rpt-faqs">FAQs (EANM / STP / 161Tb)</a>
    <a class="lab-jump-pill" href="#primary-sources">Primary DOIs &amp; Companion Hub</a>
  </nav>

  <h2 id="rpt-workbench">1. Interactive <sup>177</sup>Lu &amp; <sup>161</sup>Tb Theranostics Dosimetry Workbench</h2>

  <div class="rpt-tabs" role="tablist" aria-label="Dosimetry workbench modules">
    <button type="button" class="rpt-tab-btn" role="tab" id="tab-mtp" aria-controls="panel-mtp" aria-selected="true" tabindex="0">1. MTP SPECT TAC &amp; MIRD Dose</button>
    <button type="button" class="rpt-tab-btn" role="tab" id="tab-stp" aria-controls="panel-stp" aria-selected="false" tabindex="-1">2. STP Hänscheid vs. Madsen &amp; Error Map</button>
    <button type="button" class="rpt-tab-btn" role="tab" id="tab-bed" aria-controls="panel-bed" aria-selected="false" tabindex="-1">3. Lea–Catcheside BED &amp; EBRT + RPT</button>
  </div>

  <!-- TAB 1: MTP TAC FITTER & MIRD DOSE -->
  <section class="rpt-panel" id="panel-mtp" role="tabpanel" aria-labelledby="tab-mtp">
    <h3 class="rpt-panel-title">Tab 1. Multi-Time-Point (MTP) Time–Activity Curve &amp; MIRD Absorbed Dose</h3>
    <div class="rpt-preset-row">
      <span class="rpt-preset-lbl">Illustrative Synthetic Teaching Presets (Literature-Typical, Zero PHI):</span>
      <button type="button" class="rpt-chip" id="mtp-pre-kid"><sup>177</sup>Lu-PSMA Kidneys (310 g)</button>
      <button type="button" class="rpt-chip" id="mtp-pre-tum"><sup>177</sup>Lu-DOTATATE Tumor (45 g)</button>
      <button type="button" class="rpt-chip" id="mtp-pre-tb"><sup>161</sup>Tb-PSMA Lesion (25 g)</button>
    </div>

    <div class="rpt-grid-inputs">
      <label class="rpt-field">
        <span>Radionuclide (ICRP 107 / NuDat 3)</span>
        <select id="mtp-iso">
          <option value="lu177" selected>177Lu (T1/2 = 6.6443 d · 85.31 mGy·g/MBq·h)</option>
          <option value="tb161">161Tb (T1/2 = 6.953 d · 116.80 mGy·g/MBq·h)</option>
        </select>
      </label>
      <label class="rpt-field">
        <span>Administered Activity, <em>A</em><sub>inj</sub> (GBq)</span>
        <input id="mtp-ainj" type="number" min="0.1" max="50" step="any" value="7.4">
      </label>
      <label class="rpt-field">
        <span>Dose Factor (<em>S</em>-Value) Model</span>
        <select id="mtp-smodel">
          <option value="local" selected>Local Electron Self-Dose (S = Δnp / m)</option>
          <option value="custom">Custom MIRD / OLINDA / IDAC S-Value</option>
        </select>
      </label>
      <label class="rpt-field" id="mtp-mass-wrap">
        <span>Target / Organ Mass, <em>m</em> (g)</span>
        <input id="mtp-mass" type="number" min="0.5" max="5000" step="any" value="310">
      </label>
      <label class="rpt-field" id="mtp-scust-wrap" hidden>
        <span>Custom <em>S</em>-Value (mGy / [MBq&middot;h])</span>
        <input id="mtp-scust" type="number" min="0.0001" max="1000" step="any" value="0.2752">
      </label>
      <label class="rpt-field">
        <span>Early Phase (0 &rarr; <em>t</em><sub>1</sub>) Model</span>
        <select id="mtp-early">
          <option value="linear" selected>Linear Ramp from 0 (0.5 · t1 · A1)</option>
          <option value="const">Constant A(t1) (t1 · A1, late t1 / rapid uptake)</option>
        </select>
      </label>
      <label class="rpt-field">
        <span>Tail Beyond Last Time Point</span>
        <select id="mtp-tail">
          <option value="eff" selected>Effective Clearance Tail (Fitted λeff, ≥ λphys)</option>
          <option value="phys">Physical Decay Tail (λphys — conservative)</option>
        </select>
      </label>
    </div>

    <div class="rpt-pts-wrap" tabindex="0" role="region" aria-label="SPECT measurement time points">
      <table class="rpt-pts-table">
        <thead>
          <tr>
            <th scope="col">Point</th>
            <th scope="col">Time Post-Injection, <em>t</em> (h)</th>
            <th scope="col">Measured Activity, <em>A</em>(<em>t</em>) (MBq)</th>
            <th scope="col">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr><th scope="row">#1</th><td><input id="t1" type="number" min="0.1" max="1000" step="any" value="4" aria-label="Point 1 time post-injection in hours"></td><td><input id="a1" type="number" min="0.01" max="100000" step="any" value="185" aria-label="Point 1 measured activity in MBq"></td><td>Early uptake / wash-in</td></tr>
          <tr><th scope="row">#2</th><td><input id="t2" type="number" min="0.1" max="1000" step="any" value="24" aria-label="Point 2 time post-injection in hours"></td><td><input id="a2" type="number" min="0.01" max="100000" step="any" value="152" aria-label="Point 2 measured activity in MBq"></td><td>Day 1 SPECT/CT</td></tr>
          <tr><th scope="row">#3 (opt.)</th><td><input id="t3" type="number" min="0.1" max="1000" step="any" value="72" aria-label="Point 3 time post-injection in hours"></td><td><input id="a3" type="number" min="0.01" max="100000" step="any" value="76" aria-label="Point 3 measured activity in MBq"></td><td>Day 3 SPECT/CT (optional for 2-pt fit)</td></tr>
          <tr><th scope="row">#4 (opt.)</th><td><input id="t4" type="number" min="0.1" max="1000" step="any" value="168" aria-label="Point 4 time post-injection in hours"></td><td><input id="a4" type="number" min="0.01" max="100000" step="any" value="19" aria-label="Point 4 measured activity in MBq"></td><td>Day 7 SPECT/CT (leave blank for 3-pt fit)</td></tr>
        </tbody>
      </table>
    </div>

    <p id="mtp-err" class="rpt-alert-msg" role="alert" hidden></p>
    <p id="mtp-warn" class="rpt-warn-msg" role="status" hidden></p>

    <div id="mtp-results" class="rpt-results-wrap">
      <div class="rpt-kpi-grid">
        <div class="rpt-kpi">
          <span class="rpt-kpi-lbl">Time-Integrated Activity (<em>&Atilde;</em>)</span>
          <strong class="rpt-kpi-val" id="mtp-atilde">15,122 MBq&middot;h</strong>
          <span class="rpt-kpi-sub" id="mtp-tiac">TIAC &atilde; = 2.043 h</span>
        </div>
        <div class="rpt-kpi">
          <span class="rpt-kpi-lbl">Fitted <em>T</em><sub>eff</sub> &amp; <em>T</em><sub>bio</sub></span>
          <strong class="rpt-kpi-val" id="mtp-teff">49.2 h</strong>
          <span class="rpt-kpi-sub" id="mtp-tbio">Tbio = 71.2 h · R² = 0.999</span>
        </div>
        <div class="rpt-kpi">
          <span class="rpt-kpi-lbl">MIRD Absorbed Dose (<em>D</em>)</span>
          <strong class="rpt-kpi-val" id="mtp-dose">4.16 Gy</strong>
          <span class="rpt-kpi-sub" id="mtp-dpga">0.562 Gy / GBq</span>
        </div>
        <div class="rpt-kpi">
          <span class="rpt-kpi-lbl">Applied <em>S</em>-Value &amp; Tail Share</span>
          <strong class="rpt-kpi-val" id="mtp-sval">0.2752 mGy/(MBq&middot;h)</strong>
          <span class="rpt-kpi-sub" id="mtp-tailshare">Tail = 8.9% of &Atilde;</span>
        </div>
      </div>

      <div class="rpt-chart-box" aria-live="off">
        <p class="rpt-chart-title">Time–Activity Curve (TAC): Trapezoidal Integration + Terminal Exponential Tail</p>
        <svg id="mtp-svg" class="rpt-chart-svg" viewBox="0 0 760 270" role="img" aria-label="Time-activity curve plot showing measured SPECT activities and exponential tail"></svg>
      </div>

      <p class="rpt-detail-box" id="mtp-detail" aria-live="polite">Trapezoidal integration from t = 0 (linear uptake to t1 = 4.0 h) through t4 = 168.0 h plus effective clearance tail (Teff = 49.2 h) yields Ã = 15,122 MBq·h (tail = 8.9%). Mono-exponential clearance fit gives Teff = 49.2 h (Tbio = 71.2 h · R² = 0.999). With local electron self-dose S = 0.2752 mGy/(MBq·h) (m = 310 g, 177Lu), estimated absorbed dose is 4.16 Gy (0.562 Gy/GBq).</p>
      <p class="rpt-caveat-box"><strong>Model Scope &amp; Simplifying Assumptions:</strong> (1) <em>Local self-dose:</em> assumes uniform soft-tissue density, homogeneous activity, and complete local non-penetrating electron absorption (&phi;<sub>np</sub> = 1), neglecting photon self-dose (~2–4% for <sup>177</sup>Lu; ~5–8% for <sup>161</sup>Tb low-energy X/gamma emissions in large organs), cross-organ irradiation, and SPECT quantitative calibration / partial-volume effects (PVE) in small lesions. (2) <em><sup>161</sup>Tb microdosimetry:</em> macroscopic organ-averaged absorbed dose does not capture subcellular localization (membrane vs. cytoplasm vs. nucleus) or potential elevated RBE of short-range conversion and Auger electrons (Hindié et al., 2016). (3) <em>TAC kinetics:</em> early 0 &rarr; <em>t</em><sub>1</sub> integration depends on initial sampling kinetics; terminal extrapolation uses unweighted log-linear OLS bounded by physical decay (&lambda;<sub>tail</sub> &ge; &lambda;<sub>phys</sub>) rather than multi-exponential AICc nonlinear regression (EANM 2022). For patient-specific voxel dosimetry, use custom MIRD/OLINDA/IDAC <em>S</em>-values or Monte Carlo simulation (e.g., <code>egs_mird</code>; Duong et al., <em>Front Oncol</em> 2025).</p>
    </div>
  </section>

  <!-- TAB 2: STP HÄNSCHEID VS MADSEN -->
  <section class="rpt-panel" id="panel-stp" role="tabpanel" aria-labelledby="tab-stp" hidden>
    <h3 class="rpt-panel-title">Tab 2. Single-Time-Point (STP) Dosimetry: Hänscheid (2018) vs. Madsen (2018)</h3>
    <div class="rpt-preset-row">
      <span class="rpt-preset-lbl">Illustrative Synthetic STP Presets (Literature-Typical, Zero PHI):</span>
      <button type="button" class="rpt-chip" id="stp-pre-psma"><sup>177</sup>Lu-PSMA Kidney @ 48 h</button>
      <button type="button" class="rpt-chip" id="stp-pre-dota"><sup>177</sup>Lu-DOTATATE Kidney @ 96 h</button>
      <button type="button" class="rpt-chip" id="stp-pre-tb"><sup>161</sup>Tb-PSMA Lesion @ 72 h</button>
    </div>

    <div class="rpt-grid-inputs">
      <label class="rpt-field">
        <span>Radionuclide</span>
        <select id="stp-iso">
          <option value="lu177" selected>177Lu (T1/2 = 159.46 h · 85.31 mGy·g/MBq·h)</option>
          <option value="tb161">161Tb (T1/2 = 166.87 h · 116.80 mGy·g/MBq·h)</option>
        </select>
      </label>
      <label class="rpt-field">
        <span>Single SPECT Time, <em>t</em><sub>meas</sub> (h)</span>
        <input id="stp-t" type="number" min="1" max="500" step="any" value="48">
      </label>
      <label class="rpt-field">
        <span>Measured Activity, <em>A</em>(<em>t</em><sub>meas</sub>) (MBq)</span>
        <input id="stp-a" type="number" min="0.01" max="100000" step="any" value="105">
      </label>
      <label class="rpt-field">
        <span>Target / Organ Mass, <em>m</em> (g)</span>
        <input id="stp-m" type="number" min="0.5" max="5000" step="any" value="310">
      </label>
      <label class="rpt-field">
        <span>Population Prior <em>T</em><sub>eff,pop</sub> (h, Madsen)</span>
        <input id="stp-tpop" type="number" min="1" max="159.46" step="any" value="45">
      </label>
      <label class="rpt-field">
        <span>True Patient <em>T</em><sub>eff,true</sub> (h, Sensitivity)</span>
        <input id="stp-ttrue" type="number" min="1" max="159.46" step="any" value="42">
      </label>
    </div>

    <p id="stp-err" class="rpt-alert-msg" role="alert" hidden></p>

    <div id="stp-results" class="rpt-results-wrap">
      <div class="rpt-kpi-grid">
        <div class="rpt-kpi">
          <span class="rpt-kpi-lbl">Hänscheid (2018) <em>&Atilde;</em><sub>H</sub> &amp; Dose</span>
          <strong class="rpt-kpi-val" id="stp-h-val">14,542 MBq&middot;h · 4.00 Gy</strong>
          <span class="rpt-kpi-sub rpt-st-ok" id="stp-h-err">Error vs. true mono-exp: +3.5%</span>
        </div>
        <div class="rpt-kpi">
          <span class="rpt-kpi-lbl">Madsen (2018) <em>&Atilde;</em><sub>M</sub> &amp; Dose</span>
          <strong class="rpt-kpi-val" id="stp-m-val">14,278 MBq&middot;h · 3.93 Gy</strong>
          <span class="rpt-kpi-sub rpt-st-ok" id="stp-m-err">Error vs. true mono-exp: +1.6%</span>
        </div>
        <div class="rpt-kpi">
          <span class="rpt-kpi-lbl">Exact Mono-Exp (at <em>T</em><sub>eff,true</sub>)</span>
          <strong class="rpt-kpi-val" id="stp-e-val">14,049 MBq&middot;h · 3.87 Gy</strong>
          <span class="rpt-kpi-sub" id="stp-ratio">t / Teff,true = 1.143</span>
        </div>
        <div class="rpt-kpi">
          <span class="rpt-kpi-lbl">Hänscheid &plusmn;10% Window Check</span>
          <strong class="rpt-kpi-val rpt-st-ok" id="stp-win">Inside &plusmn;10% Window</strong>
          <span class="rpt-kpi-sub">Optimal: 0.764 &le; t / Teff &le; 2.437</span>
        </div>
      </div>

      <div class="rpt-chart-box" aria-live="off">
        <p class="rpt-chart-title">Analytical Hänscheid Relative Error &epsilon;(x) = 2x&middot;2<sup>&minus;x</sup> &minus; 1 vs. t / T<sub>eff</sub> (Shaded Green: &plusmn;10% Window)</p>
        <svg id="stp-svg" class="rpt-chart-svg" viewBox="0 0 760 270" role="img" aria-label="Hänscheid single-time-point relative error curve versus t over Teff"></svg>
      </div>

      <p class="rpt-detail-box" id="stp-detail" aria-live="polite">At t = 48.0 h with true Teff = 42.0 h (t / Teff = 1.143), the measurement lies well inside Hänscheid's exact ±10% accuracy band (0.764–2.437). Hänscheid (2018) estimates Ã = 14,542 MBq·h (+3.5% vs. exact mono-exponential 14,049 MBq·h), while Madsen (2018) with population prior Teff,pop = 45.0 h gives 14,278 MBq·h (+1.6%).</p>
      <p class="rpt-caveat-box"><strong>STP &amp; Self-Dose Methodological Caveats:</strong> (1) <em>Mono-exponential assumption:</em> the analytical curve &epsilon;(<em>x</em>) = 2<em>x</em>&middot;2<sup>&minus;<em>x</em></sup> &minus; 1 is strictly exact only for instantaneous-uptake mono-exponential washout; prolonged uptake (slow-clearing tumors or early &lt; 24 h SPECT) and bi-exponential / multi-exponential clearance introduce additional bias not captured by this curve. (2) <em>Population prior sensitivity:</em> Madsen (2018) accuracy degrades when a patient's true <em>T</em><sub>eff</sub> diverges substantially from the cohort median <em>T</em><sub>eff,pop</sub>. (3) <em>Dose conversion:</em> absorbed dose (Gy) uses local non-penetrating electron self-dose (<em>S</em> = &Delta;<sub>np</sub> / <em>m</em>, &phi;<sub>np</sub> = 1), excluding photon self-dose, cross-organ irradiation, PVE, and <sup>161</sup>Tb subcellular Auger/IC microdosimetry.</p>
    </div>
  </section>

  <!-- TAB 3: LEA-CATCHESIDE BED & COMBINED EBRT + RPT -->
  <section class="rpt-panel" id="panel-bed" role="tabpanel" aria-labelledby="tab-bed" hidden>
    <h3 class="rpt-panel-title">Tab 3. Radiopharmaceutical Lea–Catcheside BED &amp; Combined EBRT + RPT</h3>
    <div class="rpt-preset-row">
      <span class="rpt-preset-lbl">Illustrative Synthetic Radiobiology Presets (Literature-Typical, Zero PHI):</span>
      <button type="button" class="rpt-chip" id="bed-pre-kid">Kidneys — MIRD 20 (4 &times; 5.0 Gy)</button>
      <button type="button" class="rpt-chip" id="bed-pre-tum">Prostate Tumor — <sup>177</sup>Lu-PSMA (6 &times; 12.0 Gy)</button>
      <button type="button" class="rpt-chip" id="bed-pre-comb">Combined EBRT + <sup>177</sup>Lu-PSMA Boost</button>
    </div>

    <div class="rpt-grid-inputs">
      <label class="rpt-field">
        <span>RPT Dose per Cycle, <em>D</em><sub>cycle</sub> (Gy)</span>
        <input id="bed-dcyc" type="number" min="0" max="200" step="any" value="5.0">
      </label>
      <label class="rpt-field">
        <span>Number of RPT Cycles, <em>N</em><sub>cycles</sub></span>
        <input id="bed-ncyc" type="number" min="1" max="12" step="1" value="4">
      </label>
      <label class="rpt-field">
        <span>Effective Half-Life, <em>T</em><sub>eff</sub> (h, radionuclide-agnostic)</span>
        <input id="bed-teff" type="number" min="0.5" max="500" step="any" value="45">
      </label>
      <label class="rpt-field">
        <span>Sublethal Repair Half-Time, <em>T</em><sub>rep</sub> (h)</span>
        <input id="bed-trep" type="number" min="0.1" max="20" step="any" value="2.8">
      </label>
      <label class="rpt-field">
        <span>Tissue &alpha;/&beta; Ratio (Gy)</span>
        <input id="bed-ab" type="number" min="0.5" max="20" step="any" value="2.6">
      </label>
      <label class="rpt-field">
        <span>Optional EBRT Fractions, <em>N</em><sub>EBRT</sub></span>
        <input id="bed-nebrt" type="number" min="0" max="50" step="1" value="0">
      </label>
      <label class="rpt-field">
        <span>Optional EBRT Dose/Fx, <em>d</em><sub>EBRT</sub> (Gy)</span>
        <input id="bed-debrt" type="number" min="0" max="30" step="any" value="2.0">
      </label>
    </div>

    <p id="bed-err" class="rpt-alert-msg" role="alert" hidden></p>

    <div id="bed-results" class="rpt-results-wrap">
      <div class="rpt-kpi-grid">
        <div class="rpt-kpi">
          <span class="rpt-kpi-lbl">Lea–Catcheside Factor (<em>G</em>)</span>
          <strong class="rpt-kpi-val" id="bed-g">0.0586</strong>
          <span class="rpt-kpi-sub" id="bed-rates">&lambda;eff = 0.0154 · &mu; = 0.2476 h⁻¹</span>
        </div>
        <div class="rpt-kpi">
          <span class="rpt-kpi-lbl">RPT Physical Dose &amp; BED</span>
          <strong class="rpt-kpi-val" id="bed-rpt">20.0 Gy &rarr; 22.3 Gy₂.₆</strong>
          <span class="rpt-kpi-sub" id="bed-rpt-eqd">RPT EQD2 = 12.6 Gy</span>
        </div>
        <div class="rpt-kpi">
          <span class="rpt-kpi-lbl">EBRT Physical Dose &amp; BED</span>
          <strong class="rpt-kpi-val" id="bed-ebrt">0.0 Gy &rarr; 0.0 Gy₂.₆</strong>
          <span class="rpt-kpi-sub" id="bed-ebrt-eqd">EBRT EQD2 = 0.0 Gy</span>
        </div>
        <div class="rpt-kpi">
          <span class="rpt-kpi-lbl">Combined Cumulative BED / EQD2</span>
          <strong class="rpt-kpi-val" id="bed-tot">22.3 Gy₂.₆ / 12.6 Gy</strong>
          <span class="rpt-kpi-sub" id="bed-note">Total physical = 20.0 Gy</span>
        </div>
      </div>

      <div class="rpt-chart-box" aria-live="off">
        <p class="rpt-chart-title">Dose Comparison: Physical Dose vs. EQD2 vs. Lea–Catcheside BED (RPT + Optional EBRT)</p>
        <svg id="bed-svg" class="rpt-chart-svg" viewBox="0 0 760 210" role="img" aria-label="Horizontal bar chart comparing physical dose, EQD2, and BED"></svg>
      </div>

      <p class="rpt-detail-box" id="bed-detail" aria-live="polite">With Teff = 45.0 h and Trep = 2.8 h, the Lea–Catcheside protraction factor is G = 0.0586 (continuous low-dose-rate delivery allows substantial sublethal damage repair during irradiation). Across 4 cycles of 5.0 Gy (20.0 Gy total RPT), BED_RPT = 22.3 Gy₂.₆ (EQD2 = 12.6 Gy). Historical educational benchmark (not a clinical limit): MIRD Pamphlet 20 discusses renal BED thresholds of ~28 Gy₂.₆ (with risk factors) and ~40 Gy₂.₆ (without risk factors), derived primarily from ⁹⁰Y-DOTATOC PRRT cohorts.</p>
      <p class="rpt-caveat-box"><strong>Radiobiology Scope &amp; Modeling Assumptions:</strong> (1) <em>Instantaneous-uptake mono-exponential dose rate:</em> <em>G</em> = &lambda;<sub>eff</sub> / (&lambda;<sub>eff</sub> + &mu;) = <em>T</em><sub>rep</sub> / (<em>T</em><sub>rep</sub> + <em>T</em><sub>eff</sub>) assumes rapid uptake (<em>T</em><sub>uptake</sub> &ll; <em>T</em><sub>eff</sub>) and mono-exponential clearance; finite uptake lowers <em>G</em> further. (2) <em>Inter-cycle repair &amp; omitted repopulation:</em> assumes complete sublethal repair between RPT cycles (and between EBRT and RPT phases) and omits tumor/normal-tissue repopulation kinetics (kick-off time <em>T</em><sub>k</sub> and proliferation rate &gamma; / <em>T</em><sub>pot</sub>), which can be material over multi-month treatment courses. (3) <em>Parameter &amp; spatial uncertainty:</em> organ/tumor &alpha;/&beta; and <em>T</em><sub>rep</sub> carry substantial clinical uncertainty (mono-exponential repair simplification), and scalar summation BED<sub>RPT</sub> + BED<sub>EBRT</sub> assumes co-registered, spatially uniform dose overlap. For combined EBRT + TRT simulation context, see Duong et al. (<em>J Nucl Med</em> 2024;65(Suppl 2):242528).</p>
    </div>
  </section>

  <h2 id="rpt-faqs">2. Frequently Asked Questions (<sup>177</sup>Lu / <sup>161</sup>Tb STP, MTP &amp; BED Dosimetry)</h2>

  <div class="rpt-faq-list">
    <div class="rpt-faq-item">
      <h3>What is the exact ±10% accuracy window of Hänscheid's (2018) single-time-point approximation?</h3>
      <p>For instantaneous-uptake mono-exponential clearance, Hänscheid's estimator Ã_H = (2 / ln 2) · A(t) · t has relative error ε(x) = 2x · 2^(-x) − 1 where x = t / T_eff. Solving |ε(x)| ≤ 0.10 yields the exact interval 0.7644 ≤ t / T_eff ≤ 2.4373, with 0% error at x = 1 and x = 2 and a maximum overestimation of +6.15% at x = 1 / ln 2 ≈ 1.4427.</p>
    </div>
    <div class="rpt-faq-item">
      <h3>How does Madsen (2018) differ from Hänscheid (2018) in single-time-point SPECT dosimetry?</h3>
      <p>Hänscheid (2018) requires no prior half-life assumption and stays within ±10% across roughly 0.76–2.44 effective half-lives, making it robust around 48–96 h for 177Lu kidneys and tumors. Madsen (2018) scales a single measurement using a cohort population effective half-life T_eff,pop via Ã_M = A(t) · (T_eff,pop / ln 2) · 2^(t / T_eff,pop), which can achieve smaller errors when the individual patient's clearance stays close to T_eff,pop—even outside Hänscheid's window—but degrades when patient kinetics deviate strongly from the population prior.</p>
    </div>
    <div class="rpt-faq-item">
      <h3>Why does 161Tb deliver +36.9% more macroscopic local electron energy per decay than 177Lu?</h3>
      <p>Per ICRP Publication 107 nuclear decay data, 161Tb (T_1/2 = 6.953 d per Durán et al. 2020) emits both beta particles and a high abundance of low-energy internal conversion (IC) and Auger electrons, giving total non-penetrating electron energy Δ_np = 0.2025 MeV/decay (116.80 mGy·g/[MBq·h]) versus 0.1479 MeV/decay (85.31 mGy·g/[MBq·h]) for 177Lu (+36.9%). In microscopic clusters and single cells, short-range Auger/IC electrons can further amplify subcellular dose deposition beyond macroscopic organ-averaged MIRD self-dose (Hindié et al., 2016).</p>
    </div>
    <div class="rpt-faq-item">
      <h3>Why must multi-time-point TAC tail extrapolation be bounded by physical decay (λ_tail ≥ λ_phys)?</h3>
      <p>In multi-time-point SPECT/CT dosimetry, measurement noise or slow ongoing tumor uptake can produce an apparent log-linear clearance rate slower than physical radioactive decay (apparent T_eff > T_phys). Integrating such a tail to infinity is unphysical (implying unbounded biological influx) and severely inflates Ã and absorbed dose. Per EANM (2022) guidance, terminal tail decay must be bounded by physical decay (λ_tail ≥ λ_phys).</p>
    </div>
    <div class="rpt-faq-item">
      <h3>Why is radiopharmaceutical BED much closer to physical dose than EBRT BED?</h3>
      <p>Because radiopharmaceutical therapy delivers dose continuously over days (typical T_eff = 40–70 h) while tissue sublethal DNA repair proceeds over a few hours (T_rep ≈ 1.5–2.8 h), the Lea–Catcheside protraction factor G = T_rep / (T_rep + T_eff) is very small (typically 0.02–0.07). This strongly suppresses the quadratic dose term (G · d² / [α/β]) compared with acute EBRT fractions where G ≈ 1.</p>
    </div>
  </div>

  <h2 id="primary-sources">3. Primary Peer-Reviewed Literature, Nuclear Data &amp; Regulatory Standards</h2>
  <div class="rpt-ref-wrap" tabindex="0" role="region" aria-label="Primary Peer-Reviewed Literature and Standards">
    <table class="rpt-ref-table">
      <thead>
        <tr>
          <th scope="col">Standard / Study</th>
          <th scope="col">Primary Citation / Source</th>
          <th scope="col">Verified DOI / Identifier</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Hänscheid STP (2018)</strong></td>
          <td>Hänscheid H, Lapa C, Buck AK, Lassmann M, Werner RA. Dose mapping after endoradiotherapy with <sup>177</sup>Lu-DOTATATE/DOTATOC by a single measurement after 4 days. <em>J Nucl Med.</em> 2018;59(1):75–81.</td>
          <td><a href="https://doi.org/10.2967/jnumed.117.193706" target="_blank" rel="noopener"><code>10.2967/jnumed.117.193706</code></a></td>
        </tr>
        <tr>
          <td><strong>Madsen STP (2018)</strong></td>
          <td>Madsen MT, Menda Y, O'Dorisio TM, O'Dorisio MS. Technical Note: Single time point dose estimate for exponential clearance. <em>Med Phys.</em> 2018;45(5):2318–2324.</td>
          <td><a href="https://doi.org/10.1002/mp.12886" target="_blank" rel="noopener"><code>10.1002/mp.12886</code></a></td>
        </tr>
        <tr>
          <td><strong>EANM <sup>177</sup>Lu Guidelines (2022)</strong></td>
          <td>Sjögreen Gleisner K, Chouin N, Gabina PM, et al. EANM dosimetry committee recommendations for dosimetry of <sup>177</sup>Lu-labelled somatostatin-receptor- and PSMA-targeting ligands. <em>Eur J Nucl Med Mol Imaging.</em> 2022;49(6):1778–1809.</td>
          <td><a href="https://doi.org/10.1007/s00259-022-05727-7" target="_blank" rel="noopener"><code>10.1007/s00259-022-05727-7</code></a></td>
        </tr>
        <tr>
          <td><strong>MIRD Pamphlet No. 21 (2009)</strong></td>
          <td>Bolch WE, Eckerman KF, Sgouros G, Thomas SR. MIRD Pamphlet No. 21: A generalized schema for radiopharmaceutical dosimetry—standardization of nomenclature. <em>J Nucl Med.</em> 2009;50(3):477–484.</td>
          <td><a href="https://doi.org/10.2967/jnumed.108.056036" target="_blank" rel="noopener"><code>10.2967/jnumed.108.056036</code></a></td>
        </tr>
        <tr>
          <td><strong>MIRD Pamphlet No. 20 (2008)</strong></td>
          <td>Wessels BW, Konijnenberg MW, Dale RG, et al. MIRD Pamphlet No. 20: The effect of model assumptions on kidney dosimetry and response—implications for radionuclide therapy. <em>J Nucl Med.</em> 2008;49(11):1884–1899.</td>
          <td><a href="https://doi.org/10.2967/jnumed.108.053173" target="_blank" rel="noopener"><code>10.2967/jnumed.108.053173</code></a></td>
        </tr>
        <tr>
          <td><strong>Dale Protracted LQ (1985)</strong></td>
          <td>Dale RG. The application of the linear-quadratic dose-effect equation to fractionated and protracted radiotherapy. <em>Br J Radiol.</em> 1985;58(690):515–528.</td>
          <td><a href="https://doi.org/10.1259/0007-1285-58-690-515" target="_blank" rel="noopener"><code>10.1259/0007-1285-58-690-515</code></a></td>
        </tr>
        <tr>
          <td><strong>ICRP Publication 107 (2008)</strong></td>
          <td>Eckerman K, Endo A. ICRP Publication 107: Nuclear Decay Data for Dosimetric Calculations (Annex A: Radionuclides of the ICRP-07 collection). <em>Ann ICRP.</em> 2008;38(3):35–96.</td>
          <td><a href="https://doi.org/10.1016/j.icrp.2008.10.002" target="_blank" rel="noopener"><code>10.1016/j.icrp.2008.10.002</code></a></td>
        </tr>
        <tr>
          <td><strong><sup>161</sup>Tb Half-Life Metrology (2020)</strong></td>
          <td>Durán MT, Juget F, Nedjadi Y, et al. Determination of <sup>161</sup>Tb half-life by three measurement methods (<em>T</em><sub>1/2</sub> = 6.953(2) d). <em>Appl Radiat Isot.</em> 2020;159:109085.</td>
          <td><a href="https://doi.org/10.1016/j.apradiso.2020.109085" target="_blank" rel="noopener"><code>10.1016/j.apradiso.2020.109085</code></a></td>
        </tr>
        <tr>
          <td><strong><sup>161</sup>Tb Microdosimetry (2016)</strong></td>
          <td>Hindié E, Zanotti-Fregonara P, Quinto MA, Morgat C, Champion C. Dose deposits from <sup>90</sup>Y, <sup>177</sup>Lu, <sup>111</sup>In, and <sup>161</sup>Tb in micrometastases of various sizes: Implications for radiopharmaceutical therapy. <em>J Nucl Med.</em> 2016;57(5):759–764.</td>
          <td><a href="https://doi.org/10.2967/jnumed.115.170423" target="_blank" rel="noopener"><code>10.2967/jnumed.115.170423</code></a></td>
        </tr>
        <tr>
          <td><strong>Pre-Treatment <sup>177</sup>Lu-PSMA (2025)</strong></td>
          <td>Duong TT, et al. A proof-of-concept study of personalized dosimetry for targeted radioligand therapy using pre-treatment diagnostic dynamic PET/CT and Monte Carlo simulation. <em>Front Oncol.</em> 2025;15:1600821.</td>
          <td><a href="https://doi.org/10.3389/fonc.2025.1600821" target="_blank" rel="noopener"><code>10.3389/fonc.2025.1600821</code></a></td>
        </tr>
        <tr>
          <td><strong>Combined EBRT + TRT (2024)</strong></td>
          <td>Duong TT, et al. Combining targeted radionuclide therapy with external beam radiotherapy for prostate cancer: A dosimetric and radiobiological simulation study. <em>J Nucl Med.</em> 2024;65(Suppl 2):242528.</td>
          <td><code>SNMMI 2024 #242528</code></td>
        </tr>
        <tr>
          <td><strong>Nuclear Data &amp; EU Standard</strong></td>
          <td>National Nuclear Data Center (NNDC) NuDat 3.0 (Brookhaven National Laboratory, <sup>177</sup>Lu <em>T</em><sub>1/2</sub> = 6.6443 d); Council Directive 2013/59/Euratom (<em>Official Journal of the European Union</em>, L 13, 17.1.2014).</td>
          <td><code>NNDC NuDat 3.0 · 2013/59/Euratom</code></td>
        </tr>
      </tbody>
    </table>
  </div>

  <h3>Companion Radiotheranostics &amp; Medical Physics Workbenches</h3>
  <ul>
    <li><strong>3D Radiotheranostics Studios:</strong> <a href="/3d-rpt/">3D <sup>177</sup>Lu-PSMA-617 Voxel Dosimetry Studio (Dynamic PET + <code>egs_mird</code>)</a> · <a href="/rpt-multiscale/">Multiscale <sup>177</sup>Lu vs. <sup>225</sup>Ac Microdosimetry Studio</a> · <a href="/research/177lu-psma-personalized-voxel-dosimetry/"><sup>177</sup>Lu-PSMA Research Synthesis Guide</a></li>
    <li><strong>Brachytherapy, Decay &amp; Radiobiology:</strong> <a href="/research/brachytherapy-radiotheranostics-decay-calculator/">14-Isotope Decay, Air-Kerma &amp; MIRD Calculator</a> · <a href="/research/bed-eqd2-gap-compensation-radiobiology-calculator/">BED, EQD2, EBRT-HDR Boost &amp; Gap Compensation Calculator</a></li>
    <li><strong>External Beam QA &amp; SBRT Physics:</strong> <a href="/research/aapm-tg51-iaea-trs398-dosimetry-workbench/">AAPM TG-51 vs. IAEA TRS-398 Dosimetry Calculator</a> · <a href="/research/aapm-tg142-tg198-mppg8b-linac-qa-tolerances/">TG-142 vs. MPPG 8.b LINAC QA Explorer</a> · <a href="/research/sbrt-conventional-oar-dose-constraints/">22-OAR Constraints (TG-101 / HyTEC / QUANTEC)</a> · <a href="/innovation/">All 15 Labs &amp; 7 Calculators (Innovation Hub)</a></li>
  </ul>

  <div class="rpt-cite-box">
    <div class="rpt-cite-hdr">
      <strong>Cite This Educational Workbench (APA &amp; BibTeX)</strong>
      <div class="rpt-cite-btns">
        <button type="button" class="rpt-chip" id="copy-apa">Copy APA</button>
        <button type="button" class="rpt-chip" id="copy-bib">Copy BibTeX</button>
      </div>
    </div>
    <p class="rpt-cite-apa" id="apa-txt">Duong, T.-T. (2026). <em>177Lu &amp; 161Tb Theranostics Dosimetry Workbench: Single-Time-Point (Hänscheid / Madsen), Multi-Time-Point TAC &amp; Lea–Catcheside BED</em> [Interactive educational web reference]. ThanhTaiDuong.com. https://thanhtaiduong.com/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/</p>
    <pre class="rpt-cite-bib" id="bib-txt" tabindex="0">@misc{duong2026lu177workbench,
  author = {Duong, Thanh-Tai},
  title  = {177Lu and 161Tb Theranostics Dosimetry Workbench: STP (H{\"a}nscheid/Madsen), MTP TAC and Lea--Catcheside BED},
  year   = {2026},
  url    = {https://thanhtaiduong.com/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/},
  note   = {Educational nuclear medicine physics reference tool}
}</pre>
  </div>

  <div class="rpt-gov-footer">
    <strong>Independence, Scope &amp; Zero-PHI Attestation:</strong> This workbench is an independent personal educational tool authored by Thanh-Tai Duong, Ph.D., and is not affiliated with or endorsed by EANM, SNMMI, MIRD, AAPM, ICRP, or any current or past clinical employer, hospital, or academic institution. All presets are illustrative synthetic literature-typical teaching parameters. All calculations execute 100% client-side in your browser; zero patient health information (PHI) is collected, stored, or transmitted.
  </div>
</div>

<style>
.rpt-breadcrumb{font-size:0.82rem;color:var(--acad-muted,#475569);margin-bottom:0.65rem;}
.rpt-breadcrumb a{color:var(--acad-navy,#1b365d);text-decoration:none;}
.rpt-breadcrumb a:hover{text-decoration:underline;}
.rpt-wb{
  --r-surface:var(--acad-surface,#ffffff);--r-subtle:var(--acad-surface-subtle,#f1f5f9);
  --r-text:var(--acad-text,#0f172a);--r-heading:var(--acad-heading,#0f172a);
  --r-muted:var(--acad-muted,#475569);--r-accent:#0f766e;--r-border:var(--acad-border,#cbd5e1);
  --r-border-ctl:#64748b;--r-ok:#047857;--r-warn:#92400e;--r-alert:#b91c1c;
  --r-grid:#cbd5e1;--r-chart-bg:#ffffff;--r-curve-main:#0f766e;--r-curve-sec:#1d4ed8;
  --r-band-ok:rgba(4,120,87,0.12);--r-band-sec:rgba(29,78,216,0.14);
}
[data-theme="dark"] .rpt-breadcrumb a{color:#5eead4;}
[data-theme="dark"] .rpt-wb{
  --r-surface:#162033;--r-subtle:#1e293b;--r-text:#f8fafc;--r-heading:#f8fafc;
  --r-muted:#94a3b8;--r-accent:#2dd4bf;--r-border:#334155;--r-border-ctl:#7c8fa8;
  --r-ok:#34d399;--r-warn:#fbbf24;--r-alert:#f87171;--r-grid:#334155;--r-chart-bg:#0f172a;
  --r-curve-main:#2dd4bf;--r-curve-sec:#60a5fa;--r-band-ok:rgba(52,211,153,0.16);
  --r-band-sec:rgba(96,165,250,0.22);
}
.rpt-disclaimer{border-left:4px solid #b45309;background:var(--r-subtle);border-top:1px solid var(--r-border);border-right:1px solid var(--r-border);border-bottom:1px solid var(--r-border);padding:0.85rem 1rem;border-radius:6px;margin:0.8rem 0 1.05rem;font-size:0.86rem;line-height:1.55;color:var(--r-text);}
[data-theme="dark"] .rpt-disclaimer{background:rgba(180,83,9,0.16);border-color:#d97706;color:#f8fafc;}
.rpt-tabs{display:flex;flex-wrap:wrap;gap:0.45rem;margin:0.75rem 0 1rem;border-bottom:2px solid var(--r-border);padding-bottom:0.65rem;}
.rpt-tab-btn{min-height:40px;padding:0.45rem 0.9rem;border-radius:8px;border:1px solid var(--r-border-ctl);background:var(--r-surface);color:var(--r-text);font-size:0.85rem;font-weight:700;cursor:pointer;line-height:1.25;}
.rpt-tab-btn:hover{border-color:var(--r-accent);color:var(--r-accent);}
.rpt-tab-btn[aria-selected="true"]{background:#0f766e;border-color:#0f766e;color:#ffffff;}
.rpt-panel{background:var(--r-surface);border:1px solid var(--r-border);border-radius:10px;padding:1.05rem 1.15rem;margin-bottom:1.25rem;color:var(--r-text);}
.rpt-panel[hidden]{display:none !important;}
.rpt-panel-title{margin:0 0 0.75rem;font-size:1.08rem;color:var(--r-heading);}
.rpt-preset-row{display:flex;flex-wrap:wrap;gap:0.45rem;align-items:center;margin-bottom:0.9rem;}
.rpt-preset-lbl{font-size:0.79rem;font-weight:700;color:var(--r-muted);}
.rpt-chip{min-height:34px;padding:0.28rem 0.7rem;border-radius:999px;border:1px solid var(--r-border-ctl);background:var(--r-subtle);color:var(--r-text);font-size:0.79rem;font-weight:600;cursor:pointer;}
.rpt-chip:hover{border-color:var(--r-accent);color:var(--r-accent);}
.rpt-grid-inputs{display:grid;grid-template-columns:repeat(auto-fit,minmax(185px,1fr));gap:0.75rem;margin-bottom:0.9rem;align-items:end;}
.rpt-field{display:flex;flex-direction:column;gap:0.24rem;font-size:0.78rem;font-weight:600;color:var(--r-muted);min-width:0;}
.rpt-field input,.rpt-field select{min-height:38px;padding:0.35rem 0.55rem;border:1px solid var(--r-border-ctl);border-radius:6px;background:var(--r-surface);color:var(--r-text);font-size:0.87rem;width:100%;max-width:100%;box-sizing:border-box;}
.rpt-field[hidden]{display:none !important;}
.rpt-pts-wrap{overflow-x:auto;border:1px solid var(--r-border);border-radius:8px;margin-bottom:0.9rem;}
.rpt-pts-table{width:100%;border-collapse:collapse;border:0;font-size:0.84rem;background:var(--r-surface);margin:0;color:var(--r-text);}
.rpt-pts-table th{background:var(--r-subtle);color:var(--r-heading);text-align:left;padding:0.5rem 0.65rem;border-bottom:1px solid var(--r-border-ctl);border-right:0;font-weight:700;}
.rpt-pts-table tbody th{background:transparent;border-bottom:1px solid var(--r-border);font-weight:700;color:var(--r-heading);}
.rpt-pts-table td{padding:0.42rem 0.65rem;border-bottom:1px solid var(--r-border);border-right:0;}
.rpt-pts-table tr:last-child td,.rpt-pts-table tr:last-child th{border-bottom:none;}
.rpt-pts-table input{min-height:34px;padding:0.25rem 0.45rem;border:1px solid var(--r-border-ctl);border-radius:5px;background:var(--r-surface);color:var(--r-text);width:100%;min-width:74px;max-width:130px;font-size:0.85rem;box-sizing:border-box;}
.rpt-kpi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:0.65rem;margin:0.85rem 0;}
.rpt-kpi{background:var(--r-subtle);border:1px solid var(--r-border);border-radius:8px;padding:0.68rem 0.78rem;display:flex;flex-direction:column;gap:0.18rem;}
.rpt-kpi-lbl{font-size:0.73rem;font-weight:600;color:var(--r-muted);}
.rpt-kpi-val{font-size:1.06rem;font-weight:700;color:var(--r-heading);}
.rpt-kpi-sub{font-size:0.76rem;font-weight:600;color:var(--r-muted);}
.rpt-st-ok{color:var(--r-ok) !important;}
.rpt-st-warn{color:var(--r-warn) !important;}
.rpt-st-alert{color:var(--r-alert) !important;}
.rpt-chart-box{border:1px solid var(--r-border);border-radius:8px;background:var(--r-chart-bg);padding:0.65rem;margin:0.85rem 0;}
.rpt-chart-title{font-size:0.82rem;font-weight:700;color:var(--r-heading);margin:0 0 0.4rem;}
.rpt-chart-svg{display:block;width:100%;height:auto;max-height:290px;}
.rpt-detail-box{font-size:0.86rem;line-height:1.55;padding-top:0.65rem;border-top:1px solid var(--r-border);margin:0.65rem 0 0;color:var(--r-text);}
.rpt-caveat-box{font-size:0.79rem;line-height:1.52;color:var(--r-muted);padding-top:0.55rem;border-top:1px solid var(--r-border);margin:0.6rem 0 0;}
.rpt-alert-msg{padding:0.55rem 0.75rem;border-radius:6px;border-left:4px solid var(--r-alert);background:rgba(185,28,28,0.1);color:var(--r-alert);font-size:0.83rem;font-weight:600;margin:0 0 0.75rem;}
.rpt-warn-msg{padding:0.55rem 0.75rem;border-radius:6px;border-left:4px solid var(--r-warn);background:rgba(180,83,9,0.1);color:var(--r-warn);font-size:0.82rem;font-weight:600;margin:0 0 0.75rem;}
.rpt-alert-msg[hidden],.rpt-warn-msg[hidden],.rpt-results-wrap[hidden]{display:none !important;}
.rpt-faq-item{border:1px solid var(--r-border);border-radius:8px;padding:0.85rem 1rem;margin-bottom:0.75rem;background:var(--r-surface);}
.rpt-faq-item h3{margin:0 0 0.4rem;font-size:0.96rem;color:var(--r-heading);}
.rpt-faq-item p{margin:0;font-size:0.87rem;line-height:1.55;color:var(--r-text);}
.rpt-ref-wrap{overflow-x:auto;border:1px solid var(--r-border);border-radius:8px;background:var(--r-surface);margin:0.75rem 0 1.15rem;}
.rpt-ref-table{width:100%;border-collapse:collapse;border:0;font-size:0.84rem;line-height:1.45;margin:0;color:var(--r-text);}
.rpt-ref-table th{background:var(--r-subtle);color:var(--r-heading);text-align:left;padding:0.6rem 0.7rem;border-bottom:2px solid var(--r-border-ctl);border-right:0;}
.rpt-ref-table td{padding:0.55rem 0.7rem;border-bottom:1px solid var(--r-border);border-right:0;vertical-align:top;}
.rpt-ref-table tr:last-child td{border-bottom:none;}
.rpt-cite-box{border:1px solid var(--r-border);border-radius:8px;padding:0.85rem 1rem;background:var(--r-subtle);margin:1rem 0;}
.rpt-cite-hdr{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.45rem;}
.rpt-cite-btns{display:flex;gap:0.4rem;}
.rpt-cite-apa{font-size:0.84rem;margin:0 0 0.55rem;overflow-wrap:anywhere;}
.rpt-cite-bib{margin:0;padding:0.6rem;font-size:0.77rem;max-width:100%;box-sizing:border-box;overflow-x:auto;border-radius:6px;background:var(--r-surface);border:1px solid var(--r-border);color:var(--r-text);}
.rpt-gov-footer{margin-top:1rem;padding:0.85rem 1rem;border-radius:8px;border:1px solid var(--r-border);background:var(--r-subtle);font-size:0.8rem;line-height:1.55;color:var(--r-muted);}
.rpt-wb button:focus-visible,.rpt-wb input:focus-visible,.rpt-wb select:focus-visible,.rpt-wb [tabindex="0"]:focus-visible{outline:2px solid var(--r-accent);outline-offset:2px;}
@media print{
  .rpt-wb,[data-theme="dark"] .rpt-wb{
    --r-surface:#ffffff;--r-subtle:#f8fafc;--r-text:#111111;--r-heading:#000000;
    --r-muted:#334155;--r-border:#cbd5e1;--r-border-ctl:#475569;--r-ok:#047857;
    --r-warn:#92400e;--r-alert:#b91c1c;--r-grid:#cbd5e1;--r-chart-bg:#ffffff;
    --r-curve-main:#0f766e;--r-curve-sec:#1d4ed8;--r-band-ok:rgba(4,120,87,0.12);
    --r-band-sec:rgba(29,78,216,0.14);
  }
  .rpt-tabs,.rpt-preset-row,.lab-jump-nav,.rpt-cite-btns{display:none !important;}
  .rpt-panel[hidden]{display:block !important;}
  .rpt-panel,.rpt-chart-box,.rpt-kpi,.rpt-cite-box{break-inside:avoid;}
  .rpt-cite-bib{white-space:pre-wrap;overflow-wrap:anywhere;}
}
</style>

<script>
(function () {
  var LN2 = Math.LN2;
  var CONV_MEV = 1.602176634e-13 * 3600.0 * 1e6 * 1000.0;
  var ISOTOPES = {
    lu177: { label: "177Lu", tHalfH: 6.6443 * 24.0, deltaMeV: 0.1479 },
    tb161: { label: "161Tb", tHalfH: 6.953 * 24.0, deltaMeV: 0.2025 }
  };

  function getIso(isoKey) {
    return ISOTOPES[isoKey] || ISOTOPES.lu177;
  }

  function deltaMgyG(isoKey) {
    return CONV_MEV * getIso(isoKey).deltaMeV * 1000.0;
  }

  function fmtSub(v) {
    var s = v.toFixed(1).replace(/\.0$/, "");
    var m = { "0": "\u2080", "1": "\u2081", "2": "\u2082", "3": "\u2083", "4": "\u2084", "5": "\u2085", "6": "\u2086", "7": "\u2087", "8": "\u2088", "9": "\u2089", ".": "." };
    return s.split("").map(function (c) { return m[c] || c; }).join("");
  }

  function fmtNum(v, dec) {
    return Number(v).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }

  function svgEl(tag, attrs, text) {
    var el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (var k in attrs) {
      if (Object.prototype.hasOwnProperty.call(attrs, k)) { el.setAttribute(k, String(attrs[k])); }
    }
    if (text !== undefined) { el.textContent = text; }
    return el;
  }

  var tabBtns = Array.prototype.slice.call(document.querySelectorAll(".rpt-tab-btn"));
  var panels = Array.prototype.slice.call(document.querySelectorAll(".rpt-panel"));
  function activateTab(btn, doFocus) {
    var target = btn.getAttribute("aria-controls");
    tabBtns.forEach(function (b) {
      var active = b === btn;
      b.setAttribute("aria-selected", active ? "true" : "false");
      b.setAttribute("tabindex", active ? "0" : "-1");
    });
    panels.forEach(function (p) { p.hidden = p.id !== target; });
    if (doFocus) { btn.focus(); }
  }
  tabBtns.forEach(function (btn, idx) {
    btn.addEventListener("click", function () { activateTab(btn, false); });
    btn.addEventListener("keydown", function (e) {
      var nextIdx = -1;
      if (e.key === "ArrowRight") { nextIdx = (idx + 1) % tabBtns.length; }
      else if (e.key === "ArrowLeft") { nextIdx = (idx - 1 + tabBtns.length) % tabBtns.length; }
      else if (e.key === "Home") { nextIdx = 0; }
      else if (e.key === "End") { nextIdx = tabBtns.length - 1; }
      if (nextIdx >= 0) {
        e.preventDefault();
        activateTab(tabBtns[nextIdx], true);
      }
    });
  });

  /* === TAB 1: MTP SPECT TAC & MIRD DOSE === */
  var mtpIso = document.getElementById("mtp-iso");
  var mtpAinj = document.getElementById("mtp-ainj");
  var mtpSmodel = document.getElementById("mtp-smodel");
  var mtpMassWrap = document.getElementById("mtp-mass-wrap");
  var mtpScustWrap = document.getElementById("mtp-scust-wrap");
  var mtpMass = document.getElementById("mtp-mass");
  var mtpScust = document.getElementById("mtp-scust");
  var mtpEarly = document.getElementById("mtp-early");
  var mtpTail = document.getElementById("mtp-tail");
  var mtpErr = document.getElementById("mtp-err");
  var mtpWarn = document.getElementById("mtp-warn");
  var mtpResults = document.getElementById("mtp-results");
  var mtpSvg = document.getElementById("mtp-svg");

  function drawMtpChart(pts, lamTail, tMaxPlot, aMaxPlot, earlyMode, isoLabel, atilde) {
    while (mtpSvg.firstChild) { mtpSvg.removeChild(mtpSvg.firstChild); }
    mtpSvg.appendChild(svgEl("title", {}, "Time-activity curve for " + isoLabel + ", cumulative activity " + fmtNum(atilde, 0) + " MBq-h"));
    var W = 760, H = 270, ml = 66, mr = 24, mt = 24, mb = 44;
    var pw = W - ml - mr, ph = H - mt - mb;
    function sx(t) { return ml + (t / tMaxPlot) * pw; }
    function sy(a) { return mt + ph - (a / aMaxPlot) * ph; }
    var yDec = aMaxPlot < 10 ? 2 : (aMaxPlot < 50 ? 1 : 0);

    for (var g = 0; g <= 4; g++) {
      var gy = mt + (ph * g) / 4;
      mtpSvg.appendChild(svgEl("line", { x1: ml, y1: gy, x2: W - mr, y2: gy, stroke: "var(--r-grid)", "stroke-dasharray": "3 3" }));
      var yVal = aMaxPlot * (1 - g / 4);
      mtpSvg.appendChild(svgEl("text", { x: ml - 8, y: gy + 4, "text-anchor": "end", fill: "var(--r-muted)", "font-size": 12 }, yVal.toFixed(yDec)));
    }
    for (var k = 0; k <= 5; k++) {
      var gx = ml + (pw * k) / 5;
      mtpSvg.appendChild(svgEl("line", { x1: gx, y1: mt, x2: gx, y2: mt + ph, stroke: "var(--r-grid)", "stroke-dasharray": "3 3" }));
      var xVal = (tMaxPlot * k) / 5;
      mtpSvg.appendChild(svgEl("text", { x: gx, y: H - mb + 18, "text-anchor": "middle", fill: "var(--r-muted)", "font-size": 12 }, xVal.toFixed(0) + " h"));
    }
    mtpSvg.appendChild(svgEl("line", { x1: ml, y1: mt + ph, x2: W - mr, y2: mt + ph, stroke: "var(--r-border-ctl)", "stroke-width": 1.4 }));
    mtpSvg.appendChild(svgEl("line", { x1: ml, y1: mt, x2: ml, y2: mt + ph, stroke: "var(--r-border-ctl)", "stroke-width": 1.4 }));
    mtpSvg.appendChild(svgEl("text", { x: ml + pw / 2, y: H - 6, "text-anchor": "middle", fill: "var(--r-muted)", "font-size": 12.5, "font-weight": 600 }, "Time Post-Injection (hours)"));
    mtpSvg.appendChild(svgEl("text", { x: 16, y: mt + ph / 2, "text-anchor": "middle", fill: "var(--r-muted)", "font-size": 12.5, "font-weight": 600, transform: "rotate(-90 16 " + (mt + ph / 2) + ")" }, "Activity (MBq)"));

    var startY = earlyMode === "const" ? sy(pts[0].a) : sy(0);
    var areaPts = [sx(0).toFixed(1) + "," + sy(0).toFixed(1)];
    var linePts = [sx(0).toFixed(1) + "," + startY.toFixed(1)];
    if (earlyMode === "const") {
      areaPts.push(sx(0).toFixed(1) + "," + startY.toFixed(1));
    }
    pts.forEach(function (p) {
      var c = sx(p.t).toFixed(1) + "," + sy(p.a).toFixed(1);
      areaPts.push(c);
      linePts.push(c);
    });
    var last = pts[pts.length - 1];
    areaPts.push(sx(last.t).toFixed(1) + "," + sy(0).toFixed(1));
    mtpSvg.appendChild(svgEl("polygon", { points: areaPts.join(" "), fill: "var(--r-band-ok)" }));
    mtpSvg.appendChild(svgEl("polyline", { points: linePts.join(" "), fill: "none", stroke: "var(--r-curve-main)", "stroke-width": 2.5 }));

    var tailPts = [];
    var tailArea = [sx(last.t).toFixed(1) + "," + sy(0).toFixed(1)];
    for (var s = 0; s <= 30; s++) {
      var tt = last.t + ((tMaxPlot - last.t) * s) / 30;
      var aa = last.a * Math.exp(-lamTail * (tt - last.t));
      var ptStr = sx(tt).toFixed(1) + "," + sy(aa).toFixed(1);
      tailPts.push(ptStr);
      tailArea.push(ptStr);
    }
    tailArea.push(sx(tMaxPlot).toFixed(1) + "," + sy(0).toFixed(1));
    mtpSvg.appendChild(svgEl("polygon", { points: tailArea.join(" "), fill: "var(--r-band-sec)" }));
    mtpSvg.appendChild(svgEl("polyline", { points: tailPts.join(" "), fill: "none", stroke: "var(--r-curve-sec)", "stroke-width": 2.2, "stroke-dasharray": "6 4" }));

    mtpSvg.appendChild(svgEl("line", { x1: W - mr - 245, y1: mt + 2, x2: W - mr - 225, y2: mt + 2, stroke: "var(--r-curve-main)", "stroke-width": 2.6 }));
    mtpSvg.appendChild(svgEl("text", { x: W - mr - 220, y: mt + 6, fill: "var(--r-muted)", "font-size": 11.5, "font-weight": 600 }, "Trapezoidal AUC"));
    mtpSvg.appendChild(svgEl("line", { x1: W - mr - 115, y1: mt + 2, x2: W - mr - 95, y2: mt + 2, stroke: "var(--r-curve-sec)", "stroke-width": 2.2, "stroke-dasharray": "5 3" }));
    mtpSvg.appendChild(svgEl("text", { x: W - mr - 90, y: mt + 6, fill: "var(--r-muted)", "font-size": 11.5, "font-weight": 600 }, "Exp. Tail"));

    var prevPx = -999;
    pts.forEach(function (p, pi) {
      var px = sx(p.t), py = sy(p.a);
      mtpSvg.appendChild(svgEl("circle", { cx: px, cy: py, r: 5, fill: "var(--r-curve-main)", stroke: "var(--r-surface)", "stroke-width": 1.6 }));
      var closeToPrev = (px - prevPx) < 68;
      var anchor = px > W - mr - 75 ? "end" : "start";
      var lx = anchor === "end" ? px - 8 : px + 7;
      var ly = closeToPrev && (pi % 2 === 1) ? Math.min(mt + ph - 6, py + 17) : Math.max(mt + 18, py - 8);
      mtpSvg.appendChild(svgEl("text", { x: lx, y: ly, "text-anchor": anchor, fill: "var(--r-heading)", "font-size": 11.5, "font-weight": 700 }, p.a.toFixed(yDec) + " MBq"));
      prevPx = px;
    });
  }

  function updateMtp() {
    var isoKey = mtpIso.value;
    var iso = getIso(isoKey);
    var lamPhys = LN2 / iso.tHalfH;
    var useCust = mtpSmodel.value === "custom";
    mtpMassWrap.hidden = useCust;
    mtpScustWrap.hidden = !useCust;

    var ainj = parseFloat(mtpAinj.value);
    var mass = parseFloat(mtpMass.value);
    var sCust = parseFloat(mtpScust.value);
    var pts = [];
    for (var idx = 1; idx <= 4; idx++) {
      var rt = (document.getElementById("t" + idx).value || "").trim();
      var ra = (document.getElementById("a" + idx).value || "").trim();
      if (idx >= 3 && rt === "" && ra === "") { continue; }
      var tv = parseFloat(rt), av = parseFloat(ra);
      if (!isFinite(tv) || !isFinite(av) || tv <= 0 || av <= 0) {
        mtpErr.hidden = false;
        mtpWarn.hidden = true;
        mtpResults.hidden = true;
        mtpErr.textContent = "Point #" + idx + " requires positive Time (h) and Activity (MBq). Leave both fields blank on optional rows #3/#4 for a 2- or 3-point fit.";
        return;
      }
      pts.push({ t: tv, a: av });
    }
    if (pts.length < 2) {
      mtpErr.hidden = false;
      mtpWarn.hidden = true;
      mtpResults.hidden = true;
      mtpErr.textContent = "Enter at least 2 valid SPECT measurement points.";
      return;
    }
    pts.sort(function (x, y) { return x.t - y.t; });
    for (var d = 1; d < pts.length; d++) {
      if (pts[d].t <= pts[d - 1].t) {
        mtpErr.hidden = false;
        mtpWarn.hidden = true;
        mtpResults.hidden = true;
        mtpErr.textContent = "Measurement time points must be strictly distinct and increasing.";
        return;
      }
    }
    if (!isFinite(ainj) || ainj <= 0 || (!useCust && (!isFinite(mass) || mass <= 0)) || (useCust && (!isFinite(sCust) || sCust <= 0))) {
      mtpErr.hidden = false;
      mtpWarn.hidden = true;
      mtpResults.hidden = true;
      mtpErr.textContent = "Administered activity and mass / custom S-value must be positive.";
      return;
    }
    mtpErr.hidden = true;
    mtpResults.hidden = false;

    var peakIdx = 0;
    for (var pi = 1; pi < pts.length; pi++) {
      if (pts[pi].a > pts[peakIdx].a) { peakIdx = pi; }
    }
    var fitPts = pts.slice(peakIdx);
    if (fitPts.length < 2) { fitPts = pts.slice(pts.length - 2); }

    var n = fitPts.length, sxSum = 0, sySum = 0, sxx = 0, sxy = 0;
    fitPts.forEach(function (p) {
      var ly = Math.log(p.a);
      sxSum += p.t; sySum += ly; sxx += p.t * p.t; sxy += p.t * ly;
    });
    var denom = n * sxx - sxSum * sxSum;
    var slope = denom > 0 ? (n * sxy - sxSum * sySum) / denom : -lamPhys;
    var intercept = (sySum - slope * sxSum) / n;
    var yMean = sySum / n, ssTot = 0, ssRes = 0;
    fitPts.forEach(function (p) {
      var ly = Math.log(p.a);
      var pred = intercept + slope * p.t;
      ssTot += (ly - yMean) * (ly - yMean);
      ssRes += (ly - pred) * (ly - pred);
    });
    var r2 = ssTot > 1e-12 ? Math.max(0, 1 - ssRes / ssTot) : 1.0;

    var rawLamEff = slope < 0 ? -slope : 0;
    var cappedPhys = rawLamEff < lamPhys - 1e-9;
    var lamEff = Math.max(rawLamEff, lamPhys);
    var teff = LN2 / lamEff;
    var fitStatTxt = n === 2 ? "2-pt exact" : ("R\u00b2 = " + r2.toFixed(3));
    var tbioTxt = "";
    if (!cappedPhys && lamEff > lamPhys + 1e-6) {
      var tbio = LN2 / (lamEff - lamPhys);
      tbioTxt = "Tbio = " + tbio.toFixed(1) + " h \u00b7 " + fitStatTxt;
    } else if (slope >= -1e-9) {
      tbioTxt = "No clearance observed \u2014 capped at Tphys (" + iso.tHalfH.toFixed(1) + " h)";
    } else {
      tbioTxt = "Apparent Teff > Tphys \u2014 capped at Tphys (" + iso.tHalfH.toFixed(1) + " h)";
    }

    var earlyMode = mtpEarly.value;
    var aucTrap = earlyMode === "const" ? (pts[0].t * pts[0].a) : (0.5 * pts[0].t * pts[0].a);
    for (var i = 1; i < pts.length; i++) {
      aucTrap += 0.5 * (pts[i].t - pts[i - 1].t) * (pts[i].a + pts[i - 1].a);
    }
    var lamTail = mtpTail.value === "phys" ? lamPhys : lamEff;
    var lastPt = pts[pts.length - 1];
    var aucTail = lastPt.a / lamTail;
    var atilde = aucTrap + aucTail;
    var tiac = atilde / (ainj * 1000.0);
    var sMgy = useCust ? sCust : (deltaMgyG(isoKey) / mass);
    var doseGy = (atilde * sMgy) / 1000.0;
    var dpga = doseGy / ainj;
    var tailPct = (aucTail / atilde) * 100.0;

    var warns = [];
    var maxAct = Math.max.apply(null, pts.map(function (p) { return p.a; }));
    if (maxAct > ainj * 1000.0) {
      warns.push("Conservation check: measured organ activity (" + fmtNum(maxAct, 1) + " MBq) exceeds 100% of administered activity (" + fmtNum(ainj * 1000.0, 0) + " MBq). Verify units.");
    }
    if (cappedPhys) {
      warns.push("Physical decay bound applied: apparent clearance slope is slower than physical decay of " + iso.label + " (T1/2 = " + iso.tHalfH.toFixed(1) + " h); tail integration is conservatively bounded by \u03bbphys per EANM (2022).");
    }
    if (earlyMode === "linear" && pts[0].t >= 12.0) {
      warns.push("Early-phase note: first SPECT time point is t1 = " + pts[0].t.toFixed(1) + " h (\u2265 12 h). Linear ramp from 0 can underestimate early AUC for rapid-uptake organs (e.g., kidneys); consider Constant A(t1) per EANM (2022).");
    }
    if (warns.length > 0) {
      mtpWarn.hidden = false;
      mtpWarn.textContent = warns.join(" ");
    } else {
      mtpWarn.hidden = true;
    }

    document.getElementById("mtp-atilde").textContent = fmtNum(atilde, 0) + " MBq\u00b7h";
    document.getElementById("mtp-tiac").textContent = "TIAC \u00e3 = " + tiac.toFixed(3) + " h";
    document.getElementById("mtp-teff").textContent = teff.toFixed(1) + " h";
    document.getElementById("mtp-tbio").textContent = tbioTxt;
    document.getElementById("mtp-dose").textContent = doseGy.toFixed(2) + " Gy";
    document.getElementById("mtp-dpga").textContent = dpga.toFixed(3) + " Gy / GBq";
    document.getElementById("mtp-sval").textContent = sMgy.toFixed(4) + " mGy/(MBq\u00b7h)";
    document.getElementById("mtp-tailshare").textContent = "Tail = " + tailPct.toFixed(1) + "% of \u00c3";

    var earlyTxt = earlyMode === "const" ? "constant activity A(t1) to t1 = " + pts[0].t.toFixed(1) + " h" : "linear uptake to t1 = " + pts[0].t.toFixed(1) + " h";
    var tailModeTxt = mtpTail.value === "phys" ? "conservative physical decay tail (T1/2 = " + iso.tHalfH.toFixed(1) + " h)" : "effective clearance tail (Teff = " + teff.toFixed(1) + " h)";
    var sTxt = useCust ? "custom S = " + sMgy.toFixed(4) + " mGy/(MBq\u00b7h)" : "local electron self-dose S = " + sMgy.toFixed(4) + " mGy/(MBq\u00b7h) (m = " + mass.toFixed(0) + " g, " + iso.label + ")";
    document.getElementById("mtp-detail").textContent = "Trapezoidal integration from t = 0 (" + earlyTxt + ") through t" + pts.length + " = " + lastPt.t.toFixed(1) + " h plus " + tailModeTxt + " yields \u00c3 = " + fmtNum(atilde, 0) + " MBq\u00b7h (tail = " + tailPct.toFixed(1) + "%). Mono-exponential clearance fit gives Teff = " + teff.toFixed(1) + " h (" + tbioTxt + "). With " + sTxt + ", estimated absorbed dose is " + doseGy.toFixed(2) + " Gy (" + dpga.toFixed(3) + " Gy/GBq).";

    var tMaxPlot = Math.max(lastPt.t * 1.45, lastPt.t + 72);
    var aMaxPlot = maxAct * 1.22;
    drawMtpChart(pts, lamTail, tMaxPlot, aMaxPlot, earlyMode, iso.label, atilde);
  }

  ["mtp-iso", "mtp-ainj", "mtp-smodel", "mtp-mass", "mtp-scust", "mtp-early", "mtp-tail", "t1", "a1", "t2", "a2", "t3", "a3", "t4", "a4"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) { el.addEventListener("input", updateMtp); el.addEventListener("change", updateMtp); }
  });

  function setMtpPreset(iso, ainj, mass, pts) {
    mtpIso.value = iso; mtpAinj.value = ainj; mtpSmodel.value = "local"; mtpMass.value = mass; mtpEarly.value = "linear"; mtpTail.value = "eff";
    for (var i = 0; i < 4; i++) {
      document.getElementById("t" + (i + 1)).value = pts[i] ? pts[i][0] : "";
      document.getElementById("a" + (i + 1)).value = pts[i] ? pts[i][1] : "";
    }
    updateMtp();
  }
  document.getElementById("mtp-pre-kid").addEventListener("click", function () { setMtpPreset("lu177", "7.4", "310", [[4, 185], [24, 152], [72, 76], [168, 19]]); });
  document.getElementById("mtp-pre-tum").addEventListener("click", function () { setMtpPreset("lu177", "7.4", "45", [[4, 140], [24, 165], [96, 95], [168, 52]]); });
  document.getElementById("mtp-pre-tb").addEventListener("click", function () { setMtpPreset("tb161", "7.4", "25", [[4, 95], [24, 112], [72, 68], [168, 25]]); });

  /* === TAB 2: STP HÄNSCHEID VS MADSEN === */
  var stpIso = document.getElementById("stp-iso");
  var stpT = document.getElementById("stp-t");
  var stpA = document.getElementById("stp-a");
  var stpM = document.getElementById("stp-m");
  var stpTpop = document.getElementById("stp-tpop");
  var stpTtrue = document.getElementById("stp-ttrue");
  var stpErr = document.getElementById("stp-err");
  var stpResults = document.getElementById("stp-results");
  var stpSvg = document.getElementById("stp-svg");

  function drawStpChart(xCur, hErrPct, mErrPct) {
    while (stpSvg.firstChild) { stpSvg.removeChild(stpSvg.firstChild); }
    stpSvg.appendChild(svgEl("title", {}, "H\u00e4nscheid relative error curve vs t/Teff; current ratio " + xCur.toFixed(2) + ", H\u00e4nscheid " + (hErrPct >= 0 ? "+" : "") + hErrPct.toFixed(1) + "%, Madsen " + (mErrPct >= 0 ? "+" : "") + mErrPct.toFixed(1) + "%"));
    var W = 760, H = 270, ml = 66, mr = 26, mt = 20, mb = 44;
    var pw = W - ml - mr, ph = H - mt - mb;
    var xMin = 0.2, xMax = 3.5, yMin = -40, yMax = 30;
    function sx(x) { return ml + ((x - xMin) / (xMax - xMin)) * pw; }
    function sy(y) {
      var yc = Math.max(yMin, Math.min(yMax, y));
      return mt + ((yMax - yc) / (yMax - yMin)) * ph;
    }

    stpSvg.appendChild(svgEl("rect", {
      x: sx(0.7644), y: sy(10), width: sx(2.4373) - sx(0.7644), height: sy(-10) - sy(10),
      fill: "var(--r-band-ok)"
    }));

    [-40, -30, -20, -10, 0, 10, 20, 30].forEach(function (yv) {
      var gy = sy(yv);
      stpSvg.appendChild(svgEl("line", {
        x1: ml, y1: gy, x2: W - mr, y2: gy,
        stroke: yv === 0 ? "var(--r-border-ctl)" : "var(--r-grid)",
        "stroke-dasharray": yv === 0 ? "" : "3 3",
        "stroke-width": yv === 0 ? 1.4 : 1
      }));
      stpSvg.appendChild(svgEl("text", { x: ml - 8, y: gy + 4, "text-anchor": "end", fill: "var(--r-muted)", "font-size": 12 }, (yv > 0 ? "+" : "") + yv + "%"));
    });
    [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5].forEach(function (xv) {
      var gx = sx(xv);
      stpSvg.appendChild(svgEl("line", { x1: gx, y1: mt, x2: gx, y2: mt + ph, stroke: "var(--r-grid)", "stroke-dasharray": "3 3" }));
      stpSvg.appendChild(svgEl("text", { x: gx, y: H - mb + 18, "text-anchor": "middle", fill: "var(--r-muted)", "font-size": 12 }, xv.toFixed(1)));
    });
    stpSvg.appendChild(svgEl("line", { x1: ml, y1: mt, x2: ml, y2: mt + ph, stroke: "var(--r-border-ctl)", "stroke-width": 1.4 }));
    stpSvg.appendChild(svgEl("text", { x: ml + pw / 2, y: H - 6, "text-anchor": "middle", fill: "var(--r-muted)", "font-size": 12.5, "font-weight": 600 }, "Normalized SPECT Time (t / Teff,true)"));
    stpSvg.appendChild(svgEl("text", { x: 16, y: mt + ph / 2, "text-anchor": "middle", fill: "var(--r-muted)", "font-size": 12.5, "font-weight": 600, transform: "rotate(-90 16 " + (mt + ph / 2) + ")" }, "Relative Error (%)"));

    var pts = [];
    for (var s = 0; s <= 90; s++) {
      var xx = xMin + ((xMax - xMin) * s) / 90;
      var ee = (2 * xx * Math.pow(2, -xx) - 1) * 100.0;
      pts.push(sx(xx).toFixed(1) + "," + sy(ee).toFixed(1));
    }
    stpSvg.appendChild(svgEl("polyline", { points: pts.join(" "), fill: "none", stroke: "var(--r-curve-main)", "stroke-width": 2.6 }));
    stpSvg.appendChild(svgEl("text", { x: sx(1.60), y: sy(10) - 7, "text-anchor": "middle", fill: "var(--r-ok)", "font-size": 11.5, "font-weight": 700 }, "\u00b110% Band (0.764\u20132.437) \u00b7 Peak +6.15%"));

    var xc = Math.max(xMin, Math.min(xMax, xCur));
    var xPx = sx(xc);
    var yH = sy(hErrPct), yM = sy(mErrPct);
    var hOff = xCur < xMin || xCur > xMax || hErrPct < yMin || hErrPct > yMax;
    var mOff = xCur < xMin || xCur > xMax || mErrPct < yMin || mErrPct > yMax;
    var anchor = xPx > W - mr - 190 ? "end" : "start";
    var lblX = anchor === "end" ? xPx - 10 : xPx + 10;

    var topY = mt + 14, botY = mt + ph - 6;
    var hyLbl, myLbl;
    if (yH <= yM) {
      hyLbl = Math.max(topY, yH - 8);
      myLbl = Math.min(botY, yM + 16);
      if (myLbl - hyLbl < 17) {
        if (hyLbl - 10 >= topY) { hyLbl = myLbl - 17; }
        else { myLbl = Math.min(botY, hyLbl + 17); }
      }
    } else {
      myLbl = Math.max(topY, yM - 8);
      hyLbl = Math.min(botY, yH + 16);
      if (hyLbl - myLbl < 17) {
        if (myLbl - 10 >= topY) { myLbl = hyLbl - 17; }
        else { hyLbl = Math.min(botY, myLbl + 17); }
      }
    }

    stpSvg.appendChild(svgEl("circle", { cx: xPx, cy: yH, r: 6, fill: "var(--r-curve-main)", stroke: "var(--r-surface)", "stroke-width": 2 }));
    stpSvg.appendChild(svgEl("text", { x: lblX, y: hyLbl, "text-anchor": anchor, fill: "var(--r-heading)", "font-size": 11.5, "font-weight": 700 }, "H\u00e4nscheid " + (hErrPct >= 0 ? "+" : "") + hErrPct.toFixed(1) + "%" + (hOff ? " (off-scale)" : "")));
    stpSvg.appendChild(svgEl("rect", { x: xPx - 5, y: yM - 5, width: 10, height: 10, fill: "var(--r-curve-sec)", stroke: "var(--r-surface)", "stroke-width": 1.6 }));
    stpSvg.appendChild(svgEl("text", { x: lblX, y: myLbl, "text-anchor": anchor, fill: "var(--r-curve-sec)", "font-size": 11.5, "font-weight": 700 }, "Madsen " + (mErrPct >= 0 ? "+" : "") + mErrPct.toFixed(1) + "%" + (mOff ? " (off-scale)" : "")));
  }

  function updateStp() {
    var isoKey = stpIso.value;
    var iso = getIso(isoKey);
    stpTpop.max = iso.tHalfH.toFixed(2);
    stpTtrue.max = iso.tHalfH.toFixed(2);
    var t = parseFloat(stpT.value), a = parseFloat(stpA.value), m = parseFloat(stpM.value);
    var tpop = parseFloat(stpTpop.value), ttrue = parseFloat(stpTtrue.value);
    if (!isFinite(t) || t <= 0 || !isFinite(a) || a <= 0 || !isFinite(m) || m <= 0 || !isFinite(tpop) || tpop <= 0 || !isFinite(ttrue) || ttrue <= 0) {
      stpErr.hidden = false;
      stpResults.hidden = true;
      stpErr.textContent = "All STP inputs (time, activity, mass, Teff,pop, Teff,true) must be positive.";
      return;
    }
    if (tpop > iso.tHalfH + 0.05 || ttrue > iso.tHalfH + 0.05) {
      stpErr.hidden = false;
      stpResults.hidden = true;
      stpErr.textContent = "Effective half-life cannot exceed physical half-life of " + iso.label + " (" + iso.tHalfH.toFixed(2) + " h).";
      return;
    }
    stpErr.hidden = true;
    stpResults.hidden = false;

    var sMgy = deltaMgyG(isoKey) / m;
    var aH = (2.0 / LN2) * a * t;
    var aM = (a * tpop / LN2) * Math.pow(2.0, t / tpop);
    var aExact = (a * ttrue / LN2) * Math.pow(2.0, t / ttrue);
    var dH = (aH * sMgy) / 1000.0, dM = (aM * sMgy) / 1000.0, dE = (aExact * sMgy) / 1000.0;
    var errH = ((aH / aExact) - 1.0) * 100.0;
    var errM = ((aM / aExact) - 1.0) * 100.0;
    var ratio = t / ttrue;

    document.getElementById("stp-h-val").textContent = fmtNum(aH, 0) + " MBq\u00b7h \u00b7 " + dH.toFixed(2) + " Gy";
    var hEl = document.getElementById("stp-h-err");
    hEl.textContent = "Error vs. true mono-exp: " + (errH >= 0 ? "+" : "") + errH.toFixed(1) + "%";
    hEl.className = "rpt-kpi-sub " + (Math.abs(errH) <= 10.0 ? "rpt-st-ok" : (Math.abs(errH) <= 20.0 ? "rpt-st-warn" : "rpt-st-alert"));

    document.getElementById("stp-m-val").textContent = fmtNum(aM, 0) + " MBq\u00b7h \u00b7 " + dM.toFixed(2) + " Gy";
    var mEl = document.getElementById("stp-m-err");
    mEl.textContent = "Error vs. true mono-exp: " + (errM >= 0 ? "+" : "") + errM.toFixed(1) + "%";
    mEl.className = "rpt-kpi-sub " + (Math.abs(errM) <= 10.0 ? "rpt-st-ok" : (Math.abs(errM) <= 20.0 ? "rpt-st-warn" : "rpt-st-alert"));

    document.getElementById("stp-e-val").textContent = fmtNum(aExact, 0) + " MBq\u00b7h \u00b7 " + dE.toFixed(2) + " Gy";
    document.getElementById("stp-ratio").textContent = "t / Teff,true = " + ratio.toFixed(3);

    var winEl = document.getElementById("stp-win");
    var inWin = ratio >= 0.7644 && ratio <= 2.4373;
    winEl.textContent = inWin ? "Inside \u00b110% Window" : (ratio < 0.7644 ? "Too Early (< 0.764)" : "Too Late (> 2.437)");
    winEl.className = "rpt-kpi-val " + (inWin ? "rpt-st-ok" : (Math.abs(errH) > 20.0 ? "rpt-st-alert" : "rpt-st-warn"));

    document.getElementById("stp-detail").textContent = "At t = " + t.toFixed(1) + " h with true Teff = " + ttrue.toFixed(1) + " h (t / Teff = " + ratio.toFixed(3) + "), the measurement lies " + (inWin ? "well inside" : "outside") + " H\u00e4nscheid's exact \u00b110% accuracy band (0.764\u20132.437). H\u00e4nscheid (2018) estimates \u00c3 = " + fmtNum(aH, 0) + " MBq\u00b7h (" + (errH >= 0 ? "+" : "") + errH.toFixed(1) + "% vs. exact mono-exponential " + fmtNum(aExact, 0) + " MBq\u00b7h), while Madsen (2018) with population prior Teff,pop = " + tpop.toFixed(1) + " h gives " + fmtNum(aM, 0) + " MBq\u00b7h (" + (errM >= 0 ? "+" : "") + errM.toFixed(1) + "%).";
    drawStpChart(ratio, errH, errM);
  }

  ["stp-iso", "stp-t", "stp-a", "stp-m", "stp-tpop", "stp-ttrue"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) { el.addEventListener("input", updateStp); el.addEventListener("change", updateStp); }
  });
  document.getElementById("stp-pre-psma").addEventListener("click", function () { stpIso.value = "lu177"; stpT.value = "48"; stpA.value = "105"; stpM.value = "310"; stpTpop.value = "45"; stpTtrue.value = "42"; updateStp(); });
  document.getElementById("stp-pre-dota").addEventListener("click", function () { stpIso.value = "lu177"; stpT.value = "96"; stpA.value = "58"; stpM.value = "310"; stpTpop.value = "55"; stpTtrue.value = "60"; updateStp(); });
  document.getElementById("stp-pre-tb").addEventListener("click", function () { stpIso.value = "tb161"; stpT.value = "72"; stpA.value = "68"; stpM.value = "25"; stpTpop.value = "60"; stpTtrue.value = "58"; updateStp(); });

  /* === TAB 3: LEA-CATCHESIDE BED & COMBINED EBRT + RPT === */
  var bedDcyc = document.getElementById("bed-dcyc");
  var bedNcyc = document.getElementById("bed-ncyc");
  var bedTeff = document.getElementById("bed-teff");
  var bedTrep = document.getElementById("bed-trep");
  var bedAb = document.getElementById("bed-ab");
  var bedNebrt = document.getElementById("bed-nebrt");
  var bedDebrt = document.getElementById("bed-debrt");
  var bedErr = document.getElementById("bed-err");
  var bedResults = document.getElementById("bed-results");
  var bedSvg = document.getElementById("bed-svg");

  function drawBedChart(dRpt, dEbrt, eqdRpt, eqdEbrt, bRpt, bEbrt, abSub) {
    while (bedSvg.firstChild) { bedSvg.removeChild(bedSvg.firstChild); }
    bedSvg.appendChild(svgEl("title", {}, "Dose comparison: Physical " + (dRpt + dEbrt).toFixed(1) + " Gy, EQD2 " + (eqdRpt + eqdEbrt).toFixed(1) + " Gy, BED " + (bRpt + bEbrt).toFixed(1) + " Gy" + abSub));
    var W = 760, H = 210, ml = 165, mr = 104, mt = 20, mb = 34;
    var pw = W - ml - mr;
    var maxV = Math.max(dRpt + dEbrt, eqdRpt + eqdEbrt, bRpt + bEbrt, 10) * 1.12;
    var bars = [
      { label: "Physical Dose (Gy)", rpt: dRpt, ebrt: dEbrt, unit: "Gy" },
      { label: "Cumulative EQD2 (Gy)", rpt: eqdRpt, ebrt: eqdEbrt, unit: "Gy" },
      { label: "Cumulative BED (Gy" + abSub + ")", rpt: bRpt, ebrt: bEbrt, unit: "Gy" + abSub }
    ];
    bars.forEach(function (b, idx) {
      var y = mt + idx * 54;
      var wRpt = (b.rpt / maxV) * pw;
      var wEbrt = (b.ebrt / maxV) * pw;
      bedSvg.appendChild(svgEl("text", { x: ml - 10, y: y + 21, "text-anchor": "end", fill: "var(--r-heading)", "font-size": 12.5, "font-weight": 600 }, b.label));
      bedSvg.appendChild(svgEl("rect", { x: ml, y: y + 4, width: pw, height: 26, rx: 4, fill: "var(--r-subtle)" }));
      if (wRpt > 0.5) {
        bedSvg.appendChild(svgEl("rect", { x: ml, y: y + 4, width: wRpt, height: 26, rx: wEbrt > 0.5 ? 0 : 4, fill: "var(--r-curve-main)" }));
      }
      if (wEbrt > 0.5) {
        bedSvg.appendChild(svgEl("rect", { x: ml + wRpt, y: y + 4, width: wEbrt, height: 26, rx: wRpt > 0.5 ? 0 : 4, fill: "var(--r-curve-sec)" }));
      }
      bedSvg.appendChild(svgEl("text", { x: ml + wRpt + wEbrt + 8, y: y + 21, fill: "var(--r-heading)", "font-size": 12, "font-weight": 700 }, (b.rpt + b.ebrt).toFixed(1) + " " + b.unit));
    });
    bedSvg.appendChild(svgEl("rect", { x: ml, y: H - 20, width: 12, height: 12, rx: 2, fill: "var(--r-curve-main)" }));
    bedSvg.appendChild(svgEl("text", { x: ml + 17, y: H - 10, fill: "var(--r-muted)", "font-size": 12 }, "RPT Phase"));
    bedSvg.appendChild(svgEl("rect", { x: ml + 115, y: H - 20, width: 12, height: 12, rx: 2, fill: "var(--r-curve-sec)" }));
    bedSvg.appendChild(svgEl("text", { x: ml + 132, y: H - 10, fill: "var(--r-muted)", "font-size": 12 }, "Optional EBRT Phase"));
  }

  function updateBed() {
    var dcyc = Number(bedDcyc.value), ncyc = Number(bedNcyc.value);
    var teff = Number(bedTeff.value), trep = Number(bedTrep.value), ab = Number(bedAb.value);
    var nebrt = Number(bedNebrt.value), debrt = Number(bedDebrt.value);
    var emptyAny = bedDcyc.value.trim() === "" || bedNcyc.value.trim() === "" || bedTeff.value.trim() === "" || bedTrep.value.trim() === "" || bedAb.value.trim() === "" || bedNebrt.value.trim() === "" || bedDebrt.value.trim() === "";
    if (emptyAny || !isFinite(dcyc) || dcyc < 0 || !Number.isInteger(ncyc) || ncyc < 1 || !isFinite(teff) || teff <= 0 || !isFinite(trep) || trep <= 0 || !isFinite(ab) || ab <= 0 || !Number.isInteger(nebrt) || nebrt < 0 || !isFinite(debrt) || debrt < 0) {
      bedErr.hidden = false;
      bedResults.hidden = true;
      bedErr.textContent = "Please enter valid non-negative doses, integer cycle/fraction counts (Ncycles \u2265 1, NEBRT \u2265 0), and positive half-lives / \u03b1/\u03b2 ratio.";
      return;
    }
    bedErr.hidden = true;
    bedResults.hidden = false;

    var lamEff = LN2 / teff;
    var mu = LN2 / trep;
    var G = lamEff / (lamEff + mu);
    var dRptTot = dcyc * ncyc;
    var bedRpt = ncyc * dcyc * (1.0 + (G * dcyc) / ab);
    var eqdRpt = bedRpt / (1.0 + 2.0 / ab);

    var dEbrtTot = nebrt * debrt;
    var bedEbrt = dEbrtTot * (1.0 + debrt / ab);
    var eqdEbrt = bedEbrt / (1.0 + 2.0 / ab);

    var bedTot = bedRpt + bedEbrt;
    var eqdTot = eqdRpt + eqdEbrt;
    var abSub = fmtSub(ab);

    document.getElementById("bed-g").textContent = G.toFixed(4);
    document.getElementById("bed-rates").textContent = "\u03bbeff = " + lamEff.toFixed(4) + " \u00b7 \u03bc = " + mu.toFixed(4) + " h\u207b\u00b9";
    document.getElementById("bed-rpt").textContent = dRptTot.toFixed(1) + " Gy \u2192 " + bedRpt.toFixed(1) + " Gy" + abSub;
    document.getElementById("bed-rpt-eqd").textContent = "RPT EQD2 = " + eqdRpt.toFixed(1) + " Gy";
    document.getElementById("bed-ebrt").textContent = dEbrtTot.toFixed(1) + " Gy \u2192 " + bedEbrt.toFixed(1) + " Gy" + abSub;
    document.getElementById("bed-ebrt-eqd").textContent = "EBRT EQD2 = " + eqdEbrt.toFixed(1) + " Gy";
    document.getElementById("bed-tot").textContent = bedTot.toFixed(1) + " Gy" + abSub + " / " + eqdTot.toFixed(1) + " Gy";
    document.getElementById("bed-note").textContent = "Total physical = " + (dRptTot + dEbrtTot).toFixed(1) + " Gy";

    var extra = "";
    if (nebrt > 0) {
      extra = " Adding EBRT (" + nebrt + " fx \u00d7 " + debrt.toFixed(1) + " Gy = " + dEbrtTot.toFixed(1) + " Gy, BED = " + bedEbrt.toFixed(1) + " Gy" + abSub + ") brings cumulative BED to " + bedTot.toFixed(1) + " Gy" + abSub + " (EQD2 = " + eqdTot.toFixed(1) + " Gy).";
    } else if (Math.abs(ab - 2.6) <= 0.25 && Math.abs(trep - 2.8) <= 0.5) {
      extra = " Historical educational benchmark (not a clinical limit): MIRD Pamphlet 20 discusses renal BED thresholds of ~28 Gy\u2082.\u2086 (with risk factors) and ~40 Gy\u2082.\u2086 (without risk factors), derived primarily from \u2079\u2070Y-DOTATOC PRRT cohorts.";
    }
    document.getElementById("bed-detail").textContent = "With Teff = " + teff.toFixed(1) + " h and Trep = " + trep.toFixed(1) + " h, the Lea\u2013Catcheside protraction factor is G = " + G.toFixed(4) + " (continuous low-dose-rate delivery allows substantial sublethal damage repair during irradiation). Across " + ncyc + " cycle" + (ncyc > 1 ? "s" : "") + " of " + dcyc.toFixed(1) + " Gy (" + dRptTot.toFixed(1) + " Gy total RPT), BED_RPT = " + bedRpt.toFixed(1) + " Gy" + abSub + " (EQD2 = " + eqdRpt.toFixed(1) + " Gy)." + extra;
    drawBedChart(dRptTot, dEbrtTot, eqdRpt, eqdEbrt, bedRpt, bedEbrt, abSub);
  }

  ["bed-dcyc", "bed-ncyc", "bed-teff", "bed-trep", "bed-ab", "bed-nebrt", "bed-debrt"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) { el.addEventListener("input", updateBed); el.addEventListener("change", updateBed); }
  });
  document.getElementById("bed-pre-kid").addEventListener("click", function () { bedDcyc.value = "5.0"; bedNcyc.value = "4"; bedTeff.value = "45"; bedTrep.value = "2.8"; bedAb.value = "2.6"; bedNebrt.value = "0"; bedDebrt.value = "2.0"; updateBed(); });
  document.getElementById("bed-pre-tum").addEventListener("click", function () { bedDcyc.value = "12.0"; bedNcyc.value = "6"; bedTeff.value = "65"; bedTrep.value = "1.5"; bedAb.value = "3.0"; bedNebrt.value = "0"; bedDebrt.value = "2.0"; updateBed(); });
  document.getElementById("bed-pre-comb").addEventListener("click", function () { bedDcyc.value = "15.0"; bedNcyc.value = "2"; bedTeff.value = "60"; bedTrep.value = "1.5"; bedAb.value = "3.0"; bedNebrt.value = "20"; bedDebrt.value = "2.0"; updateBed(); });

  function copyFallback(txt) {
    var ta = document.createElement("textarea");
    ta.value = txt;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function bindCopy(btnId, srcId, label) {
    var b = document.getElementById(btnId), s = document.getElementById(srcId);
    if (!b || !s) { return; }
    b.addEventListener("click", function () {
      var txt = s.textContent || "";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () {
          b.textContent = "Copied!";
          setTimeout(function () { b.textContent = label; }, 1600);
        }).catch(function () {
          b.textContent = copyFallback(txt) ? "Copied!" : "Press Ctrl+C";
          setTimeout(function () { b.textContent = label; }, 1600);
        });
      } else {
        b.textContent = copyFallback(txt) ? "Copied!" : "Press Ctrl+C";
        setTimeout(function () { b.textContent = label; }, 1600);
      }
    });
  }
  bindCopy("copy-apa", "apa-txt", "Copy APA");
  bindCopy("copy-bib", "bib-txt", "Copy BibTeX");

  updateMtp();
  updateStp();
  updateBed();
})();
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": "https://thanhtaiduong.com/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/#article",
      "mainEntityOfPage": "https://thanhtaiduong.com/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/",
      "headline": "177Lu & 161Tb Theranostics Dosimetry Workbench: STP (Hänscheid / Madsen), MTP TAC & Lea–Catcheside BED",
      "name": "177Lu & 161Tb Theranostics Dosimetry: STP Hänscheid, MTP & BED",
      "description": "Educational 177Lu and 161Tb radiotheranostics dosimetry workbench featuring multi-time-point SPECT TAC integration with EANM physical-decay tail bounds, single-time-point Hänscheid and Madsen error maps, and Lea-Catcheside BED for RPT and combined EBRT.",
      "url": "https://thanhtaiduong.com/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/",
      "image": "https://thanhtaiduong.com/images/labs/3d-177lu-psma-voxel-dosimetry.jpg",
      "datePublished": "2026-12-21T21:45:00Z",
      "dateModified": "2026-12-21T21:45:00Z",
      "inLanguage": "en-US",
      "author": { "@id": "https://thanhtaiduong.com/#person" },
      "publisher": { "@id": "https://thanhtaiduong.com/#person" },
      "isPartOf": { "@id": "https://thanhtaiduong.com/#website" },
      "keywords": [
        "177Lu dosimetry calculator",
        "161Tb theranostics dosimetry",
        "Hänscheid single time point dosimetry",
        "Madsen single time point estimator",
        "EANM 177Lu dosimetry guidelines",
        "Lea Catcheside BED radiopharmaceutical therapy"
      ],
      "citation": [
        "https://doi.org/10.2967/jnumed.117.193706",
        "https://doi.org/10.1002/mp.12886",
        "https://doi.org/10.1007/s00259-022-05727-7",
        "https://doi.org/10.2967/jnumed.108.056036",
        "https://doi.org/10.2967/jnumed.108.053173",
        "https://doi.org/10.1259/0007-1285-58-690-515",
        "https://doi.org/10.1016/j.icrp.2008.10.002",
        "https://doi.org/10.1016/j.apradiso.2020.109085",
        "https://doi.org/10.2967/jnumed.115.170423",
        "https://doi.org/10.3389/fonc.2025.1600821"
      ]
    },
    {
      "@type": "WebApplication",
      "@id": "https://thanhtaiduong.com/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/#app",
      "name": "177Lu & 161Tb Theranostics Dosimetry Workbench (STP, MTP & BED)",
      "url": "https://thanhtaiduong.com/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/#rpt-workbench",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any (Web Browser)",
      "browserRequirements": "HTML5; progressive enhancement with JavaScript",
      "isAccessibleForFree": true,
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "author": { "@id": "https://thanhtaiduong.com/#person" }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://thanhtaiduong.com/" },
        { "@type": "ListItem", "position": 2, "name": "Research", "item": "https://thanhtaiduong.com/research/" },
        { "@type": "ListItem", "position": 3, "name": "177Lu & 161Tb Theranostics Dosimetry Workbench", "item": "https://thanhtaiduong.com/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/" }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the exact ±10% accuracy window of Hänscheid's (2018) single-time-point approximation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For instantaneous-uptake mono-exponential clearance, Hänscheid's estimator A_tilde_H = (2 / ln 2) * A(t) * t has relative error epsilon(x) = 2x * 2^(-x) - 1 where x = t / T_eff. Solving |epsilon(x)| <= 0.10 yields the exact interval 0.7644 <= t / T_eff <= 2.4373, with 0% error at x = 1 and x = 2 and a maximum overestimation of +6.15% at x = 1 / ln 2 = 1.4427."
          }
        },
        {
          "@type": "Question",
          "name": "How does Madsen (2018) differ from Hänscheid (2018) in single-time-point SPECT dosimetry?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Hänscheid (2018) requires no prior half-life assumption and stays within ±10% across roughly 0.76 to 2.44 effective half-lives, making it robust around 48 to 96 h for 177Lu kidneys and tumors. Madsen (2018) scales a single measurement using a cohort population effective half-life T_eff,pop via A_tilde_M = A(t) * (T_eff,pop / ln 2) * 2^(t / T_eff,pop), which can achieve smaller errors when the individual patient's clearance stays close to T_eff,pop even outside Hänscheid's window, but degrades when patient kinetics deviate strongly from the population prior."
          }
        },
        {
          "@type": "Question",
          "name": "Why does 161Tb deliver +36.9% more macroscopic local electron energy per decay than 177Lu?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Per ICRP Publication 107 nuclear decay data, 161Tb (T_1/2 = 6.953 d per Durán et al. 2020) emits both beta particles and a high abundance of low-energy internal conversion (IC) and Auger electrons, giving total non-penetrating electron energy Delta_np = 0.2025 MeV/decay (116.80 mGy*g/[MBq*h]) versus 0.1479 MeV/decay (85.31 mGy*g/[MBq*h]) for 177Lu (+36.9%). In microscopic clusters and single cells, short-range Auger/IC electrons can further amplify subcellular dose deposition beyond macroscopic organ-averaged MIRD self-dose (Hindié et al., 2016)."
          }
        },
        {
          "@type": "Question",
          "name": "Why must multi-time-point TAC tail extrapolation be bounded by physical decay (λ_tail ≥ λ_phys)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In multi-time-point SPECT/CT dosimetry, measurement noise or slow ongoing tumor uptake can produce an apparent log-linear clearance rate slower than physical radioactive decay (apparent T_eff > T_phys). Integrating such a tail to infinity is unphysical (implying unbounded biological influx) and severely inflates cumulative activity and absorbed dose. Per EANM (2022) guidance, terminal tail decay must be bounded by physical decay (lambda_tail >= lambda_phys)."
          }
        },
        {
          "@type": "Question",
          "name": "Why is radiopharmaceutical BED much closer to physical dose than EBRT BED?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Because radiopharmaceutical therapy delivers dose continuously over days (typical T_eff = 40 to 70 h) while tissue sublethal DNA repair proceeds over a few hours (T_rep around 1.5 to 2.8 h), the Lea-Catcheside protraction factor G = T_rep / (T_rep + T_eff) is very small (typically 0.02 to 0.07). This strongly suppresses the quadratic dose term (G * d^2 / [alpha/beta]) compared with acute EBRT fractions where G is approximately 1."
          }
        }
      ]
    }
  ]
}
</script>
