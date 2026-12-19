---
layout: single
title: "AAPM TG-51 vs. IAEA TRS-398 Dosimetry Calculator"
permalink: /research/aapm-tg51-iaea-trs398-dosimetry-workbench/
author_profile: true
og_image: "labs/farmer-ionization-chamber-aapm-tg51.jpg"
description: "Side-by-side AAPM TG-51 (2014 Addendum) & IAEA TRS-398 (2024 Rev. 1) photon dosimetry calculator: P_TP vs k_TP (22/20°C), P_ion vs k_s, k_Q, FFF & DwQ."
---

<nav aria-label="Breadcrumb" class="dos-breadcrumb">
  <a href="/">Home</a> <span aria-hidden="true">/</span>
  <a href="/research/">Research</a> <span aria-hidden="true">/</span>
  <span>AAPM TG-51 vs. IAEA TRS-398 Dosimetry Calculator</span>
</nav>

<p class="section-kicker">EDUCATIONAL &amp; ACADEMIC REFERENCE WORKBENCH · HIGH-ENERGY MV PHOTON BEAMS ONLY · THANH-TAI DUONG, PH.D.</p>

<div class="dos-disclaimer-top" role="note" aria-label="Educational and non-clinical disclaimer">
  <strong>Educational &amp; Non-Clinical Reference Notice (High-Energy MV Photon Beams Only — Not for Electrons, kV/Orthovoltage, or Small Fields per IAEA TRS-483):</strong> This interactive calculator is provided strictly for medical physics education, protocol comparison, and academic study. It is <strong>NOT FDA-cleared</strong>, <strong>NOT CE-marked</strong>, <strong>NOT a Software as a Medical Device (SaMD)</strong>, and <strong>NOT an institutional Standard Operating Procedure (SOP)</strong>. It must <strong>never</strong> be used for clinical LINAC output calibration, ADCL/SSDL worksheet substitution, or patient care. Clinical beam calibration must always follow official primary AAPM TG-51 / IAEA TRS-398 documentation, traceable ADCL/SSDL certificates, and institutional QA policies under Qualified Medical Physicist (QMP) supervision.
</div>

<div class="dos-privacy-pill" role="note">
  Model Type: Analytical Physics Model · 100% Client-Side Computation · Zero Server Upload · Zero Input Tracking/Storage · Zero PHI Accepted (Do Not Enter Patient or LINAC Identifiers)
</div>

<div class="research-note">
  <strong>Answer-First Summary:</strong> This free browser workbench computes side-by-side megavoltage photon reference dosimetry under <strong>AAPM TG-51 (1999 + McEwen 2014 Addendum)</strong> and <strong>IAEA TRS-398 (Rev. 1, 2024)</strong>—highlighting the systematic <strong>+0.68%</strong> environmental reference-temperature ratio (<code>22.0 °C / 101.33 kPa</code> vs. <code>20.0 °C / 101.325 kPa</code>), two-voltage linear <em>P</em><sub>ion</sub> vs. Weinhous–Meli quadratic <em>k<sub>s</sub></em>, polarity <em>P</em><sub>pol</sub>/<em>k</em><sub>pol</sub>, leakage <em>P</em><sub>leak</sub>, FFF volume averaging <em>P</em><sub>rp</sub>/<em>k</em><sub>vol</sub>, verified TG-51 Addendum Table I <em>k<sub>Q</sub></em> polynomials (<strong>PTW 30013</strong>, <strong>IBA FC65-G</strong>, <strong>Exradin A12</strong>), and SSD↔SAD inverse-square output conversion. Looking for 0.6 cm³ Farmer chamber hardware anatomy, guard-ring physics, and commissioning context? Read the <a href="/research/aapm-tg51-iaea-trs398-farmer-chamber-dosimetry/">Farmer Ionization Chamber Guide</a> or explore our <a href="/ion-chamber/">3D Farmer Chamber Lab</a>.
</div>

<div class="lab-jump-nav" aria-label="Calculator sections">
  <a class="lab-jump-pill" href="#dosimetry-engine">1. Interactive Calculator</a>
  <a class="lab-jump-pill" href="#protocol-deltas">2. TG-51 vs. TRS-398 Deltas</a>
  <a class="lab-jump-pill" href="#kq-table">3. Table I k_Q Polynomials</a>
  <a class="lab-jump-pill" href="#fff-guardrails">4. FFF &amp; Certificate Guardrails</a>
  <a class="lab-jump-pill" href="#dosimetry-faqs">5. FAQs</a>
  <a class="lab-jump-pill" href="#primary-sources">6. Primary DOIs</a>
</div>

---

<h2 id="dosimetry-engine">1. Interactive Side-by-Side AAPM TG-51 (2014 Addendum) ↔ IAEA TRS-398 (2024 Rev. 1) Calculator</h2>

<div class="dos-presets" role="group" aria-label="Educational dosimetry presets">
  <span class="dos-preset-lbl">Educational Presets:</span>
  <button type="button" class="dos-chip" data-dpreset="6mv">6 MV Flattened (PTW 30013)</button>
  <button type="button" class="dos-chip" data-dpreset="6fff">6 MV FFF (IBA FC65-G)</button>
  <button type="button" class="dos-chip" data-dpreset="10fff">10 MV FFF (Exradin A12 · ≥10 MV)</button>
  <button type="button" class="dos-chip" data-dpreset="adcl20">22 °C ADCL vs. 20 °C SSDL Check</button>
</div>

<div class="dos-card">
  <h3 class="dos-subhead">A. Environmental Conditions (<em>P</em><sub>TP</sub> vs. <em>k</em><sub><em>T,P</em></sub>)</h3>
  <div class="dos-inline-hazard">
    <strong>CRITICAL CERTIFICATE &amp; PRESSURE CHECK:</strong> (1) Applying a <code>20.0 °C</code> SSDL certificate with TG-51's <code>22.0 °C</code> <em>P</em><sub>TP</sub> formula (or a <code>22.0 °C</code> ADCL certificate with TRS-398's <code>20.0 °C</code> <em>k</em><sub><em>T,P</em></sub> formula) introduces a systematic <strong>~0.68% dose error on every patient</strong>—always match <em>T</em><sub>0</sub> and <em>P</em><sub>0</sub> printed on your certificate. (2) Enter <strong>local station (absolute) barometric pressure</strong>, NEVER sea-level-corrected airport/weather-app pressure (using sea-level pressure at elevation causes 1%–10%+ systematic errors). Humidity correction <em>k<sub>h</sub></em> = 1.000 within 20–80% RH.
  </div>
  <div class="dos-grid">
    <label class="dos-field">
      <span>Water / Chamber Temperature <em>T</em> (°C)</span>
      <input id="d-temp" type="number" step="0.1" value="23.0">
    </label>
    <label class="dos-field">
      <span>Local Station Barometric Pressure <em>P</em></span>
      <input id="d-press" type="number" step="0.01" value="99.80">
    </label>
    <label class="dos-field">
      <span>Pressure Unit (760 mmHg direct in mmHg mode)</span>
      <select id="d-punit">
        <option value="kPa" selected>kPa (TG-51: 101.33 · TRS-398 Rev.1: 101.325)</option>
        <option value="mmHg">mmHg (760.0 mmHg exact for both)</option>
      </select>
    </label>
  </div>

  <h3 class="dos-subhead">B. Polarity (<em>P</em><sub>pol</sub> / <em>k</em><sub>pol</sub>) &amp; Two-Voltage Recombination (<em>P</em><sub>ion</sub> / <em>k<sub>s</sub></em>, Pulsed Unscanned Beams)</h3>
  <div class="dos-grid">
    <label class="dos-field">
      <span>Polarity Input Mode (Sign-Trap Protection)</span>
      <select id="d-polmode">
        <option value="unsigned" selected>Unsigned Magnitudes |M+|, |M−| (Safe Default)</option>
        <option value="signed">Signed Electrometer M+, M− (Opposite Signs Required)</option>
      </select>
    </label>
    <label class="dos-field">
      <span>Normal Collecting Polarity (<em>M</em><sub>raw</sub> Denominator)</span>
      <select id="d-polref">
        <option value="pos" selected>Positive (+V) is Normal Calibration Polarity</option>
        <option value="neg">Negative (−V) is Normal Calibration Polarity</option>
      </select>
    </label>
    <label class="dos-field">
      <span>Reading at Positive Bias (<span id="d-mpos-lbl">|M+|</span>) [nC]</span>
      <input id="d-mpos" type="number" step="0.001" value="20.120">
    </label>
    <label class="dos-field">
      <span>Reading at Negative Bias (<span id="d-mneg-lbl">|M−|</span>) [nC]</span>
      <input id="d-mneg" type="number" step="0.001" value="20.080">
    </label>
  </div>

  <div class="dos-grid" style="margin-top:0.65rem;">
    <label class="dos-field">
      <span>High Operating Voltage |<em>V<sub>H</sub></em>| (V)</span>
      <input id="d-vh" type="number" step="10" value="300">
    </label>
    <label class="dos-field">
      <span>Low Voltage |<em>V<sub>L</sub></em>| (V) (<em>V<sub>H</sub>/V<sub>L</sub></em> = 2 or 3 for TRS-398 <em>k<sub>s</sub></em>)</span>
      <input id="d-vl" type="number" step="10" value="150">
    </label>
    <label class="dos-field">
      <span>Reading at High Voltage <em>M<sup>H</sup></em> [nC]</span>
      <input id="d-mh" type="number" step="0.001" value="20.120">
    </label>
    <label class="dos-field">
      <span>Reading at Low Voltage <em>M<sup>L</sup></em> [nC]</span>
      <input id="d-ml" type="number" step="0.001" value="20.010">
    </label>
  </div>

  <h3 class="dos-subhead">C. Beam Quality (<em>k<sub>Q</sub></em> / <em>k<sub>Q,Q0</sub></em>), Calibration Coefficient &amp; Geometry</h3>
  <div class="dos-grid">
    <label class="dos-field">
      <span>Farmer Chamber (TG-51 Addendum Table I)</span>
      <select id="d-ch">
        <option value="PTW30013" selected>PTW 30013 (0.6 cm³ Waterproof Farmer)</option>
        <option value="FC65G">IBA FC65-G (0.65 cm³ Graphite Farmer)</option>
        <option value="A12">Exradin A12 (0.64 cm³ Waterproof Farmer)</option>
        <option value="CUSTOM">Other Chamber (Custom TG-51 k_Q Override)</option>
      </select>
    </label>
    <label class="dos-field">
      <span>Beam Type (FFF Guardrail Active)</span>
      <select id="d-beamtype">
        <option value="flattened" selected>Flattened Photon Beam</option>
        <option value="fff">Flattening-Filter-Free (FFF) Photon Beam</option>
      </select>
    </label>
    <label class="dos-field">
      <span>TG-51 Beam Quality %<em>dd</em>(10)<sub><em>x</em></sub> (Valid: 63.0–86.0)</span>
      <input id="d-dd10x" type="number" step="0.1" value="66.5">
    </label>
    <label class="dos-field">
      <span>Custom TG-51 <em>k<sub>Q</sub></em> (only if Other Chamber)</span>
      <input id="d-kq-custom" type="number" step="0.0001" value="0.9915" disabled>
    </label>
  </div>

  <div class="dos-grid" style="margin-top:0.65rem;">
    <label class="dos-field">
      <span>TRS-398 Rev. 1 <em>k</em><sub><em>Q,Q</em>0</sub> (indexed by TPR<sub>20,10</sub> from IAEA Table)</span>
      <input id="d-kq-trs" type="number" step="0.0001" value="0.9912">
    </label>
    <label class="dos-field">
      <span>Calibration Coefficient <em>N</em><sub><em>D,w</em></sub><sup>⁶⁰Co</sup></span>
      <input id="d-ndw" type="number" step="any" value="5.350">
    </label>
    <label class="dos-field">
      <span><em>N</em><sub><em>D,w</em></sub> Unit</span>
      <select id="d-ndw-unit">
        <option value="cGy_nC" selected>cGy/nC (typical Farmer ~4.5–5.8)</option>
        <option value="Gy_C">Gy/C (ADCL/SSDL SI: ~4.5–5.8 × 10⁷)</option>
      </select>
    </label>
    <label class="dos-field">
      <span>Delivered Monitor Units (MU)</span>
      <input id="d-mu" type="number" step="1" value="100">
    </label>
  </div>

  <div class="dos-grid" style="margin-top:0.65rem;">
    <label class="dos-field">
      <span>Electrometer Factor <em>P</em><sub>elec</sub> / <em>k</em><sub>elec</sub> (1.000 if system-cal.)</span>
      <input id="d-pelec" type="number" step="0.0001" value="1.0000">
    </label>
    <label class="dos-field">
      <span>Leakage Factor <em>P</em><sub>leak</sub> (McEwen 2014 Eq. 2; ref &lt;0.1%)</span>
      <input id="d-pleak" type="number" step="0.0001" value="1.0000">
    </label>
    <label class="dos-field">
      <span>Radial Profile / Volume Factor <em>P</em><sub>rp</sub> / <em>k</em><sub>vol</sub></span>
      <input id="d-prp" type="number" step="0.0001" value="1.0000">
    </label>
    <label class="dos-field">
      <span>Depth of Dose Max <em>d</em><sub>max</sub> (cm, for ISL)</span>
      <input id="d-dmax" type="number" step="0.1" value="1.5">
    </label>
  </div>

  <div class="dos-grid" style="margin-top:0.65rem;">
    <label class="dos-field">
      <span>Measurement Setup (<em>d</em><sub>ref</sub> = 10 cm, center of chamber)</span>
      <select id="d-meas-geom">
        <option value="SSD" selected>SSD = 100 cm (open-beam %dd(10))</option>
        <option value="SAD">SAD = 100 cm (open-beam TMR(10))</option>
      </select>
    </label>
    <label class="dos-field">
      <span>Target Calibration Reference at <em>d</em><sub>max</sub></span>
      <select id="d-cal-geom">
        <option value="SSD" selected>SSD = 100 cm at d_max</option>
        <option value="SAD">SAD = 100 cm at d_max (applies ISL if measured SSD)</option>
      </select>
    </label>
    <label class="dos-field">
      <span>Open-Beam %<em>dd</em>(10) [%] (NO lead foil — NOT %<em>dd</em>(10)<sub><em>x</em></sub>!)</span>
      <input id="d-dd10-open" type="number" step="0.1" value="66.5">
    </label>
    <label class="dos-field">
      <span>Open-Beam TMR(10) [ratio 0.1–1.0] (if SAD measured)</span>
      <input id="d-tmr10" type="number" step="0.001" value="0.785">
    </label>
  </div>

  <div id="d-errors" class="dos-alert dos-alert-error" role="alert" hidden></div>
  <div id="d-warns" class="dos-alert dos-alert-warn" role="status" hidden></div>

  <div class="dos-compare-grid" aria-live="polite">
    <section class="dos-proto-card">
      <h4>AAPM TG-51 (1999 + 2014 Addendum)</h4>
      <div class="dos-row"><span><em>P</em><sub>TP</sub> (22.0 °C / 101.33 kPa)</span><strong id="out-tg-ptp">1.01877</strong></div>
      <div class="dos-row"><span><em>P</em><sub>pol</sub></span><strong id="out-tg-ppol">0.99901</strong></div>
      <div class="dos-row"><span><em>P</em><sub>ion</sub> (Linear Two-Voltage)</span><strong id="out-tg-pion">1.00553</strong></div>
      <div class="dos-row"><span><em>k<sub>Q</sub></em> (Table I Polynomial)</span><strong id="out-tg-kq">0.99158</strong></div>
      <div class="dos-row"><span>Corrected Reading <em>M</em> [nC]</span><strong id="out-tg-m">20.5905</strong></div>
      <div class="dos-row dos-row-hl"><span><em>D<sub>w</sub><sup>Q</sup></em>(10 cm) [cGy/MU]</span><strong id="out-tg-dw10">1.0923</strong></div>
      <div class="dos-row dos-row-hl"><span>Output at <em>d</em><sub>max</sub> [cGy/MU]</span><strong id="out-tg-dmax">1.6426</strong></div>
    </section>

    <section class="dos-proto-card">
      <h4>IAEA TRS-398 (Rev. 1, 2024)</h4>
      <div class="dos-row"><span><em>k</em><sub><em>T,P</em></sub> (20.0 °C / 101.325 kPa)</span><strong id="out-tr-ktp">1.02567</strong></div>
      <div class="dos-row"><span><em>k</em><sub>pol</sub></span><strong id="out-tr-kpol">0.99901</strong></div>
      <div class="dos-row"><span><em>k<sub>s</sub></em> (Weinhous–Meli Quadratic)</span><strong id="out-tr-ks">1.00536</strong></div>
      <div class="dos-row"><span><em>k</em><sub><em>Q,Q</em>0</sub> (User TPR<sub>20,10</sub>)</span><strong id="out-tr-kq">0.99120</strong></div>
      <div class="dos-row"><span>Corrected Reading <em>M<sub>Q</sub></em> [nC]</span><strong id="out-tr-m">20.7264</strong></div>
      <div class="dos-row dos-row-hl"><span><em>D<sub>w,Q</sub></em>(10 cm) [cGy/MU]</span><strong id="out-tr-dw10">1.0991</strong></div>
      <div class="dos-row dos-row-hl"><span>Output at <em>d</em><sub>max</sub> [cGy/MU]</span><strong id="out-tr-dmax">1.6528</strong></div>
    </section>
  </div>

  <div class="dos-delta-strip" aria-live="polite">
    <span><strong><em>k</em><sub><em>T,P</em></sub> / <em>P</em><sub>TP</sub> Ratio:</strong> <span id="out-delta-tp">+0.677%</span></span>
    <span><strong><em>k<sub>s</sub></em> vs. <em>P</em><sub>ion</sub> Delta:</strong> <span id="out-delta-ion">-0.017%</span></span>
    <span><strong>Geometry ISL Applied:</strong> <span id="out-delta-isl">1.00000 (Matched Setup)</span></span>
  </div>

  <div class="dos-svg-box">
    <svg id="dos-svg" viewBox="0 0 640 250" width="640" height="250" role="img" aria-label="Comparison of AAPM TG-51 linear P_ion vs IAEA TRS-398 quadratic k_s across M1/M2 voltage ratios">
      <title>Ion Recombination Sensitivity: TG-51 Linear P_ion vs. TRS-398 Quadratic k_s</title>
      <desc>Plot comparing TG-51 two-voltage P_ion and TRS-398 Weinhous-Meli quadratic k_s across M_H/M_L from 1.000 to 1.050, highlighting the 1.05 QA limit.</desc>
      <rect x="0" y="0" width="640" height="250" class="svg-bg"></rect>
      <line x1="65" y1="205" x2="605" y2="205" class="svg-axis"></line>
      <line x1="65" y1="25" x2="65" y2="205" class="svg-axis"></line>
      <line x1="65" y1="55" x2="605" y2="55" class="svg-limit"></line>
      <text x="600" y="49" text-anchor="end" class="svg-lbl-warn">1.050 QA Action Ceiling (TG-51 / TRS-398)</text>
      <path id="dos-svg-tg" d="M 65 205 L 605 47" fill="none" class="svg-curve-tg"></path>
      <path id="dos-svg-tr" d="M 65 205 Q 335 129, 605 43.5" fill="none" class="svg-curve-tr"></path>
      <circle id="dos-svg-pt" cx="124" cy="188" r="5.5" class="svg-dot"></circle>
      <text id="dos-svg-pt-lbl" x="134" y="184" class="svg-lbl-accent">M_H/M_L = 1.0055 → P_ion = 1.0055</text>
      <text x="58" y="209" text-anchor="end" class="svg-lbl">1.00</text>
      <text x="58" y="130" text-anchor="end" class="svg-lbl">1.025</text>
      <text x="58" y="59" text-anchor="end" class="svg-lbl">1.05</text>
      <text x="65" y="224" text-anchor="middle" class="svg-lbl">1.000</text>
      <text x="200" y="224" text-anchor="middle" class="svg-lbl">1.0125</text>
      <text x="335" y="224" text-anchor="middle" class="svg-lbl">1.0250</text>
      <text x="470" y="224" text-anchor="middle" class="svg-lbl">1.0375</text>
      <text x="605" y="224" text-anchor="end" class="svg-lbl">1.0500 (M_H/M_L)</text>
      <text x="78" y="38" class="svg-lbl-tg">■ Solid Teal: TG-51 Linear P_ion</text>
      <text x="285" y="38" class="svg-lbl-tr">╍ Dashed Indigo: TRS-398 Quadratic k_s</text>
    </svg>
  </div>

  <div class="dos-actions">
    <button type="button" id="dos-copy-btn" class="dos-chip">Copy Educational Summary</button>
    <button type="button" id="dos-print-btn" class="dos-chip">Print Worksheet</button>
    <span id="dos-copy-status" class="dos-copy-msg" aria-live="polite"></span>
  </div>
</div>

---

<h2 id="protocol-deltas">2. Quantitative Formula &amp; Reference-Constant Deltas: TG-51 vs. TRS-398 Rev. 1</h2>

<div class="dos-table-wrap">
  <table class="dos-table">
    <thead>
      <tr>
        <th scope="col">Quantity</th>
        <th scope="col">AAPM TG-51 (1999 + 2014 Addendum)</th>
        <th scope="col">IAEA TRS-398 (Rev. 1, 2024)</th>
        <th scope="col">Quantitative Impact &amp; Clinical Pitfall</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td data-label="Quantity"><strong>Reference Environment (<em>T</em><sub>0</sub>, <em>P</em><sub>0</sub>)</strong></td>
        <td data-label="AAPM TG-51"><code>22.0 °C</code>, <code>101.33 kPa</code> (<code>760 mmHg</code>)<br><em>P</em><sub>TP</sub> = [(273.15+<em>T</em>)/295.15]·(101.33/<em>P</em>)</td>
        <td data-label="IAEA TRS-398 Rev. 1"><code>20.0 °C</code>, <code>101.325 kPa</code> (<code>760 mmHg</code>)<br><em>k</em><sub><em>T,P</em></sub> = [(273.15+<em>T</em>)/293.15]·(101.325/<em>P</em>)</td>
        <td data-label="Quantitative Impact"><strong>+0.677% systematic offset</strong> (<em>k<sub>T,P</sub></em> / <em>P</em><sub>TP</sub> = [295.15/293.15] × [101.325/101.33]; +0.682% from the 2 °C shift alone, −0.005% from pressure). Note: TRS-398 (2000) used 273.2 as the Celsius-to-Kelvin offset and <em>P</em><sub>0</sub> = 101.3 kPa.</td>
      </tr>
      <tr>
        <td data-label="Quantity"><strong>Beam Quality Specifier</strong></td>
        <td data-label="AAPM TG-51"><code>%dd(10)_x</code> (photon component at SSD = 100 cm, 10×10 cm²; 1 mm Pb foil for FFF ≥ 10 MV)</td>
        <td data-label="IAEA TRS-398 Rev. 1"><code>TPR_20,10</code> (ratio at 20 cm vs. 10 cm, SAD = 100 cm, 10×10 cm²)</td>
        <td data-label="Quantitative Impact">Never apply flattened-beam empirical <code>%dd(10)_x ↔ TPR_20,10</code> conversions to <strong>FFF beams</strong> (softer FFF spectrum biases <em>k<sub>Q</sub></em> by ~0.3–0.5%).</td>
      </tr>
      <tr>
        <td data-label="Quantity"><strong>Pulsed Recombination</strong></td>
        <td data-label="AAPM TG-51">Linear two-voltage: <em>P</em><sub>ion</sub> = (1 − <em>V<sub>H</sub>/V<sub>L</sub></em>) / (<em>M<sup>H</sup>/M<sup>L</sup></em> − <em>V<sub>H</sub>/V<sub>L</sub></em>)</td>
        <td data-label="IAEA TRS-398 Rev. 1">Weinhous–Meli quadratic: <em>k<sub>s</sub></em> = <em>a</em><sub>0</sub> + <em>a</em><sub>1</sub>(<em>M</em><sub>1</sub>/<em>M</em><sub>2</sub>) + <em>a</em><sub>2</sub>(<em>M</em><sub>1</sub>/<em>M</em><sub>2</sub>)²<br>(<em>V</em><sub>1</sub>/<em>V</em><sub>2</sub>=2: 2.337, −3.636, 2.299; =3: 1.198, −0.875, 0.677)</td>
        <td data-label="Quantitative Impact">Agrees within ~0.02% at <em>M</em><sub>1</sub>/<em>M</em><sub>2</sub>=1.01, diverges up to +0.12% near 1.05. Pulsed (unscanned) beams only; flag both if &gt; 1.05.</td>
      </tr>
      <tr>
        <td data-label="Quantity"><strong>Full Corrected Reading</strong></td>
        <td data-label="AAPM TG-51"><em>M</em> = <em>M</em><sub>raw</sub>·<em>P</em><sub>TP</sub>·<em>P</em><sub>ion</sub>·<em>P</em><sub>pol</sub>·<em>P</em><sub>elec</sub>·<em>P</em><sub>leak</sub>·<em>P</em><sub>rp</sub> (McEwen 2014 Eq. 2)</td>
        <td data-label="IAEA TRS-398 Rev. 1"><em>M<sub>Q</sub></em> = <em>M</em><sub>1</sub>·<em>k</em><sub><em>T,P</em></sub>·<em>k<sub>s</sub></em>·<em>k</em><sub>pol</sub>·<em>k</em><sub>elec</sub>·<em>k</em><sub>vol</sub> *(leakage checked &lt; 0.1%, applied uniformly if entered)*</td>
        <td data-label="Quantitative Impact">TRS-398 Rev. 1 incorporates <strong>ICRU Report 90</strong> key data (shifting consensus Farmer <em>k<sub>Q,Q0</sub></em> by ~0.3–0.8% vs. TRS-398 [2000]) and adds <em>k</em><sub>vol</sub> for FFF.</td>
      </tr>
      <tr>
        <td data-label="Quantity"><strong>Chamber Placement (EPOM)</strong></td>
        <td data-label="AAPM TG-51">Geometric center at <em>d</em> = 10.0 cm for <em>D<sub>w</sub><sup>Q</sup></em>; <code>0.6 r_cav</code> shift ONLY for <code>%dd(10)</code> scan</td>
        <td data-label="IAEA TRS-398 Rev. 1">Geometric center at <em>z</em><sub>ref</sub> = 10.0 cm (<em>k<sub>Q</sub></em> incorporates wall &amp; gradient perturbation)</td>
        <td data-label="Quantitative Impact">Applying an unintended 0.6 <em>r</em><sub>cav</sub> shift during absolute <em>D<sub>w</sub><sup>Q</sup></em>(10 cm) measurement biases 6 MV output by ~0.7–0.9%.</td>
      </tr>
    </tbody>
  </table>
</div>

---

<h2 id="kq-table">3. AAPM TG-51 (2014 Addendum) Table I <em>k<sub>Q</sub></em> Polynomial Reference (3 Representative Farmer Chambers)</h2>

<p class="dos-lead">From McEwen et al. (<em>Med. Phys.</em> 2014;41(4):041501, DOI <a href="https://doi.org/10.1118/1.4866223" target="_blank" rel="noopener"><code>10.1118/1.4866223</code></a>, © AAPM — strictly limited to 3 representative reference-class Farmer chambers; consult the official AAPM publication for complete chamber tables): <code>k_Q = A + B·10⁻³·%dd(10)_x + C·10⁻⁵·(%dd(10)_x)²</code>, valid strictly for <strong><code>63.0 ≤ %dd(10)_x ≤ 86.0</code></strong>.</p>

<div class="dos-table-wrap">
  <table class="dos-table">
    <thead>
      <tr>
        <th scope="col">Farmer Chamber</th>
        <th scope="col"><em>A</em></th>
        <th scope="col"><em>B</em> (×10⁻³)</th>
        <th scope="col"><em>C</em> (×10⁻⁵)</th>
        <th scope="col"><em>k<sub>Q</sub></em> at 67% (~6 MV)</th>
        <th scope="col"><em>k<sub>Q</sub></em> at 75% (~10–15 MV)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td data-label="Farmer Chamber"><strong>PTW 30013</strong> (0.6 cm³)</td>
        <td data-label="A"><code>0.9652</code></td>
        <td data-label="B"><code>2.141</code></td>
        <td data-label="C"><code>−2.623</code></td>
        <td data-label="k_Q at 67%"><strong>0.99090</strong></td>
        <td data-label="k_Q at 75%"><strong>0.97823</strong></td>
      </tr>
      <tr>
        <td data-label="Farmer Chamber"><strong>IBA FC65-G</strong> (0.65 cm³)</td>
        <td data-label="A"><code>0.9708</code></td>
        <td data-label="B"><code>1.972</code></td>
        <td data-label="C"><code>−2.480</code></td>
        <td data-label="k_Q at 67%"><strong>0.99160</strong></td>
        <td data-label="k_Q at 75%"><strong>0.97920</strong></td>
      </tr>
      <tr>
        <td data-label="Farmer Chamber"><strong>Exradin A12</strong> (0.64 cm³)</td>
        <td data-label="A"><code>1.0146</code></td>
        <td data-label="B"><code>0.777</code></td>
        <td data-label="C"><code>−1.666</code></td>
        <td data-label="k_Q at 67%"><strong>0.99187</strong></td>
        <td data-label="k_Q at 75%"><strong>0.97916</strong></td>
      </tr>
    </tbody>
  </table>
</div>

---

<h2 id="fff-guardrails">4. Flattening-Filter-Free (FFF) &amp; High-Energy (≥ 10 MV) Reference Dosimetry Guardrails</h2>

- **Lead-Foil Threshold Is ≥ 10 MV (Flattened vs. FFF Distinction):** Under original TG-51 (1999), a 1 mm lead foil removes electron contamination for beams **≥ 10 MV** using Eq. (13) at `50 ± 5 cm` above water (`%dd(10)_Pb ≥ 73%`) or Eq. (14) at `30 ± 1 cm` (`%dd(10)_Pb ≥ 71%`). The **2014 Addendum (McEwen et al.)** removed the mandatory lead foil for standard **flattened beams**, while **recommending/retaining the 1 mm lead foil for FFF beams ≥ 10 MV** (e.g., 10 MV FFF).
- **FFF Volume Averaging (<em>P</em><sub>rp</sub> / <em>k</em><sub>vol</sub>):** Across a ~2.3 cm active Farmer chamber length, unflattened peaked FFF profiles drop off laterally, typically requiring <em>P</em><sub>rp</sub> ≈ `1.002–1.008` depending on energy (6X-FFF vs. 10X-FFF) and chamber length—always measure the radial profile across the chamber cavity rather than guessing `1.000`.
- **FFF Recombination Requires a ≥ 3-Point Jaffé Plot:** In high-dose-per-pulse FFF beams (e.g., 1400–2400 MU/min), a 2-point two-voltage check cannot detect charge multiplication or departure from linearity—McEwen (2014) and TRS-398 Rev. 1 require plotting `1/M` vs. `1/V` across at least 3 voltages to confirm linearity before trusting <em>P</em><sub>ion</sub> or <em>k<sub>s</sub></em>.
- **Cross-Geometry SSD ↔ SAD Output Conversion:** Never confuse `%dd(10)_x` (beam quality specifier) with open-beam `%dd(10)` (clinical output conversion). When measuring in TG-51 `SSD = 100 cm` at 10 cm depth and calibrating to `SAD = 100 cm` at `d_max`, the Inverse Square Law factor `((100 + d_max) / 100)²` adds **`+3.02%`** at 6 MV (`d_max = 1.5 cm`), **`+5.06%`** at 10 MV (`d_max = 2.5 cm`), and **`+6.50%`** at 18 MV (`d_max = 3.2 cm`), alongside any field-size scatter ratio if 10×10 is defined at surface vs. isocenter.

---

<h2 id="dosimetry-faqs">5. Frequently Asked Questions (TG-51 Addendum, IAEA TRS-398 Rev. 1 &amp; FFF Calibration)</h2>

<div class="dos-faq-list">
  <div class="dos-faq-item">
    <h3>Why do AAPM TG-51 and IAEA TRS-398 differ by ~0.68% in environmental temperature-pressure correction?</h3>
    <p>North American ADCL calibration certificates specify reference air density at 22.0 °C and 101.33 kPa (295.15 K), whereas IAEA TRS-398 SSDL certificates use 20.0 °C and 101.325 kPa (293.15 K). The ratio (295.15 / 293.15) × (101.325 / 101.33) equals 1.00677 (+0.68%). Mixing a 20 °C certificate with TG-51's 22 °C formula creates a systematic 0.68% calibration error on every treated patient.</p>
  </div>

  <div class="dos-faq-item">
    <h3>Why can entering positive magnitudes into TG-51's polarity formula cause a catastrophic error?</h3>
    <p>TG-51 Eq. (9) writes P_pol = |(M_raw^+ - M_raw^-) / (2 M_raw)| assuming opposite-signed electrometer readings so the difference adds their magnitudes. Entering two positive numbers (such as +20.12 and +20.08) subtracts them instead, yielding 0.001 instead of 0.999. This calculator defaults to safe Unsigned Magnitudes (|M+| + |M−|)/(2|M_ref|) and blocks same-sign entries in Signed mode.</p>
  </div>

  <div class="dos-faq-item">
    <h3>When do TG-51 linear P_ion and IAEA TRS-398 quadratic k_s diverge?</h3>
    <p>For pulsed (unscanned) photon beams with small recombination (M1/M2 ≤ 1.01), TG-51's linear two-voltage formula and TRS-398's Weinhous–Meli quadratic fit agree within ~0.02%. Near the 1.05 clinical ceiling (e.g., high-dose-per-pulse FFF beams at V1/V2 = 2), they differ by ~0.12%, and both protocols require verifying linearity via a ≥3-point Jaffé plot when P_ion or k_s approaches 1.05.</p>
  </div>

  <div class="dos-faq-item">
    <h3>Can I use %dd(10)_x directly to convert D_w^Q(10 cm) back to cGy/MU at d_max?</h3>
    <p>No. %dd(10)_x is the photon-only beam quality specifier (with electron contamination removed) used strictly to look up k_Q. Converting absorbed dose at 10 cm depth back to clinical output at d_max must use the open-beam clinical %dd(10) (without lead foil) or TMR(10), plus the inverse-square factor if converting between SSD = 100 cm and SAD = 100 cm reference geometry.</p>
  </div>
</div>

---

<h2 id="primary-sources">6. Primary AAPM / IAEA References, Peer-Reviewed Studies &amp; Companion 3D Labs</h2>

- **AAPM TG-51 (1999):** Almond PR et al., *Med. Phys.* 1999;26(9):1847–1870 ([`10.1118/1.598691`](https://doi.org/10.1118/1.598691))
- **AAPM TG-51 Addendum (2014):** McEwen M et al., *Med. Phys.* 2014;41(4):041501 ([`10.1118/1.4866223`](https://doi.org/10.1118/1.4866223))
- **Two-Voltage Recombination Quadratic:** Weinhous MS &amp; Meli JA, *Med. Phys.* 1984;11(6):846–849 ([`10.1118/1.595574`](https://doi.org/10.1118/1.595574))
- **IAEA TRS-398 Rev. 1 (2024) &amp; Consensus *k<sub>Q</sub>*:** IAEA Technical Reports Series No. 398 (Rev. 1), Vienna, 2024 ([`10.61092/iaea.ve7q-y94k`](https://doi.org/10.61092/iaea.ve7q-y94k)) · Andreo P et al., *Phys. Med. Biol.* 2020;65(9):095011 ([`10.1088/1361-6560/ab807b`](https://doi.org/10.1088/1361-6560/ab807b))
- **Companion Guides &amp; 3D Labs by Dr. Duong:** [Farmer Ionization Chamber Guide](/research/aapm-tg51-iaea-trs398-farmer-chamber-dosimetry/) · [3D Farmer Chamber Lab](/ion-chamber/) · [AAPM TG-142 vs. MPPG 8.b LINAC QA Explorer](/research/aapm-tg142-tg198-mppg8b-linac-qa-tolerances/) · [Brachytherapy &amp; RPT Decay Calculator](/research/brachytherapy-radiotheranostics-decay-calculator/) · [BED, EQD2 &amp; Gap Compensation Calculator](/research/bed-eqd2-gap-compensation-radiobiology-calculator/) · [Halcyon Commissioning Beam Matching (*Nucl. Sci. Eng.* 2025)](/publication/2024-halcyon-beam-matching)

<div class="dos-cite-box">
  <div class="dos-cite-header">
    <strong>Cite This Dosimetry Workbench (APA &amp; BibTeX)</strong>
    <div class="dos-cite-btns">
      <button type="button" class="dos-chip" id="dos-copy-apa">Copy APA</button>
      <button type="button" class="dos-chip" id="dos-copy-bib">Copy BibTeX</button>
    </div>
  </div>
  <p class="dos-cite-apa" id="dos-apa-txt">Duong, T.-T. (2026). <em>AAPM TG-51 vs. IAEA TRS-398 Photon Reference Dosimetry Workbench</em> [Interactive web software]. ThanhTaiDuong.com. https://thanhtaiduong.com/research/aapm-tg51-iaea-trs398-dosimetry-workbench/</p>
  <pre class="dos-cite-bib" id="dos-bib-txt">@misc{duong2026tg51trs398workbench,
  author = {Duong, Thanh-Tai},
  title  = {AAPM TG-51 vs. IAEA TRS-398 Photon Reference Dosimetry Workbench},
  year   = {2026},
  url    = {https://thanhtaiduong.com/research/aapm-tg51-iaea-trs398-dosimetry-workbench/},
  note   = {Educational medical physics web application}
}</pre>
</div>

<div class="dos-governance-footer">
  <strong>Personal-Capacity Independence, Trademark &amp; Privacy Statement (v1.0 · Reviewed Dec 2026):</strong> Published strictly in a personal academic capacity by <a href="/cv/">Thanh-Tai Duong, Ph.D.</a> (Iowa-Licensed Therapeutic Medical Physicist; Authorized Medical Physicist — Brachytherapy). Educational formulas were cross-checked against published benchmarks; this tool is <strong>not</strong> clinically validated, cleared, or certified. Independent of and not endorsed by AAPM, IAEA, NIST, BIPM, any ADCL/SSDL, Iowa HHS, Jaeger Corporation, Spencer Hospital (Abben Cancer Center), June E. Nylen Cancer Center, Western University, Nguyen Tat Thanh University, PTW, IBA Dosimetry, Standard Imaging, Elekta AB, or Varian / Siemens Healthineers. Commercial chamber names (<code>PTW 30013</code>, <code>IBA FC65-G</code>, <code>Exradin A12</code>) are trademarks of their respective owners cited strictly for published literature identification. <strong>Zero-PHI Guarantee:</strong> 100% client-side execution with zero server uploads, zero cookies, and zero local/URL storage.
</div>

<div class="dos-print-watermark">EDUCATIONAL SIMULATION ONLY — NOT FDA-CLEARED — NOT FOR CLINICAL CALIBRATION OR PATIENT CARE — thanhtaiduong.com</div>

<style>
.dos-breadcrumb{font-size:0.82rem;color:var(--acad-muted,#475569);margin-bottom:0.65rem;}
.dos-breadcrumb a{color:var(--acad-navy,#1b365d);text-decoration:none;}
.dos-breadcrumb a:hover{text-decoration:underline;}
.dos-disclaimer-top{border-left:4px solid #b45309;background:var(--acad-surface-subtle,#fffbeb);border-top:1px solid var(--acad-border,#d7e0ea);border-right:1px solid var(--acad-border,#d7e0ea);border-bottom:1px solid var(--acad-border,#d7e0ea);padding:0.85rem 1rem;border-radius:6px;margin:0.75rem 0 0.85rem;font-size:0.87rem;line-height:1.55;color:var(--acad-text,#1e293b);}
.dos-privacy-pill{display:inline-block;font-size:0.78rem;font-weight:600;padding:0.3rem 0.75rem;border-radius:999px;background:var(--acad-navy-soft,#eff6ff);color:var(--acad-navy,#1b365d);border:1px solid var(--acad-border,#cbd5e1);margin-bottom:0.9rem;}
.dos-lead{font-size:0.92rem;color:var(--acad-muted,#475569);margin-bottom:0.8rem;}
.dos-presets{display:flex;flex-wrap:wrap;align-items:center;gap:0.42rem;margin:0.65rem 0 0.9rem;}
.dos-preset-lbl{font-size:0.8rem;font-weight:700;color:var(--acad-muted,#475569);margin-right:0.2rem;}
.dos-chip{min-height:38px;padding:0.32rem 0.72rem;border:1px solid var(--acad-border-strong,#94a3b8);border-radius:999px;background:var(--acad-surface,#ffffff);color:var(--acad-text,#1e293b);font-size:0.81rem;font-weight:600;cursor:pointer;}
.dos-chip:hover{border-color:var(--acad-accent,#0f766e);color:var(--acad-accent,#0f766e);}
.dos-card{border:1px solid var(--acad-border,#cbd5e1);border-radius:10px;padding:1rem;background:var(--acad-surface-subtle,#f8fafc);margin:0.75rem 0 1.4rem;}
.dos-subhead{font-size:0.95rem;margin:0.95rem 0 0.55rem;color:var(--acad-heading,#1b365d);border-bottom:1px solid var(--acad-border,#cbd5e1);padding-bottom:0.28rem;}
.dos-subhead:first-child{margin-top:0;}
.dos-inline-hazard{font-size:0.83rem;line-height:1.5;padding:0.65rem 0.85rem;margin:0.55rem 0 0.75rem;border-left:4px solid #dc2626;background:var(--acad-surface,#ffffff);border-radius:5px;color:var(--acad-text,#1e293b);}
.dos-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,215px),1fr));gap:0.68rem;}
.dos-field{display:flex;flex-direction:column;gap:0.24rem;font-size:0.79rem;font-weight:600;color:var(--acad-heading,#1e293b);min-width:0;}
.dos-field input,.dos-field select{width:100%;box-sizing:border-box;min-height:44px;padding:0.44rem 0.62rem;border:1px solid var(--acad-border-strong,#94a3b8);border-radius:7px;font-size:0.94rem;background:var(--acad-surface,#ffffff);color:var(--acad-text,#0f172a);}
.dos-field input:disabled{opacity:0.55;cursor:not-allowed;}
.dos-alert{padding:0.7rem 0.9rem;border-radius:7px;font-size:0.84rem;font-weight:600;margin:0.75rem 0;line-height:1.5;white-space:pre-line;}
.dos-alert-error{background:#fef2f2;border:1px solid #fca5a5;color:#991b1b;}
.dos-alert-warn{background:#fffbeb;border:1px solid #fcd34d;color:#92400e;}
html[data-theme="dark"] .dos-alert-error{background:#450a0a;border-color:#dc2626;color:#fecaca;}
html[data-theme="dark"] .dos-alert-warn{background:#451a03;border-color:#d97706;color:#fde68a;}
.dos-compare-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:0.85rem;margin:0.9rem 0 0.7rem;}
.dos-proto-card{border:1px solid var(--acad-border,#cbd5e1);border-radius:9px;padding:0.85rem 0.95rem;background:var(--acad-surface,#ffffff);}
.dos-proto-card h4{margin:0 0 0.6rem;font-size:0.95rem;color:var(--acad-heading,#1b365d);border-bottom:2px solid var(--acad-navy,#1b365d);padding-bottom:0.3rem;}
.dos-row{display:flex;justify-content:space-between;align-items:baseline;gap:0.5rem;padding:0.34rem 0;border-bottom:1px solid var(--acad-border,#e2e8f0);font-size:0.85rem;color:var(--acad-text,#1e293b);}
.dos-row strong{color:var(--acad-heading,#0f172a);font-variant-numeric:tabular-nums;}
.dos-row-hl{background:var(--acad-navy-soft,#eff6ff);margin:0.25rem -0.45rem 0;padding:0.42rem 0.45rem;border-radius:5px;border-bottom:none;font-size:0.9rem;}
.dos-delta-strip{display:flex;flex-wrap:wrap;gap:0.65rem 1.25rem;padding:0.65rem 0.85rem;border-radius:8px;border:1px solid var(--acad-border,#cbd5e1);background:var(--acad-surface,#ffffff);font-size:0.84rem;color:var(--acad-text,#1e293b);margin-bottom:0.8rem;}
.dos-svg-box{margin:0.65rem 0;border:1px solid var(--acad-border,#cbd5e1);border-radius:8px;padding:0.4rem;background:var(--acad-surface,#ffffff);}
#dos-svg{width:100%;height:auto;display:block;}
.svg-bg{fill:var(--acad-surface,#ffffff);}
.svg-axis{stroke:var(--acad-border-strong,#64748b);stroke-width:1.4;}
.svg-limit{stroke:#dc2626;stroke-width:1.3;stroke-dasharray:5 4;}
.svg-curve-tg{stroke:#0f766e;stroke-width:2.5;}
.svg-curve-tr{stroke:#4338ca;stroke-width:2.3;stroke-dasharray:6 4;}
.svg-dot{fill:#b45309;stroke:var(--acad-surface,#ffffff);stroke-width:2;}
.svg-lbl{fill:var(--acad-muted,#475569);font-size:11px;font-family:Inter,sans-serif;}
.svg-lbl-warn{fill:#b91c1c;font-size:11px;font-weight:700;font-family:Inter,sans-serif;}
html[data-theme="dark"] .svg-lbl-warn{fill:#fca5a5;}
.svg-lbl-accent{fill:var(--acad-heading,#1b365d);font-size:11.5px;font-weight:700;font-family:Inter,sans-serif;}
.svg-lbl-tg{fill:#0f766e;font-size:11px;font-weight:700;font-family:Inter,sans-serif;}
.svg-lbl-tr{fill:#4338ca;font-size:11px;font-weight:700;font-family:Inter,sans-serif;}
html[data-theme="dark"] .svg-lbl-tg{fill:#5eead4;}
html[data-theme="dark"] .svg-lbl-tr{fill:#a5b4fc;}
.dos-actions{display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem;margin-top:0.55rem;}
.dos-copy-msg{font-size:0.82rem;color:var(--acad-accent,#0f766e);font-weight:600;}
.dos-table-wrap{width:100%;max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch;margin:0.75rem 0 1.2rem;}
.dos-table{width:100%;border-collapse:collapse;font-size:0.84rem;background:var(--acad-surface,#ffffff);color:var(--acad-text,#0f172a);border:1px solid var(--acad-border,#cbd5e1);}
.dos-table th{background:#1b365d;color:#ffffff;text-align:left;padding:0.55rem 0.65rem;font-weight:600;}
.dos-table td{padding:0.55rem 0.65rem;border-top:1px solid var(--acad-border,#e2e8f0);vertical-align:top;overflow-wrap:anywhere;}
.dos-table tbody tr:nth-child(even){background:var(--acad-surface-subtle,#f8fafc);}
.dos-faq-item{border-bottom:1px solid var(--acad-border,#e2e8f0);padding:0.65rem 0;}
.dos-faq-item h3{font-size:0.98rem;margin:0 0 0.35rem;color:var(--acad-heading,#1b365d);}
.dos-faq-item p{margin:0;font-size:0.89rem;line-height:1.6;}
.dos-governance-footer{font-size:0.82rem;line-height:1.55;color:var(--acad-muted,#475569);background:var(--acad-surface-subtle,#f8fafc);border:1px solid var(--acad-border,#cbd5e1);border-radius:8px;padding:0.85rem 1rem;margin:1rem 0 1.3rem;overflow-wrap:anywhere;}
.dos-print-watermark{display:none;}
@media (max-width: 720px){
  .dos-field input,.dos-field select{font-size:16px;}
  .dos-table{border:none;background:transparent;}
  .dos-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);}
  .dos-table tbody{display:block;}
  .dos-table tr{display:block;border:1px solid var(--acad-border,#cbd5e1);border-radius:9px;margin-bottom:0.75rem;background:var(--acad-surface,#ffffff) !important;padding:0.6rem 0.72rem;}
  .dos-table td{display:block;border:none;padding:0.28rem 0;width:100% !important;box-sizing:border-box;}
  .dos-table td::before{content:attr(data-label);display:block;font-size:0.71rem;font-weight:700;text-transform:uppercase;color:var(--acad-muted,#64748b);margin-bottom:0.12rem;}
}
.dos-cite-box{border:1px solid var(--acad-border,#cbd5e1);border-radius:8px;padding:0.85rem 1rem;background:var(--acad-surface-subtle,#f8fafc);margin:0.85rem 0 1.15rem;color:var(--acad-text,#0f172a);}
.dos-cite-header{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.45rem;}
.dos-cite-btns{display:flex;gap:0.4rem;}
.dos-cite-apa{font-size:0.84rem;line-height:1.5;margin:0 0 0.55rem;overflow-wrap:anywhere;}
.dos-cite-bib{font-size:0.76rem;line-height:1.45;padding:0.6rem 0.75rem;border-radius:6px;background:var(--acad-surface,#ffffff);border:1px solid var(--acad-border,#cbd5e1);color:var(--acad-text,#0f172a);overflow-x:auto;max-width:100%;box-sizing:border-box;margin:0;}
@media print{
  .masthead,.sidebar,.page__footer,.dos-presets,.dos-actions,.lab-jump-nav,.dos-cite-btns{display:none !important;}
  .page__content{width:100% !important;margin:0 !important;padding:0 !important;}
  .dos-cite-bib{white-space:pre-wrap;overflow-wrap:anywhere;overflow:visible;}
  .dos-print-watermark{display:block;border:2px solid #000;padding:0.5rem;font-weight:700;text-align:center;margin-top:1rem;font-size:0.85rem;}
}
</style>

<script>
(function(){
  var POLY = {
    PTW30013: { A: 0.9652, B: 2.141, C: -2.623 },
    FC65G:    { A: 0.9708, B: 1.972, C: -2.480 },
    A12:      { A: 1.0146, B: 0.777, C: -1.666 }
  };
  var WM = {
    2: { a0: 2.337, a1: -3.636, a2: 2.299 },
    3: { a0: 1.198, a1: -0.875, a2: 0.677 }
  };
  var OUT_IDS = [
    "out-tg-ptp","out-tg-ppol","out-tg-pion","out-tg-kq","out-tg-m","out-tg-dw10","out-tg-dmax",
    "out-tr-ktp","out-tr-kpol","out-tr-ks","out-tr-kq","out-tr-m","out-tr-dw10","out-tr-dmax",
    "out-delta-tp","out-delta-ion","out-delta-isl"
  ];

  function blankAll(){
    OUT_IDS.forEach(function(id){ document.getElementById(id).textContent = "—"; });
  }

  function update(){
    var errs = [];
    var warns = [];

    var T = parseFloat(document.getElementById("d-temp").value);
    var P = parseFloat(document.getElementById("d-press").value);
    var punit = document.getElementById("d-punit").value;
    var polmode = document.getElementById("d-polmode").value;
    var polref = document.getElementById("d-polref").value;
    var mpos = parseFloat(document.getElementById("d-mpos").value);
    var mneg = parseFloat(document.getElementById("d-mneg").value);
    var vh = Math.abs(parseFloat(document.getElementById("d-vh").value));
    var vl = Math.abs(parseFloat(document.getElementById("d-vl").value));
    var mh = parseFloat(document.getElementById("d-mh").value);
    var ml = parseFloat(document.getElementById("d-ml").value);
    var ch = document.getElementById("d-ch").value;
    var beamtype = document.getElementById("d-beamtype").value;
    var dd10x = parseFloat(document.getElementById("d-dd10x").value);
    var kqCustomEl = document.getElementById("d-kq-custom");
    kqCustomEl.disabled = (ch !== "CUSTOM");
    var kqCustom = parseFloat(kqCustomEl.value);
    var kqTrs = parseFloat(document.getElementById("d-kq-trs").value);
    var ndwIn = parseFloat(document.getElementById("d-ndw").value);
    var ndwUnit = document.getElementById("d-ndw-unit").value;
    var mu = parseFloat(document.getElementById("d-mu").value);
    var pelec = parseFloat(document.getElementById("d-pelec").value);
    var pleak = parseFloat(document.getElementById("d-pleak").value);
    var prp = parseFloat(document.getElementById("d-prp").value);
    var dmax = parseFloat(document.getElementById("d-dmax").value);
    var measGeom = document.getElementById("d-meas-geom").value;
    var calGeom = document.getElementById("d-cal-geom").value;
    var dd10Open = parseFloat(document.getElementById("d-dd10-open").value);
    var tmr10 = parseFloat(document.getElementById("d-tmr10").value);

    document.getElementById("d-mpos-lbl").textContent = (polmode === "unsigned") ? "|M+|" : "Signed M+";
    document.getElementById("d-mneg-lbl").textContent = (polmode === "unsigned") ? "|M−|" : "Signed M−";

    /* Fail-closed hard bounds (M2) */
    if(!isFinite(T) || T < -20 || T > 60){
      errs.push("Temperature T must be within [-20, 60] °C (do not enter Kelvin such as 295).");
    } else if(T < 15 || T > 30){
      warns.push("Temperature " + T.toFixed(1) + " °C is outside typical clinical range [15, 30] °C.");
    }

    if(punit === "kPa"){
      if(!isFinite(P) || P < 50.0 || P > 115.0){
        errs.push("Pressure in kPa must be within [50.0, 115.0] kPa (did you enter mmHg such as 760?).");
      } else if(P < 80.0 || P > 106.0){
        warns.push("Pressure " + P.toFixed(2) + " kPa is outside typical station range [80, 106] kPa.");
      }
    } else {
      if(!isFinite(P) || P < 375.0 || P > 865.0){
        errs.push("Pressure in mmHg must be within [375, 865] mmHg (did you enter kPa such as 101.3?).");
      } else if(P < 600.0 || P > 795.0){
        warns.push("Pressure " + P.toFixed(1) + " mmHg is outside typical station range [600, 795] mmHg.");
      }
    }

    var ppol = NaN;
    var mRefAbs = NaN;
    if(!isFinite(mpos) || !isFinite(mneg) || mpos === 0 || mneg === 0){
      errs.push("Polarity readings M+ and M− must be non-zero finite numbers.");
    } else if(polmode === "unsigned"){
      if(mpos < 0 || mneg < 0){
        errs.push("Unsigned Magnitude mode requires positive inputs |M+| > 0 and |M−| > 0 (or switch to Signed mode).");
      } else {
        mRefAbs = (polref === "pos") ? mpos : mneg;
        ppol = (mpos + mneg) / (2.0 * mRefAbs);
      }
    } else {
      if(mpos * mneg >= 0){
        errs.push("Fail-closed sign trap: Signed mode requires OPPOSITE signs for M+ and M− (entering two positive numbers into |(M+ − M−)/(2M)| causes a ~500x error).");
      } else {
        var mRefSigned = (polref === "pos") ? mpos : mneg;
        mRefAbs = Math.abs(mRefSigned);
        ppol = Math.abs((mpos - mneg) / (2.0 * mRefSigned));
      }
    }
    if(isFinite(ppol) && (ppol < 0.95 || ppol > 1.05)){
      errs.push("Computed P_pol (" + ppol.toFixed(5) + ") is outside physical bounds [0.95, 1.05].");
    } else if(isFinite(ppol) && Math.abs(ppol - 1.0) > 0.004){
      warns.push("Polarity alert: |P_pol − 1| = " + (Math.abs(ppol - 1.0) * 100).toFixed(2) + "% exceeds McEwen (2014) 0.4% reference-class threshold.");
    }

    var vRatio = NaN;
    var mRatio = NaN;
    var pion = NaN;
    var ks = null;
    if(!isFinite(vh) || !isFinite(vl) || vl <= 0 || vh <= vl){
      errs.push("Voltages must satisfy |V_H| > |V_L| > 0.");
    } else {
      vRatio = vh / vl;
      if(vRatio < 2.0){ warns.push("Voltage ratio V_H/V_L = " + vRatio.toFixed(2) + " is below standard 2.0 recommendation."); }
    }
    if(!isFinite(mh) || !isFinite(ml) || mh === 0 || ml === 0 || (mh * ml <= 0)){
      errs.push("Recombination readings M^H and M^L must be non-zero with the SAME sign.");
    } else if(Math.abs(mh) < Math.abs(ml)){
      errs.push("Unphysical recombination: |M^H| < |M^L| yields P_ion < 1.000.");
    } else if(isFinite(vRatio)){
      mRatio = Math.abs(mh) / Math.abs(ml);
      if(mRatio >= vRatio){
        errs.push("Singular denominator: M^H/M^L >= V_H/V_L in two-voltage formula.");
      } else {
        pion = (1.0 - vRatio) / (mRatio - vRatio);
        var rKey = (Math.abs(vRatio - 2.0) < 1e-6) ? 2 : ((Math.abs(vRatio - 3.0) < 1e-6) ? 3 : null);
        if(rKey !== null){
          var wm = WM[rKey];
          ks = wm.a0 + wm.a1 * mRatio + wm.a2 * mRatio * mRatio;
        }
        if(pion > 1.05 || (ks !== null && ks > 1.05)){
          warns.push("Recombination ceiling alert: P_ion or k_s > 1.05 (exceeds TG-51/TRS-398 limit — check bias voltage, leakage, or verify ≥3-point Jaffé linearity).");
        }
      }
    }

    var kqTg = NaN;
    if(ch === "CUSTOM"){
      if(!isFinite(kqCustom) || kqCustom < 0.85 || kqCustom > 1.05){
        errs.push("Custom TG-51 k_Q must be within [0.85, 1.05].");
      } else { kqTg = kqCustom; }
    } else {
      if(!isFinite(dd10x) || dd10x < 63.0 || dd10x > 86.0){
        errs.push("Fail-closed domain guard: %dd(10)_x = " + dd10x + " is outside McEwen (2014) Table I valid range [63.0, 86.0] — switch to Custom k_Q.");
      } else {
        var c = POLY[ch];
        kqTg = c.A + c.B * 1e-3 * dd10x + c.C * 1e-5 * dd10x * dd10x;
      }
    }
    if(!isFinite(kqTrs) || kqTrs < 0.85 || kqTrs > 1.05){
      errs.push("IAEA TRS-398 k_{Q,Q0} must be within [0.85, 1.05].");
    } else if(kqTrs < 0.94 || kqTrs > 1.01){
      warns.push("TRS-398 k_{Q,Q0} = " + kqTrs.toFixed(4) + " is outside typical MV photon Farmer range [0.94, 1.01].");
    }

    var ndw_cGy_nC = NaN;
    if(!isFinite(ndwIn) || ndwIn <= 0){
      errs.push("Calibration coefficient N_{D,w} must be > 0.");
    } else {
      ndw_cGy_nC = (ndwUnit === "cGy_nC") ? ndwIn : (ndwIn * 1e-7);
      if(ch !== "CUSTOM" && (ndw_cGy_nC < 3.5 || ndw_cGy_nC > 7.0)){
        warns.push("Unit sanity check: N_{D,w} = " + ndw_cGy_nC.toFixed(3) + " cGy/nC is outside typical 0.6 cm³ Farmer range [3.5, 7.0] cGy/nC (verify Gy/C vs. cGy/nC).");
      }
    }

    if(!isFinite(mu) || mu <= 0){ errs.push("Delivered MU must be > 0."); }
    if(!isFinite(pelec) || pelec < 0.80 || pelec > 1.20){ errs.push("P_elec must be within [0.80, 1.20]."); }
    else if(pelec < 0.95 || pelec > 1.05){ warns.push("P_elec = " + pelec.toFixed(4) + " is outside typical [0.95, 1.05] range."); }
    if(!isFinite(pleak) || pleak < 0.95 || pleak > 1.05){ errs.push("P_leak must be within [0.95, 1.05]."); }
    else if(Math.abs(pleak - 1.0) > 0.001){ warns.push("Leakage exceeds McEwen (2014) 0.1% reference-class limit."); }
    if(!isFinite(prp) || prp < 0.98 || prp > 1.05){ errs.push("P_rp / k_vol must be within [0.98, 1.05]."); }
    if(!isFinite(dmax) || dmax < 0.1 || dmax > 6.0){ errs.push("d_max must be within [0.1, 6.0] cm."); }

    if(measGeom === "SSD"){
      if(!isFinite(dd10Open) || dd10Open <= 10.0 || dd10Open > 100.0){
        errs.push(dd10Open <= 1.0 ? "Open-beam %dd(10) must be entered as a percentage (e.g., 66.5), not a decimal (0.665)." : "Open-beam %dd(10) must be within (10, 100]%.");
      }
    } else {
      if(!isFinite(tmr10) || tmr10 <= 0.1 || tmr10 > 1.0){
        errs.push("Open-beam TMR(10) must be within (0.1, 1.0].");
      }
    }

    if(beamtype === "fff"){
      if(Math.abs(prp - 1.0) < 1e-6){
        warns.push("FFF guardrail: P_rp / k_vol is currently 1.0000; measure radial beam-profile volume averaging across the ~2.3 cm Farmer cavity.");
      }
      warns.push("FFF reminder: Verify ≥3-point Jaffé linearity for P_ion/k_s, use 1 mm lead foil if FFF ≥ 10 MV, and never apply flattened %dd(10)_x ↔ TPR_20,10 formulas to FFF.");
    }

    var errEl = document.getElementById("d-errors");
    var warnEl = document.getElementById("d-warns");
    if(errs.length){
      errEl.textContent = errs.join("\n");
      errEl.hidden = false;
      warnEl.hidden = true;
      blankAll();
      return;
    }
    errEl.hidden = true;
    if(warns.length){ warnEl.textContent = warns.join("\n"); warnEl.hidden = false; }
    else { warnEl.hidden = true; }

    /* Compute exact P_TP (TG-51) & k_TP (TRS-398 Rev. 1) without mmHg rounding artifact */
    var ptpTg = (punit === "kPa")
      ? ((273.15 + T) / 295.15) * (101.33 / P)
      : ((273.15 + T) / 295.15) * (760.0 / P);
    var ktpTr = (punit === "kPa")
      ? ((273.15 + T) / 293.15) * (101.325 / P)
      : ((273.15 + T) / 293.15) * (760.0 / P);

    /* Use mRefAbs (normal collecting polarity reading, exact denominator of P_pol) for M_raw */
    var mRawUse = mRefAbs;
    if(Math.abs(Math.abs(mh) - mRefAbs) / mRefAbs > 0.001){
      warns.push("Polarity/Recombination alignment note: |M^H| (" + Math.abs(mh).toFixed(3) + " nC) differs from your selected normal-polarity reading (" + mRefAbs.toFixed(3) + " nC). Corrected charge uses the normal-polarity reading consistent with P_pol.");
      warnEl.textContent = warns.join("\n");
      warnEl.hidden = false;
    }
    var mTg = mRawUse * ptpTg * pion * ppol * pelec * pleak * prp;
    var dw10Tg = (mTg * kqTg * ndw_cGy_nC) / mu;

    var isl = 1.0;
    var islLbl = "1.00000 (Matched Setup)";
    if(measGeom === "SSD" && calGeom === "SAD"){
      isl = Math.pow((100.0 + dmax) / 100.0, 2);
      islLbl = isl.toFixed(5) + " (SSD→SAD: +" + ((isl - 1.0) * 100.0).toFixed(2) + "%)";
    } else if(measGeom === "SAD" && calGeom === "SSD"){
      isl = Math.pow(100.0 / (100.0 + dmax), 2);
      islLbl = isl.toFixed(5) + " (SAD→SSD: " + ((isl - 1.0) * 100.0).toFixed(2) + "%)";
    }

    var denomOut = (measGeom === "SSD") ? (dd10Open / 100.0) : tmr10;
    var dmaxTg = (dw10Tg / denomOut) * isl;

    document.getElementById("out-tg-ptp").textContent = ptpTg.toFixed(5);
    document.getElementById("out-tg-ppol").textContent = ppol.toFixed(5);
    document.getElementById("out-tg-pion").textContent = pion.toFixed(5);
    document.getElementById("out-tg-kq").textContent = kqTg.toFixed(5);
    document.getElementById("out-tg-m").textContent = mTg.toFixed(4);
    document.getElementById("out-tg-dw10").textContent = dw10Tg.toFixed(4);
    document.getElementById("out-tg-dmax").textContent = dmaxTg.toFixed(4);

    document.getElementById("out-tr-ktp").textContent = ktpTr.toFixed(5);
    document.getElementById("out-tr-kpol").textContent = ppol.toFixed(5);
    document.getElementById("out-tr-kq").textContent = kqTrs.toFixed(5);

    if(ks === null){
      document.getElementById("out-tr-ks").textContent = "N/A (V₁/V₂ ∉ {2,3})";
      document.getElementById("out-tr-m").textContent = "—";
      document.getElementById("out-tr-dw10").textContent = "—";
      document.getElementById("out-tr-dmax").textContent = "—";
      document.getElementById("out-delta-ion").textContent = "N/A (use V₁/V₂ = 2 or 3)";
    } else {
      var mTr = mRawUse * ktpTr * ks * ppol * pelec * pleak * prp;
      var dw10Tr = (mTr * kqTrs * ndw_cGy_nC) / mu;
      var dmaxTr = (dw10Tr / denomOut) * isl;
      document.getElementById("out-tr-ks").textContent = ks.toFixed(5);
      document.getElementById("out-tr-m").textContent = mTr.toFixed(4);
      document.getElementById("out-tr-dw10").textContent = dw10Tr.toFixed(4);
      document.getElementById("out-tr-dmax").textContent = dmaxTr.toFixed(4);
      var dIonPct = ((ks / pion) - 1.0) * 100.0;
      document.getElementById("out-delta-ion").textContent = (dIonPct >= 0 ? "+" : "") + dIonPct.toFixed(3) + "%";
    }

    var dTpPct = ((ktpTr / ptpTg) - 1.0) * 100.0;
    document.getElementById("out-delta-tp").textContent = (dTpPct >= 0 ? "+" : "") + dTpPct.toFixed(3) + "%";
    document.getElementById("out-delta-isl").textContent = islLbl;

    /* Update inline SVG recombination sensitivity curve for active V_H/V_L */
    var tgPts = [];
    var trPts = [];
    var wmCurve = (Math.abs(vRatio - 2.0) < 1e-6) ? WM[2] : ((Math.abs(vRatio - 3.0) < 1e-6) ? WM[3] : null);
    for(var i = 0; i <= 25; i++){
      var mr = 1.0 + (i / 25.0) * 0.05;
      var x = 65.0 + ((mr - 1.0) / 0.05) * 540.0;
      var yTgVal = (1.0 - vRatio) / (mr - vRatio);
      var yTg = Math.max(25.0, 205.0 - ((yTgVal - 1.0) / 0.05) * 150.0);
      tgPts.push((i === 0 ? "M " : "L ") + x.toFixed(1) + " " + yTg.toFixed(1));
      if(wmCurve !== null){
        var yTrVal = wmCurve.a0 + wmCurve.a1 * mr + wmCurve.a2 * mr * mr;
        var yTr = Math.max(25.0, 205.0 - ((yTrVal - 1.0) / 0.05) * 150.0);
        trPts.push((i === 0 ? "M " : "L ") + x.toFixed(1) + " " + yTr.toFixed(1));
      }
    }
    document.getElementById("dos-svg-tg").setAttribute("d", tgPts.join(" "));
    var trPath = document.getElementById("dos-svg-tr");
    if(wmCurve !== null){
      trPath.setAttribute("d", trPts.join(" "));
      trPath.style.display = "inline";
    } else {
      trPath.style.display = "none";
    }
    var dot = document.getElementById("dos-svg-pt");
    var lbl = document.getElementById("dos-svg-pt-lbl");
    if(mRatio >= 1.0 && mRatio <= 1.05){
      var px = 65.0 + ((mRatio - 1.0) / 0.05) * 540.0;
      var py = Math.max(28.0, 205.0 - ((pion - 1.0) / 0.05) * 150.0);
      dot.setAttribute("cx", px.toFixed(1));
      dot.setAttribute("cy", py.toFixed(1));
      dot.style.display = "inline";
      lbl.setAttribute("x", (px > 380 ? px - 210 : px + 10).toFixed(1));
      lbl.setAttribute("y", Math.max(40, py - 8).toFixed(1));
      lbl.textContent = "M_H/M_L = " + mRatio.toFixed(4) + " → P_ion = " + pion.toFixed(4);
    } else {
      dot.style.display = "none";
      lbl.setAttribute("x", "320");
      lbl.setAttribute("y", "80");
      lbl.textContent = "Current M_H/M_L = " + mRatio.toFixed(4) + " (outside 1.00–1.05 plot window)";
    }
  }

  var ALL_INPUTS = [
    "d-temp","d-press","d-punit","d-polmode","d-polref","d-mpos","d-mneg",
    "d-vh","d-vl","d-mh","d-ml","d-ch","d-beamtype","d-dd10x","d-kq-custom",
    "d-kq-trs","d-ndw","d-ndw-unit","d-mu","d-pelec","d-pleak","d-prp",
    "d-dmax","d-meas-geom","d-cal-geom","d-dd10-open","d-tmr10"
  ];
  ALL_INPUTS.forEach(function(id){
    var el = document.getElementById(id);
    if(el){ el.addEventListener("input", update); el.addEventListener("change", update); }
  });

  var presets = {
    "6mv":    { T:"23.0", P:"99.80", pu:"kPa", ch:"PTW30013", bt:"flattened", dd10x:"66.5", kqTrs:"0.9912", mh:"20.120", ml:"20.010", mpos:"20.120", mneg:"20.080", prp:"1.0000", dmax:"1.5", dd10o:"66.5" },
    "6fff":   { T:"22.5", P:"100.50",pu:"kPa", ch:"FC65G",    bt:"fff",       dd10x:"63.8", kqTrs:"0.9942", mh:"20.100", ml:"19.860", mpos:"20.100", mneg:"20.060", prp:"1.0030", dmax:"1.4", dd10o:"63.8" },
    "10fff":  { T:"22.0", P:"101.33",pu:"kPa", ch:"A12",      bt:"fff",       dd10x:"71.2", kqTrs:"0.9850", mh:"20.200", ml:"19.820", mpos:"20.200", mneg:"20.150", prp:"1.0055", dmax:"2.3", dd10o:"71.5" },
    "adcl20": { T:"20.0", P:"101.325",pu:"kPa",ch:"PTW30013", bt:"flattened", dd10x:"67.0", kqTrs:"0.9909", mh:"20.000", ml:"19.900", mpos:"20.000", mneg:"20.000", prp:"1.0000", dmax:"1.5", dd10o:"67.0" }
  };
  document.querySelectorAll("[data-dpreset]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var pr = presets[btn.getAttribute("data-dpreset")];
      document.getElementById("d-temp").value = pr.T;
      document.getElementById("d-press").value = pr.P;
      document.getElementById("d-punit").value = pr.pu;
      document.getElementById("d-polmode").value = "unsigned";
      document.getElementById("d-polref").value = "pos";
      document.getElementById("d-vh").value = "300";
      document.getElementById("d-vl").value = "150";
      document.getElementById("d-ndw").value = "5.350";
      document.getElementById("d-ndw-unit").value = "cGy_nC";
      document.getElementById("d-mu").value = "100";
      document.getElementById("d-pelec").value = "1.0000";
      document.getElementById("d-pleak").value = "1.0000";
      document.getElementById("d-meas-geom").value = "SSD";
      document.getElementById("d-cal-geom").value = "SSD";
      document.getElementById("d-ch").value = pr.ch;
      document.getElementById("d-beamtype").value = pr.bt;
      document.getElementById("d-dd10x").value = pr.dd10x;
      document.getElementById("d-kq-trs").value = pr.kqTrs;
      document.getElementById("d-mh").value = pr.mh;
      document.getElementById("d-ml").value = pr.ml;
      document.getElementById("d-mpos").value = pr.mpos;
      document.getElementById("d-mneg").value = pr.mneg;
      document.getElementById("d-prp").value = pr.prp;
      document.getElementById("d-dmax").value = pr.dmax;
      document.getElementById("d-dd10-open").value = pr.dd10o;
      update();
    });
  });

  document.getElementById("dos-copy-btn").addEventListener("click", function(){
    var txt = [
      "EDUCATIONAL SIMULATION ONLY — NOT FDA-CLEARED — NOT FOR CLINICAL CALIBRATION OR PATIENT CARE",
      "Source: https://thanhtaiduong.com/research/aapm-tg51-iaea-trs398-dosimetry-workbench/",
      "TG-51: P_TP=" + document.getElementById("out-tg-ptp").textContent + ", P_pol=" + document.getElementById("out-tg-ppol").textContent + ", P_ion=" + document.getElementById("out-tg-pion").textContent + ", k_Q=" + document.getElementById("out-tg-kq").textContent + ", DwQ(10cm)=" + document.getElementById("out-tg-dw10").textContent + " cGy/MU, d_max=" + document.getElementById("out-tg-dmax").textContent + " cGy/MU",
      "TRS-398 Rev.1: k_TP=" + document.getElementById("out-tr-ktp").textContent + ", k_pol=" + document.getElementById("out-tr-kpol").textContent + ", k_s=" + document.getElementById("out-tr-ks").textContent + ", k_Q=" + document.getElementById("out-tr-kq").textContent + ", DwQ(10cm)=" + document.getElementById("out-tr-dw10").textContent + " cGy/MU, d_max=" + document.getElementById("out-tr-dmax").textContent + " cGy/MU"
    ].join("\n");
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(txt).then(function(){
        var st = document.getElementById("dos-copy-status");
        st.textContent = "Copied educational summary!";
        setTimeout(function(){ st.textContent = ""; }, 2000);
      });
    }
  });
  document.getElementById("dos-print-btn").addEventListener("click", function(){ window.print(); });

  function wireDosCite(btnId, srcId, label){
    var b = document.getElementById(btnId);
    if(!b) return;
    b.addEventListener("click", function(){
      var txt = document.getElementById(srcId).innerText;
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(txt).then(function(){ b.textContent = "Copied!"; setTimeout(function(){ b.textContent = label; }, 1800); });
      }
    });
  }
  wireDosCite("dos-copy-apa", "dos-apa-txt", "Copy APA");
  wireDosCite("dos-copy-bib", "dos-bib-txt", "Copy BibTeX");

  update();
})();
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": "https://thanhtaiduong.com/research/aapm-tg51-iaea-trs398-dosimetry-workbench/#app",
      "name": "AAPM TG-51 vs. IAEA TRS-398 Dosimetry Calculator",
      "url": "https://thanhtaiduong.com/research/aapm-tg51-iaea-trs398-dosimetry-workbench/",
      "applicationCategory": "EducationalApplication",
      "applicationSubCategory": "Medical Physics Calculator",
      "operatingSystem": "Any (Web Browser)",
      "browserRequirements": "HTML5; progressive enhancement with JavaScript",
      "isAccessibleForFree": true,
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      "featureList": [
        "Side-by-side AAPM TG-51 (2014 Addendum) and IAEA TRS-398 (2024 Rev. 1) MV photon calculations",
        "22.0 C vs 20.0 C environmental P_TP / k_TP delta tracking",
        "Sign-safe polarity P_pol / k_pol and two-voltage linear P_ion vs Weinhous-Meli quadratic k_s",
        "Verified McEwen 2014 Table I k_Q polynomials for PTW 30013, IBA FC65-G, and Exradin A12",
        "SSD to SAD inverse-square conversion and FFF guardrails with 100% client-side zero-PHI privacy"
      ],
      "author": { "@id": "https://thanhtaiduong.com/#person" }
    },
    {
      "@type": "TechArticle",
      "@id": "https://thanhtaiduong.com/research/aapm-tg51-iaea-trs398-dosimetry-workbench/#article",
      "headline": "AAPM TG-51 vs. IAEA TRS-398 Dosimetry Calculator",
      "description": "Side-by-side AAPM TG-51 (2014 Addendum) & IAEA TRS-398 (2024 Rev. 1) photon dosimetry calculator: P_TP vs k_TP (22/20°C), P_ion vs k_s, k_Q, FFF & DwQ.",
      "proficiencyLevel": "Expert",
      "inLanguage": "en-US",
      "datePublished": "2026-12-19T00:00:00Z",
      "dateModified": "2026-12-19T00:00:00Z",
      "image": "https://thanhtaiduong.com/images/labs/farmer-ionization-chamber-aapm-tg51.jpg",
      "mainEntityOfPage": "https://thanhtaiduong.com/research/aapm-tg51-iaea-trs398-dosimetry-workbench/",
      "author": { "@id": "https://thanhtaiduong.com/#person" },
      "publisher": { "@id": "https://thanhtaiduong.com/#person" },
      "isPartOf": { "@id": "https://thanhtaiduong.com/#website" },
      "keywords": [
        "AAPM TG-51 calculator",
        "IAEA TRS-398 calculator",
        "P_ion vs k_s",
        "TG-51 Addendum k_Q polynomial",
        "P_TP vs k_TP 22 C vs 20 C",
        "TRS-398 Rev 1 2024",
        "FFF reference dosimetry"
      ],
      "citation": [
        "https://doi.org/10.1118/1.598691",
        "https://doi.org/10.1118/1.4866223",
        "https://doi.org/10.1118/1.595574",
        "https://doi.org/10.1088/1361-6560/ab807b",
        "https://doi.org/10.61092/iaea.ve7q-y94k",
        "https://doi.org/10.1080/00295639.2024.2366733"
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://thanhtaiduong.com/" },
        { "@type": "ListItem", "position": 2, "name": "Research", "item": "https://thanhtaiduong.com/research/" },
        { "@type": "ListItem", "position": 3, "name": "TG-51 vs. TRS-398 Calculator", "item": "https://thanhtaiduong.com/research/aapm-tg51-iaea-trs398-dosimetry-workbench/" }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Why do AAPM TG-51 and IAEA TRS-398 differ by ~0.68% in environmental temperature-pressure correction?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "North American ADCL calibration certificates specify reference air density at 22.0 C and 101.33 kPa (295.15 K), whereas IAEA TRS-398 SSDL certificates use 20.0 C and 101.325 kPa (293.15 K). The ratio (295.15 / 293.15) * (101.325 / 101.33) equals 1.00677 (+0.68%). Mixing a 20 C certificate with TG-51's 22 C formula creates a systematic 0.68% calibration error on every treated patient."
          }
        },
        {
          "@type": "Question",
          "name": "Why can entering positive magnitudes into TG-51's polarity formula cause a catastrophic error?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "TG-51 Eq. (9) writes P_pol = |(M_raw^+ - M_raw^-) / (2 M_raw)| assuming opposite-signed electrometer readings so the difference adds their magnitudes. Entering two positive numbers (such as +20.12 and +20.08) subtracts them instead, yielding 0.001 instead of 0.999. This calculator defaults to safe Unsigned Magnitudes (|M+| + |M-|)/(2|M_ref|) and blocks same-sign entries in Signed mode."
          }
        },
        {
          "@type": "Question",
          "name": "When do TG-51 linear P_ion and IAEA TRS-398 quadratic k_s diverge?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For pulsed (unscanned) photon beams with small recombination (M1/M2 <= 1.01), TG-51's linear two-voltage formula and TRS-398's Weinhous-Meli quadratic fit agree within ~0.02%. Near the 1.05 clinical ceiling (e.g., high-dose-per-pulse FFF beams at V1/V2 = 2), they differ by ~0.12%, and both protocols require verifying linearity via a >=3-point Jaffe plot when P_ion or k_s approaches 1.05."
          }
        },
        {
          "@type": "Question",
          "name": "Can I use %dd(10)_x directly to convert D_w^Q(10 cm) back to cGy/MU at d_max?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. %dd(10)_x is the photon-only beam quality specifier (with electron contamination removed) used strictly to look up k_Q. Converting absorbed dose at 10 cm depth back to clinical output at d_max must use the open-beam clinical %dd(10) (without lead foil) or TMR(10), plus the inverse-square factor if converting between SSD = 100 cm and SAD = 100 cm reference geometry."
          }
        }
      ]
    }
  ]
}
</script>
