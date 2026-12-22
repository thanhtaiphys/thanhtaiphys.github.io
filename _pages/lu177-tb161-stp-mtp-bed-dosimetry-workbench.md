---
layout: single
title: "177Lu & 161Tb Dosimetry: STP Hänscheid, MTP & BED"
date: 2026-12-21
permalink: /research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/
author_profile: true
og_image: "labs/3d-177lu-psma-voxel-dosimetry.jpg"
description: "Interactive 177Lu & 161Tb theranostics dosimetry workbench: MTP SPECT TAC & MIRD dose, STP Hänscheid vs. Madsen error map, and Lea–Catcheside BED + EBRT."
---

<nav aria-label="Breadcrumb" class="rpt-breadcrumb">
  <a href="/">Home</a> <span aria-hidden="true">/</span>
  <a href="/research/">Research</a> <span aria-hidden="true">/</span>
  <span aria-current="page"><sup>177</sup>Lu &amp; <sup>161</sup>Tb Theranostics Dosimetry Workbench</span>
</nav>

<p class="section-kicker">RADIOTHERANOSTICS &amp; NUCLEAR MEDICINE DOSIMETRY · THANH-TAI DUONG, PH.D. · THERAPEUTIC MEDICAL PHYSICIST</p>

<div class="rpt-wb">
  <div class="rpt-disclaimer" role="note" aria-label="Educational and non-clinical regulatory notice">
    <strong>Educational &amp; Non-Clinical Regulatory Notice:</strong> This interactive workbench is provided <em>as-is, without warranty of any kind, express or implied, including clinical fitness</em>, strictly for nuclear medicine physics education, research demonstration, and methodology comparison aligned with published <strong>EANM (2022)</strong>, <strong>MIRD Pamphlets 20 &amp; 21</strong>, <strong>ICRP 89 &amp; 107</strong>, <strong>Hänscheid (2018)</strong>, and <strong>Madsen (2018)</strong> literature. It is <strong>not</strong> a medical device or Software as a Medical Device (SaMD), is <strong>not</strong> CE-marked under EU MDR (Regulation (EU) 2017/745; Article 5(5) in-house health-institution exemptions do not apply to external public web tools) or FDA-cleared, and must <strong>never</strong> be used for clinical patient dose calculation, treatment planning, or administered activity prescription. Note also that <sup>161</sup>Tb-labeled radiopharmaceuticals remain investigational / clinical-trial agents. Clinical radiopharmaceutical dosimetry must always be performed using locally commissioned and QA-validated clinical software (per EANM guidelines and Council Directive 2013/59/Euratom, Articles 56 &amp; 83) under an authorized nuclear medicine physician and Qualified Medical Physicist / Medical Physics Expert (QMP / MPE).
  </div>

  <div class="research-note">
    <strong>Answer-First Physics Summary:</strong> Quantitative <sup>177</sup>Lu-PSMA-617, <sup>177</sup>Lu-DOTATATE, and investigational <sup>161</sup>Tb radiopharmaceutical therapy (RPT) dosimetry links time–activity kinetics (<em>&Atilde;</em>(<em>r</em><sub>S</sub>), <em>T</em><sub>eff</sub>) to MIRD Pamphlet 21 absorbed dose (<em>D</em>(<em>r</em><sub>T</sub>) = &sum;<sub><em>r</em><sub>S</sub></sub> <em>&Atilde;</em>(<em>r</em><sub>S</sub>) &times; <em>S</em>(<em>r</em><sub>T</sub> &larr; <em>r</em><sub>S</sub>); self-dose <em>D</em> = <em>&Atilde;</em> &times; <em>S</em><sub>self</sub>) and biologically effective dose via the Lea–Catcheside protraction factor (<em>G</em> = &lambda;<sub>eff</sub> / [&lambda;<sub>eff</sub> + &mu;] for instantaneous uptake). When multi-time-point (MTP) SPECT/CT is impractical, <strong>Hänscheid's single-time-point (STP) approximation</strong> (<code>&Atilde; = (2 / ln 2) &middot; A(t) &middot; t</code>) remains strictly within <strong>&plusmn;10%</strong> of exact mono-exponential integration across <strong><code>0.764 &le; t / T<sub>eff</sub> &le; 2.437</code></strong> (exact 0% error at <em>t = T</em><sub>eff</sub> and <em>t = 2T</em><sub>eff</sub>; peak +6.15% at <em>t &approx; 1.443 T</em><sub>eff</sub>). Nuclear data constants (ICRP 107 / NuDat 3.0 / Durán 2020): <strong><sup>177</sup>Lu</strong> <em>T</em><sub>1/2</sub> = <code>6.6443 d</code> (159.46 h), &Delta;<sub>np</sub> = <code>0.1479 MeV/decay</code> (<code>85.31 mGy&middot;g/(MBq&middot;h)</code>); <strong><sup>161</sup>Tb</strong> <em>T</em><sub>1/2</sub> = <code>6.953 d</code> (166.87 h), &Delta;<sub>np</sub> = <code>0.2025 MeV/decay</code> (<code>116.80 mGy&middot;g/(MBq&middot;h)</code>, +36.9% macroscopic local electron energy; ~1.38–1.43&times; at matched <em>T</em><sub>bio</sub>). Companion to our <a href="/3d-rpt/">3D <sup>177</sup>Lu-PSMA Voxel Dosimetry Studio &rarr;</a> and <a href="/research/177lu-psma-personalized-voxel-dosimetry/">Dynamic PET + <code>egs_mird</code> Research Synthesis &rarr;</a>.
  </div>

  <nav class="lab-jump-nav" aria-label="Section navigation">
    <a class="lab-jump-pill" href="#rpt-workbench">Interactive Workbench (3 Tabs)</a>
    <a class="lab-jump-pill" href="#icrp89-ref">ICRP 89 Reference Masses</a>
    <a class="lab-jump-pill" href="#rpt-faqs">FAQs (EANM / STP / 161Tb)</a>
    <a class="lab-jump-pill" href="#primary-sources">Primary DOIs (15) &amp; Hub</a>
  </nav>

  <h2 id="rpt-workbench">1. Interactive <sup>177</sup>Lu &amp; <sup>161</sup>Tb Theranostics Dosimetry Workbench</h2>

  <div class="rpt-tabs" role="tablist" aria-label="Dosimetry workbench modules">
    <button type="button" class="rpt-tab-btn" role="tab" id="tab-mtp" aria-controls="panel-mtp" aria-selected="true" tabindex="0">1. MTP SPECT TAC &amp; MIRD Dose</button>
    <button type="button" class="rpt-tab-btn" role="tab" id="tab-stp" aria-controls="panel-stp" aria-selected="false" tabindex="-1">2. STP Hänscheid vs. Madsen &amp; Error Map</button>
    <button type="button" class="rpt-tab-btn" role="tab" id="tab-bed" aria-controls="panel-bed" aria-selected="false" tabindex="-1">3. Lea–Catcheside BED &amp; EBRT + RPT</button>
  </div>

  <span id="rpt-copy-status" class="rpt-sr-only" aria-live="polite"></span>

  <!-- TAB 1: MTP TAC FITTER & MIRD DOSE -->
  <section class="rpt-panel" id="panel-mtp" role="tabpanel" aria-labelledby="tab-mtp">
    <div class="rpt-panel-hdr">
      <h3 class="rpt-panel-title">Tab 1. Multi-Time-Point (MTP) Time–Activity Curve &amp; MIRD Absorbed Dose</h3>
      <div class="rpt-hdr-actions">
        <button type="button" class="rpt-chip" id="mtp-to-stp">Use <em>T</em><sub>eff</sub> in STP &rarr;</button>
        <button type="button" class="rpt-chip" id="mtp-to-bed">Send <em>D</em> &amp; <em>T</em><sub>eff</sub> &rarr; BED</button>
        <button type="button" class="rpt-chip" id="mtp-copy-sum">Copy Summary</button>
      </div>
    </div>

    <div class="rpt-preset-row">
      <span class="rpt-preset-lbl">Illustrative Synthetic Teaching Presets (Zero PHI — Do Not Enter Real Patient Data):</span>
      <button type="button" class="rpt-chip rpt-preset-chip" id="mtp-pre-kid" aria-pressed="true"><sup>177</sup>Lu-PSMA Kidneys (310 g, ICRP 89 M)</button>
      <button type="button" class="rpt-chip rpt-preset-chip" id="mtp-pre-par" aria-pressed="false"><sup>177</sup>Lu-PSMA Parotid Glands (50 g)</button>
      <button type="button" class="rpt-chip rpt-preset-chip" id="mtp-pre-tum" aria-pressed="false"><sup>177</sup>Lu-DOTATATE Tumor (45 g)</button>
      <button type="button" class="rpt-chip rpt-preset-chip" id="mtp-pre-tb" aria-pressed="false"><sup>161</sup>Tb-PSMA Lesion (25 g · 5.5 GBq)</button>
    </div>

    <div class="rpt-grid-inputs">
      <label class="rpt-field">
        <span>Radionuclide (ICRP 107 / NuDat 3 / Durán 2020)</span>
        <select id="mtp-iso">
          <option value="lu177" selected>177Lu (T1/2 = 6.6443 d · 85.31 mGy·g/(MBq·h))</option>
          <option value="tb161">161Tb (T1/2 = 6.953 d · 116.80 mGy·g/(MBq·h))</option>
        </select>
      </label>
      <label class="rpt-field">
        <span>Administered Activity, <em>A</em><sub>0</sub> (GBq)</span>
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
        <span>Custom <em>S</em>-Value</span>
        <input id="mtp-scust" type="number" min="0.00000001" max="1000" step="any" value="0.2752">
      </label>
      <label class="rpt-field" id="mtp-sunit-wrap" hidden>
        <span>Custom <em>S</em>-Value Unit (IDAC / OLINDA)</span>
        <select id="mtp-sunit">
          <option value="h" selected>mGy / (MBq·h)</option>
          <option value="s">mGy / (MBq·s) [×3600 to /h]</option>
        </select>
      </label>
      <label class="rpt-field">
        <span>Early Phase (0 &rarr; <em>t</em><sub>1</sub>) Model</span>
        <select id="mtp-early">
          <option value="linear" selected>Linear Ramp from 0 (0.5 · t1 · A1)</option>
          <option value="const">Constant A(t1) (t1 · A1, late t1)</option>
          <option value="expback">Mono-Exp Back-Extrapolation to t = 0</option>
        </select>
      </label>
      <label class="rpt-field">
        <span>Interior Segments (<em>t</em><sub>1</sub> &rarr; <em>t</em><sub>last</sub>)</span>
        <select id="mtp-interp">
          <option value="linear" selected>Linear Trapezoidal</option>
          <option value="logdown">Linear-Up / Log-Down (Piecewise Exp)</option>
        </select>
      </label>
      <label class="rpt-field">
        <span>Tail Beyond Last Time Point</span>
        <select id="mtp-tail">
          <option value="eff" selected>Effective Clearance Tail (λeff ≥ λphys)</option>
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
          <tr><th scope="row">#1</th><td><input id="t1" type="number" min="0.1" max="1000" step="any" value="4" aria-label="Point 1 time post-injection in hours"></td><td><input id="a1" type="number" min="0.0001" max="100000" step="any" value="185" aria-label="Point 1 measured activity in MBq"></td><td>Early uptake / wash-in</td></tr>
          <tr><th scope="row">#2</th><td><input id="t2" type="number" min="0.1" max="1000" step="any" value="24" aria-label="Point 2 time post-injection in hours"></td><td><input id="a2" type="number" min="0.0001" max="100000" step="any" value="152" aria-label="Point 2 measured activity in MBq"></td><td>Day 1 SPECT/CT</td></tr>
          <tr><th scope="row">#3 (opt.)</th><td><input id="t3" type="number" min="0.1" max="1000" step="any" value="72" aria-label="Point 3 time post-injection in hours"></td><td><input id="a3" type="number" min="0.0001" max="100000" step="any" value="76" aria-label="Point 3 measured activity in MBq"></td><td>Day 3 SPECT/CT (optional)</td></tr>
          <tr><th scope="row">#4 (opt.)</th><td><input id="t4" type="number" min="0.1" max="1000" step="any" value="168" aria-label="Point 4 time post-injection in hours"></td><td><input id="a4" type="number" min="0.0001" max="100000" step="any" value="19" aria-label="Point 4 measured activity in MBq"></td><td>Day 7 SPECT/CT (leave blank for 3-pt fit)</td></tr>
        </tbody>
      </table>
    </div>

    <p id="mtp-err" class="rpt-alert-msg" role="alert"></p>
    <p id="mtp-warn" class="rpt-warn-msg" role="status">Wide clearance gap (Δt &gt; 1.5 &times; Teff): linear trapezoidal integration slightly overestimates convex exponential washout; compare with Linear-Up / Log-Down.</p>

    <div id="mtp-results" class="rpt-results-wrap">
      <div class="rpt-kpi-grid">
        <div class="rpt-kpi">
          <span class="rpt-kpi-lbl">Time-Integrated Activity (<em>&Atilde;</em>)</span>
          <strong class="rpt-kpi-val" id="mtp-atilde">15,122 MBq&middot;h</strong>
          <span class="rpt-kpi-sub" id="mtp-tiac">TIAC &atilde; = 2.043 h (MBq&middot;h/MBq)</span>
        </div>
        <div class="rpt-kpi">
          <span class="rpt-kpi-lbl">Fitted <em>T</em><sub>eff</sub> &amp; <em>T</em><sub>bio</sub></span>
          <strong class="rpt-kpi-val" id="mtp-teff">49.2 h</strong>
          <span class="rpt-kpi-sub" id="mtp-tbio">Tbio = 71.2 h · R² = 0.999</span>
        </div>
        <div class="rpt-kpi">
          <span class="rpt-kpi-lbl">MIRD Absorbed Dose (<em>D</em>)</span>
          <strong class="rpt-kpi-val" id="mtp-dose">4.16 Gy</strong>
          <span class="rpt-kpi-sub" id="mtp-dpga">d = 0.562 Gy/GBq (= mGy/MBq)</span>
        </div>
        <div class="rpt-kpi">
          <span class="rpt-kpi-lbl">Applied <em>S</em>-Value &amp; Tail Share</span>
          <strong class="rpt-kpi-val" id="mtp-sval">0.2752 mGy/(MBq&middot;h)</strong>
          <span class="rpt-kpi-sub" id="mtp-ssec">7.64e-5 mGy/(MBq&middot;s)</span>
          <span class="rpt-kpi-sub rpt-st-ok" id="mtp-tailshare">Tail = 8.9% of &Atilde;</span>
        </div>
      </div>

      <div class="rpt-compare-strip" id="mtp-iso-compare">
        Matched-biokinetics partner comparison (same Tbio &amp; A₀): switching 177Lu → 161Tb shifts Teff 49.2 h → 49.9 h and Ã 15,122 → 15,318 MBq·h (+1.3% from longer T1/2), yielding macroscopic local dose 5.77 Gy (1.39× vs. 177Lu; macroscopic iso-dose activity ≈ 5.34 GBq 161Tb for 7.4 GBq 177Lu; subcellular IC/Auger effects separate).
      </div>

      <div class="rpt-chart-box" aria-live="off">
        <div class="rpt-chart-hdr">
          <p class="rpt-chart-title">Time–Activity Curve (TAC): Measured Integration, OLS Clearance Fit &amp; Exponential Tail</p>
          <button type="button" class="rpt-chip rpt-mini-btn" id="mtp-log-toggle" aria-pressed="false">Semi-Log Y-Axis</button>
        </div>
        <svg id="mtp-svg" class="rpt-chart-svg" viewBox="0 0 760 285" role="img" aria-label="Time-activity curve plot showing measured SPECT activities, OLS fit, and exponential tail"></svg>
      </div>

      <p class="rpt-detail-box" id="mtp-detail" aria-live="polite">Linear trapezoidal integration from t = 0 (linear uptake to t1 = 4.0 h) through t4 = 168.0 h plus effective clearance tail (Teff = 49.2 h) yields Ã = 15,122 MBq·h (tail = 8.9%). Mono-exponential log-linear fit on 4 post-peak points (4.0–168.0 h) gives Teff = 49.2 h (Tbio = 71.2 h · R² = 0.999). With local electron self-dose S = 0.2752 mGy/(MBq·h) [7.64e-5 mGy/(MBq·s)] (m = 310 g, 177Lu), estimated absorbed dose is 4.16 Gy (d = 0.562 Gy/GBq = mGy/MBq).</p>
      <p class="rpt-caveat-box"><strong>Model Scope &amp; Simplifying Assumptions:</strong> (1) <em>Local self-dose &amp; photon/beta boundaries:</em> assumes uniform soft-tissue density, homogeneous activity, and complete local non-penetrating electron absorption (&phi;<sub>np</sub> = 1), neglecting photon self-dose (~1–2% in tumors/kidneys up to ~4% in liver for <sup>177</sup>Lu [&Delta;<sub>&gamma;+X</sub> &approx; 0.035 MeV]; ~2–4% in tumors/kidneys up to ~6–7% in liver for <sup>161</sup>Tb [&Delta;<sub>&gamma;+X</sub> &approx; 0.036–0.037 MeV] owing to strong photoelectric capture of ~6.5 keV Dy L X-rays and 25.6–74.6 keV lines; bilateral 310 g kidneys behave photonically as two ~155 g organs plus minor contralateral cross-fire), cross-organ irradiation, &beta;<sup>&minus;</sup> boundary escape (&phi;<sub>&beta;</sub> &lt; 1 below ~2 g, ~3–8% at 0.5–1 g), and SPECT calibration / partial-volume effects (PVE). (2) <em><sup>161</sup>Tb microdosimetry:</em> macroscopic organ-averaged dose does not capture micrometastasis physical dose amplification (Hindié et al., 2016) or subcellular localization (membrane vs. cytoplasm vs. nucleus) and potential elevated RBE of short-range IC/Auger electrons (Borgna et al., 2022). (3) <em>TAC kinetics &amp; uncertainty:</em> unweighted log-linear OLS over-weights noisy low-count late points and tail anchoring to raw <em>A</em>(<em>t</em><sub>last</sub>) propagates late-point noise; clinical protocols should evaluate weighted NLLS + AICc model selection and full EANM uncertainty budgets (EANM 2022; Gear et al., 2018). For voxel dosimetry, use custom MIRD/OLINDA/IDAC-Dose 2.1/OpenDose <em>S</em>-values or Monte Carlo simulation (e.g., <code>egs_mird</code>; Duong et al., <em>Front Oncol</em> 2025).</p>
    </div>

    <details class="rpt-ref-details" id="icrp89-ref">
      <summary>ICRP Publication 89 Reference Adult Organ Masses &amp; Local Electron Self-Dose <em>S</em>-Values (with Photon &amp; Marrow Notes)</summary>
      <div class="rpt-ref-wrap" tabindex="0" role="region" aria-label="ICRP 89 reference adult organ masses">
        <table class="rpt-ref-table">
          <thead>
            <tr>
              <th scope="col">Organ / Target (ICRP 89)</th>
              <th scope="col">Adult Male / Female Mass (g)</th>
              <th scope="col"><sup>177</sup>Lu Local <em>S</em><sub>self</sub> (mGy/[MBq&middot;h] · [MBq&middot;s])</th>
              <th scope="col"><sup>161</sup>Tb Local <em>S</em><sub>self</sub> (mGy/[MBq&middot;h] · [MBq&middot;s])</th>
              <th scope="col">Clinical / MIRD Note</th>
            </tr>
          </thead>
          <tbody>
            <tr><th scope="row">Kidneys (Bilateral)</th><td>310 / 275</td><td>0.2752 (7.64e-5) / 0.3102 (8.62e-5)</td><td>0.3768 (1.05e-4) / 0.4247 (1.18e-4)</td><td>Use bilateral mass only with total bilateral kidney activity; single kidney &approx; 155 g (M).</td></tr>
            <tr><th scope="row">Salivary Glands (Total)</th><td>85 / 70</td><td>1.0036 (2.79e-4) / 1.2187 (3.39e-4)</td><td>1.3741 (3.82e-4) / 1.6686 (4.63e-4)</td><td>Key PSMA OAR; parotids alone &approx; 50 g bilateral (M). Strong PVE in small glands.</td></tr>
            <tr><th scope="row">Liver</th><td>1,800 / 1,400</td><td>0.0474 (1.32e-5) / 0.0609 (1.69e-5)</td><td>0.0649 (1.80e-5) / 0.0834 (2.32e-5)</td><td>Large volume: photon self-dose adds ~4% (<sup>177</sup>Lu) and ~6–7% (<sup>161</sup>Tb).</td></tr>
            <tr><th scope="row">Spleen</th><td>150 / 130</td><td>0.5687 (1.58e-4) / 0.6562 (1.82e-4)</td><td>0.7787 (2.16e-4) / 0.8985 (2.50e-4)</td><td>CT volume (mL) converts to mass via <em>m</em> = &rho;<em>V</em> (&rho; &approx; 1.05 g/cm&sup3; soft tissue).</td></tr>
            <tr><th scope="row">Red Bone Marrow</th><td>1,170 / 900</td><td><em>Do not use self-dose alone</em></td><td><em>Do not use self-dose alone</em></td><td>Blood-derived + whole-body photon cross-dose mandatory (EANM 2022 / IDAC-Dose 2.1).</td></tr>
          </tbody>
        </table>
      </div>
    </details>
  </section>

  <!-- TAB 2: STP HÄNSCHEID VS MADSEN -->
  <section class="rpt-panel" id="panel-stp" role="tabpanel" aria-labelledby="tab-stp" hidden>
    <div class="rpt-panel-hdr">
      <h3 class="rpt-panel-title">Tab 2. Single-Time-Point (STP) Dosimetry: Hänscheid (2018) vs. Madsen (2018)</h3>
      <div class="rpt-hdr-actions">
        <button type="button" class="rpt-chip" id="stp-copy-sum">Copy Summary</button>
      </div>
    </div>

    <div class="rpt-preset-row">
      <span class="rpt-preset-lbl">Illustrative Synthetic STP Presets (Zero PHI — Do Not Enter Real Patient Data):</span>
      <button type="button" class="rpt-chip rpt-preset-chip" id="stp-pre-psma" aria-pressed="true"><sup>177</sup>Lu-PSMA Kidneys (310 g) @ 48 h</button>
      <button type="button" class="rpt-chip rpt-preset-chip" id="stp-pre-dota" aria-pressed="false"><sup>177</sup>Lu-DOTATATE Kidneys (310 g) @ 96 h</button>
      <button type="button" class="rpt-chip rpt-preset-chip" id="stp-pre-tb" aria-pressed="false"><sup>161</sup>Tb-PSMA Lesion (25 g · 5.5 GBq) @ 72 h</button>
      <button type="button" class="rpt-chip rpt-preset-chip" id="stp-pre-mis" aria-pressed="false">Prior-Mismatch Demo: 144 h Slow Tumor (Hänscheid Wins)</button>
    </div>

    <div class="rpt-grid-inputs">
      <label class="rpt-field">
        <span>Radionuclide (ICRP 107 / NuDat 3 / Durán 2020)</span>
        <select id="stp-iso">
          <option value="lu177" selected>177Lu (T1/2 = 159.46 h · 85.31 mGy·g/(MBq·h))</option>
          <option value="tb161">161Tb (T1/2 = 166.87 h · 116.80 mGy·g/(MBq·h))</option>
        </select>
      </label>
      <label class="rpt-field">
        <span>Administered Activity, <em>A</em><sub>0</sub> (GBq)</span>
        <input id="stp-ainj" type="number" min="0.1" max="50" step="any" value="7.4">
      </label>
      <label class="rpt-field">
        <span>Single SPECT Time, <em>t</em><sub>meas</sub> (h)</span>
        <input id="stp-t" type="number" min="1" max="500" step="any" value="48">
      </label>
      <label class="rpt-field">
        <span>Measured Activity, <em>A</em>(<em>t</em><sub>meas</sub>) (MBq)</span>
        <input id="stp-a" type="number" min="0.001" max="100000" step="any" value="105">
      </label>
      <label class="rpt-field">
        <span>Dose Factor (<em>S</em>-Value) Model</span>
        <select id="stp-smodel">
          <option value="local" selected>Local Electron Self-Dose (S = Δnp / m)</option>
          <option value="custom">Custom MIRD / OLINDA / IDAC S-Value</option>
        </select>
      </label>
      <label class="rpt-field" id="stp-m-wrap">
        <span>Target / Organ Mass, <em>m</em> (g)</span>
        <input id="stp-m" type="number" min="0.5" max="5000" step="any" value="310">
      </label>
      <label class="rpt-field" id="stp-scust-wrap" hidden>
        <span>Custom <em>S</em>-Value</span>
        <input id="stp-scust" type="number" min="0.00000001" max="1000" step="any" value="0.2752">
      </label>
      <label class="rpt-field" id="stp-sunit-wrap" hidden>
        <span>Custom <em>S</em>-Value Unit (IDAC / OLINDA)</span>
        <select id="stp-sunit">
          <option value="h" selected>mGy / (MBq·h)</option>
          <option value="s">mGy / (MBq·s) [×3600 to /h]</option>
        </select>
      </label>
      <label class="rpt-field">
        <span>Population Prior <em>T</em><sub>eff,pop</sub> (h, Madsen)</span>
        <input id="stp-tpop" type="number" min="1" max="159.46" step="any" value="45">
      </label>
      <label class="rpt-field">
        <span>True Hypothetical <em>T</em><sub>eff,true</sub> (h, Sensitivity)</span>
        <input id="stp-ttrue" type="number" min="1" max="159.46" step="any" value="42">
      </label>
    </div>

    <p id="stp-err" class="rpt-alert-msg" role="alert"></p>
    <p id="stp-warn" class="rpt-warn-msg" role="status"></p>

    <div id="stp-results" class="rpt-results-wrap">
      <div class="rpt-kpi-grid">
        <div class="rpt-kpi">
          <span class="rpt-kpi-lbl">Hänscheid (2018) <em>&Atilde;</em><sub>H</sub> &amp; Dose</span>
          <strong class="rpt-kpi-val" id="stp-h-val">14,542 MBq&middot;h · 4.00 Gy</strong>
          <span class="rpt-kpi-sub" id="stp-h-dpga">d = 0.541 Gy/GBq (= mGy/MBq)</span>
          <span class="rpt-kpi-sub rpt-st-ok" id="stp-h-err">Error vs. true mono-exp: +3.5%</span>
        </div>
        <div class="rpt-kpi">
          <span class="rpt-kpi-lbl">Madsen (2018) <em>&Atilde;</em><sub>M</sub> &amp; Dose</span>
          <strong class="rpt-kpi-val" id="stp-m-val">14,278 MBq&middot;h · 3.93 Gy</strong>
          <span class="rpt-kpi-sub" id="stp-m-dpga">d = 0.531 Gy/GBq (= mGy/MBq)</span>
          <span class="rpt-kpi-sub rpt-st-ok" id="stp-m-err">Error vs. true mono-exp: +1.6%</span>
        </div>
        <div class="rpt-kpi">
          <span class="rpt-kpi-lbl">Exact Mono-Exp (at <em>T</em><sub>eff,true</sub>)</span>
          <strong class="rpt-kpi-val" id="stp-e-val">14,049 MBq&middot;h · 3.87 Gy</strong>
          <span class="rpt-kpi-sub" id="stp-e-dpga">d = 0.522 Gy/GBq (= mGy/MBq)</span>
          <span class="rpt-kpi-sub" id="stp-ratio">t / Teff,true = 1.143 (x_pop = 1.067)</span>
        </div>
        <div class="rpt-kpi">
          <span class="rpt-kpi-lbl">Hänscheid &plusmn;10% Window &amp; Scan Hours</span>
          <strong class="rpt-kpi-val rpt-st-ok" id="stp-win">Inside &plusmn;10% Window</strong>
          <span class="rpt-kpi-sub" id="stp-hours">Optimal scan: 32.1–102.4 h (1.3–4.3 d)</span>
          <span class="rpt-kpi-sub" id="stp-teff-cov">At 48 h covers Teff: 19.7–62.8 h</span>
        </div>
      </div>

      <div class="rpt-chart-box" aria-live="off">
        <p class="rpt-chart-title">Analytical Error Map: Hänscheid &epsilon;<sub>H</sub>(x) vs. Madsen &epsilon;<sub>M</sub>(x; x<sub>pop</sub> fixed) Across Unknown True <em>t</em> / <em>T</em><sub>eff,true</sub></p>
        <svg id="stp-svg" class="rpt-chart-svg" viewBox="0 0 760 285" role="img" aria-label="Hänscheid and Madsen single-time-point relative error curves versus t over Teff,true"></svg>
      </div>

      <p class="rpt-detail-box" id="stp-detail" aria-live="polite">At t = 48 h with true Teff = 42.0 h (t / Teff = 1.143), the measurement lies well inside Hänscheid's exact ±10% accuracy band (0.764–2.437, corresponding to 32.1–102.4 h for Teff = 42.0 h; scanning at 48 h covers Teff = 19.7–62.8 h within ±10%). Hänscheid (2018) estimates Ã = 14,542 MBq·h (+3.5% vs. exact mono-exponential 14,049 MBq·h), while Madsen (2018) with population prior Teff,pop = 45.0 h (x_pop = 1.067) gives 14,278 MBq·h (+1.6%). With local electron self-dose S = 0.2752 mGy/(MBq·h) [7.64e-5 mGy/(MBq·s)] (m = 310 g, 177Lu), estimated absorbed doses are 4.00 Gy (Hänscheid, d = 0.541 Gy/GBq), 3.93 Gy (Madsen, d = 0.531 Gy/GBq), and 3.87 Gy (exact mono-exponential, d = 0.522 Gy/GBq).</p>
      <p class="rpt-caveat-box"><strong>STP, <sup>161</sup>Tb SPECT &amp; Self-Dose Caveats:</strong> (1) <em>Mono-exponential assumption:</em> &epsilon;<sub>H</sub>(<em>x</em>) = 2<em>x</em>&middot;2<sup>&minus;<em>x</em></sup> &minus; 1 and &epsilon;<sub>M</sub>(<em>x</em>; <em>x</em><sub>pop</sub>) = (<em>x</em>/<em>x</em><sub>pop</sub>)&middot;2<sup><em>x</em><sub>pop</sub>&minus;<em>x</em></sup> &minus; 1 (holding <em>t</em><sub>meas</sub> and <em>T</em><sub>eff,pop</sub> fixed while varying <em>T</em><sub>eff,true</sub>) are exact only for instantaneous-uptake mono-exponential washout; prolonged uptake (slow-clearing tumors or early &lt; 24 h SPECT) and bi-exponential kinetics add bias beyond these curves. (2) <em>Population prior &amp; <sup>161</sup>Tb SPECT caveats:</em> Madsen (2018) degrades sharply when true clearance diverges from <em>T</em><sub>eff,pop</sub> (notice identical curves when <em>x</em><sub>pop</sub> = 1 or 2). For <sup>161</sup>Tb, low-energy 49/75 keV SPECT quantification scatter/attenuation propagates 1:1 into STP <em>&Atilde;</em> and cohort priors are less mature than for <sup>177</sup>Lu (making Cycle-1 MTP &rarr; Cycle-2+ patient-specific STP or Hänscheid preferable). (3) <em>Self-dose mode:</em> local electron self-dose (&phi;<sub>np</sub> = 1) neglects photon self-dose, cross-organ dose, &beta;<sup>&minus;</sup> escape (&lt; 2 g), PVE, and <sup>161</sup>Tb subcellular Auger/IC microdosimetry; select Custom <em>S</em>-Value for IDAC-Dose 2.1 / OLINDA / OpenDose parity.</p>
    </div>
  </section>

  <!-- TAB 3: LEA-CATCHESIDE BED & COMBINED EBRT + RPT -->
  <section class="rpt-panel" id="panel-bed" role="tabpanel" aria-labelledby="tab-bed" hidden>
    <div class="rpt-panel-hdr">
      <h3 class="rpt-panel-title">Tab 3. Radiopharmaceutical Lea–Catcheside BED &amp; Combined EBRT + RPT</h3>
      <div class="rpt-hdr-actions">
        <button type="button" class="rpt-chip" id="bed-copy-sum">Copy Summary</button>
      </div>
    </div>

    <div class="rpt-preset-row">
      <span class="rpt-preset-lbl">Illustrative Synthetic Radiobiology Presets (Zero PHI — Do Not Enter Real Patient Data):</span>
      <button type="button" class="rpt-chip rpt-preset-chip" id="bed-pre-kid" aria-pressed="true">Kidneys — MIRD 20 / Bodei (4 &times; 5.0 Gy)</button>
      <button type="button" class="rpt-chip rpt-preset-chip" id="bed-pre-net" aria-pressed="false">NET Tumor — <sup>177</sup>Lu-DOTATATE (&alpha;/&beta; = 10 Gy)</button>
      <button type="button" class="rpt-chip rpt-preset-chip" id="bed-pre-tum" aria-pressed="false">Prostate Tumor — <sup>177</sup>Lu-PSMA (6 &times; 12.0 Gy)</button>
      <button type="button" class="rpt-chip rpt-preset-chip" id="bed-pre-comb" aria-pressed="false">Combined EBRT + <sup>177</sup>Lu-PSMA Boost</button>
    </div>

    <div class="rpt-eq-strip">
      <strong>Governing Low-LET (RBE = 1) Equations:</strong>
      <code>G = &lambda;<sub>eff</sub>/(&lambda;<sub>eff</sub>+&mu;)</code> (bi-exp finite uptake: <code>&times;[1 &minus; &lambda;<sub>eff</sub>&mu;/((&lambda;<sub>eff</sub>+&lambda;<sub>up</sub>)(&lambda;<sub>up</sub>+&mu;))]</code>) ·
      <code>BED<sub>RPT</sub> = N&middot;D<sub>cyc</sub>&middot;(1 + G&middot;D<sub>cyc</sub>/(&alpha;/&beta;))</code> ·
      <code>BED<sub>EBRT</sub> = N<sub>EBRT</sub>&middot;d&middot;(1 + d/(&alpha;/&beta;))</code> ·
      <code>EQD2 = BED/(1 + 2/(&alpha;/&beta;))</code>
    </div>

    <div class="rpt-grid-inputs">
      <label class="rpt-field">
        <span>RPT Dose per Cycle, <em>D</em><sub>cycle</sub> (Gy)</span>
        <input id="bed-dcyc" type="number" min="0" max="200" step="any" value="5.0">
      </label>
      <label class="rpt-field">
        <span>Number of RPT Cycles, <em>N</em><sub>cycles</sub> (0 = EBRT-only)</span>
        <input id="bed-ncyc" type="number" min="0" max="12" step="1" value="4">
      </label>
      <label class="rpt-field">
        <span>Effective Half-Life, <em>T</em><sub>eff</sub> (h, low-LET &beta;<sup>&minus;</sup>/&gamma;)</span>
        <input id="bed-teff" type="number" min="0.5" max="500" step="any" value="45">
      </label>
      <label class="rpt-field">
        <span>Optional Uptake Half-Time, <em>T</em><sub>up</sub> (h, 0 = instant)</span>
        <input id="bed-tup" type="number" min="0" max="100" step="any" value="0">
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

    <p id="bed-err" class="rpt-alert-msg" role="alert"></p>
    <p id="bed-warn" class="rpt-warn-msg" role="status"></p>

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
        <svg id="bed-svg" class="rpt-chart-svg" viewBox="0 0 760 242" role="img" aria-label="Horizontal bar chart comparing physical dose, EQD2, and BED"></svg>
      </div>

      <p class="rpt-detail-box" id="bed-detail" aria-live="polite">With Teff = 45.0 h (instantaneous uptake) and Trep = 2.8 h, the Lea–Catcheside protraction factor is G = 0.0586 (protracted low-dose-rate delivery allows extensive sublethal damage repair during irradiation). Across 4 cycles of 5.0 Gy (20.0 Gy total RPT), BED_RPT = 22.3 Gy₂.₆ (EQD2 = 12.6 Gy). Historical educational benchmark (not a clinical limit): MIRD Pamphlet 20 &amp; Bodei et al. (2008) discuss renal BED thresholds of ~28 Gy₂.₆ (with risk factors) and ~40 Gy₂.₆ (without risk factors), derived primarily from ⁹⁰Y-DOTATOC PRRT cohorts; note that shorter-range ¹⁷⁷Lu/¹⁶¹Tb cortical heterogeneity prevents direct clinical translation without local clinical validation.</p>
      <p class="rpt-caveat-box"><strong>Radiobiology Scope &amp; Modeling Assumptions:</strong> (1) <em>Low-LET (RBE = 1) scope:</em> unweighted LQ / Lea–Catcheside equations apply to low-LET &beta;<sup>&minus;</sup>/&gamma; irradiation (RBE = 1) and do not incorporate elevated RBE for high-LET &alpha;-emitters (<sup>225</sup>Ac) or subcellular <sup>161</sup>Tb Auger/IC electron clusters. (2) <em>Equal-cycle, inter-cycle repair &amp; repopulation:</em> assumes equal absorbed dose across all <em>N</em> cycles (clinical tumor doses often decline across cycles, requiring &sum;<em>D<sub>i</sub></em>(1 + <em>G<sub>i</sub>D<sub>i</sub></em>/[&alpha;/&beta;])), complete sublethal repair between cycles/phases, and omits tumor/normal-tissue repopulation (<em>T</em><sub>k</sub>, &gamma; / <em>T</em><sub>pot</sub>). (3) <em>EBRT &amp; spatial additivity:</em> assumes acute EBRT fractions (<em>G</em><sub>EBRT</sub> = 1; standard LQ overestimates BED at ablative &gt; 10–12 Gy/fx) and co-registered uniform spatial overlap when summing BED<sub>RPT</sub> + BED<sub>EBRT</sub> (partial-volume renal overlap invalidates scalar addition). For combined EBRT + TRT simulation context, see Duong et al. (<em>J Nucl Med</em> 2024;65(Suppl 2):242528).</p>
    </div>
  </section>

  <h2 id="rpt-faqs">2. Frequently Asked Questions (<sup>177</sup>Lu / <sup>161</sup>Tb STP, MTP &amp; BED Dosimetry)</h2>

  <div class="rpt-faq-list">
    <div class="rpt-faq-item">
      <h3>What is the exact ±10% accuracy window of Hänscheid's (2018) single-time-point approximation?</h3>
      <p>For instantaneous-uptake mono-exponential clearance, Hänscheid's estimator <em>&Atilde;</em><sub>H</sub> = (2 / ln 2) &middot; <em>A</em>(<em>t</em>) &middot; <em>t</em> has relative error &epsilon;(<em>x</em>) = 2<em>x</em> &middot; 2<sup>&minus;<em>x</em></sup> &minus; 1 where <em>x</em> = <em>t</em> / <em>T</em><sub>eff</sub>. Solving |&epsilon;(<em>x</em>)| &le; 0.10 yields the exact interval 0.7644 &le; <em>t</em> / <em>T</em><sub>eff</sub> &le; 2.4373, with 0% error at <em>x</em> = 1 and <em>x</em> = 2 and a maximum overestimation of +6.15% at <em>x</em> = 1 / ln 2 &approx; 1.4427.</p>
    </div>
    <div class="rpt-faq-item">
      <h3>How does Madsen (2018) differ from Hänscheid (2018) in single-time-point SPECT dosimetry?</h3>
      <p>Hänscheid (2018) requires no prior half-life assumption and stays within &plusmn;10% across 0.7644–2.4373 effective half-lives, making it robust around 48–96 h for <sup>177</sup>Lu kidneys and tumors. Madsen (2018) scales a single measurement using a cohort population effective half-life <em>T</em><sub>eff,pop</sub> via <em>&Atilde;</em><sub>M</sub> = <em>A</em>(<em>t</em>) &middot; (<em>T</em><sub>eff,pop</sub> / ln 2) &middot; 2<sup><em>t</em> / <em>T</em><sub>eff,pop</sub></sup>, which coincides identically with Hänscheid whenever <em>t</em> / <em>T</em><sub>eff,pop</sub> = 1 or 2, achieves smaller error when patient kinetics stay close to <em>T</em><sub>eff,pop</sub>, but degrades sharply when individual clearance diverges strongly from the cohort prior.</p>
    </div>
    <div class="rpt-faq-item">
      <h3>Why does <sup>161</sup>Tb deliver +36.9% more macroscopic local electron energy per decay than <sup>177</sup>Lu?</h3>
      <p>Per ICRP Publication 107 decay data, <sup>161</sup>Tb (modern metrology <em>T</em><sub>1/2</sub> = 6.953(2) d per Durán et al. 2020, vs. legacy ICRP 107 6.906 d and older ENSDF 6.89 d) emits &beta;<sup>&minus;</sup> particles (~0.154 MeV, 76.2%) plus abundant internal conversion (~0.039 MeV, 19.4%) and Auger electrons (~0.009 MeV, 4.4%), totaling &Delta;<sub>np</sub> = 0.2025 MeV/decay (116.80 mGy&middot;g/(MBq&middot;h)) versus 0.1479 MeV/decay (85.31 mGy&middot;g/(MBq&middot;h); ~0.133 MeV &beta;<sup>&minus;</sup>, ~0.0135 MeV IC, ~0.0011 MeV Auger) for <sup>177</sup>Lu (+36.9%, rising to ~1.38–1.43&times; at matched <em>T</em><sub>bio</sub> due to <sup>161</sup>Tb's longer half-life). In micrometastases, short-range electrons further amplify physical dose (Hindié et al., 2016), and subcellular membrane/nuclear targeting may enhance biological effectiveness (Borgna et al., 2022).</p>
    </div>
    <div class="rpt-faq-item">
      <h3>Why must multi-time-point TAC tail extrapolation be bounded by physical decay (&lambda;<sub>tail</sub> &ge; &lambda;<sub>phys</sub>)?</h3>
      <p>In multi-time-point SPECT/CT dosimetry, measurement noise or slow ongoing tumor uptake can produce an apparent log-linear clearance rate slower than physical radioactive decay (apparent <em>T</em><sub>eff</sub> &gt; <em>T</em><sub>phys</sub>). Integrating such a tail to infinity is unphysical (implying unbounded biological influx) and severely inflates time-integrated activity <em>&Atilde;</em> and absorbed dose. Per EANM (2022) guidance, terminal tail decay must be bounded by physical decay (&lambda;<sub>tail</sub> &ge; &lambda;<sub>phys</sub>).</p>
    </div>
    <div class="rpt-faq-item">
      <h3>Why is radiopharmaceutical BED much closer to physical dose than EBRT BED?</h3>
      <p>Because radiopharmaceutical therapy delivers dose continuously over days (typical <em>T</em><sub>eff</sub> = 40–70 h) while tissue sublethal DNA repair proceeds over a few hours (<em>T</em><sub>rep</sub> &approx; 1.5–2.8 h), the Lea–Catcheside protraction factor <em>G</em> = <em>T</em><sub>rep</sub> / (<em>T</em><sub>rep</sub> + <em>T</em><sub>eff</sub>) is very small (typically 0.02–0.07, and even smaller with finite uptake). This strongly suppresses the quadratic dose term (<em>G</em> &middot; <em>d</em><sup>2</sup> / [&alpha;/&beta;]) compared with acute EBRT fractions where <em>G</em> &approx; 1.</p>
    </div>
  </div>

  <h2 id="primary-sources">3. Primary Peer-Reviewed Literature (15 Verified DOIs), Nuclear Data &amp; EU Standards</h2>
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
          <th scope="row">Hänscheid STP (2018)</th>
          <td>Hänscheid H, Lapa C, Buck AK, Lassmann M, Werner RA. Dose mapping after endoradiotherapy with <sup>177</sup>Lu-DOTATATE/DOTATOC by a single measurement after 4 days. <em>J Nucl Med.</em> 2018;59(1):75–81.</td>
          <td><a href="https://doi.org/10.2967/jnumed.117.193706" target="_blank" rel="noopener"><code>10.2967/jnumed.117.193706</code></a></td>
        </tr>
        <tr>
          <th scope="row">Madsen STP (2018)</th>
          <td>Madsen MT, Menda Y, O'Dorisio TM, O'Dorisio MS. Technical Note: Single time point dose estimate for exponential clearance. <em>Med Phys.</em> 2018;45(5):2318–2324.</td>
          <td><a href="https://doi.org/10.1002/mp.12886" target="_blank" rel="noopener"><code>10.1002/mp.12886</code></a></td>
        </tr>
        <tr>
          <th scope="row">EANM <sup>177</sup>Lu Guidelines (2022)</th>
          <td>Sjögreen Gleisner K, Chouin N, Gabina PM, et al. EANM dosimetry committee recommendations for dosimetry of <sup>177</sup>Lu-labelled somatostatin-receptor- and PSMA-targeting ligands. <em>Eur J Nucl Med Mol Imaging.</em> 2022;49(6):1778–1809.</td>
          <td><a href="https://doi.org/10.1007/s00259-022-05727-7" target="_blank" rel="noopener"><code>10.1007/s00259-022-05727-7</code></a></td>
        </tr>
        <tr>
          <th scope="row">EANM Uncertainty Guide (2018)</th>
          <td>Gear JI, Cox MG, Gustafsson J, et al. EANM practical guidance on uncertainty analysis for molecular radiotherapy absorbed dose calculations. <em>Eur J Nucl Med Mol Imaging.</em> 2018;45(13):2456–2474.</td>
          <td><a href="https://doi.org/10.1007/s00259-018-4136-7" target="_blank" rel="noopener"><code>10.1007/s00259-018-4136-7</code></a></td>
        </tr>
        <tr>
          <th scope="row">EANM Euratom Art. 56 (2021)</th>
          <td>Konijnenberg M, Herrmann K, Kobe C, et al. EANM position paper on article 56 of the Council Directive 2013/59/Euratom (basic safety standards) for nuclear medicine therapy. <em>Eur J Nucl Med Mol Imaging.</em> 2021;48(1):67–72.</td>
          <td><a href="https://doi.org/10.1007/s00259-020-05038-9" target="_blank" rel="noopener"><code>10.1007/s00259-020-05038-9</code></a></td>
        </tr>
        <tr>
          <th scope="row">MIRD Pamphlet No. 21 (2009)</th>
          <td>Bolch WE, Eckerman KF, Sgouros G, Thomas SR. MIRD Pamphlet No. 21: A generalized schema for radiopharmaceutical dosimetry—standardization of nomenclature. <em>J Nucl Med.</em> 2009;50(3):477–484.</td>
          <td><a href="https://doi.org/10.2967/jnumed.108.056036" target="_blank" rel="noopener"><code>10.2967/jnumed.108.056036</code></a></td>
        </tr>
        <tr>
          <th scope="row">MIRD Pamphlet No. 20 (2008)</th>
          <td>Wessels BW, Konijnenberg MW, Dale RG, et al. MIRD Pamphlet No. 20: The effect of model assumptions on kidney dosimetry and response—implications for radionuclide therapy. <em>J Nucl Med.</em> 2008;49(11):1884–1899.</td>
          <td><a href="https://doi.org/10.2967/jnumed.108.053173" target="_blank" rel="noopener"><code>10.2967/jnumed.108.053173</code></a></td>
        </tr>
        <tr>
          <th scope="row">Bodei Renal BED Cohorts (2008)</th>
          <td>Bodei L, Cremonesi M, Ferrari M, et al. Long-term evaluation of renal toxicity after peptide receptor radionuclide therapy with <sup>90</sup>Y-DOTATOC and <sup>177</sup>Lu-DOTATATE: the role of associated risk factors. <em>Eur J Nucl Med Mol Imaging.</em> 2008;35(10):1847–1856.</td>
          <td><a href="https://doi.org/10.1007/s00259-008-0778-1" target="_blank" rel="noopener"><code>10.1007/s00259-008-0778-1</code></a></td>
        </tr>
        <tr>
          <th scope="row">Dale Protracted LQ (1985)</th>
          <td>Dale RG. The application of the linear-quadratic dose-effect equation to fractionated and protracted radiotherapy. <em>Br J Radiol.</em> 1985;58(690):515–528.</td>
          <td><a href="https://doi.org/10.1259/0007-1285-58-690-515" target="_blank" rel="noopener"><code>10.1259/0007-1285-58-690-515</code></a></td>
        </tr>
        <tr>
          <th scope="row">ICRP Publication 107 (2008)</th>
          <td>Eckerman K, Endo A. ICRP Publication 107: Nuclear Decay Data for Dosimetric Calculations (Annex A: Radionuclides of the ICRP-07 collection). <em>Ann ICRP.</em> 2008;38(3):35–96.</td>
          <td><a href="https://doi.org/10.1016/j.icrp.2008.10.002" target="_blank" rel="noopener"><code>10.1016/j.icrp.2008.10.002</code></a></td>
        </tr>
        <tr>
          <th scope="row">ICRP Publication 89 (2002)</th>
          <td>Valentin J (ICRP). Basic anatomical and physiological data for use in radiological protection: reference values. <em>Ann ICRP.</em> 2002;32(3–4):1–277.</td>
          <td><a href="https://doi.org/10.1016/S0146-6453(03)00002-2" target="_blank" rel="noopener"><code>10.1016/S0146-6453(03)00002-2</code></a></td>
        </tr>
        <tr>
          <th scope="row"><sup>161</sup>Tb Half-Life Metrology (2020)</th>
          <td>Durán MT, Juget F, Nedjadi Y, et al. Determination of <sup>161</sup>Tb half-life by three measurement methods (<em>T</em><sub>1/2</sub> = 6.953(2) d). <em>Appl Radiat Isot.</em> 2020;159:109085.</td>
          <td><a href="https://doi.org/10.1016/j.apradiso.2020.109085" target="_blank" rel="noopener"><code>10.1016/j.apradiso.2020.109085</code></a></td>
        </tr>
        <tr>
          <th scope="row"><sup>161</sup>Tb Micrometastasis Dose (2016)</th>
          <td>Hindié E, Zanotti-Fregonara P, Quinto MA, Morgat C, Champion C. Dose deposits from <sup>90</sup>Y, <sup>177</sup>Lu, <sup>111</sup>In, and <sup>161</sup>Tb in micrometastases of various sizes: Implications for radiopharmaceutical therapy. <em>J Nucl Med.</em> 2016;57(5):759–764.</td>
          <td><a href="https://doi.org/10.2967/jnumed.115.170423" target="_blank" rel="noopener"><code>10.2967/jnumed.115.170423</code></a></td>
        </tr>
        <tr>
          <th scope="row"><sup>161</sup>Tb Subcellular Targeting (2022)</th>
          <td>Borgna F, Haller S, Rodriguez JMM, et al. Combination of terbium-161 with somatostatin receptor antagonists—a potential paradigm shift for the treatment of neuroendocrine neoplasms. <em>Eur J Nucl Med Mol Imaging.</em> 2022;49(4):1113–1126.</td>
          <td><a href="https://doi.org/10.1007/s00259-021-05564-0" target="_blank" rel="noopener"><code>10.1007/s00259-021-05564-0</code></a></td>
        </tr>
        <tr>
          <th scope="row">Pre-Treatment <sup>177</sup>Lu-PSMA (2025)</th>
          <td>Duong TT, et al. A proof-of-concept study of personalized dosimetry for targeted radioligand therapy using pre-treatment diagnostic dynamic PET/CT and Monte Carlo simulation. <em>Front Oncol.</em> 2025;15:1600821.</td>
          <td><a href="https://doi.org/10.3389/fonc.2025.1600821" target="_blank" rel="noopener"><code>10.3389/fonc.2025.1600821</code></a></td>
        </tr>
        <tr>
          <th scope="row">Combined EBRT + TRT (2024)</th>
          <td>Duong TT, et al. Combining targeted radionuclide therapy with external beam radiotherapy for prostate cancer: A dosimetric and radiobiological simulation study. <em>J Nucl Med.</em> 2024;65(Suppl 2):242528.</td>
          <td><code>SNMMI 2024 #242528</code></td>
        </tr>
        <tr>
          <th scope="row">Nuclear Data &amp; EU Standards</th>
          <td>National Nuclear Data Center (NNDC) NuDat 3.0 (Brookhaven National Laboratory, <sup>177</sup>Lu <em>T</em><sub>1/2</sub> = 6.6443 d); Council Directive 2013/59/Euratom, Articles 56 &amp; 83 (<em>OJEU</em> L 13, 17.1.2014); Regulation (EU) 2017/745 (EU MDR, Article 5(5)).</td>
          <td><a href="https://www.nndc.bnl.gov/nudat3/" target="_blank" rel="noopener"><code>NuDat 3.0</code></a> · <a href="https://eur-lex.europa.eu/eli/dir/2013/59/oj" target="_blank" rel="noopener"><code>2013/59/Euratom</code></a> · <a href="https://eur-lex.europa.eu/eli/reg/2017/745/oj" target="_blank" rel="noopener"><code>EU MDR</code></a></td>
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
    <pre class="rpt-cite-bib" id="bib-txt" tabindex="0" aria-label="BibTeX citation">@misc{duong2026lu177workbench,
  author = {Duong, Thanh-Tai},
  title  = {177Lu and 161Tb Theranostics Dosimetry Workbench: STP (H{\"a}nscheid/Madsen), MTP TAC and Lea--Catcheside BED},
  year   = {2026},
  url    = {https://thanhtaiduong.com/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/},
  note   = {Educational nuclear medicine physics reference tool}
}</pre>
  </div>

  <div class="rpt-gov-footer">
    <strong>Independence, Scope &amp; Zero-PHI Attestation:</strong> This workbench is an independent personal educational tool authored by Thanh-Tai Duong, Ph.D., provided as-is without warranty of any kind, express or implied, including clinical fitness, and is not affiliated with or endorsed by EANM, SNMMI, MIRD, AAPM, ICRP, or any current or past clinical employer, hospital, or academic institution. All presets are illustrative synthetic literature-typical teaching parameters. All dosimetry calculations execute 100% client-side in your browser; zero calculator inputs or patient health information (PHI) are ever collected, stored, or transmitted (standard site-level visit analytics operate separately per browser privacy controls).
  </div>
</div>

<style>
.page__content .section-kicker{font-size:0.72rem;margin:0 0 0.45rem;}
.rpt-breadcrumb{font-size:0.82rem;color:var(--acad-muted,#475569);margin-bottom:0.65rem;}
.rpt-breadcrumb a{color:var(--acad-navy,#1b365d);text-decoration:none;}
.rpt-breadcrumb a:hover{text-decoration:underline;}
[data-theme="dark"] .rpt-breadcrumb a{color:#5eead4;}
.rpt-wb{
  --r-surface:var(--acad-surface,#ffffff);--r-subtle:var(--acad-surface-subtle,#f1f5f9);
  --r-text:var(--acad-text,#0f172a);--r-heading:var(--acad-heading,#0f172a);
  --r-muted:var(--acad-muted,#475569);--r-accent:#0f766e;--r-border:var(--acad-border,#cbd5e1);
  --r-border-ctl:#64748b;--r-ok:#047857;--r-warn:#92400e;--r-alert:#b91c1c;
  --r-grid:#cbd5e1;--r-chart-bg:#ffffff;--r-curve-main:#0f766e;--r-curve-sec:#1d4ed8;
  --r-band-ok:rgba(4,120,87,0.12);--r-band-sec:rgba(29,78,216,0.14);
}
[data-theme="dark"] .rpt-wb{
  color-scheme:dark;
  --r-surface:#162033;--r-subtle:#1e293b;--r-text:#f8fafc;--r-heading:#f8fafc;
  --r-muted:#94a3b8;--r-accent:#2dd4bf;--r-border:#334155;--r-border-ctl:#7c8fa8;
  --r-ok:#34d399;--r-warn:#fbbf24;--r-alert:#f87171;--r-grid:#334155;--r-chart-bg:#0f172a;
  --r-curve-main:#2dd4bf;--r-curve-sec:#60a5fa;--r-band-ok:rgba(52,211,153,0.16);
  --r-band-sec:rgba(96,165,250,0.22);
}
.rpt-wb .rpt-sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);clip-path:inset(50%);white-space:nowrap;border:0;}
.rpt-wb .rpt-disclaimer{border-left:4px solid #b45309;background:var(--r-subtle);border-top:1px solid var(--r-border);border-right:1px solid var(--r-border);border-bottom:1px solid var(--r-border);padding:0.85rem 1rem;border-radius:6px;margin:0.8rem 0 1.05rem;font-size:0.85rem;line-height:1.55;color:var(--r-text);}
[data-theme="dark"] .rpt-wb .rpt-disclaimer{background:rgba(180,83,9,0.16);border-color:#d97706;color:var(--r-text);}
.rpt-wb .rpt-tabs{display:flex;flex-wrap:wrap;gap:0.45rem;margin:0.75rem 0 1rem;border-bottom:2px solid var(--r-border);padding-bottom:0.65rem;}
.rpt-wb .rpt-tab-btn{min-height:40px;padding:0.45rem 0.9rem;border-radius:8px;border:1px solid var(--r-border-ctl);background:var(--r-surface);color:var(--r-text);font-size:0.85rem;font-weight:700;cursor:pointer;line-height:1.25;}
.rpt-wb .rpt-tab-btn:not([aria-selected="true"]):hover{border-color:var(--r-accent);color:var(--r-accent);}
.rpt-wb .rpt-tab-btn[aria-selected="true"]{background:#0f766e;border-color:#0f766e;color:#ffffff;}
.rpt-wb .rpt-panel{background:var(--r-surface);border:1px solid var(--r-border);border-radius:10px;padding:1.05rem 1.15rem;margin-bottom:1.25rem;color:var(--r-text);}
.rpt-wb .rpt-panel[hidden]{display:none !important;}
.rpt-wb .rpt-panel-hdr{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.55rem;margin-bottom:0.75rem;}
.rpt-wb .rpt-panel-title{margin:0;font-size:1.08rem;color:var(--r-heading);}
.rpt-wb .rpt-hdr-actions{display:flex;flex-wrap:wrap;gap:0.4rem;}
.rpt-wb .rpt-preset-row{display:flex;flex-wrap:wrap;gap:0.45rem;align-items:center;margin-bottom:0.9rem;}
.rpt-wb .rpt-preset-lbl{font-size:0.78rem;font-weight:700;color:var(--r-muted);}
.rpt-wb .rpt-chip{min-height:34px;padding:0.28rem 0.7rem;border-radius:999px;border:1px solid var(--r-border-ctl);background:var(--r-subtle);color:var(--r-text);font-size:0.78rem;font-weight:600;cursor:pointer;}
.rpt-wb .rpt-chip:hover:not(:disabled){border-color:var(--r-accent);color:var(--r-accent);}
.rpt-wb .rpt-chip:disabled{opacity:0.45;cursor:not-allowed;}
.rpt-wb .rpt-preset-chip[aria-pressed="true"],.rpt-wb .rpt-mini-btn[aria-pressed="true"]{border-color:var(--r-accent);background:var(--r-band-ok);color:var(--r-heading);}
.rpt-wb .rpt-mini-btn{min-height:30px;padding:0.2rem 0.6rem;font-size:0.75rem;}
.rpt-wb .rpt-eq-strip{font-size:0.8rem;line-height:1.5;padding:0.55rem 0.75rem;border-radius:6px;background:var(--r-subtle);border:1px solid var(--r-border);margin:0 0 0.85rem;color:var(--r-text);overflow-wrap:anywhere;}
.rpt-wb .rpt-grid-inputs{display:grid;grid-template-columns:repeat(auto-fit,minmax(185px,1fr));gap:0.75rem;margin-bottom:0.9rem;align-items:end;}
.rpt-wb .rpt-field{display:flex;flex-direction:column;gap:0.24rem;font-size:0.78rem;font-weight:600;color:var(--r-muted);min-width:0;margin-bottom:0;}
.rpt-wb .rpt-field input,.rpt-wb .rpt-field select{min-height:38px;padding:0.35rem 0.55rem;border:1px solid var(--r-border-ctl);border-radius:6px;background:var(--r-surface);color:var(--r-text);font-size:0.87rem;width:100%;max-width:100%;box-sizing:border-box;margin-bottom:0;box-shadow:none;}
.rpt-wb .rpt-field[hidden]{display:none !important;}
.rpt-wb input:focus,.rpt-wb select:focus{border-color:var(--r-accent);}
.rpt-wb .rpt-pts-wrap{overflow-x:auto;border:1px solid var(--r-border);border-radius:8px;margin-bottom:0.9rem;}
.rpt-wb .rpt-pts-table{width:100%;border-collapse:collapse;border:0;font-size:0.84rem;background:var(--r-surface);margin:0;color:var(--r-text);}
.rpt-wb .rpt-pts-table th{background:var(--r-subtle);color:var(--r-heading);text-align:left;padding:0.5rem 0.65rem;border-bottom:1px solid var(--r-border-ctl);border-right:0;font-weight:700;}
.rpt-wb .rpt-pts-table tbody th{background:transparent;border-bottom:1px solid var(--r-border);font-weight:700;color:var(--r-heading);}
.rpt-wb .rpt-pts-table td{padding:0.42rem 0.65rem;border-bottom:1px solid var(--r-border);border-right:0;}
.rpt-wb .rpt-pts-table tr:last-child td,.rpt-wb .rpt-pts-table tr:last-child th{border-bottom:none;}
.rpt-wb .rpt-pts-table input{min-height:34px;padding:0.25rem 0.45rem;border:1px solid var(--r-border-ctl);border-radius:5px;background:var(--r-surface);color:var(--r-text);width:100%;min-width:74px;max-width:130px;font-size:0.85rem;box-sizing:border-box;margin-bottom:0;box-shadow:none;}
.rpt-wb .rpt-kpi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:0.65rem;margin:0.85rem 0;}
.rpt-wb .rpt-kpi{background:var(--r-subtle);border:1px solid var(--r-border);border-radius:8px;padding:0.68rem 0.78rem;display:flex;flex-direction:column;gap:0.18rem;}
.rpt-wb .rpt-kpi-lbl{font-size:0.73rem;font-weight:600;color:var(--r-muted);}
.rpt-wb .rpt-kpi-val{font-size:1.05rem;font-weight:700;color:var(--r-heading);overflow-wrap:anywhere;}
.rpt-wb .rpt-kpi-sub{font-size:0.75rem;font-weight:600;color:var(--r-muted);}
.rpt-wb .rpt-st-ok{color:var(--r-ok) !important;}
.rpt-wb .rpt-st-warn{color:var(--r-warn) !important;}
.rpt-wb .rpt-st-alert{color:var(--r-alert) !important;}
.rpt-wb .rpt-compare-strip{font-size:0.82rem;line-height:1.5;padding:0.58rem 0.8rem;border-radius:7px;border-left:4px solid var(--r-curve-sec);background:var(--r-subtle);border-top:1px solid var(--r-border);border-right:1px solid var(--r-border);border-bottom:1px solid var(--r-border);margin:0 0 0.85rem;color:var(--r-text);}
.rpt-wb .rpt-compare-strip[hidden]{display:none !important;}
.rpt-wb .rpt-chart-box{border:1px solid var(--r-border);border-radius:8px;background:var(--r-chart-bg);padding:0.65rem;margin:0.85rem 0;}
.rpt-wb .rpt-chart-hdr{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.45rem;margin-bottom:0.35rem;}
.rpt-wb .rpt-chart-title{font-size:0.82rem;font-weight:700;color:var(--r-heading);margin:0 0 0.35rem;}
.rpt-wb .rpt-chart-hdr .rpt-chart-title{margin:0;}
.rpt-wb .rpt-chart-svg{display:block;width:100%;height:auto;max-height:305px;}
.rpt-wb .rpt-detail-box{font-size:0.86rem;line-height:1.55;padding-top:0.65rem;border-top:1px solid var(--r-border);margin:0.65rem 0 0;color:var(--r-text);}
.rpt-wb .rpt-caveat-box{font-size:0.79rem;line-height:1.52;color:var(--r-muted);padding-top:0.55rem;border-top:1px solid var(--r-border);margin:0.6rem 0 0;}
.rpt-wb .rpt-alert-msg{padding:0.55rem 0.75rem;border-radius:6px;border-left:4px solid var(--r-alert);background:rgba(185,28,28,0.1);color:var(--r-alert);font-size:0.83rem;font-weight:600;margin:0 0 0.75rem;}
.rpt-wb .rpt-warn-msg{padding:0.55rem 0.75rem;border-radius:6px;border-left:4px solid var(--r-warn);background:rgba(180,83,9,0.1);color:var(--r-warn);font-size:0.82rem;font-weight:600;margin:0 0 0.75rem;}
.rpt-wb .rpt-alert-msg:empty,.rpt-wb .rpt-warn-msg:empty,.rpt-wb .rpt-results-wrap[hidden]{display:none !important;}
.rpt-wb .rpt-ref-details{margin-top:0.9rem;border:1px solid var(--r-border);border-radius:8px;padding:0.65rem 0.85rem;background:var(--r-subtle);}
.rpt-wb .rpt-ref-details summary{cursor:pointer;font-weight:700;font-size:0.84rem;color:var(--r-heading);}
.rpt-wb .rpt-faq-item{border:1px solid var(--r-border);border-radius:8px;padding:0.85rem 1rem;margin-bottom:0.75rem;background:var(--r-surface);}
.rpt-wb .rpt-faq-item h3{margin:0 0 0.4rem;font-size:0.96rem;color:var(--r-heading);}
.rpt-wb .rpt-faq-item p{margin:0;font-size:0.87rem;line-height:1.55;color:var(--r-text);}
.rpt-wb .rpt-ref-wrap{overflow-x:auto;border:1px solid var(--r-border);border-radius:8px;background:var(--r-surface);margin:0.75rem 0 1.15rem;}
.rpt-wb .rpt-ref-table{width:100%;border-collapse:collapse;border:0;font-size:0.83rem;line-height:1.45;margin:0;color:var(--r-text);}
.rpt-wb .rpt-ref-table th{background:var(--r-subtle);color:var(--r-heading);text-align:left;padding:0.58rem 0.68rem;border-bottom:2px solid var(--r-border-ctl);border-right:0;}
.rpt-wb .rpt-ref-table tbody th{background:transparent;border-bottom:1px solid var(--r-border);font-weight:700;color:var(--r-heading);vertical-align:top;}
.rpt-wb .rpt-ref-table td{padding:0.52rem 0.68rem;border-bottom:1px solid var(--r-border);border-right:0;vertical-align:top;}
.rpt-wb .rpt-ref-table tr:last-child td,.rpt-wb .rpt-ref-table tr:last-child th{border-bottom:none;}
.rpt-wb .rpt-cite-box{border:1px solid var(--r-border);border-radius:8px;padding:0.85rem 1rem;background:var(--r-subtle);margin:1rem 0;}
.rpt-wb .rpt-cite-hdr{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.45rem;}
.rpt-wb .rpt-cite-btns{display:flex;gap:0.4rem;}
.rpt-wb .rpt-cite-apa{font-size:0.84rem;margin:0 0 0.55rem;overflow-wrap:anywhere;color:var(--r-text);}
.rpt-wb .rpt-cite-bib{margin:0;padding:0.6rem;font-size:0.77rem;max-width:100%;box-sizing:border-box;overflow-x:auto;border-radius:6px;background:var(--r-surface);border:1px solid var(--r-border);color:var(--r-text);}
.rpt-wb .rpt-gov-footer{margin-top:1rem;padding:0.85rem 1rem;border-radius:8px;border:1px solid var(--r-border);background:var(--r-subtle);font-size:0.8rem;line-height:1.55;color:var(--r-muted);}
.rpt-wb button:focus-visible,.rpt-wb input:focus-visible,.rpt-wb select:focus-visible,.rpt-wb summary:focus-visible,.rpt-wb [tabindex="0"]:focus-visible{outline:2px solid var(--r-accent);outline-offset:2px;}
@media print{
  html,html[data-theme="dark"],[data-theme="dark"] .rpt-wb,.rpt-wb{
    color-scheme:light;
    --global-bg-color:#ffffff;--global-text-color:#111111;--global-text-color-light:#334155;
    --global-border-color:#cbd5e1;--global-thead-color:#e2e8f0;
    --acad-surface:#ffffff;--acad-surface-subtle:#f8fafc;--acad-text:#111111;
    --acad-heading:#000000;--acad-muted:#334155;--acad-border:#cbd5e1;--acad-navy:#1b365d;
    --acad-accent:#7c521c;--acad-accent-soft:rgba(124,82,28,0.08);
    --global-link-color:#1b365d;--global-code-background-color:#f1f5f9;--global-code-text-color:#0f172a;
    --r-surface:#ffffff;--r-subtle:#f8fafc;--r-text:#111111;--r-heading:#000000;
    --r-muted:#334155;--r-border:#cbd5e1;--r-border-ctl:#475569;--r-ok:#047857;
    --r-warn:#92400e;--r-alert:#b91c1c;--r-grid:#cbd5e1;--r-chart-bg:#ffffff;
    --r-curve-main:#0f766e;--r-curve-sec:#1d4ed8;--r-band-ok:rgba(4,120,87,0.12);
    --r-band-sec:rgba(29,78,216,0.14);
  }
  [data-theme="dark"] .rpt-breadcrumb a{color:#1b365d !important;}
  h1.page__title{color:#000000 !important;}
  .page__content .section-kicker{color:#7c521c !important;}
  .rpt-breadcrumb,.rpt-breadcrumb span{color:#334155 !important;}
  [data-theme="dark"] .rpt-wb .rpt-disclaimer{background:#f8fafc !important;border-color:#b45309 !important;color:#111111 !important;}
  .rpt-wb .rpt-tabs,.rpt-wb .rpt-preset-row,.rpt-wb .rpt-hdr-actions,.rpt-wb .rpt-mini-btn,.lab-jump-nav,.rpt-wb .rpt-cite-btns{display:none !important;}
  .rpt-wb .rpt-panel[hidden]{display:block !important;}
  .rpt-wb .rpt-disclaimer,.rpt-wb .rpt-chart-box,.rpt-wb .rpt-kpi,.rpt-wb .rpt-cite-box,.rpt-wb .rpt-faq-item{break-inside:avoid;}
  .rpt-wb .rpt-cite-bib{white-space:pre-wrap;overflow-wrap:anywhere;}
}
</style>

<script>
(function () {
  var LN2 = Math.LN2;
  var CONV_GY_G_PER_MBQ_H = 1.602176634e-13 * 3600.0 * 1e6 * 1000.0;
  var H_LO = 0.76439687;
  var H_HI = 2.43726798;
  var NUM_RE = /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/;
  var ISOTOPES = {
    lu177: { label: "177Lu", partner: "tb161", tHalfH: 6.6443 * 24.0, deltaMeV: 0.1479 },
    tb161: { label: "161Tb", partner: "lu177", tHalfH: 6.953 * 24.0, deltaMeV: 0.2025 }
  };
  var lastMtpState = { doseGy: 4.1612, teff: 49.236, isoKey: "lu177", ainj: "7.4", useCust: false, mass: "310", sCustRaw: "0.2752", sunit: "h", repT: "72", repA: "76" };
  var lastSummary = { mtp: "", stp: "", bed: "" };
  var mtpSemiLog = false;

  function getIso(isoKey) {
    return ISOTOPES[isoKey] || ISOTOPES.lu177;
  }

  function deltaMgyG(isoKey) {
    return CONV_GY_G_PER_MBQ_H * getIso(isoKey).deltaMeV * 1000.0;
  }

  function parseStrictNum(raw) {
    var s = String(raw === null || raw === undefined ? "" : raw).trim();
    if (!NUM_RE.test(s)) { return NaN; }
    return Number(s);
  }

  function hasBadInput(el) {
    return Boolean(el && el.validity && el.validity.badInput);
  }

  function fmtMass(m) {
    if (!isFinite(m)) { return "\u2014"; }
    if (m < 0.01) { return m.toExponential(2); }
    return m < 10 ? String(parseFloat(m.toFixed(2))) : String(parseFloat(m.toFixed(1)));
  }

  function fmtS(s) {
    if (!isFinite(s)) { return "\u2014"; }
    return s < 0.01 ? s.toExponential(3) : s.toFixed(4);
  }

  function fmtAct(a) {
    if (!isFinite(a)) { return "\u2014"; }
    if (a < 0.01) { return a.toExponential(2); }
    if (a < 0.1) { return a.toFixed(3); }
    if (a < 10) { return a.toFixed(1); }
    return a.toFixed(0);
  }

  function fmtDose(d) {
    if (!isFinite(d)) { return "\u2014"; }
    if (Math.abs(d) >= 1e7) { return d.toExponential(2); }
    if (d > 0 && d < 0.05) { return d.toFixed(4); }
    if (d > 0 && d < 1.0) { return d.toFixed(3); }
    return d.toFixed(2);
  }

  function fmtBedDose(v) {
    if (!isFinite(v)) { return "\u2014"; }
    if (Math.abs(v) >= 1e7) { return v.toExponential(2); }
    if (Math.abs(v) >= 10000) { return fmtNum(v, 0); }
    if (v > 0 && v < 1.0) { return v.toFixed(2); }
    return v.toFixed(1);
  }

  function fmtAtilde(v) {
    if (!isFinite(v)) { return "\u2014"; }
    if (Math.abs(v) >= 1e9) { return v.toExponential(2); }
    var dec = v < 10 ? 2 : (v < 100 ? 1 : 0);
    return Number(v).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }

  function fmtNum(v, dec) {
    if (!isFinite(v)) { return "\u2014"; }
    if (Math.abs(v) >= 1e9) { return v.toExponential(2); }
    return Number(v).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }

  function fmtErrLabel(pct) {
    if (!isFinite(pct)) { return "\u2014"; }
    if (pct > 999.0) { return "> +999%"; }
    if (pct < -999.0) { return "< -999%"; }
    return (pct >= 0 ? "+" : "") + pct.toFixed(1) + "%";
  }

  function fmtSub(v) {
    var s = String(parseFloat(v.toFixed(2)));
    var m = { "0": "\u2080", "1": "\u2081", "2": "\u2082", "3": "\u2083", "4": "\u2084", "5": "\u2085", "6": "\u2086", "7": "\u2087", "8": "\u2088", "9": "\u2089", ".": "." };
    return s.split("").map(function (c) { return m[c] || c; }).join("");
  }

  function niceCeil(val, steps) {
    if (!isFinite(val) || val <= 0) { return 10; }
    var rawStep = val / steps;
    var pow10 = Math.pow(10, Math.floor(Math.log(rawStep) / Math.LN10));
    var frac = rawStep / pow10;
    var cands = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 7.5, 8, 10];
    var niceFrac = 10;
    for (var i = 0; i < cands.length; i++) {
      if (frac <= cands[i] + 1e-9) { niceFrac = cands[i]; break; }
    }
    return niceFrac * pow10 * steps;
  }

  function niceTimeCeil(val) {
    if (val >= 72) {
      var step = val <= 168 ? 24 : (val <= 336 ? 48 : (val <= 672 ? 96 : Math.ceil(val / 5 / 24) * 24));
      var maxT = Math.ceil(val / step) * step;
      while (maxT / step > 7) {
        step *= 2;
        maxT = Math.ceil(val / step) * step;
      }
      return { max: maxT, step: step, count: Math.round(maxT / step) };
    }
    var m = niceCeil(val, 5);
    return { max: m, step: m / 5, count: 5 };
  }

  function svgEl(tag, attrs, text) {
    var el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (var k in attrs) {
      if (Object.prototype.hasOwnProperty.call(attrs, k)) { el.setAttribute(k, String(attrs[k])); }
    }
    if (text !== undefined) { el.textContent = text; }
    return el;
  }

  function markPreset(groupPrefix, activeId) {
    var chips = document.querySelectorAll("[id^='" + groupPrefix + "']");
    for (var i = 0; i < chips.length; i++) {
      chips[i].setAttribute("aria-pressed", chips[i].id === activeId ? "true" : "false");
    }
  }

  function announceStatus(msg) {
    var st = document.getElementById("rpt-copy-status");
    if (st) { st.textContent = msg; }
  }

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

  function doCopy(btn, txt, label) {
    if (!txt) { return; }
    function finish(ok) {
      if (btn._copyTimer) { clearTimeout(btn._copyTimer); }
      btn.textContent = ok ? "Copied!" : "Press Ctrl+C";
      announceStatus(ok ? label + " copied to clipboard." : "Copy failed; press Ctrl+C.");
      btn._copyTimer = setTimeout(function () { btn.textContent = label; btn._copyTimer = null; }, 1600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { finish(true); }).catch(function () { finish(copyFallback(txt)); });
    } else {
      finish(copyFallback(txt));
    }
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
  var mtpSunitWrap = document.getElementById("mtp-sunit-wrap");
  var mtpMass = document.getElementById("mtp-mass");
  var mtpScust = document.getElementById("mtp-scust");
  var mtpSunit = document.getElementById("mtp-sunit");
  var mtpEarly = document.getElementById("mtp-early");
  var mtpInterp = document.getElementById("mtp-interp");
  var mtpTail = document.getElementById("mtp-tail");
  var mtpErr = document.getElementById("mtp-err");
  var mtpWarn = document.getElementById("mtp-warn");
  var mtpResults = document.getElementById("mtp-results");
  var mtpSvg = document.getElementById("mtp-svg");
  var mtpLogBtn = document.getElementById("mtp-log-toggle");
  var mtpToStpBtn = document.getElementById("mtp-to-stp");
  var mtpToBedBtn = document.getElementById("mtp-to-bed");
  var mtpCopyBtn = document.getElementById("mtp-copy-sum");

  function setMtpError(msg) {
    mtpErr.textContent = msg;
    mtpWarn.textContent = "";
    mtpResults.hidden = true;
    lastSummary.mtp = "";
    if (mtpToStpBtn) { mtpToStpBtn.disabled = true; }
    if (mtpToBedBtn) { mtpToBedBtn.disabled = true; }
    if (mtpCopyBtn) { mtpCopyBtn.disabled = true; }
  }

  function integrateMtp(pts, earlyMode, interpMode, lamEff, lamTail) {
    var aucEarly = 0;
    if (earlyMode === "const") {
      aucEarly = pts[0].t * pts[0].a;
    } else if (earlyMode === "expback") {
      var expo = Math.min(lamEff * pts[0].t, 30.0);
      aucEarly = (pts[0].a / lamEff) * (Math.exp(expo) - 1.0);
    } else {
      aucEarly = 0.5 * pts[0].t * pts[0].a;
    }
    var aucInter = 0;
    for (var i = 1; i < pts.length; i++) {
      var dt = pts[i].t - pts[i - 1].t;
      var aPrev = pts[i - 1].a, aCur = pts[i].a;
      if (interpMode === "logdown" && aCur < aPrev && Math.abs(aPrev - aCur) > 1e-6 * aPrev) {
        aucInter += ((aPrev - aCur) / Math.log(aPrev / aCur)) * dt;
      } else {
        aucInter += 0.5 * dt * (aPrev + aCur);
      }
    }
    var lastPt = pts[pts.length - 1];
    var aucTail = lastPt.a / lamTail;
    return { aucEarly: aucEarly, aucInter: aucInter, aucTail: aucTail, atilde: aucEarly + aucInter + aucTail };
  }

  function drawMtpChart(pts, fitPts, slope, intercept, lamEff, lamTail, tMaxPlot, aMaxRaw, earlyMode, interpMode, peakAtLast, isoLabel, atilde, tailPct) {
    while (mtpSvg.firstChild) { mtpSvg.removeChild(mtpSvg.firstChild); }
    var summaryTitle = "Time-activity curve for " + isoLabel + ", time-integrated activity " + fmtAtilde(atilde) + " MBq-h, tail " + tailPct.toFixed(1) + "%";
    mtpSvg.setAttribute("aria-label", summaryTitle);
    mtpSvg.appendChild(svgEl("title", {}, summaryTitle));

    var W = 760, H = 285, ml = 74, mr = 24, mt = 38, mb = 44;
    var pw = W - ml - mr, ph = H - mt - mb;
    var tGrid = niceTimeCeil(tMaxPlot);
    var tMaxNice = tGrid.max;
    var a0Exp = earlyMode === "expback" ? pts[0].a * Math.exp(Math.min(lamEff * pts[0].t, 5.0)) : pts[0].a;
    var aPlotPeak = earlyMode === "expback" ? Math.max(aMaxRaw, Math.min(a0Exp, aMaxRaw * 3.0)) : aMaxRaw;
    var aMaxNice = niceCeil(aPlotPeak * 1.12, 4);
    var aMinVal = Math.min.apply(null, pts.map(function (p) { return p.a; }));
    var last = pts[pts.length - 1];
    var tailEndA = last.a * Math.exp(-lamTail * (tMaxNice - last.t));
    var logMin = Math.floor(Math.log(Math.max(Math.min(aMinVal, Math.max(tailEndA, aMinVal * 0.1)), 1e-6)) / Math.LN10);
    var logMax = Math.ceil(Math.log(Math.max(aPlotPeak * 1.25, 1e-5)) / Math.LN10);
    if (logMax <= logMin) { logMax = logMin + 1; }

    function sx(t) { return ml + (t / tMaxNice) * pw; }
    function sy(a) {
      if (mtpSemiLog) {
        var la = Math.log(Math.max(a, 1e-12)) / Math.LN10;
        return mt + ph - ((la - logMin) / (logMax - logMin)) * ph;
      }
      return mt + ph - (a / aMaxNice) * ph;
    }

    var defs = svgEl("defs", {});
    var clip = svgEl("clipPath", { id: "mtp-plot-clip" });
    clip.appendChild(svgEl("rect", { x: ml, y: mt, width: pw, height: ph }));
    defs.appendChild(clip);
    mtpSvg.appendChild(defs);

    /* Top header legend cleanly above plot frame */
    mtpSvg.appendChild(svgEl("line", { x1: ml, y1: 15, x2: ml + 20, y2: 15, stroke: "var(--r-curve-main)", "stroke-width": 2.6 }));
    mtpSvg.appendChild(svgEl("text", { x: ml + 26, y: 19, fill: "var(--r-muted)", "font-size": 12, "font-weight": 600 }, interpMode === "logdown" ? "TAC (Log-Down)" : "Measured TAC"));
    if (!peakAtLast) {
      mtpSvg.appendChild(svgEl("line", { x1: ml + 146, y1: 15, x2: ml + 166, y2: 15, stroke: "var(--r-warn)", "stroke-width": 1.8, "stroke-dasharray": "3 3" }));
      mtpSvg.appendChild(svgEl("text", { x: ml + 172, y: 19, fill: "var(--r-muted)", "font-size": 12, "font-weight": 600 }, "OLS Clearance Fit"));
    }
    var tailLegX = peakAtLast ? ml + 150 : ml + 298;
    mtpSvg.appendChild(svgEl("line", { x1: tailLegX, y1: 15, x2: tailLegX + 20, y2: 15, stroke: "var(--r-curve-sec)", "stroke-width": 2.2, "stroke-dasharray": "6 4" }));
    mtpSvg.appendChild(svgEl("text", { x: tailLegX + 26, y: 19, fill: "var(--r-muted)", "font-size": 12, "font-weight": 600 }, "Exp. Tail (" + tailPct.toFixed(1) + "%)"));

    var yDec = aMaxNice < 0.1 ? 3 : (aMaxNice < 1 ? 2 : (aMaxNice < 10 ? 2 : (aMaxNice < 50 ? 1 : 0)));
    if (mtpSemiLog) {
      for (var d = logMin; d <= logMax; d++) {
        var gyL = sy(Math.pow(10, d));
        mtpSvg.appendChild(svgEl("line", { x1: ml, y1: gyL, x2: W - mr, y2: gyL, stroke: "var(--r-grid)", "stroke-dasharray": "3 3" }));
        var lblL = d >= 0 && d <= 4 ? String(Math.pow(10, d)) : (d === -1 ? "0.1" : (d === -2 ? "0.01" : ("1e" + d)));
        mtpSvg.appendChild(svgEl("text", { x: ml - 8, y: gyL + 4, "text-anchor": "end", fill: "var(--r-muted)", "font-size": 12 }, lblL));
      }
    } else {
      for (var g = 0; g <= 4; g++) {
        var gy = mt + (ph * g) / 4;
        mtpSvg.appendChild(svgEl("line", { x1: ml, y1: gy, x2: W - mr, y2: gy, stroke: "var(--r-grid)", "stroke-dasharray": "3 3" }));
        var yVal = aMaxNice * (1 - g / 4);
        var yTxt = yVal === 0 ? "0" : (yVal >= 1e6 ? (yVal / 1e6).toFixed(1) + "M" : (yVal >= 10000 ? (yVal / 1000).toFixed(0) + "k" : (yVal < 0.01 ? yVal.toExponential(1) : yVal.toFixed(yDec))));
        mtpSvg.appendChild(svgEl("text", { x: ml - 8, y: gy + 4, "text-anchor": "end", fill: "var(--r-muted)", "font-size": 12 }, yTxt));
      }
    }

    for (var k = 0; k <= tGrid.count; k++) {
      var gx = ml + (pw * k) / tGrid.count;
      mtpSvg.appendChild(svgEl("line", { x1: gx, y1: mt, x2: gx, y2: mt + ph, stroke: "var(--r-grid)", "stroke-dasharray": "3 3" }));
      var xVal = tGrid.step * k;
      var xLbl = Math.abs(xVal - Math.round(xVal)) > 1e-6 ? xVal.toFixed(1) : xVal.toFixed(0);
      mtpSvg.appendChild(svgEl("text", { x: gx, y: H - mb + 18, "text-anchor": "middle", fill: "var(--r-muted)", "font-size": 12 }, xLbl + " h"));
    }

    var plotG = svgEl("g", { "clip-path": "url(#mtp-plot-clip)" });
    var areaPts = [];
    var linePts = [];
    if (!mtpSemiLog) {
      areaPts.push(sx(0).toFixed(1) + "," + sy(0).toFixed(1));
    }
    if (earlyMode === "const") {
      var c0 = sx(0).toFixed(1) + "," + sy(pts[0].a).toFixed(1);
      linePts.push(c0);
      if (!mtpSemiLog) { areaPts.push(c0); }
    } else if (earlyMode === "expback") {
      var nEarly = 12;
      for (var es = 0; es < nEarly; es++) {
        var te = (pts[0].t * es) / nEarly;
        var ae = pts[0].a * Math.exp(Math.min(lamEff * (pts[0].t - te), 15.0));
        var ce = sx(te).toFixed(1) + "," + sy(ae).toFixed(1);
        linePts.push(ce);
        if (!mtpSemiLog) { areaPts.push(ce); }
      }
    } else if (!mtpSemiLog) {
      linePts.push(sx(0).toFixed(1) + "," + sy(0).toFixed(1));
    }

    for (var pi = 0; pi < pts.length; pi++) {
      if (pi > 0 && interpMode === "logdown" && pts[pi].a < pts[pi - 1].a) {
        var nSeg = 16;
        for (var ss = 1; ss < nSeg; ss++) {
          var f = ss / nSeg;
          var ti = pts[pi - 1].t + (pts[pi].t - pts[pi - 1].t) * f;
          var ai = pts[pi - 1].a * Math.pow(pts[pi].a / pts[pi - 1].a, f);
          var ci = sx(ti).toFixed(1) + "," + sy(ai).toFixed(1);
          linePts.push(ci);
          if (!mtpSemiLog) { areaPts.push(ci); }
        }
      }
      var c = sx(pts[pi].t).toFixed(1) + "," + sy(pts[pi].a).toFixed(1);
      linePts.push(c);
      if (!mtpSemiLog) { areaPts.push(c); }
    }
    if (!mtpSemiLog) {
      areaPts.push(sx(last.t).toFixed(1) + "," + sy(0).toFixed(1));
      plotG.appendChild(svgEl("polygon", { points: areaPts.join(" "), fill: "var(--r-band-ok)" }));
    }
    plotG.appendChild(svgEl("polyline", { points: linePts.join(" "), fill: "none", stroke: "var(--r-curve-main)", "stroke-width": 2.5 }));

    /* OLS clearance fit overlay across [t_peak, t_last] (suppressed when peak is at last point) */
    if (fitPts.length >= 2 && !peakAtLast) {
      var fitLine = [];
      var tStartF = fitPts[0].t, tEndF = fitPts[fitPts.length - 1].t;
      for (var fs = 0; fs <= 24; fs++) {
        var tf = tStartF + ((tEndF - tStartF) * fs) / 24;
        var af = Math.exp(intercept + slope * tf);
        fitLine.push(sx(tf).toFixed(1) + "," + sy(af).toFixed(1));
      }
      plotG.appendChild(svgEl("polyline", { points: fitLine.join(" "), fill: "none", stroke: "var(--r-warn)", "stroke-width": 1.8, "stroke-dasharray": "3 3" }));
    }

    var tailPts = [];
    var tailArea = [sx(last.t).toFixed(1) + "," + (mt + ph).toFixed(1)];
    for (var s = 0; s <= 32; s++) {
      var tt = last.t + ((tMaxNice - last.t) * s) / 32;
      var aa = last.a * Math.exp(-lamTail * (tt - last.t));
      var ptStr = sx(tt).toFixed(1) + "," + sy(aa).toFixed(1);
      tailPts.push(ptStr);
      tailArea.push(ptStr);
    }
    tailArea.push(sx(tMaxNice).toFixed(1) + "," + (mt + ph).toFixed(1));
    if (!mtpSemiLog) {
      plotG.appendChild(svgEl("polygon", { points: tailArea.join(" "), fill: "var(--r-band-sec)" }));
    }
    plotG.appendChild(svgEl("polyline", { points: tailPts.join(" "), fill: "none", stroke: "var(--r-curve-sec)", "stroke-width": 2.2, "stroke-dasharray": "6 4" }));

    plotG.appendChild(svgEl("line", { x1: sx(last.t), y1: mt, x2: sx(last.t), y2: mt + ph, stroke: "var(--r-border-ctl)", "stroke-width": 1, "stroke-dasharray": "2 4" }));
    mtpSvg.appendChild(plotG);

    mtpSvg.appendChild(svgEl("line", { x1: ml, y1: mt + ph, x2: W - mr, y2: mt + ph, stroke: "var(--r-border-ctl)", "stroke-width": 1.4 }));
    mtpSvg.appendChild(svgEl("line", { x1: ml, y1: mt, x2: ml, y2: mt + ph, stroke: "var(--r-border-ctl)", "stroke-width": 1.4 }));
    mtpSvg.appendChild(svgEl("text", { x: ml + pw / 2, y: H - 6, "text-anchor": "middle", fill: "var(--r-muted)", "font-size": 12.5, "font-weight": 600 }, "Time Post-Injection (hours)"));
    mtpSvg.appendChild(svgEl("text", { x: 16, y: mt + ph / 2, "text-anchor": "middle", fill: "var(--r-muted)", "font-size": 12.5, "font-weight": 600, transform: "rotate(-90 16 " + (mt + ph / 2) + ")" }, mtpSemiLog ? "Activity (MBq, log scale)" : "Activity (MBq)"));

    var prevPx = -999, prevBelow = false;
    pts.forEach(function (p, idx) {
      var px = sx(p.t), py = sy(p.a);
      var clampedPy = Math.max(mt + 4, Math.min(mt + ph - 4, py));
      mtpSvg.appendChild(svgEl("circle", { cx: px, cy: clampedPy, r: 5, fill: "var(--r-curve-main)", stroke: "var(--r-chart-bg)", "stroke-width": 1.8 }));
      var nextRising = idx < pts.length - 1 && pts[idx + 1].a > p.a;
      var isLocalPeak = (idx === 0 || p.a >= pts[idx - 1].a) && (idx === pts.length - 1 || p.a >= pts[idx + 1].a);
      var closeToPrev = (px - prevPx) < 74;
      var anchor = px > W - mr - 78 ? "end" : "start";
      var lx = anchor === "end" ? px - 8 : px + 8;
      var putBelow = false;
      if (isLocalPeak) {
        putBelow = clampedPy < mt + 18;
      } else {
        putBelow = nextRising || (closeToPrev && !prevBelow);
      }
      var ly = putBelow ? Math.min(mt + ph - 6, clampedPy + 17) : Math.max(mt + 14, clampedPy - 9);
      mtpSvg.appendChild(svgEl("text", { x: lx, y: ly, "text-anchor": anchor, fill: "var(--r-heading)", "font-size": 12, "font-weight": 700, style: "paint-order:stroke;stroke:var(--r-chart-bg);stroke-width:4px;stroke-linejoin:round;" }, fmtAct(p.a) + " MBq"));
      prevPx = px;
      prevBelow = putBelow;
    });
  }

  function updateMtp() {
    var isoKey = mtpIso.value;
    var iso = getIso(isoKey);
    var lamPhys = LN2 / iso.tHalfH;
    var useCust = mtpSmodel.value === "custom";
    mtpMassWrap.hidden = useCust;
    mtpScustWrap.hidden = !useCust;
    mtpSunitWrap.hidden = !useCust;

    if (hasBadInput(mtpAinj) || (!useCust && hasBadInput(mtpMass)) || (useCust && hasBadInput(mtpScust))) {
      setMtpError("Administered activity A0 and mass / custom S-value must be valid positive numbers using a decimal dot ('.').");
      return;
    }
    var ainj = parseStrictNum(mtpAinj.value);
    var mass = parseStrictNum(mtpMass.value);
    var sCustRaw = parseStrictNum(mtpScust.value);
    var sCust = mtpSunit.value === "s" ? sCustRaw * 3600.0 : sCustRaw;
    var pts = [];
    for (var idx = 1; idx <= 4; idx++) {
      var tEl = document.getElementById("t" + idx);
      var aEl = document.getElementById("a" + idx);
      if (hasBadInput(tEl) || hasBadInput(aEl)) {
        setMtpError("Point #" + idx + " contains an invalid number; use a decimal dot ('.') or clear both fields on unused rows.");
        return;
      }
      var rt = (tEl.value || "").trim();
      var ra = (aEl.value || "").trim();
      if (rt === "" && ra === "") { continue; }
      var tv = parseStrictNum(rt), av = parseStrictNum(ra);
      if (!isFinite(tv) || !isFinite(av) || tv < 1e-3 || av < 1e-6 || tv > 1e5 || av > 1e9) {
        setMtpError("Point #" + idx + " requires positive numeric Time (0.001\u2013100,000 h) and Activity (1e-6\u20131e9 MBq) using a decimal dot ('.'). Leave both fields blank on unused rows.");
        return;
      }
      pts.push({ t: tv, a: av });
    }
    if (pts.length < 2) {
      setMtpError("Enter at least 2 valid SPECT measurement points.");
      return;
    }
    pts.sort(function (x, y) { return x.t - y.t; });
    for (var d = 1; d < pts.length; d++) {
      if (pts[d].t <= pts[d - 1].t) {
        setMtpError("Measurement time points must be strictly distinct and increasing.");
        return;
      }
    }
    if (!isFinite(ainj) || ainj < 1e-4 || ainj > 1e6 || (!useCust && (!isFinite(mass) || mass < 1e-3 || mass > 1e6)) || (useCust && (!isFinite(sCust) || sCust < 1e-10 || sCust > 1e6))) {
      setMtpError("Administered activity A0 (\u2265 1e-4 GBq) and mass (\u2265 0.001 g) / custom S-value (\u2265 1e-10 mGy/[MBq\u00b7h]) must be positive finite numbers (use '.' for decimals).");
      return;
    }

    var peakIdx = 0;
    for (var pi = 1; pi < pts.length; pi++) {
      if (pts[pi].a >= pts[peakIdx].a) { peakIdx = pi; }
    }
    var peakAtLast = peakIdx === pts.length - 1;
    var fitPts = pts.slice(peakIdx);
    if (fitPts.length < 2) { fitPts = pts.slice(pts.length - 2); }

    /* Centered two-pass OLS avoids catastrophic cancellation at large t with small dt */
    var n = fitPts.length, tMean = 0, yMean = 0;
    fitPts.forEach(function (p) { tMean += p.t; yMean += Math.log(p.a); });
    tMean /= n; yMean /= n;
    var sxx = 0, sxy = 0, ssTot = 0;
    fitPts.forEach(function (p) {
      var dtc = p.t - tMean, dyc = Math.log(p.a) - yMean;
      sxx += dtc * dtc; sxy += dtc * dyc; ssTot += dyc * dyc;
    });
    var slope = sxx > 0 ? (sxy / sxx) : -lamPhys;
    var intercept = yMean - slope * tMean;
    var ssRes = 0;
    fitPts.forEach(function (p) {
      var diff = Math.log(p.a) - (intercept + slope * p.t);
      ssRes += diff * diff;
    });
    var r2 = ssTot > 1e-12 ? Math.max(0, 1 - ssRes / ssTot) : 1.0;

    var rawLamEff = slope < 0 ? -slope : 0;
    var cappedPhys = rawLamEff < lamPhys - 1e-9;
    var lamEff = Math.max(rawLamEff, lamPhys);
    var teff = LN2 / lamEff;
    var fitStatTxt = n === 2 ? "2-pt exact" : ("R\u00b2 = " + r2.toFixed(3));
    var tbioTxt = "";
    if (cappedPhys) {
      if (slope >= -1e-9) {
        tbioTxt = "No clearance observed \u2014 capped at Tphys [" + iso.tHalfH.toFixed(1) + " h]";
      } else {
        var rawTeff = LN2 / rawLamEff;
        tbioTxt = "Apparent Teff " + (rawTeff < 9999 ? rawTeff.toFixed(1) + " h" : "> 9999 h") + " > Tphys \u2014 capped at Tphys [" + iso.tHalfH.toFixed(1) + " h]";
      }
    } else if (lamEff <= lamPhys + 1e-6) {
      tbioTxt = "Physical-decay dominated (Tbio \u2192 \u221e) \u00b7 " + fitStatTxt;
    } else {
      var tbioVal = LN2 / (lamEff - lamPhys);
      tbioTxt = "Tbio = " + tbioVal.toFixed(1) + " h \u00b7 " + fitStatTxt;
    }

    var earlyMode = mtpEarly.value;
    var interpMode = mtpInterp.value;
    var lamTail = mtpTail.value === "phys" ? lamPhys : lamEff;
    var integ = integrateMtp(pts, earlyMode, interpMode, lamEff, lamTail);
    var atilde = integ.atilde;
    var tiac = atilde / (ainj * 1000.0);
    var sMgy = useCust ? sCust : (deltaMgyG(isoKey) / mass);
    var doseGy = (atilde * sMgy) / 1000.0;
    var dpga = doseGy / ainj;
    var tailPct = atilde > 0 ? (integ.aucTail / atilde) * 100.0 : 0;

    if (!isFinite(atilde) || !isFinite(doseGy) || !isFinite(tiac) || !isFinite(dpga) || !isFinite(tailPct)) {
      setMtpError("Computed value overflowed numeric bounds; verify time, activity, and S-value inputs.");
      return;
    }

    mtpErr.textContent = "";
    mtpResults.hidden = false;
    if (mtpToStpBtn) { mtpToStpBtn.disabled = false; }
    if (mtpToBedBtn) { mtpToBedBtn.disabled = false; }
    if (mtpCopyBtn) { mtpCopyBtn.disabled = false; }

    /* Pick representative SPECT time point closest to Teff for coherent MTP->STP handoff */
    var repPt = pts[pts.length - 1];
    var bestDist = Infinity;
    pts.forEach(function (p) {
      if (p.t >= 0.1 && p.t <= 500) {
        var dist = Math.abs(p.t - teff);
        if (dist < bestDist) { bestDist = dist; repPt = p; }
      }
    });
    lastMtpState = {
      doseGy: doseGy, teff: teff, isoKey: isoKey,
      ainj: String(ainj), useCust: useCust, mass: String(mass),
      sCustRaw: String(sCustRaw), sunit: mtpSunit.value,
      repT: String(repPt.t), repA: String(repPt.a)
    };

    var warns = [];
    var maxAct = Math.max.apply(null, pts.map(function (p) { return p.a; }));
    if (maxAct > ainj * 1000.0) {
      warns.push("Conservation check: measured activity (" + fmtNum(maxAct, 1) + " MBq) exceeds 100% of A0 (" + fmtNum(ainj * 1000.0, 0) + " MBq).");
    }
    if (earlyMode === "expback") {
      if (peakIdx > 0) {
        warns.push("Early-phase caution: mono-exponential back-extrapolation is intended for immediate-uptake curves; on a rising TAC (peak at t = " + pts[peakIdx].t.toFixed(1) + " h), compare Linear Ramp from 0.");
      }
      if (lamEff * pts[0].t > 30.0) {
        warns.push("Back-extrapolation clamp: \u03bbeff\u00b7t1 > 30 capped to avoid numeric overflow; select Linear Ramp or Constant A(t1).");
      }
      var a0Back = pts[0].a * Math.exp(Math.min(lamEff * pts[0].t, 30.0));
      if (a0Back > ainj * 1000.0) {
        warns.push("Conservation check: back-extrapolated A(0) = " + fmtAtilde(a0Back) + " MBq exceeds 100% of A0 (" + fmtNum(ainj * 1000.0, 0) + " MBq).");
      }
    }
    if (peakAtLast) {
      warns.push("No washout sampled: peak activity occurs at the last time point (t = " + pts[pts.length - 1].t.toFixed(1) + " h); dosimetry is highly uncertain per EANM (2022).");
    } else if (cappedPhys) {
      warns.push("Physical decay bound applied: fitted clearance is slower than physical decay of " + iso.label + " (T1/2 = " + iso.tHalfH.toFixed(1) + " h); tail bounded by \u03bbphys per EANM (2022).");
    }
    if (pts.length === 2) {
      warns.push("2-point TAC note: 0 degrees of freedom for goodness-of-fit; EANM (2022) recommends \u2265 3 time points per exponential phase when feasible.");
    }
    if (tailPct > 30.0) {
      warns.push("High extrapolated tail (" + tailPct.toFixed(1) + "% > 30%): absorbed dose is strongly model-dependent; EANM (2022) / Gear (2018) recommend extending late SPECT sampling to ~2\u20133 \u00d7 Teff.");
    } else if (tailPct > 20.0) {
      warns.push("Moderate extrapolated tail (" + tailPct.toFixed(1) + "% > 20%): verify sensitivity between effective clearance tail and conservative physical-decay tail (EANM 2022).");
    }
    if (interpMode === "linear") {
      var wideDecline = false;
      for (var wi = 1; wi < pts.length; wi++) {
        if (pts[wi].a < pts[wi - 1].a && (pts[wi].t - pts[wi - 1].t) > 1.5 * teff) { wideDecline = true; }
      }
      if (wideDecline) {
        warns.push("Wide clearance gap (\u0394t > 1.5 \u00d7 Teff): linear trapezoidal integration slightly overestimates convex exponential washout; compare with Linear-Up / Log-Down.");
      }
    }
    if (n >= 3 && r2 < 0.90 && !peakAtLast) {
      warns.push("Low mono-exponential fit quality (R\u00b2 = " + r2.toFixed(3) + " < 0.90): possible bi-exponential washout or SPECT noise; consider weighted NLLS + AICc (EANM 2022).");
    }
    if (earlyMode === "linear" && pts[0].t >= 12.0) {
      warns.push("Early-phase note: t1 = " + pts[0].t.toFixed(1) + " h (\u2265 12 h). Linear ramp from 0 can underestimate rapid-uptake organs; compare Constant A(t1) or Mono-Exp Back-Extrapolation.");
    }
    if (!useCust && mass < 5.0) {
      warns.push("Small-lesion note (m = " + fmtMass(mass) + " g < 5 g): \u03b2\u207b boundary escape (\u03c6\u03b2 < 1, ~3\u20138% below 1\u20132 g) and SPECT PVE become significant; use IDAC-Dose 2.1 / OLINDA / OpenDose sphere S-values.");
    }
    mtpWarn.textContent = warns.join(" ");

    document.getElementById("mtp-atilde").textContent = fmtAtilde(atilde) + " MBq\u00b7h";
    document.getElementById("mtp-tiac").textContent = "TIAC \u00e3 = " + tiac.toFixed(3) + " h (MBq\u00b7h/MBq)";
    document.getElementById("mtp-teff").textContent = teff.toFixed(1) + " h";
    document.getElementById("mtp-tbio").textContent = tbioTxt;
    document.getElementById("mtp-dose").textContent = fmtDose(doseGy) + " Gy";
    document.getElementById("mtp-dpga").textContent = "d = " + dpga.toFixed(3) + " Gy/GBq (= mGy/MBq)";
    document.getElementById("mtp-sval").textContent = fmtS(sMgy) + " mGy/(MBq\u00b7h)";
    document.getElementById("mtp-ssec").textContent = (sMgy / 3600.0).toExponential(2) + " mGy/(MBq\u00b7s)";
    var tailEl = document.getElementById("mtp-tailshare");
    tailEl.textContent = "Tail = " + tailPct.toFixed(1) + "% of \u00c3";
    tailEl.className = "rpt-kpi-sub " + (tailPct <= 20.0 ? "rpt-st-ok" : (tailPct <= 30.0 ? "rpt-st-warn" : "rpt-st-alert"));

    /* Matched-biokinetics 177Lu <-> 161Tb side-by-side comparison strip */
    var cmpEl = document.getElementById("mtp-iso-compare");
    if (!useCust) {
      var pKey = iso.partner;
      var pIso = getIso(pKey);
      var lamPhysP = LN2 / pIso.tHalfH;
      var lamBioEff = Math.max(0, lamEff - lamPhys);
      var lamEffP = lamBioEff + lamPhysP;
      var lamTailP = mtpTail.value === "phys" ? lamPhysP : lamEffP;
      var pPts = pts.map(function (pt) {
        return { t: pt.t, a: pt.a * Math.exp((lamPhys - lamPhysP) * pt.t) };
      });
      var pInteg = integrateMtp(pPts, earlyMode, interpMode, lamEffP, lamTailP);
      var pDose = (pInteg.atilde * (deltaMgyG(pKey) / mass)) / 1000.0;
      var teffP = LN2 / lamEffP;
      if (isFinite(pDose) && pDose > 0 && doseGy > 0 && isFinite(pInteg.atilde) && atilde > 0) {
        var aPctDiff = ((pInteg.atilde / atilde) - 1.0) * 100.0;
        var dRatio = pDose / doseGy;
        var isoAct = ainj * (doseGy / pDose);
        var a0Disp = String(parseFloat(ainj.toFixed(2)));
        cmpEl.hidden = false;
        cmpEl.textContent = "Matched-biokinetics partner comparison (same Tbio & A\u2080): switching " + iso.label + " \u2192 " + pIso.label + " shifts Teff " + teff.toFixed(1) + " h \u2192 " + teffP.toFixed(1) + " h and \u00c3 " + fmtAtilde(atilde) + " \u2192 " + fmtAtilde(pInteg.atilde) + " MBq\u00b7h (" + (aPctDiff >= 0 ? "+" : "") + aPctDiff.toFixed(1) + "% from " + (pKey === "tb161" ? "longer" : "shorter") + " T1/2), yielding macroscopic local dose " + fmtDose(pDose) + " Gy (" + dRatio.toFixed(2) + "\u00d7 vs. " + iso.label + "; macroscopic iso-dose activity \u2248 " + isoAct.toFixed(2) + " GBq " + pIso.label + " for " + a0Disp + " GBq " + iso.label + "; subcellular IC/Auger effects separate).";
      } else {
        cmpEl.hidden = true;
      }
    } else {
      cmpEl.hidden = true;
    }

    var earlyTxt = earlyMode === "const" ? "constant activity A(t1) to t1 = " + pts[0].t.toFixed(1) + " h" : (earlyMode === "expback" ? "mono-exponential back-extrapolation to t1 = " + pts[0].t.toFixed(1) + " h" : "linear uptake to t1 = " + pts[0].t.toFixed(1) + " h");
    var interpTxt = interpMode === "logdown" ? "Linear-up / log-down integration" : "Linear trapezoidal integration";
    var tailModeTxt = mtpTail.value === "phys" ? "conservative physical decay tail (T1/2 = " + iso.tHalfH.toFixed(1) + " h)" : "effective clearance tail (Teff = " + teff.toFixed(1) + " h)";
    var sTxt = useCust ? "custom S = " + fmtS(sMgy) + " mGy/(MBq\u00b7h) [" + (sMgy / 3600.0).toExponential(2) + " mGy/(MBq\u00b7s)]" : "local electron self-dose S = " + fmtS(sMgy) + " mGy/(MBq\u00b7h) [" + (sMgy / 3600.0).toExponential(2) + " mGy/(MBq\u00b7s)] (m = " + fmtMass(mass) + " g, " + iso.label + ")";
    var lastPt = pts[pts.length - 1];
    var fitSpanTxt = peakAtLast ? ("last 2 points (no post-peak washout, " + fitPts[0].t.toFixed(1) + "\u2013" + fitPts[fitPts.length - 1].t.toFixed(1) + " h)") : (n + " post-peak point" + (n > 1 ? "s" : "") + " (" + fitPts[0].t.toFixed(1) + "\u2013" + fitPts[fitPts.length - 1].t.toFixed(1) + " h)");
    var detailStr = interpTxt + " from t = 0 (" + earlyTxt + ") through t" + pts.length + " = " + lastPt.t.toFixed(1) + " h plus " + tailModeTxt + " yields \u00c3 = " + fmtAtilde(atilde) + " MBq\u00b7h (tail = " + tailPct.toFixed(1) + "%). Mono-exponential log-linear fit on " + fitSpanTxt + " gives Teff = " + teff.toFixed(1) + " h (" + tbioTxt + "). With " + sTxt + ", estimated absorbed dose is " + fmtDose(doseGy) + " Gy (d = " + dpga.toFixed(3) + " Gy/GBq = mGy/MBq).";
    document.getElementById("mtp-detail").textContent = detailStr;
    lastSummary.mtp = "MTP SPECT TAC & MIRD Educational Summary (" + iso.label + ", A0=" + ainj + " GBq)\n" + detailStr + "\n[Educational reference only — not for clinical use; not CE-marked/FDA-cleared; https://thanhtaiduong.com/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/]";

    var tMaxPlot = Math.max(lastPt.t * 1.4, lastPt.t + Math.min(72, Math.max(lastPt.t * 0.5, 12)));
    drawMtpChart(pts, fitPts, slope, intercept, lamEff, lamTail, tMaxPlot, maxAct, earlyMode, interpMode, peakAtLast, iso.label, atilde, tailPct);
  }

  ["mtp-iso", "mtp-ainj", "mtp-smodel", "mtp-mass", "mtp-scust", "mtp-sunit", "mtp-early", "mtp-interp", "mtp-tail", "t1", "a1", "t2", "a2", "t3", "a3", "t4", "a4"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) {
      el.addEventListener("input", function () { markPreset("mtp-pre-", ""); updateMtp(); });
      el.addEventListener("change", function () { markPreset("mtp-pre-", ""); updateMtp(); });
    }
  });

  if (mtpLogBtn) {
    mtpLogBtn.addEventListener("click", function () {
      mtpSemiLog = !mtpSemiLog;
      mtpLogBtn.setAttribute("aria-pressed", mtpSemiLog ? "true" : "false");
      announceStatus(mtpSemiLog ? "TAC plot switched to semi-log Y-axis." : "TAC plot switched to linear Y-axis.");
      updateMtp();
    });
  }

  function setMtpPreset(btnId, iso, ainj, mass, pts) {
    mtpIso.value = iso; mtpAinj.value = ainj; mtpSmodel.value = "local"; mtpMass.value = mass;
    mtpEarly.value = "linear"; mtpInterp.value = "linear"; mtpTail.value = "eff";
    for (var i = 0; i < 4; i++) {
      document.getElementById("t" + (i + 1)).value = pts[i] ? pts[i][0] : "";
      document.getElementById("a" + (i + 1)).value = pts[i] ? pts[i][1] : "";
    }
    markPreset("mtp-pre-", btnId);
    updateMtp();
  }
  document.getElementById("mtp-pre-kid").addEventListener("click", function () { setMtpPreset("mtp-pre-kid", "lu177", "7.4", "310", [[4, 185], [24, 152], [72, 76], [168, 19]]); });
  document.getElementById("mtp-pre-par").addEventListener("click", function () { setMtpPreset("mtp-pre-par", "lu177", "7.4", "50", [[4, 68], [24, 42], [72, 14], [168, 2.1]]); });
  document.getElementById("mtp-pre-tum").addEventListener("click", function () { setMtpPreset("mtp-pre-tum", "lu177", "7.4", "45", [[4, 140], [24, 165], [96, 95], [168, 52]]); });
  document.getElementById("mtp-pre-tb").addEventListener("click", function () { setMtpPreset("mtp-pre-tb", "tb161", "5.5", "25", [[4, 72], [24, 85], [72, 52], [168, 19]]); });

  /* === TAB 2: STP HÄNSCHEID VS MADSEN === */
  var stpIso = document.getElementById("stp-iso");
  var stpAinj = document.getElementById("stp-ainj");
  var stpT = document.getElementById("stp-t");
  var stpA = document.getElementById("stp-a");
  var stpSmodel = document.getElementById("stp-smodel");
  var stpMWrap = document.getElementById("stp-m-wrap");
  var stpScustWrap = document.getElementById("stp-scust-wrap");
  var stpSunitWrap = document.getElementById("stp-sunit-wrap");
  var stpM = document.getElementById("stp-m");
  var stpScust = document.getElementById("stp-scust");
  var stpSunit = document.getElementById("stp-sunit");
  var stpTpop = document.getElementById("stp-tpop");
  var stpTtrue = document.getElementById("stp-ttrue");
  var stpErr = document.getElementById("stp-err");
  var stpWarn = document.getElementById("stp-warn");
  var stpResults = document.getElementById("stp-results");
  var stpSvg = document.getElementById("stp-svg");
  var stpCopyBtn = document.getElementById("stp-copy-sum");

  function setStpError(msg) {
    stpErr.textContent = msg;
    stpWarn.textContent = "";
    stpResults.hidden = true;
    lastSummary.stp = "";
    if (stpCopyBtn) { stpCopyBtn.disabled = true; }
  }

  function drawStpChart(xCur, hErrPct, mErrPct, xPop) {
    while (stpSvg.firstChild) { stpSvg.removeChild(stpSvg.firstChild); }
    var stpTitle = "H\u00e4nscheid and Madsen relative error curves vs t/Teff,true; current ratio " + xCur.toFixed(2) + ", H\u00e4nscheid " + fmtErrLabel(hErrPct) + ", Madsen " + fmtErrLabel(mErrPct);
    stpSvg.setAttribute("aria-label", stpTitle);
    stpSvg.appendChild(svgEl("title", {}, stpTitle));

    var W = 760, H = 285, ml = 66, mr = 26, mt = 38, mb = 44;
    var pw = W - ml - mr, ph = H - mt - mb;
    var xMin = 0.0, xMax = 3.5, yMin = -40, yMax = 30;
    function sx(x) { return ml + ((x - xMin) / (xMax - xMin)) * pw; }
    function syRaw(y) { return mt + ((yMax - y) / (yMax - yMin)) * ph; }
    function syClamp(y) {
      var safeY = isFinite(y) ? y : 0;
      return syRaw(Math.max(yMin, Math.min(yMax, safeY)));
    }

    var defs = svgEl("defs", {});
    var clip = svgEl("clipPath", { id: "stp-plot-clip" });
    clip.appendChild(svgEl("rect", { x: ml, y: mt, width: pw, height: ph }));
    defs.appendChild(clip);
    stpSvg.appendChild(defs);

    /* Dedicated top legend row comfortably within x < 740 */
    stpSvg.appendChild(svgEl("line", { x1: ml, y1: 15, x2: ml + 18, y2: 15, stroke: "var(--r-curve-main)", "stroke-width": 2.6 }));
    stpSvg.appendChild(svgEl("text", { x: ml + 23, y: 19, fill: "var(--r-muted)", "font-size": 11.5, "font-weight": 600 }, "H\u00e4nscheid \u03b5H(x)"));
    stpSvg.appendChild(svgEl("line", { x1: ml + 136, y1: 15, x2: ml + 154, y2: 15, stroke: "var(--r-curve-sec)", "stroke-width": 2.2, "stroke-dasharray": "6 4" }));
    stpSvg.appendChild(svgEl("text", { x: ml + 159, y: 19, fill: "var(--r-muted)", "font-size": 11.5, "font-weight": 600 }, "Madsen \u03b5M(x; xpop=" + xPop.toFixed(2) + ")"));
    var dLegX = ml + 342;
    stpSvg.appendChild(svgEl("polygon", { points: dLegX + ",10 " + (dLegX + 4.5) + ",14.5 " + dLegX + ",19 " + (dLegX - 4.5) + ",14.5", fill: "var(--r-chart-bg)", stroke: "var(--r-curve-sec)", "stroke-width": 1.6 }));
    stpSvg.appendChild(svgEl("text", { x: dLegX + 9, y: 19, fill: "var(--r-muted)", "font-size": 11.5, "font-weight": 600 }, "Prior xpop"));
    stpSvg.appendChild(svgEl("rect", { x: ml + 422, y: 9, width: 13, height: 11, fill: "var(--r-band-ok)", stroke: "var(--r-ok)", "stroke-width": 1 }));
    stpSvg.appendChild(svgEl("text", { x: ml + 440, y: 19, fill: "var(--r-ok)", "font-size": 11.5, "font-weight": 700 }, "\u00b110% (0.764\u20132.437 \u00b7 +6.15%)"));

    var haloStyle = "paint-order:stroke;stroke:var(--r-chart-bg);stroke-width:4px;stroke-linejoin:round;";

    /* Shaded +/-10% band with non-colliding top-right label in empty band corner */
    stpSvg.appendChild(svgEl("rect", {
      x: sx(H_LO), y: syRaw(10), width: sx(H_HI) - sx(H_LO), height: syRaw(-10) - syRaw(10),
      fill: "var(--r-band-ok)"
    }));
    stpSvg.appendChild(svgEl("text", { x: sx(H_HI) - 6, y: syRaw(10) + 14, "text-anchor": "end", fill: "var(--r-ok)", "font-size": 11, "font-weight": 700, style: haloStyle }, "\u00b110% Band"));

    [-40, -30, -20, -10, 0, 10, 20, 30].forEach(function (yv) {
      var gy = syRaw(yv);
      stpSvg.appendChild(svgEl("line", {
        x1: ml, y1: gy, x2: W - mr, y2: gy,
        stroke: yv === 0 ? "var(--r-border-ctl)" : "var(--r-grid)",
        "stroke-dasharray": yv === 0 ? "" : "3 3",
        "stroke-width": yv === 0 ? 1.4 : 1
      }));
      stpSvg.appendChild(svgEl("text", { x: ml - 8, y: gy + 4, "text-anchor": "end", fill: "var(--r-muted)", "font-size": 12 }, (yv > 0 ? "+" : "") + yv + "%"));
    });
    [0.0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5].forEach(function (xv) {
      var gx = sx(xv);
      stpSvg.appendChild(svgEl("line", { x1: gx, y1: mt, x2: gx, y2: mt + ph, stroke: "var(--r-grid)", "stroke-dasharray": "3 3" }));
      stpSvg.appendChild(svgEl("text", { x: gx, y: H - mb + 18, "text-anchor": "middle", fill: "var(--r-muted)", "font-size": 12 }, xv.toFixed(1)));
    });
    stpSvg.appendChild(svgEl("line", { x1: ml, y1: mt, x2: ml, y2: mt + ph, stroke: "var(--r-border-ctl)", "stroke-width": 1.4 }));
    stpSvg.appendChild(svgEl("line", { x1: ml, y1: mt + ph, x2: W - mr, y2: mt + ph, stroke: "var(--r-border-ctl)", "stroke-width": 1.4 }));
    stpSvg.appendChild(svgEl("text", { x: ml + pw / 2, y: H - 6, "text-anchor": "middle", fill: "var(--r-muted)", "font-size": 12.5, "font-weight": 600 }, "Normalized SPECT Time (t / Teff,true)"));
    stpSvg.appendChild(svgEl("text", { x: 16, y: mt + ph / 2, "text-anchor": "middle", fill: "var(--r-muted)", "font-size": 12.5, "font-weight": 600, transform: "rotate(-90 16 " + (mt + ph / 2) + ")" }, "Relative Error (%)"));

    /* Clipped curves starting cleanly from x = 0 with clamped extreme off-frame y */
    var curveG = svgEl("g", { "clip-path": "url(#stp-plot-clip)" });
    var hPts = [], mPts = [];
    for (var s = 0; s <= 140; s++) {
      var xx = (xMax * s) / 140;
      var eh = s === 0 ? -100.0 : (2.0 * xx * Math.pow(2.0, -xx) - 1.0) * 100.0;
      hPts.push(sx(xx).toFixed(1) + "," + syRaw(eh).toFixed(1));
      if (xPop > 0 && xPop <= 30) {
        var em = s === 0 ? -100.0 : ((xx / xPop) * Math.pow(2.0, xPop - xx) - 1.0) * 100.0;
        if (isFinite(em)) {
          var emSafe = Math.max(-300.0, Math.min(300.0, em));
          mPts.push(sx(xx).toFixed(1) + "," + syRaw(emSafe).toFixed(1));
        }
      }
    }
    curveG.appendChild(svgEl("polyline", { points: hPts.join(" "), fill: "none", stroke: "var(--r-curve-main)", "stroke-width": 2.6 }));
    if (mPts.length > 1) {
      curveG.appendChild(svgEl("polyline", { points: mPts.join(" "), fill: "none", stroke: "var(--r-curve-sec)", "stroke-width": 2.2, "stroke-dasharray": "6 4" }));
    }
    if (xPop >= xMin && xPop <= xMax) {
      var xp = sx(xPop), yp = syRaw(0);
      curveG.appendChild(svgEl("polygon", { points: xp + "," + (yp - 5) + " " + (xp + 5) + "," + yp + " " + xp + "," + (yp + 5) + " " + (xp - 5) + "," + yp, fill: "var(--r-chart-bg)", stroke: "var(--r-curve-sec)", "stroke-width": 1.8 }));
    }
    stpSvg.appendChild(curveG);

    var xc = Math.max(xMin, Math.min(xMax, xCur));
    var xPx = sx(xc);
    stpSvg.appendChild(svgEl("line", { x1: xPx, y1: mt, x2: xPx, y2: mt + ph, stroke: "var(--r-border-ctl)", "stroke-width": 1.1, "stroke-dasharray": "2 3" }));

    var yH = syClamp(hErrPct), yM = syClamp(mErrPct);
    var hOff = xCur < xMin || xCur > xMax || hErrPct < yMin || hErrPct > yMax;
    var mOff = xCur < xMin || xCur > xMax || mErrPct < yMin || mErrPct > yMax;
    var anchor = xPx > W - mr - 195 ? "end" : "start";
    var lblX = anchor === "end" ? xPx - 11 : xPx + 11;

    var topY = mt + 15, botY = mt + ph - 6;
    var hyLbl, myLbl;
    if (yH <= yM) {
      hyLbl = Math.max(topY, yH - 9);
      myLbl = Math.min(botY, yM + 17);
      if (myLbl - hyLbl < 18) {
        if (hyLbl - 10 >= topY) { hyLbl = myLbl - 18; }
        else { myLbl = Math.min(botY, hyLbl + 18); }
      }
    } else {
      myLbl = Math.max(topY, yM - 9);
      hyLbl = Math.min(botY, yH + 17);
      if (hyLbl - myLbl < 18) {
        if (myLbl - 10 >= topY) { myLbl = hyLbl - 18; }
        else { hyLbl = Math.min(botY, myLbl + 18); }
      }
    }

    /* Concentric non-occluding markers when operating points are close (e.g., t/Tpop = 1 or 2) */
    var closeMarkers = Math.abs(yH - yM) < 10;
    stpSvg.appendChild(svgEl("circle", { cx: xPx, cy: yH, r: closeMarkers ? 7.5 : 6, fill: "var(--r-curve-main)", stroke: "var(--r-chart-bg)", "stroke-width": 2 }));
    var sqSz = closeMarkers ? 6 : 9;
    stpSvg.appendChild(svgEl("rect", { x: xPx - sqSz / 2, y: yM - sqSz / 2, width: sqSz, height: sqSz, fill: "var(--r-curve-sec)", stroke: "var(--r-chart-bg)", "stroke-width": 1.5 }));
    stpSvg.appendChild(svgEl("text", { x: lblX, y: hyLbl, "text-anchor": anchor, fill: "var(--r-heading)", "font-size": 12, "font-weight": 700, style: haloStyle }, "H\u00e4nscheid " + fmtErrLabel(hErrPct) + (hOff ? " (off-scale)" : "")));
    stpSvg.appendChild(svgEl("text", { x: lblX, y: myLbl, "text-anchor": anchor, fill: "var(--r-curve-sec)", "font-size": 12, "font-weight": 700, style: haloStyle }, "Madsen " + fmtErrLabel(mErrPct) + (mOff ? " (off-scale)" : "")));
  }

  function updateStp() {
    var isoKey = stpIso.value;
    var iso = getIso(isoKey);
    stpTpop.max = iso.tHalfH.toFixed(2);
    stpTtrue.max = iso.tHalfH.toFixed(2);
    var useCust = stpSmodel.value === "custom";
    stpMWrap.hidden = useCust;
    stpScustWrap.hidden = !useCust;
    stpSunitWrap.hidden = !useCust;

    if (hasBadInput(stpAinj) || hasBadInput(stpT) || hasBadInput(stpA) || hasBadInput(stpTpop) || hasBadInput(stpTtrue) || (!useCust && hasBadInput(stpM)) || (useCust && hasBadInput(stpScust))) {
      setStpError("All STP inputs must be valid positive numbers using a decimal dot ('.').");
      return;
    }
    var ainj = parseStrictNum(stpAinj.value);
    var t = parseStrictNum(stpT.value), a = parseStrictNum(stpA.value), m = parseStrictNum(stpM.value);
    var sCustRaw = parseStrictNum(stpScust.value);
    var sCust = stpSunit.value === "s" ? sCustRaw * 3600.0 : sCustRaw;
    var tpop = parseStrictNum(stpTpop.value), ttrue = parseStrictNum(stpTtrue.value);
    if (!isFinite(ainj) || ainj < 1e-4 || ainj > 1e6 || !isFinite(t) || t < 0.1 || t > 500 || !isFinite(a) || a < 1e-6 || a > 1e9 || (!useCust && (!isFinite(m) || m < 1e-3 || m > 1e6)) || (useCust && (!isFinite(sCust) || sCust < 1e-10 || sCust > 1e6)) || !isFinite(tpop) || tpop < 0.1 || !isFinite(ttrue) || ttrue < 0.1) {
      setStpError("All STP inputs must be positive finite numbers (t \u2208 [0.1, 500] h, Teff \u2265 0.1 h, A0 \u2265 1e-4 GBq; use '.' for decimals).");
      return;
    }
    if (tpop > iso.tHalfH + 0.005 || ttrue > iso.tHalfH + 0.005) {
      setStpError("Effective half-life cannot exceed physical half-life of " + iso.label + " (" + iso.tHalfH.toFixed(2) + " h).");
      return;
    }
    var ratio = t / ttrue;
    var xPop = t / tpop;
    if (ratio > 30.0 || xPop > 30.0) {
      setStpError("Normalized scan time exceeds 30 effective half-lives (2^-30 < 10^-9; physically unmeasurable on SPECT). Reduce t or increase Teff.");
      return;
    }

    var sMgy = useCust ? sCust : (deltaMgyG(isoKey) / m);
    var aH = (2.0 / LN2) * a * t;
    var aM = (a * tpop / LN2) * Math.pow(2.0, xPop);
    var aExact = (a * ttrue / LN2) * Math.pow(2.0, ratio);
    var dH = (aH * sMgy) / 1000.0, dM = (aM * sMgy) / 1000.0, dE = (aExact * sMgy) / 1000.0;
    var dpH = dH / ainj, dpM = dM / ainj, dpE = dE / ainj;
    var errH = ((aH / aExact) - 1.0) * 100.0;
    var errM = ((aM / aExact) - 1.0) * 100.0;
    if (!isFinite(aM) || !isFinite(aExact) || !isFinite(dH) || !isFinite(dM) || !isFinite(dE) || !isFinite(dpH) || !isFinite(dpM) || !isFinite(dpE) || !isFinite(errH) || !isFinite(errM)) {
      setStpError("Numeric overflow at extreme inputs; enter clinically realistic SPECT timing and S-values.");
      return;
    }
    stpErr.textContent = "";
    stpResults.hidden = false;
    if (stpCopyBtn) { stpCopyBtn.disabled = false; }

    var stpWarns = [];
    var a0Implied = a * Math.pow(2.0, ratio);
    if (a > ainj * 1000.0) {
      stpWarns.push("Conservation check: measured activity (" + fmtNum(a, 1) + " MBq) exceeds 100% of A0 (" + fmtNum(ainj * 1000.0, 0) + " MBq).");
    } else if (isFinite(a0Implied) && a0Implied > ainj * 1000.0) {
      stpWarns.push("Conservation check: mono-exponential back-extrapolated A(0) = " + fmtAtilde(a0Implied) + " MBq exceeds 100% of A0 (" + fmtNum(ainj * 1000.0, 0) + " MBq).");
    }
    if (t < 24.0) {
      stpWarns.push("Early SPECT warning (t = " + t.toFixed(1) + " h < 24 h): finite uptake phases in tumors and kidneys can introduce substantial bias beyond mono-exponential STP error curves.");
    }
    if (!useCust && m < 5.0) {
      stpWarns.push("Small-lesion note (m = " + fmtMass(m) + " g < 5 g): \u03b2\u207b escape (\u03c6\u03b2 < 1) and SPECT PVE reduce accuracy of local self-dose; consider Custom S-Value.");
    }
    stpWarn.textContent = stpWarns.join(" ");

    document.getElementById("stp-h-val").textContent = fmtAtilde(aH) + " MBq\u00b7h \u00b7 " + fmtDose(dH) + " Gy";
    document.getElementById("stp-h-dpga").textContent = "d = " + dpH.toFixed(3) + " Gy/GBq (= mGy/MBq)";
    var hEl = document.getElementById("stp-h-err");
    hEl.textContent = "Error vs. true mono-exp: " + fmtErrLabel(errH);
    hEl.className = "rpt-kpi-sub " + (Math.abs(errH) <= 10.0 ? "rpt-st-ok" : (Math.abs(errH) <= 20.0 ? "rpt-st-warn" : "rpt-st-alert"));

    document.getElementById("stp-m-val").textContent = fmtAtilde(aM) + " MBq\u00b7h \u00b7 " + fmtDose(dM) + " Gy";
    document.getElementById("stp-m-dpga").textContent = "d = " + dpM.toFixed(3) + " Gy/GBq (= mGy/MBq)";
    var mEl = document.getElementById("stp-m-err");
    mEl.textContent = "Error vs. true mono-exp: " + fmtErrLabel(errM);
    mEl.className = "rpt-kpi-sub " + (Math.abs(errM) <= 10.0 ? "rpt-st-ok" : (Math.abs(errM) <= 20.0 ? "rpt-st-warn" : "rpt-st-alert"));

    document.getElementById("stp-e-val").textContent = fmtAtilde(aExact) + " MBq\u00b7h \u00b7 " + fmtDose(dE) + " Gy";
    document.getElementById("stp-e-dpga").textContent = "d = " + dpE.toFixed(3) + " Gy/GBq (= mGy/MBq)";
    document.getElementById("stp-ratio").textContent = "t / Teff,true = " + ratio.toFixed(3) + " (x_pop = " + xPop.toFixed(3) + ")";

    var winEl = document.getElementById("stp-win");
    var inWin = Math.abs(errH) <= 10.0;
    winEl.textContent = inWin ? "Inside \u00b110% Window" : (ratio < 1.0 ? "Too Early (< 0.764)" : "Too Late (> 2.437)");
    winEl.className = "rpt-kpi-val " + (inWin ? "rpt-st-ok" : (Math.abs(errH) > 20.0 ? "rpt-st-alert" : "rpt-st-warn"));

    var tDisp = String(parseFloat(t.toFixed(1)));
    var optLo = H_LO * ttrue, optHi = H_HI * ttrue;
    var covLo = t / H_HI, covHi = Math.min(iso.tHalfH, t / H_LO);
    document.getElementById("stp-hours").textContent = "Optimal scan: " + optLo.toFixed(1) + "\u2013" + optHi.toFixed(1) + " h (" + (optLo / 24.0).toFixed(1) + "\u2013" + (optHi / 24.0).toFixed(1) + " d)";
    var covKpiTxt, covDetTxt;
    if (covLo > iso.tHalfH) {
      covKpiTxt = "At " + tDisp + " h: no physical Teff (\u2264 " + iso.tHalfH.toFixed(1) + " h) within \u00b110%";
      covDetTxt = "scanning at " + tDisp + " h exceeds 2.437 \u00d7 Tphys (" + (H_HI * iso.tHalfH).toFixed(1) + " h), so no physically valid Teff lies within \u00b110%";
    } else {
      covKpiTxt = "At " + tDisp + " h covers Teff: " + covLo.toFixed(1) + "\u2013" + covHi.toFixed(1) + " h";
      covDetTxt = "scanning at " + tDisp + " h covers Teff = " + covLo.toFixed(1) + "\u2013" + covHi.toFixed(1) + " h within \u00b110%";
    }
    document.getElementById("stp-teff-cov").textContent = covKpiTxt;

    var sStpTxt = useCust ? "custom S = " + fmtS(sMgy) + " mGy/(MBq\u00b7h) [" + (sMgy / 3600.0).toExponential(2) + " mGy/(MBq\u00b7s)]" : "local electron self-dose S = " + fmtS(sMgy) + " mGy/(MBq\u00b7h) [" + (sMgy / 3600.0).toExponential(2) + " mGy/(MBq\u00b7s)] (m = " + fmtMass(m) + " g, " + iso.label + ")";
    var inPhr = inWin ? (Math.abs(errH) <= 5.0 ? "well inside" : "inside") : "outside";
    var stpDet = "At t = " + tDisp + " h with true Teff = " + ttrue.toFixed(1) + " h (t / Teff = " + ratio.toFixed(3) + "), the measurement lies " + inPhr + " H\u00e4nscheid's exact \u00b110% accuracy band (0.764\u20132.437, corresponding to " + optLo.toFixed(1) + "\u2013" + optHi.toFixed(1) + " h for Teff = " + ttrue.toFixed(1) + " h; " + covDetTxt + "). H\u00e4nscheid (2018) estimates \u00c3 = " + fmtAtilde(aH) + " MBq\u00b7h (" + fmtErrLabel(errH) + " vs. exact mono-exponential " + fmtAtilde(aExact) + " MBq\u00b7h), while Madsen (2018) with population prior Teff,pop = " + tpop.toFixed(1) + " h (x_pop = " + xPop.toFixed(3) + ") gives " + fmtAtilde(aM) + " MBq\u00b7h (" + fmtErrLabel(errM) + "). With " + sStpTxt + ", estimated absorbed doses are " + fmtDose(dH) + " Gy (H\u00e4nscheid, d = " + dpH.toFixed(3) + " Gy/GBq), " + fmtDose(dM) + " Gy (Madsen, d = " + dpM.toFixed(3) + " Gy/GBq), and " + fmtDose(dE) + " Gy (exact mono-exponential, d = " + dpE.toFixed(3) + " Gy/GBq).";
    document.getElementById("stp-detail").textContent = stpDet;
    lastSummary.stp = "STP Dosimetry Educational Summary (" + iso.label + ", A0=" + ainj + " GBq)\n" + stpDet + "\n[Educational reference only — not for clinical use; not CE-marked/FDA-cleared; https://thanhtaiduong.com/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/]";

    drawStpChart(ratio, errH, errM, xPop);
  }

  ["stp-iso", "stp-ainj", "stp-t", "stp-a", "stp-smodel", "stp-m", "stp-scust", "stp-sunit", "stp-tpop", "stp-ttrue"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) {
      el.addEventListener("input", function () { markPreset("stp-pre-", ""); updateStp(); });
      el.addEventListener("change", function () { markPreset("stp-pre-", ""); updateStp(); });
    }
  });
  function setStpPreset(btnId, iso, ainj, t, a, m, tpop, ttrue) {
    stpIso.value = iso; stpAinj.value = ainj; stpT.value = t; stpA.value = a;
    stpSmodel.value = "local"; stpM.value = m; stpTpop.value = tpop; stpTtrue.value = ttrue;
    markPreset("stp-pre-", btnId);
    updateStp();
  }
  document.getElementById("stp-pre-psma").addEventListener("click", function () { setStpPreset("stp-pre-psma", "lu177", "7.4", "48", "105", "310", "45", "42"); });
  document.getElementById("stp-pre-dota").addEventListener("click", function () { setStpPreset("stp-pre-dota", "lu177", "7.4", "96", "58", "310", "55", "60"); });
  document.getElementById("stp-pre-tb").addEventListener("click", function () { setStpPreset("stp-pre-tb", "tb161", "5.5", "72", "52", "25", "60", "58"); });
  document.getElementById("stp-pre-mis").addEventListener("click", function () { setStpPreset("stp-pre-mis", "lu177", "7.4", "144", "45", "45", "55", "95"); });

  /* === TAB 3: LEA-CATCHESIDE BED & COMBINED EBRT + RPT === */
  var bedDcyc = document.getElementById("bed-dcyc");
  var bedNcyc = document.getElementById("bed-ncyc");
  var bedTeff = document.getElementById("bed-teff");
  var bedTup = document.getElementById("bed-tup");
  var bedTrep = document.getElementById("bed-trep");
  var bedAb = document.getElementById("bed-ab");
  var bedNebrt = document.getElementById("bed-nebrt");
  var bedDebrt = document.getElementById("bed-debrt");
  var bedErr = document.getElementById("bed-err");
  var bedWarn = document.getElementById("bed-warn");
  var bedResults = document.getElementById("bed-results");
  var bedSvg = document.getElementById("bed-svg");
  var bedCopyBtn = document.getElementById("bed-copy-sum");

  function setBedError(msg) {
    bedErr.textContent = msg;
    bedWarn.textContent = "";
    bedResults.hidden = true;
    lastSummary.bed = "";
    if (bedCopyBtn) { bedCopyBtn.disabled = true; }
  }

  function drawBedChart(dRpt, dEbrt, eqdRpt, eqdEbrt, bRpt, bEbrt, abSub) {
    while (bedSvg.firstChild) { bedSvg.removeChild(bedSvg.firstChild); }
    var bTitle = "Dose comparison: Physical " + fmtBedDose(dRpt + dEbrt) + " Gy, EQD2 " + fmtBedDose(eqdRpt + eqdEbrt) + " Gy, BED " + fmtBedDose(bRpt + bEbrt) + " Gy" + abSub;
    bedSvg.setAttribute("aria-label", bTitle);
    bedSvg.appendChild(svgEl("title", {}, bTitle));

    var W = 760, H = 242, ml = 176, mr = 122, mt = 34, mb = 44;
    var pw = W - ml - mr, ph = H - mt - mb;
    var maxRaw = Math.max(dRpt + dEbrt, eqdRpt + eqdEbrt, bRpt + bEbrt, 10);
    var maxNice = niceCeil(maxRaw * 1.08, 5);

    /* Top legend */
    bedSvg.appendChild(svgEl("rect", { x: ml, y: 9, width: 12, height: 12, rx: 2, fill: "var(--r-curve-main)" }));
    bedSvg.appendChild(svgEl("text", { x: ml + 18, y: 19, fill: "var(--r-muted)", "font-size": 12, "font-weight": 600 }, "RPT Phase"));
    bedSvg.appendChild(svgEl("rect", { x: ml + 115, y: 9, width: 12, height: 12, rx: 2, fill: "var(--r-curve-sec)" }));
    bedSvg.appendChild(svgEl("text", { x: ml + 133, y: 19, fill: "var(--r-muted)", "font-size": 12, "font-weight": 600 }, "Optional EBRT Phase"));

    /* Vertical gridlines + exact non-distorted x-axis ticks */
    for (var k = 0; k <= 5; k++) {
      var gx = ml + (pw * k) / 5;
      var xv = (maxNice * k) / 5;
      bedSvg.appendChild(svgEl("line", { x1: gx, y1: mt, x2: gx, y2: mt + ph, stroke: "var(--r-grid)", "stroke-dasharray": "3 3" }));
      var xTxt = xv >= 1e9 ? xv.toExponential(0) : (xv >= 1e6 ? (xv / 1e6).toFixed(1) + "M" : (xv >= 10000 ? (xv / 1000).toFixed(0) + "k" : (Math.abs(xv - Math.round(xv)) > 1e-6 ? xv.toFixed(1) : xv.toFixed(0))));
      bedSvg.appendChild(svgEl("text", { x: gx, y: mt + ph + 18, "text-anchor": "middle", fill: "var(--r-muted)", "font-size": 12 }, xTxt));
    }
    bedSvg.appendChild(svgEl("line", { x1: ml, y1: mt + ph, x2: ml + pw, y2: mt + ph, stroke: "var(--r-border-ctl)", "stroke-width": 1.4 }));
    bedSvg.appendChild(svgEl("line", { x1: ml, y1: mt, x2: ml, y2: mt + ph, stroke: "var(--r-border-ctl)", "stroke-width": 1.4 }));
    bedSvg.appendChild(svgEl("text", { x: ml + pw / 2, y: H - 6, "text-anchor": "middle", fill: "var(--r-muted)", "font-size": 12.5, "font-weight": 600 }, "Dose (Gy / Gy" + abSub + ")"));

    var bars = [
      { label: "Physical Dose", rpt: dRpt, ebrt: dEbrt, unit: "Gy" },
      { label: "Cumulative EQD2", rpt: eqdRpt, ebrt: eqdEbrt, unit: "Gy" },
      { label: "Cumulative BED (Gy" + abSub + ")", rpt: bRpt, ebrt: bEbrt, unit: "Gy" + abSub }
    ];
    bars.forEach(function (b, idx) {
      var y = mt + 10 + idx * 50;
      var tot = b.rpt + b.ebrt;
      var wRpt = Math.min(pw, (b.rpt / maxNice) * pw);
      var wEbrt = Math.min(pw - wRpt, (b.ebrt / maxNice) * pw);
      bedSvg.appendChild(svgEl("text", { x: ml - 10, y: y + 18, "text-anchor": "end", fill: "var(--r-heading)", "font-size": 12, "font-weight": 600 }, b.label));
      bedSvg.appendChild(svgEl("rect", { x: ml, y: y + 2, width: pw, height: 24, rx: 4, fill: "var(--r-subtle)" }));
      if (wRpt > 0.5) {
        var rRect = svgEl("rect", { x: ml, y: y + 2, width: wRpt, height: 24, rx: wEbrt > 0.5 ? 0 : 4, fill: "var(--r-curve-main)" });
        rRect.appendChild(svgEl("title", {}, b.label + " (RPT): " + fmtBedDose(b.rpt) + " " + b.unit));
        bedSvg.appendChild(rRect);
      }
      if (wEbrt > 0.5) {
        var eRect = svgEl("rect", { x: ml + wRpt, y: y + 2, width: wEbrt, height: 24, rx: wRpt > 0.5 ? 0 : 4, fill: "var(--r-curve-sec)" });
        eRect.appendChild(svgEl("title", {}, b.label + " (EBRT): " + fmtBedDose(b.ebrt) + " " + b.unit));
        bedSvg.appendChild(eRect);
      }
      if (wRpt > 0.5 && wEbrt > 0.5) {
        bedSvg.appendChild(svgEl("line", { x1: ml + wRpt, y1: y + 2, x2: ml + wRpt, y2: y + 26, stroke: "var(--r-chart-bg)", "stroke-width": 1.6 }));
      }
      bedSvg.appendChild(svgEl("text", { x: ml + wRpt + wEbrt + 8, y: y + 19, fill: "var(--r-heading)", "font-size": 12, "font-weight": 700 }, fmtBedDose(tot) + " " + b.unit));
    });
  }

  function updateBed() {
    if (hasBadInput(bedDcyc) || hasBadInput(bedNcyc) || hasBadInput(bedTeff) || hasBadInput(bedTup) || hasBadInput(bedTrep) || hasBadInput(bedAb) || hasBadInput(bedNebrt) || hasBadInput(bedDebrt)) {
      setBedError("All radiobiology inputs must be valid numbers using a decimal dot ('.').");
      return;
    }
    var dcyc = parseStrictNum(bedDcyc.value), ncyc = parseStrictNum(bedNcyc.value);
    var teff = parseStrictNum(bedTeff.value), tup = parseStrictNum(bedTup.value), trep = parseStrictNum(bedTrep.value), ab = parseStrictNum(bedAb.value);
    var nebrt = parseStrictNum(bedNebrt.value), debrt = parseStrictNum(bedDebrt.value);
    if (!isFinite(dcyc) || dcyc < 0 || dcyc > 1e4 || !Number.isInteger(ncyc) || ncyc < 0 || ncyc > 100 || !isFinite(teff) || teff < 0.1 || teff > 1e4 || !isFinite(tup) || tup < 0 || tup > 1e3 || !isFinite(trep) || trep < 0.05 || trep > 1e3 || !isFinite(ab) || ab < 0.1 || ab > 100 || !Number.isInteger(nebrt) || nebrt < 0 || nebrt > 200 || !isFinite(debrt) || debrt < 0 || debrt > 1e3) {
      setBedError("Enter valid non-negative doses, integer counts (Ncycles \u2265 0, NEBRT \u2265 0), Teff \u2265 0.1 h, Trep \u2265 0.05 h, and \u03b1/\u03b2 \u2208 [0.1, 100] Gy (use '.' for decimals).");
      return;
    }

    var lamEff = LN2 / teff;
    var mu = LN2 / trep;
    var G = lamEff / (lamEff + mu);
    if (tup > 0) {
      var lamUp = LN2 / tup;
      if (Math.abs(lamUp - lamEff) <= 1e-6 * lamEff) {
        G = (lamEff * (2.0 * lamEff + mu)) / (2.0 * (lamEff + mu) * (lamEff + mu));
      } else {
        G = (lamEff / (lamEff + mu)) * (1.0 - (lamEff * mu) / ((lamEff + lamUp) * (lamUp + mu)));
      }
    }
    var dRptTot = dcyc * ncyc;
    var bedRpt = ncyc * dcyc * (1.0 + (G * dcyc) / ab);
    var eqdRpt = bedRpt / (1.0 + 2.0 / ab);

    var dEbrtTot = nebrt * debrt;
    var bedEbrt = dEbrtTot * (1.0 + debrt / ab);
    var eqdEbrt = bedEbrt / (1.0 + 2.0 / ab);

    var bedTot = bedRpt + bedEbrt;
    var eqdTot = eqdRpt + eqdEbrt;
    if (!isFinite(bedTot) || !isFinite(eqdTot)) {
      setBedError("Computed BED overflowed numeric bounds; reduce input doses.");
      return;
    }
    bedErr.textContent = "";
    bedResults.hidden = false;
    if (bedCopyBtn) { bedCopyBtn.disabled = false; }

    var bWarns = [];
    if (dRptTot > 0 && tup > 0 && Math.abs(tup - teff) <= 1e-3 * teff) {
      bWarns.push("Bi-exponential limit (Tup \u2248 Teff): kinetics follow a gamma-variate profile (\u221d t\u00b7exp(-\u03bbeff\u00b7t)); G is evaluated via the exact analytical limit.");
    } else if (dRptTot > 0 && tup > teff) {
      bWarns.push("Flip-flop kinetics note (Tup = " + tup.toFixed(1) + " h > Teff = " + teff.toFixed(1) + " h): the slower rate (Tup) governs terminal washout; G remains exact by symmetry.");
    }
    if (dEbrtTot > 0 && debrt > 10.0) {
      bWarns.push("High EBRT dose/fraction (" + debrt.toFixed(1) + " Gy/fx > 10 Gy): standard Linear-Quadratic formalism (G = 1) may overestimate BED at ablative stereotactic fraction sizes.");
    }
    bedWarn.textContent = bWarns.join(" ");

    var abSub = fmtSub(ab);
    document.getElementById("bed-g").textContent = G.toFixed(4);
    document.getElementById("bed-rates").textContent = "\u03bbeff = " + lamEff.toFixed(4) + " \u00b7 \u03bc = " + mu.toFixed(4) + " h\u207b\u00b9" + (tup > 0 ? " \u00b7 Tup = " + tup.toFixed(1) + " h" : "");
    document.getElementById("bed-rpt").textContent = fmtBedDose(dRptTot) + " Gy \u2192 " + fmtBedDose(bedRpt) + " Gy" + abSub;
    document.getElementById("bed-rpt-eqd").textContent = "RPT EQD2 = " + fmtBedDose(eqdRpt) + " Gy";
    document.getElementById("bed-ebrt").textContent = fmtBedDose(dEbrtTot) + " Gy \u2192 " + fmtBedDose(bedEbrt) + " Gy" + abSub;
    document.getElementById("bed-ebrt-eqd").textContent = "EBRT EQD2 = " + fmtBedDose(eqdEbrt) + " Gy";
    document.getElementById("bed-tot").textContent = fmtBedDose(bedTot) + " Gy" + abSub + " / " + fmtBedDose(eqdTot) + " Gy";
    document.getElementById("bed-note").textContent = "Total physical = " + fmtBedDose(dRptTot + dEbrtTot) + " Gy";

    var gDesc = G <= 0.15 ? "protracted low-dose-rate delivery allows extensive sublethal damage repair during irradiation" : (G <= 0.50 ? "intermediate protraction allows partial sublethal damage repair during irradiation" : (G <= 0.85 ? "fast clearance relative to Trep limits sublethal damage repair during irradiation" : "near-acute delivery relative to Trep \u2014 minimal sublethal damage repair occurs during irradiation (G \u2192 1)"));
    var dCycStr = fmtBedDose(dcyc);
    var dEbrtStr = fmtBedDose(debrt);
    var parts = [];
    if (dRptTot > 0) {
      var upTxt = tup > 0 ? " and finite uptake Tup = " + tup.toFixed(1) + " h" : " (instantaneous uptake)";
      parts.push("With Teff = " + teff.toFixed(1) + " h" + upTxt + " and Trep = " + trep.toFixed(1) + " h, the Lea\u2013Catcheside protraction factor is G = " + G.toFixed(4) + " (" + gDesc + "). Across " + ncyc + " cycle" + (ncyc > 1 ? "s" : "") + " of " + dCycStr + " Gy (" + fmtBedDose(dRptTot) + " Gy total RPT), BED_RPT = " + fmtBedDose(bedRpt) + " Gy" + abSub + " (EQD2 = " + fmtBedDose(eqdRpt) + " Gy).");
    }
    if (dEbrtTot > 0) {
      if (dRptTot > 0) {
        parts.push("Adding EBRT (" + nebrt + " fx \u00d7 " + dEbrtStr + " Gy = " + fmtBedDose(dEbrtTot) + " Gy, BED = " + fmtBedDose(bedEbrt) + " Gy" + abSub + ") brings cumulative BED to " + fmtBedDose(bedTot) + " Gy" + abSub + " (EQD2 = " + fmtBedDose(eqdTot) + " Gy).");
      } else {
        parts.push("EBRT-only schedule (" + nebrt + " fx \u00d7 " + dEbrtStr + " Gy = " + fmtBedDose(dEbrtTot) + " Gy) yields BED = " + fmtBedDose(bedEbrt) + " Gy" + abSub + " (EQD2 = " + fmtBedDose(eqdEbrt) + " Gy).");
      }
    }
    if (dRptTot === 0 && dEbrtTot === 0) {
      parts.push("Both RPT and EBRT doses are 0.0 Gy; enter positive cycle or fraction doses to evaluate BED and EQD2.");
    }
    if (Math.abs(ab - 2.6) <= 0.15 && Math.abs(trep - 2.8) <= 0.3 && (dRptTot > 0 || dEbrtTot > 0)) {
      parts.push("Historical educational benchmark (not a clinical limit): MIRD Pamphlet 20 & Bodei et al. (2008) discuss renal BED thresholds of ~28 Gy\u2082.\u2086 (with risk factors) and ~40 Gy\u2082.\u2086 (without risk factors), derived primarily from \u2079\u2070Y-DOTATOC PRRT cohorts; note that shorter-range \u00b9\u2077\u2077Lu/\u00b9\u2076\u00b9Tb cortical heterogeneity prevents direct clinical translation without local clinical validation.");
    }
    var bedDet = parts.join(" ");
    document.getElementById("bed-detail").textContent = bedDet;
    lastSummary.bed = "Lea-Catcheside BED / EBRT+RPT Educational Summary (a/b=" + ab + " Gy)\n" + bedDet + "\n[Educational reference only — not for clinical use; not CE-marked/FDA-cleared; https://thanhtaiduong.com/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/]";

    drawBedChart(dRptTot, dEbrtTot, eqdRpt, eqdEbrt, bedRpt, bedEbrt, abSub);
  }

  ["bed-dcyc", "bed-ncyc", "bed-teff", "bed-tup", "bed-trep", "bed-ab", "bed-nebrt", "bed-debrt"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) {
      el.addEventListener("input", function () { markPreset("bed-pre-", ""); updateBed(); });
      el.addEventListener("change", function () { markPreset("bed-pre-", ""); updateBed(); });
    }
  });
  function setBedPreset(btnId, dcyc, ncyc, teff, tup, trep, ab, nebrt, debrt) {
    bedDcyc.value = dcyc; bedNcyc.value = ncyc; bedTeff.value = teff; bedTup.value = tup;
    bedTrep.value = trep; bedAb.value = ab; bedNebrt.value = nebrt; bedDebrt.value = debrt;
    markPreset("bed-pre-", btnId);
    updateBed();
  }
  document.getElementById("bed-pre-kid").addEventListener("click", function () { setBedPreset("bed-pre-kid", "5.0", "4", "45", "0", "2.8", "2.6", "0", "2.0"); });
  document.getElementById("bed-pre-net").addEventListener("click", function () { setBedPreset("bed-pre-net", "15.0", "4", "65", "0", "1.5", "10.0", "0", "2.0"); });
  document.getElementById("bed-pre-tum").addEventListener("click", function () { setBedPreset("bed-pre-tum", "12.0", "6", "65", "0", "1.5", "3.0", "0", "2.0"); });
  document.getElementById("bed-pre-comb").addEventListener("click", function () { setBedPreset("bed-pre-comb", "15.0", "2", "60", "0", "1.5", "3.0", "20", "2.0"); });

  /* Cross-tab handoff buttons with full bounds safety, coherent context sync, and SR status */
  if (mtpToBedBtn) {
    mtpToBedBtn.addEventListener("click", function () {
      if (mtpResults.hidden) { return; }
      var safeD = Math.max(0.01, Math.min(10000.0, lastMtpState.doseGy));
      var safeT = Math.max(0.1, Math.min(500.0, lastMtpState.teff));
      bedDcyc.value = fmtDose(safeD);
      bedTeff.value = safeT.toFixed(1);
      if (parseStrictNum(bedNcyc.value) <= 0 || !isFinite(parseStrictNum(bedNcyc.value))) { bedNcyc.value = "4"; }
      markPreset("bed-pre-", "");
      updateBed();
      activateTab(document.getElementById("tab-bed"), true);
      announceStatus("Transferred D = " + fmtDose(safeD) + " Gy and Teff = " + safeT.toFixed(1) + " h to Tab 3 BED.");
    });
  }
  if (mtpToStpBtn) {
    mtpToStpBtn.addEventListener("click", function () {
      if (mtpResults.hidden) { return; }
      var isoT = getIso(lastMtpState.isoKey).tHalfH;
      var capT = (Math.floor(Math.min(Math.max(lastMtpState.teff, 0.1), isoT) * 100.0) / 100.0).toFixed(2);
      stpIso.value = lastMtpState.isoKey;
      stpAinj.value = lastMtpState.ainj;
      stpSmodel.value = lastMtpState.useCust ? "custom" : "local";
      stpM.value = lastMtpState.mass;
      stpScust.value = lastMtpState.sCustRaw;
      stpSunit.value = lastMtpState.sunit;
      stpT.value = lastMtpState.repT;
      stpA.value = lastMtpState.repA;
      stpTpop.value = capT;
      stpTtrue.value = capT;
      markPreset("stp-pre-", "");
      updateStp();
      activateTab(document.getElementById("tab-stp"), true);
      announceStatus("Transferred " + getIso(lastMtpState.isoKey).label + " Teff = " + capT + " h and dataset context to Tab 2 STP.");
    });
  }

  if (mtpCopyBtn) { mtpCopyBtn.addEventListener("click", function () { doCopy(this, lastSummary.mtp, "Copy Summary"); }); }
  if (stpCopyBtn) { stpCopyBtn.addEventListener("click", function () { doCopy(this, lastSummary.stp, "Copy Summary"); }); }
  if (bedCopyBtn) { bedCopyBtn.addEventListener("click", function () { doCopy(this, lastSummary.bed, "Copy Summary"); }); }

  function bindCopy(btnId, srcId, label) {
    var b = document.getElementById(btnId), s = document.getElementById(srcId);
    if (!b || !s) { return; }
    b.addEventListener("click", function () { doCopy(b, s.textContent || "", label); });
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
      "name": "177Lu & 161Tb Dosimetry: STP Hänscheid, MTP & BED",
      "description": "Educational 177Lu and 161Tb radiotheranostics dosimetry workbench featuring multi-time-point SPECT TAC integration (linear trapezoidal and linear-up/log-down with EANM physical-decay tail bounds and matched-Tbio 177Lu vs 161Tb comparison), single-time-point Hänscheid vs Madsen dual-curve error map, and bi-exponential Lea-Catcheside BED for RPT and combined EBRT.",
      "url": "https://thanhtaiduong.com/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/",
      "image": {
        "@type": "ImageObject",
        "url": "https://thanhtaiduong.com/images/labs/3d-177lu-psma-voxel-dosimetry.jpg",
        "width": 1200,
        "height": 675
      },
      "datePublished": "2026-12-21T21:45:00Z",
      "dateModified": "2026-12-21T22:15:00Z",
      "inLanguage": "en-US",
      "proficiencyLevel": "Expert",
      "author": { "@id": "https://thanhtaiduong.com/#person" },
      "publisher": { "@id": "https://thanhtaiduong.com/#person" },
      "isPartOf": { "@id": "https://thanhtaiduong.com/#website" },
      "keywords": [
        "177Lu dosimetry calculator",
        "161Tb theranostics dosimetry",
        "Hänscheid single time point dosimetry",
        "Madsen single time point estimator",
        "EANM 177Lu dosimetry guidelines",
        "MIRD Pamphlet 20",
        "MIRD Pamphlet 21",
        "177Lu-PSMA-617",
        "177Lu-DOTATATE",
        "PRRT dosimetry",
        "SPECT/CT dosimetry",
        "Lea Catcheside BED radiopharmaceutical therapy"
      ],
      "citation": [
        "https://doi.org/10.2967/jnumed.117.193706",
        "https://doi.org/10.1002/mp.12886",
        "https://doi.org/10.1007/s00259-022-05727-7",
        "https://doi.org/10.1007/s00259-018-4136-7",
        "https://doi.org/10.1007/s00259-020-05038-9",
        "https://doi.org/10.2967/jnumed.108.056036",
        "https://doi.org/10.2967/jnumed.108.053173",
        "https://doi.org/10.1007/s00259-008-0778-1",
        "https://doi.org/10.1259/0007-1285-58-690-515",
        "https://doi.org/10.1016/j.icrp.2008.10.002",
        "https://doi.org/10.1016/S0146-6453(03)00002-2",
        "https://doi.org/10.1016/j.apradiso.2020.109085",
        "https://doi.org/10.2967/jnumed.115.170423",
        "https://doi.org/10.1007/s00259-021-05564-0",
        "https://doi.org/10.3389/fonc.2025.1600821"
      ]
    },
    {
      "@type": "WebApplication",
      "@id": "https://thanhtaiduong.com/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/#app",
      "name": "177Lu & 161Tb Theranostics Dosimetry Workbench (STP, MTP & BED)",
      "description": "Browser-based educational radiopharmaceutical dosimetry workbench for 177Lu and 161Tb supporting MTP SPECT TAC integration, STP Hänscheid vs. Madsen dual-curve error analysis, and Lea-Catcheside BED.",
      "url": "https://thanhtaiduong.com/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/#rpt-workbench",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Any (Web Browser)",
      "browserRequirements": "HTML5; progressive enhancement with JavaScript",
      "inLanguage": "en-US",
      "isAccessibleForFree": true,
      "screenshot": "https://thanhtaiduong.com/images/labs/3d-177lu-psma-voxel-dosimetry.jpg",
      "featureList": [
        "Multi-Time-Point SPECT TAC integration (Linear Trapezoidal and Linear-Up/Log-Down) with EANM physical-decay tail bounds",
        "Custom MIRD/OLINDA/IDAC-Dose 2.1 S-value input in mGy/(MBq·h) or mGy/(MBq·s)",
        "Matched-biokinetics 177Lu vs 161Tb dose and iso-dose activity comparison",
        "Single-Time-Point Hänscheid (2018) vs Madsen (2018) dual-curve relative error map and optimal scan window in hours",
        "Instantaneous and finite-uptake bi-exponential Lea-Catcheside BED and combined EBRT + RPT EQD2"
      ],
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
            "text": "For instantaneous-uptake mono-exponential clearance, Hänscheid's estimator Ã_H = (2 / ln 2) · A(t) · t has relative error ε(x) = 2x · 2^(−x) − 1 where x = t / T_eff. Solving |ε(x)| ≤ 0.10 yields the exact interval 0.7644 ≤ t / T_eff ≤ 2.4373, with 0% error at x = 1 and x = 2 and a maximum overestimation of +6.15% at x = 1 / ln 2 ≈ 1.4427."
          }
        },
        {
          "@type": "Question",
          "name": "How does Madsen (2018) differ from Hänscheid (2018) in single-time-point SPECT dosimetry?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Hänscheid (2018) requires no prior half-life assumption and stays within ±10% across 0.7644–2.4373 effective half-lives, making it robust around 48–96 h for 177Lu kidneys and tumors. Madsen (2018) scales a single measurement using a cohort population effective half-life T_eff,pop via Ã_M = A(t) · (T_eff,pop / ln 2) · 2^(t / T_eff,pop), which coincides identically with Hänscheid whenever t / T_eff,pop = 1 or 2, achieves smaller error when patient kinetics stay close to T_eff,pop, but degrades sharply when individual clearance diverges strongly from the cohort prior."
          }
        },
        {
          "@type": "Question",
          "name": "Why does 161Tb deliver +36.9% more macroscopic local electron energy per decay than 177Lu?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Per ICRP Publication 107 decay data, 161Tb (modern metrology T_1/2 = 6.953(2) d per Durán et al. 2020, vs. legacy ICRP 107 6.906 d and older ENSDF 6.89 d) emits β⁻ particles (~0.154 MeV, 76.2%) plus abundant internal conversion (~0.039 MeV, 19.4%) and Auger electrons (~0.009 MeV, 4.4%), totaling Δ_np = 0.2025 MeV/decay (116.80 mGy·g/(MBq·h)) versus 0.1479 MeV/decay (85.31 mGy·g/(MBq·h); ~0.133 MeV β⁻, ~0.0135 MeV IC, ~0.0011 MeV Auger) for 177Lu (+36.9%, rising to ~1.38–1.43× at matched T_bio due to 161Tb's longer half-life). In micrometastases, short-range electrons further amplify physical dose (Hindié et al., 2016), and subcellular membrane/nuclear targeting may enhance biological effectiveness (Borgna et al., 2022)."
          }
        },
        {
          "@type": "Question",
          "name": "Why must multi-time-point TAC tail extrapolation be bounded by physical decay (λ_tail ≥ λ_phys)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In multi-time-point SPECT/CT dosimetry, measurement noise or slow ongoing tumor uptake can produce an apparent log-linear clearance rate slower than physical radioactive decay (apparent T_eff > T_phys). Integrating such a tail to infinity is unphysical (implying unbounded biological influx) and severely inflates time-integrated activity Ã and absorbed dose. Per EANM (2022) guidance, terminal tail decay must be bounded by physical decay (λ_tail ≥ λ_phys)."
          }
        },
        {
          "@type": "Question",
          "name": "Why is radiopharmaceutical BED much closer to physical dose than EBRT BED?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Because radiopharmaceutical therapy delivers dose continuously over days (typical T_eff = 40–70 h) while tissue sublethal DNA repair proceeds over a few hours (T_rep ≈ 1.5–2.8 h), the Lea–Catcheside protraction factor G = T_rep / (T_rep + T_eff) is very small (typically 0.02–0.07, and even smaller with finite uptake). This strongly suppresses the quadratic dose term (G · d^2 / [α/β]) compared with acute EBRT fractions where G ≈ 1."
          }
        }
      ]
    }
  ]
}
</script>
