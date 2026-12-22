---
layout: single
title: "Brachytherapy & RPT Decay, Air-Kerma & MIRD Calculator"
permalink: /research/brachytherapy-radiotheranostics-decay-calculator/
author_profile: true
og_image: "labs/3d-egs-brachy-hdr-cervical-dosimetry.jpg"
description: "Free brachytherapy & radiotheranostics decay calculator for 14 isotopes (Ir-192, Lu-177, Ac-225, I-125): back-decay, air-kerma strength, and MIRD activity."
---

<nav aria-label="Breadcrumb" class="calc-breadcrumb">
  <a href="/">Home</a> <span aria-hidden="true">/</span>
  <a href="/research/">Research</a> <span aria-hidden="true">/</span>
  <span>Brachytherapy &amp; RPT Decay, Air-Kerma &amp; MIRD Calculator</span>
</nav>

<p class="section-kicker">EDUCATIONAL &amp; ACADEMIC REFERENCE CALCULATOR · THANH-TAI DUONG, PH.D. · THERAPEUTIC MEDICAL PHYSICIST &amp; BRACHYTHERAPY AMP</p>

<div class="calc-disclaimer-top" role="note" aria-label="Educational and non-clinical disclaimer">
  <strong>Educational &amp; Non-Clinical Reference Notice:</strong> This interactive calculator is provided strictly for medical physics education, academic study, and pedagogical illustration. It is <strong>NOT FDA-cleared</strong>, <strong>NOT CE-marked</strong>, <strong>NOT a Software as a Medical Device (SaMD)</strong>, and <strong>NOT an institutional Standard Operating Procedure (SOP)</strong>. It must <strong>never</strong> be used for clinical HDR/LDR brachytherapy source strength verification, TPS data entry, dose-calibrator substitution, or patient radiopharmaceutical dosing. All clinical workflows must follow official primary protocols, vendor/NIST/ADCL-traceable calibration certificates, institutional QA programs, and applicable regulations (e.g., NRC 10 CFR Part 35 / Agreement State / national authorities) under Qualified Medical Physicist (QMP) or Authorized Medical Physicist (AMP) supervision.
</div>

<div class="calc-privacy-pill" role="note">
  Model Type: Analytical Physics Model · 100% Client-Side Computation · Zero Server Upload · Zero Input Tracking/Storage · Zero PHI Accepted (Do Not Enter Patient Identifiers)
</div>

<div class="research-note">
  <strong>Answer-First Summary:</strong> This free, zero-login reference tool computes <strong>forward radioactive decay and pre-calibration back-decay</strong> across <strong>14 NuDat 3 / IAEA-evaluated brachytherapy and radiotheranostics radionuclides</strong> (<sup>192</sup>Ir, <sup>60</sup>Co, <sup>125</sup>I, <sup>103</sup>Pd, <sup>131</sup>Cs, <sup>177</sup>Lu, <sup>225</sup>Ac, <sup>161</sup>Tb, <sup>67</sup>Cu, <sup>90</sup>Y, <sup>131</sup>I, <sup>18</sup>F, <sup>68</sup>Ga, <sup>99m</sup>Tc), converts <strong>Air-Kerma Strength (<em>S<sub>K</sub></em> in U)</strong> alongside vendor-dependent apparent activity with an HDR exchange-interval estimator, and evaluates mono-exponential <strong>MIRD Pamphlet No. 21 Time-Integrated Activity (<em>Ã</em>) and TIAC (<em>ã</em>)</strong>. Authored in a personal academic capacity by <a href="/cv/">Thanh-Tai Duong, Ph.D.</a> (Iowa-Licensed Therapeutic Medical Physicist; Authorized Medical Physicist — Brachytherapy; 15+ years of clinical and research medical physics experience across Vietnam, Iowa/USA, and Canada).
</div>

<div class="lab-jump-nav" aria-label="Calculator sections">
  <a class="lab-jump-pill" href="#calc-decay">1. Decay &amp; Back-Decay</a>
  <a class="lab-jump-pill" href="#calc-sk">2. Air-Kerma Strength (S_K)</a>
  <a class="lab-jump-pill" href="#calc-mird">3. MIRD Ã &amp; T_eff</a>
  <a class="lab-jump-pill" href="#isotope-table">4. 14-Isotope Table</a>
  <a class="lab-jump-pill" href="#decay-faqs">5. FAQs</a>
  <a class="lab-jump-pill" href="#primary-sources">6. Primary DOIs</a>
</div>

---

<h2 id="calc-decay">1. Interactive Radioactive Decay &amp; Back-Decay Calculator (14 Clinical Isotopes)</h2>

<div class="calc-presets" role="group" aria-label="Educational presets">
  <span class="calc-preset-lbl">Quick Presets:</span>
  <button type="button" class="calc-chip" data-preset="ir192">¹⁹²Ir HDR (10 Ci · 73.829 d)</button>
  <button type="button" class="calc-chip" data-preset="lu177">¹⁷⁷Lu-PSMA (7.4 GBq · 48 h)</button>
  <button type="button" class="calc-chip" data-preset="i125">¹²⁵I Seed (0.45 U · 59.407 d)</button>
  <button type="button" class="calc-chip" data-preset="ac225">²²⁵Ac (8 MBq · 9.920 d)</button>
  <button type="button" class="calc-chip" data-preset="f18">¹⁸F PET Back-Decay (−2 h)</button>
</div>

<div class="calc-card">
  <div class="calc-grid">
    <label class="calc-field">
      <span>Radionuclide (NuDat 3 Default <em>T</em><sub>1/2</sub>)</span>
      <select id="dk-iso">
        {% for iso in site.data.radionuclides_clinical %}
        <option value="{{ iso.id }}"{% if iso.id == "Ir-192" %} selected{% endif %}>{{ iso.symbol }} — {{ iso.name }} ({{ iso.half_life_display }})</option>
        {% endfor %}
      </select>
    </label>

    <label class="calc-field">
      <span>Initial Quantity <em>A</em><sub>0</sub> or <em>S</em><sub><em>K</em>,0</sub></span>
      <input id="dk-a0" type="number" step="any" value="10.000" min="0">
    </label>

    <label class="calc-field">
      <span>Input Unit</span>
      <select id="dk-unit">
        <option value="Ci" selected>Ci (Curies)</option>
        <option value="mCi">mCi (Millicuries)</option>
        <option value="GBq">GBq (Gigabecquerels)</option>
        <option value="MBq">MBq (Megabecquerels)</option>
        <option value="U">U (Air-Kerma Strength: µGy·m²/h)</option>
      </select>
    </label>

    <label class="calc-field">
      <span>Time Input Mode</span>
      <select id="dk-tmode">
        <option value="numeric" selected>Numeric Elapsed Time (t &gt; 0 decay, t &lt; 0 back-decay)</option>
        <option value="datetime">Reference Date/Time → Target Date/Time</option>
      </select>
    </label>
  </div>

  <div id="dk-numeric-row" class="calc-grid" style="margin-top:0.65rem;">
    <label class="calc-field">
      <span>Elapsed Time <em>t</em> (negative = pre-calibration back-decay)</span>
      <input id="dk-tval" type="number" step="any" value="73.829">
    </label>
    <label class="calc-field">
      <span>Time Unit (1 yr = 365.2422 d)</span>
      <select id="dk-tunit">
        <option value="min">Minutes (min)</option>
        <option value="h">Hours (h)</option>
        <option value="d" selected>Days (d)</option>
        <option value="yr">Tropical Years (365.2422 d)</option>
      </select>
    </label>
  </div>

  <div id="dk-datetime-row" class="calc-grid" style="margin-top:0.65rem;" hidden>
    <label class="calc-field">
      <span>Reference Date &amp; Time (<em>t</em><sub>0</sub>)</span>
      <input id="dk-dt0" type="datetime-local" value="2026-12-19T12:00">
    </label>
    <label class="calc-field">
      <span>Target Date &amp; Time (<em>t</em>)</span>
      <input id="dk-dt1" type="datetime-local" value="2027-03-03T07:54">
    </label>
    <label class="calc-field">
      <span>Time Zone Interpretation</span>
      <select id="dk-tz">
        <option value="UTC" selected>Explicit UTC (DST-safe default)</option>
        <option value="LOCAL">Browser Local Time (Watch DST ±1 h!)</option>
      </select>
    </label>
  </div>

  <div class="calc-inline-note">
    <strong>Time-Zone &amp; Certificate Caution:</strong> Always match the exact half-life printed on your vendor/NIST calibration certificate and TPS/afterloader console. In Date/Time mode, <strong>Explicit UTC</strong> avoids Daylight Saving Time (<code>±1 h</code>) traps that can shift short-lived PET/SPECT tracers (<sup>18</sup>F, <sup>68</sup>Ga, <sup>99m</sup>Tc) by 11%–46% on forward decay (and up to +85% on +1 h back-decay for <sup>68</sup>Ga).
  </div>

  <div id="dk-error" class="calc-alert calc-alert-error" role="alert" hidden></div>
  <div id="dk-warn" class="calc-alert calc-alert-warn" role="status" hidden></div>

  <div class="calc-results-grid" aria-live="polite">
    <div class="calc-kpi">
      <div class="calc-kpi-lbl">Decayed Quantity (Input Unit)</div>
      <div id="dk-out-primary" class="calc-kpi-val">5.0000 Ci</div>
      <div id="dk-out-sub" class="calc-kpi-sub">Exact exponential: A(t) = A₀·exp(−ln(2)·t/T₁/₂)</div>
    </div>
    <div class="calc-kpi">
      <div class="calc-kpi-lbl">Decay Factor &amp; % Remaining</div>
      <div id="dk-out-df" class="calc-kpi-val">0.500000 (50.00%)</div>
      <div id="dk-out-hlcount" class="calc-kpi-sub">Elapsed: 1.0000 half-lives (73.829 d = 1,771.90 h)</div>
    </div>
    <div class="calc-kpi">
      <div class="calc-kpi-lbl">Exact SI / Conventional Equivalents</div>
      <div id="dk-out-equiv" class="calc-kpi-val">185.000 GBq · 5,000.00 mCi (approx. 20,410.0 U)</div>
      <div id="dk-out-exactnote" class="calc-kpi-sub">1 Ci = 37 GBq exact; S_K [U] estimate is approximate/vendor-dependent.</div>
    </div>
    <div class="calc-kpi">
      <div class="calc-kpi-lbl">Decay Constant λ &amp; Half-Life</div>
      <div id="dk-out-lambda" class="calc-kpi-val">0.009389 d⁻¹</div>
      <div id="dk-out-source" class="calc-kpi-sub">NuDat 3 (DDEP: 73.827 d; clinical TPS often 73.83 d)</div>
    </div>
  </div>

  <div class="calc-svg-box">
    <svg id="dk-svg" viewBox="0 0 640 260" width="640" height="260" role="img" aria-label="Exponential radioactive decay curve with 1x, 2x, and 3x half-life markers">
      <title>Radioactive Decay Curve A(t)/A0 vs. Elapsed Time</title>
      <desc>Plot of fraction remaining A(t)/A0 versus elapsed time across 0 to 4 half-lives with highlighted evaluation point.</desc>
      <rect x="0" y="0" width="640" height="260" class="svg-bg"></rect>
      <line x1="60" y1="215" x2="610" y2="215" class="svg-axis"></line>
      <line x1="60" y1="25" x2="60" y2="215" class="svg-axis"></line>
      <line x1="60" y1="120" x2="610" y2="120" class="svg-grid"></line>
      <line x1="60" y1="167.5" x2="610" y2="167.5" class="svg-grid"></line>
      <line x1="197.5" y1="25" x2="197.5" y2="215" class="svg-grid"></line>
      <line x1="335" y1="25" x2="335" y2="215" class="svg-grid"></line>
      <line x1="472.5" y1="25" x2="472.5" y2="215" class="svg-grid"></line>
      <path id="dk-svg-path" d="M 60 25 Q 150 95, 197.5 120 T 335 167.5 T 472.5 191.25 T 610 203.125" fill="none" class="svg-curve"></path>
      <circle id="dk-svg-pt" cx="197.5" cy="120" r="5.5" class="svg-dot"></circle>
      <text id="dk-svg-pt-lbl" x="208" y="114" class="svg-lbl-accent">t = 1.00 T½ (50.0%)</text>
      <text x="52" y="29" text-anchor="end" class="svg-lbl">100%</text>
      <text x="52" y="124" text-anchor="end" class="svg-lbl">50%</text>
      <text x="52" y="171" text-anchor="end" class="svg-lbl">25%</text>
      <text x="52" y="219" text-anchor="end" class="svg-lbl">0%</text>
      <text x="60" y="236" text-anchor="middle" class="svg-lbl">0</text>
      <text id="dk-svg-x1" x="197.5" y="236" text-anchor="middle" class="svg-lbl">1 T½ (73.8 d)</text>
      <text id="dk-svg-x2" x="335" y="236" text-anchor="middle" class="svg-lbl">2 T½ (147.7 d)</text>
      <text id="dk-svg-x3" x="472.5" y="236" text-anchor="middle" class="svg-lbl">3 T½ (221.5 d)</text>
      <text id="dk-svg-x4" x="610" y="236" text-anchor="end" class="svg-lbl">4 T½</text>
    </svg>
  </div>

  <div class="calc-actions">
    <button type="button" id="dk-copy-btn" class="calc-chip">Copy Educational Summary</button>
    <button type="button" id="dk-print-btn" class="calc-chip">Print Worksheet</button>
    <span id="dk-copy-status" class="calc-copy-msg" aria-live="polite"></span>
  </div>
</div>

---

<h2 id="calc-sk">2. Brachytherapy Air-Kerma Strength (<em>S<sub>K</sub></em>) ↔ Apparent Activity &amp; HDR Exchange Estimator</h2>

<div class="calc-inline-note">
  <strong>AAPM TG-43U1 &amp; TG-229 Mandate:</strong> Clinical brachytherapy prescriptions, calibration certificates, and TPS/afterloader inputs must be specified strictly in <strong>Air-Kerma Strength (<em>S<sub>K</sub></em> in U, where <code>1 U = 1 µGy·m²/h = 1 cGy·cm²/h</code>)</strong>—never in legacy apparent activity (<em>A</em><sub>app</sub>). Encapsulation-dependent <em>S<sub>K</sub></em>/<em>A</em><sub>app</sub> factors below are strictly illustrative educational conversions; <sup>60</sup>Co and <sup>131</sup>Cs have <strong>no universal standardized apparent-activity factor</strong>.
</div>

<div class="calc-card">
  <div class="calc-grid">
    <label class="calc-field">
      <span>Brachytherapy Nuclide</span>
      <select id="sk-iso">
        <option value="Ir-192" selected>¹⁹²Ir HDR (~4.082 U/mCi illustrative, model-dependent)</option>
        <option value="I-125">¹²⁵I LDR (1.270 U/mCi TG-43U1 convention)</option>
        <option value="Pd-103">¹⁰³Pd LDR (1.293 U/mCi TG-43U1 convention)</option>
        <option value="Cs-131">¹³¹Cs LDR (S_K-only — enter certificate Γ_eff if needed)</option>
        <option value="Co-60">⁶⁰Co HDR (S_K-only — enter certificate Γ_eff if needed)</option>
      </select>
    </label>

    <label class="calc-field">
      <span>Direction</span>
      <select id="sk-dir">
        <option value="a2sk" selected>Apparent Activity (mCi) → Air-Kerma Strength S_K (U)</option>
        <option value="sk2a">Air-Kerma Strength S_K (U) → Approximate A_app (mCi / Ci)</option>
      </select>
    </label>

    <label class="calc-field">
      <span>Input Value (<span id="sk-in-unit-lbl">mCi</span>)</span>
      <input id="sk-val" type="number" step="any" value="10000" min="0">
    </label>

    <label class="calc-field">
      <span>Certificate Γ<sub>eff</sub> Override (U/mCi, optional)</span>
      <input id="sk-custom-gamma" type="number" step="any" placeholder="Leave blank for standard note" min="0">
    </label>
  </div>

  <div id="sk-error" class="calc-alert calc-alert-error" role="alert" hidden></div>

  <div class="calc-results-grid" aria-live="polite">
    <div class="calc-kpi">
      <div class="calc-kpi-lbl">Converted Air-Kerma Strength <em>S<sub>K</sub></em></div>
      <div id="sk-out-u" class="calc-kpi-val">40,820.00 U</div>
      <div id="sk-out-u-sub" class="calc-kpi-sub">40,820.00 µGy·m²/h (Γ = 4.082 U/mCi)</div>
    </div>
    <div class="calc-kpi">
      <div class="calc-kpi-lbl">Approximate Apparent Activity <em>A</em><sub>app</sub></div>
      <div id="sk-out-a" class="calc-kpi-val">10,000.00 mCi (10.0000 Ci)</div>
      <div id="sk-out-a-sub" class="calc-kpi-sub">370.000 GBq · Illustrative only (prescribe in S_K [U])</div>
    </div>
  </div>

  <h3 style="margin-top:1.1rem;font-size:0.98rem;">HDR Source-Exchange Interval Estimator (Educational Planning Tool)</h3>
  <div class="calc-grid">
    <label class="calc-field">
      <span>Initial Source Strength (<em>S</em><sub><em>K</em>,0</sub> [U] or <em>A</em><sub>0</sub>)</span>
      <input id="ex-a0" type="number" step="any" value="40820" min="0">
    </label>
    <label class="calc-field">
      <span>Target Exchange Floor (same unit, &lt; Initial)</span>
      <input id="ex-floor" type="number" step="any" value="14287" min="0">
    </label>
    <div class="calc-kpi" style="margin:0;">
      <div class="calc-kpi-lbl">Estimated Days Until Exchange Floor</div>
      <div id="ex-days" class="calc-kpi-val">111.82 days (3.67 mo)</div>
      <div id="ex-sub" class="calc-kpi-sub">t = T₁/₂·ln(A₀/A_floor)/ln(2) · Actual schedule follows clinic QA &amp; treatment-time limits</div>
    </div>
  </div>
  <div id="ex-error" class="calc-alert calc-alert-error" role="alert" hidden></div>
</div>

---

<h2 id="calc-mird">3. Radiotheranostics Effective Half-Life (<em>T</em><sub>eff</sub>) &amp; MIRD Time-Integrated Activity (<em>Ã</em>)</h2>

<div class="calc-inline-note">
  <strong>Mono-Exponential Source-Region Model Boundary (MIRD Pamphlet No. 21):</strong> Here <em>A</em><sub>0</sub> denotes the <strong>initial activity in a specific source region <em>A</em>(<em>r<sub>S</sub></em>, 0)</strong> assuming instantaneous uptake at <em>t</em> = 0—<strong>not</strong> total administered patient activity <em>A</em><sub>admin</sub>. Real <sup>177</sup>Lu-PSMA-617 and <sup>177</sup>Lu-DOTATATE kinetics exhibit finite uptake phases and multi-exponential clearance (see our <a href="/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/"><strong><sup>177</sup>Lu &amp; <sup>161</sup>Tb STP/MTP/BED Dosimetry Workbench →</strong></a> and <a href="/research/177lu-psma-personalized-voxel-dosimetry/">dynamic PET/CT + <code>egs_mird</code> study</a>). Strictly illustrative; never use for clinical RPT prescribing.
</div>

<div id="mird-ac225-warn" class="calc-alert calc-alert-warn" role="alert" hidden>
  <strong>²²⁵Ac Alpha-Cascade Daughter Recoil Warning:</strong> <sup>225</sup>Ac (<em>T</em><sub>1/2</sub> = 9.920 d) initiates a 4-α, 2-β⁻ decay chain (<sup>221</sup>Fr → <sup>217</sup>At → <sup>213</sup>Bi → <sup>213</sup>Po/<sup>209</sup>Tl → <sup>209</sup>Pb). Alpha-recoil energies (~100–200 keV) break chelation bonds, causing daughter redistribution (notably <sup>213</sup>Bi renal accumulation). A single-parent mono-exponential <em>Ã</em> is physically insufficient for <sup>225</sup>Ac internal dosimetry; see our <a href="/rpt-multiscale/">Multiscale <sup>177</sup>Lu vs. <sup>225</sup>Ac Studio</a>.
</div>

<div class="calc-card">
  <div class="calc-grid">
    <label class="calc-field">
      <span>RPT Radionuclide (Physical <em>T</em><sub>phys</sub>)</span>
      <select id="mird-iso">
        <option value="Lu-177" selected>¹⁷⁷Lu (T_phys = 6.6443 d = 159.46 h)</option>
        <option value="Ac-225">²²⁵Ac (T_phys = 9.920 d = 238.08 h — α cascade!)</option>
        <option value="Tb-161">¹⁶¹Tb (T_phys = 6.89 d = 165.36 h)</option>
        <option value="Cu-67">⁶⁷Cu (T_phys = 61.83 h)</option>
        <option value="Y-90">⁹⁰Y (T_phys = 64.053 h)</option>
        <option value="I-131">¹³¹I (T_phys = 8.0252 d = 192.60 h)</option>
      </select>
    </label>

    <label class="calc-field">
      <span>Source-Region Initial Activity <em>A</em>(<em>r<sub>S</sub></em>, 0) [MBq]</span>
      <input id="mird-a0" type="number" step="any" value="100.0" min="0">
    </label>

    <label class="calc-field">
      <span>Biological Half-Life <em>T</em><sub>biol</sub> (hours)</span>
      <input id="mird-tbiol" type="number" step="any" value="48.0" min="0">
    </label>

    <label class="calc-field calc-check-field">
      <span>Clearance Assumption</span>
      <span class="calc-check-row"><input id="mird-phys-only" type="checkbox"> Physical decay only (<em>T</em><sub>biol</sub> → ∞, no biological washout)</span>
    </label>
  </div>

  <div id="mird-error" class="calc-alert calc-alert-error" role="alert" hidden></div>

  <div class="calc-results-grid" aria-live="polite">
    <div class="calc-kpi">
      <div class="calc-kpi-lbl">Effective Half-Life <em>T</em><sub>eff</sub></div>
      <div id="mird-teff" class="calc-kpi-val">36.894 h (1.537 d)</div>
      <div class="calc-kpi-sub">T_eff = (T_phys · T_biol) / (T_phys + T_biol)</div>
    </div>
    <div class="calc-kpi">
      <div class="calc-kpi-lbl">TIAC <em>ã</em> (formerly Residence Time τ)</div>
      <div id="mird-tiac" class="calc-kpi-val">53.227 h</div>
      <div class="calc-kpi-sub">ã = T_eff / ln(2) ≈ 1.4427 · T_eff</div>
    </div>
    <div class="calc-kpi">
      <div class="calc-kpi-lbl">Time-Integrated Activity <em>Ã</em></div>
      <div id="mird-atilde" class="calc-kpi-val">5,322.74 MBq·h (5.3227 GBq·h)</div>
      <div id="mird-bqs" class="calc-kpi-sub">1.9162e+13 Bq·s (total disintegrations)</div>
    </div>
  </div>
</div>

---

<h2 id="isotope-table">4. Evaluated Clinical Radionuclide Reference Table (14 Brachytherapy &amp; RPT Isotopes)</h2>

<p class="calc-lead">Primary half-lives follow <strong>NNDC NuDat 3.0 (ENSDF) / IAEA LiveChart</strong>, with BIPM/LNHB <strong>DDEP</strong> and recent metrology evaluations (including <sup>177</sup>Lu DDEP <code>6.647 d</code> and <sup>161</sup>Tb Collins et al. 2022 <code>6.953 d</code>) transparently disclosed. Click <strong>Load</strong> to populate Calculator 1.</p>

<div class="calc-table-wrap">
  <table class="calc-table">
    <thead>
      <tr>
        <th scope="col">Isotope &amp; Category</th>
        <th scope="col">NuDat 3 <em>T</em><sub>1/2</sub> &amp; Variants</th>
        <th scope="col">Key Emissions &amp; Decay Mode</th>
        <th scope="col"><em>S<sub>K</sub></em> / Usage Note</th>
        <th scope="col">Action</th>
      </tr>
    </thead>
    <tbody>
      {% for iso in site.data.radionuclides_clinical %}
      <tr>
        <td data-label="Isotope &amp; Category"><strong>{{ iso.symbol }} ({{ iso.name }})</strong><br><span class="calc-sub-txt">{{ iso.category }}</span></td>
        <td data-label="NuDat 3 T1/2 &amp; Variants"><strong>{{ iso.half_life_display }}</strong><br><span class="calc-sub-txt">{{ iso.variant_note }}</span></td>
        <td data-label="Key Emissions &amp; Decay Mode">{{ iso.decay_mode }}<br><span class="calc-sub-txt">{{ iso.key_emissions }}</span></td>
        <td data-label="S_K / Usage Note">{{ iso.sk_note }}</td>
        <td data-label="Action"><button type="button" class="calc-chip calc-load-iso" data-load-iso="{{ iso.id }}">Load</button></td>
      </tr>
      {% endfor %}
    </tbody>
  </table>
</div>

---

<h2 id="decay-faqs">5. Frequently Asked Questions (Radioactive Decay, Air-Kerma Strength &amp; MIRD)</h2>

<div class="calc-faq-list">
  <div class="calc-faq-item">
    <h3>Why does AAPM TG-43U1 require Air-Kerma Strength (S_K in U) instead of apparent activity (mCi or Ci)?</h3>
    <p>Air-Kerma Strength (S_K, in units of 1 U = 1 µGy·m²/h = 1 cGy·cm²/h) directly quantifies the photon air-kerma rate outside the encapsulated source in vacuum and is traceable to NIST/ADCL primary standards. Apparent activity depends on an assumed exposure-rate constant and source encapsulation geometry, so relying on apparent activity introduces systematic dose-calculation inconsistencies across seed and HDR wire models.</p>
  </div>

  <div class="calc-faq-item">
    <h3>Why do Lu-177 half-life tables show 6.6443 days in NuDat 3 versus 6.647 days in DDEP?</h3>
    <p>Nuclear data committees periodically re-evaluate experimental half-life measurements: NNDC NuDat 3 / IAEA LiveChart lists 6.6443 days (159.46 h), whereas DDEP historically lists 6.647 days. Over a 14-day clinical shipping or dosimetry interval, the difference is approximately 0.06%—small, yet precision dosimetry protocols should always state the exact evaluation source and match the calibration certificate.</p>
  </div>

  <div class="calc-faq-item">
    <h3>What is the difference between MIRD Time-Integrated Activity (Ã) and TIAC (ã)?</h3>
    <p>Under MIRD Pamphlet No. 21 (Bolch et al., 2009), Time-Integrated Activity Ã (historically cumulated activity, in MBq·h or Bq·s) is the total number of nuclear transformations occurring in a source region over time, while the Time-Integrated Activity Coefficient ã = Ã / A₀ (historically residence time τ, in hours) normalizes Ã by initial or administered activity. For an idealized mono-exponential source region with instantaneous uptake, ã = T_eff / ln(2) ≈ 1.4427 · T_eff.</p>
  </div>

  <div class="calc-faq-item">
    <h3>Why is a single mono-exponential decay calculation inadequate for Ac-225 internal dosimetry?</h3>
    <p>Actinium-225 (T1/2 = 9.920 d) decays through four alpha-emitting and two beta-emitting progeny (Fr-221, At-217, Bi-213, Po-213/Tl-209, Pb-209). Nuclear recoil during alpha emission exceeds chemical chelation bond energies, releasing free daughters—especially Bi-213 (T1/2 = 45.6 min)—that redistribute to kidneys and off-target organs, violating single-compartment parent-only MIRD assumptions.</p>
  </div>
</div>

---

<h2 id="primary-sources">6. Primary Nuclear Data Standards, Peer-Reviewed Studies &amp; Companion 3D Labs</h2>

- **Nuclear Data Evaluations:** [NNDC NuDat 3.0 (Brookhaven National Laboratory)](https://www.nndc.bnl.gov/nudat3/) · [IAEA LiveChart of Nuclides](https://www-nds.iaea.org/relnsd/vcharthtml/VChartHTML.html) · [DDEP (BIPM/LNHB)](http://www.lnhb.fr/nuclear-data/nuclear-data-table/)
- **Brachytherapy &amp; MIRD Standards:** Rivard MJ et al., **AAPM TG-43U1**, *Med. Phys.* 2004;31(3):633–674 ([`10.1118/1.1646040`](https://doi.org/10.1118/1.1646040)) · Perez-Calatayud J et al., **AAPM/ESTRO TG-229**, *Med. Phys.* 2012;39(5):2904–2929 ([`10.1118/1.3703892`](https://doi.org/10.1118/1.3703892)) · Bolch WE et al., **MIRD Pamphlet No. 21**, *J. Nucl. Med.* 2009;50(3):477–484 ([`10.2967/jnumed.108.056036`](https://doi.org/10.2967/jnumed.108.056036))
- **Peer-Reviewed Studies by Dr. Duong:** [HDR Cervical `egs_brachy` Validation (*JACMP* 2025, `e70144`)](/publication/2025-hdr-brachytherapy-validation) · [Beyond TG-43 PRISMA Review (*JACMP* 2026, `e70627`)](/publication/2026-brachytherapy-model-based-dose-calculation) · [Pre-Treatment ¹⁷⁷Lu-PSMA-617 Dynamic PET &amp; `egs_mird` (*Frontiers in Oncology* 2025, `1600821`)](/publication/2025-personalized-radioligand-dosimetry)
- **Companion Interactive Labs &amp; Calculators:** [¹⁷⁷Lu &amp; ¹⁶¹Tb Theranostics Workbench (STP, MTP &amp; BED)](/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/) · [3D HDR Brachytherapy Studio](/3d-brachy/) · [3D ¹⁷⁷Lu-PSMA Studio](/3d-rpt/) · [Multiscale ¹⁷⁷Lu vs. ²²⁵Ac Studio](/rpt-multiscale/) · [BED, EQD2, EBRT-HDR Boost &amp; Gap Compensation Calculator](/research/bed-eqd2-gap-compensation-radiobiology-calculator/) · [Visual BED-EQD2 Lab](/bed-eqd2/) · [AAPM TG-51 vs. IAEA TRS-398 Dosimetry Calculator](/research/aapm-tg51-iaea-trs398-dosimetry-workbench/) · [All 15 Browser Labs](/innovation/)

<div class="calc-cite-box">
  <div class="calc-cite-header">
    <strong>Cite This Decay &amp; MIRD Calculator (APA &amp; BibTeX)</strong>
    <div class="calc-cite-btns">
      <button type="button" class="calc-chip" id="dk-copy-apa">Copy APA</button>
      <button type="button" class="calc-chip" id="dk-copy-bib">Copy BibTeX</button>
    </div>
  </div>
  <p class="calc-cite-apa" id="dk-apa-txt">Duong, T.-T. (2026). <em>Brachytherapy &amp; Radiotheranostics Decay, Air-Kerma Strength (S_K), and MIRD Calculator</em> [Interactive web software]. ThanhTaiDuong.com. https://thanhtaiduong.com/research/brachytherapy-radiotheranostics-decay-calculator/</p>
  <pre class="calc-cite-bib" id="dk-bib-txt">@misc{duong2026brachyrptdecay,
  author = {Duong, Thanh-Tai},
  title  = {Brachytherapy and Radiotheranostics Decay, Air-Kerma Strength, and MIRD Calculator},
  year   = {2026},
  url    = {https://thanhtaiduong.com/research/brachytherapy-radiotheranostics-decay-calculator/},
  note   = {Educational medical physics web application}
}</pre>
</div>

<div class="calc-governance-footer">
  <strong>Personal-Capacity Independence, Trademark &amp; Privacy Statement (v1.0 · Reviewed Dec 2026):</strong> Published strictly in a personal academic capacity by <a href="/cv/">Thanh-Tai Duong, Ph.D.</a> Educational formulas were cross-checked against published analytical benchmarks; this tool is <strong>not</strong> clinically validated, cleared, or certified. Independent of and not endorsed by AAPM, IAEA, NIST, BIPM, any ADCL/SSDL, the Iowa Department of Health and Human Services (where AMP authorization is facility-specific), Jaeger Corporation, Spencer Hospital (Abben Cancer Center), June E. Nylen Cancer Center, Western University / Robarts Research Institute, Nguyen Tat Thanh University, or any brachytherapy/radiopharmaceutical vendor. <strong>Zero-PHI Guarantee:</strong> All calculations execute locally inside your browser with zero server transmission, zero cookies, and zero local/URL storage.
</div>

<div class="calc-print-watermark">EDUCATIONAL SIMULATION ONLY — NOT FDA-CLEARED — NOT FOR CLINICAL CALIBRATION OR PATIENT CARE — thanhtaiduong.com</div>

<style>
.calc-breadcrumb{font-size:0.82rem;color:var(--acad-muted,#475569);margin-bottom:0.65rem;}
.calc-breadcrumb a{color:var(--acad-navy,#1b365d);text-decoration:none;}
.calc-breadcrumb a:hover{text-decoration:underline;}
.calc-disclaimer-top{border-left:4px solid #b45309;background:var(--acad-surface-subtle,#fffbeb);border-top:1px solid var(--acad-border,#d7e0ea);border-right:1px solid var(--acad-border,#d7e0ea);border-bottom:1px solid var(--acad-border,#d7e0ea);padding:0.85rem 1rem;border-radius:6px;margin:0.75rem 0 0.85rem;font-size:0.87rem;line-height:1.55;color:var(--acad-text,#1e293b);}
.calc-privacy-pill{display:inline-block;font-size:0.78rem;font-weight:600;padding:0.3rem 0.75rem;border-radius:999px;background:var(--acad-navy-soft,#eff6ff);color:var(--acad-navy,#1b365d);border:1px solid var(--acad-border,#cbd5e1);margin-bottom:0.9rem;}
.calc-lead{font-size:0.92rem;color:var(--acad-muted,#475569);margin-bottom:0.8rem;}
.calc-presets{display:flex;flex-wrap:wrap;align-items:center;gap:0.42rem;margin:0.65rem 0 0.9rem;}
.calc-preset-lbl{font-size:0.8rem;font-weight:700;color:var(--acad-muted,#475569);margin-right:0.2rem;}
.calc-chip{min-height:38px;padding:0.32rem 0.72rem;border:1px solid var(--acad-border-strong,#94a3b8);border-radius:999px;background:var(--acad-surface,#ffffff);color:var(--acad-text,#1e293b);font-size:0.81rem;font-weight:600;cursor:pointer;}
.calc-chip:hover{border-color:var(--acad-accent,#0f766e);color:var(--acad-accent,#0f766e);}
.calc-card{border:1px solid var(--acad-border,#cbd5e1);border-radius:10px;padding:1rem;background:var(--acad-surface-subtle,#f8fafc);margin:0.75rem 0 1.4rem;}
.calc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,215px),1fr));gap:0.7rem;}
.calc-field{display:flex;flex-direction:column;gap:0.25rem;font-size:0.8rem;font-weight:600;color:var(--acad-heading,#1e293b);min-width:0;}
.calc-field input,.calc-field select{width:100%;box-sizing:border-box;min-height:44px;padding:0.45rem 0.65rem;border:1px solid var(--acad-border-strong,#94a3b8);border-radius:7px;font-size:0.95rem;background:var(--acad-surface,#ffffff);color:var(--acad-text,#0f172a);}
.calc-check-row{display:flex;align-items:center;gap:0.45rem;min-height:44px;font-weight:500;font-size:0.85rem;color:var(--acad-text,#1e293b);}
.calc-check-row input{width:18px;height:18px;min-height:18px;}
.calc-inline-note{font-size:0.83rem;line-height:1.5;padding:0.65rem 0.85rem;margin:0.8rem 0;border-left:3px solid var(--acad-navy,#1b365d);background:var(--acad-surface,#ffffff);border-radius:5px;color:var(--acad-text,#1e293b);}
.calc-alert{padding:0.7rem 0.9rem;border-radius:7px;font-size:0.85rem;font-weight:600;margin:0.7rem 0;line-height:1.5;}
.calc-alert-error{background:#fef2f2;border:1px solid #fca5a5;color:#991b1b;}
.calc-alert-warn{background:#fffbeb;border:1px solid #fcd34d;color:#92400e;}
html[data-theme="dark"] .calc-alert-error{background:#450a0a;border-color:#dc2626;color:#fecaca;}
html[data-theme="dark"] .calc-alert-warn{background:#451a03;border-color:#d97706;color:#fde68a;}
.calc-results-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:0.7rem;margin:0.85rem 0;}
.calc-kpi{border:1px solid var(--acad-border,#cbd5e1);border-radius:8px;padding:0.75rem 0.85rem;background:var(--acad-surface,#ffffff);overflow-wrap:anywhere;}
.calc-kpi-lbl{font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.03em;color:var(--acad-muted,#475569);margin-bottom:0.25rem;}
.calc-kpi-val{font-size:1.12rem;font-weight:700;color:var(--acad-heading,#1b365d);line-height:1.3;}
.calc-kpi-sub{font-size:0.78rem;color:var(--acad-muted,#475569);margin-top:0.25rem;line-height:1.4;}
.calc-svg-box{margin:0.85rem 0 0.65rem;border:1px solid var(--acad-border,#cbd5e1);border-radius:8px;padding:0.4rem;background:var(--acad-surface,#ffffff);}
#dk-svg{width:100%;height:auto;display:block;}
.svg-bg{fill:var(--acad-surface,#ffffff);}
.svg-axis{stroke:var(--acad-border-strong,#64748b);stroke-width:1.4;}
.svg-grid{stroke:var(--acad-border,#cbd5e1);stroke-width:1;stroke-dasharray:4 4;}
.svg-curve{stroke:#0f766e;stroke-width:2.6;}
.svg-dot{fill:#b45309;stroke:var(--acad-surface,#ffffff);stroke-width:2;}
.svg-lbl{fill:var(--acad-muted,#475569);font-size:11px;font-family:Inter,sans-serif;}
.svg-lbl-accent{fill:var(--acad-heading,#1b365d);font-size:12px;font-weight:700;font-family:Inter,sans-serif;}
.calc-actions{display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem;margin-top:0.55rem;}
.calc-copy-msg{font-size:0.82rem;color:var(--acad-accent,#0f766e);font-weight:600;}
.calc-table-wrap{width:100%;max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch;margin:0.75rem 0 1.2rem;}
.calc-table{width:100%;border-collapse:collapse;font-size:0.84rem;background:var(--acad-surface,#ffffff);color:var(--acad-text,#0f172a);border:1px solid var(--acad-border,#cbd5e1);}
.calc-table th{background:#1b365d;color:#ffffff;text-align:left;padding:0.55rem 0.65rem;font-weight:600;}
.calc-table td{padding:0.55rem 0.65rem;border-top:1px solid var(--acad-border,#e2e8f0);vertical-align:top;overflow-wrap:anywhere;}
.calc-table tbody tr:nth-child(even){background:var(--acad-surface-subtle,#f8fafc);}
.calc-sub-txt{font-size:0.78rem;color:var(--acad-muted,#475569);}
.calc-faq-item{border-bottom:1px solid var(--acad-border,#e2e8f0);padding:0.65rem 0;}
.calc-faq-item h3{font-size:0.98rem;margin:0 0 0.35rem;color:var(--acad-heading,#1b365d);}
.calc-faq-item p{margin:0;font-size:0.89rem;line-height:1.6;}
.calc-governance-footer{font-size:0.82rem;line-height:1.55;color:var(--acad-muted,#475569);background:var(--acad-surface-subtle,#f8fafc);border:1px solid var(--acad-border,#cbd5e1);border-radius:8px;padding:0.85rem 1rem;margin:1rem 0 1.3rem;overflow-wrap:anywhere;}
.calc-print-watermark{display:none;}
@media (max-width: 720px){
  .calc-field input,.calc-field select{font-size:16px;}
  .calc-table{border:none;background:transparent;}
  .calc-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);}
  .calc-table tbody{display:block;}
  .calc-table tr{display:block;border:1px solid var(--acad-border,#cbd5e1);border-radius:9px;margin-bottom:0.75rem;background:var(--acad-surface,#ffffff) !important;padding:0.6rem 0.72rem;}
  .calc-table td{display:block;border:none;padding:0.28rem 0;width:100% !important;box-sizing:border-box;}
  .calc-table td::before{content:attr(data-label);display:block;font-size:0.71rem;font-weight:700;text-transform:uppercase;color:var(--acad-muted,#64748b);margin-bottom:0.12rem;}
}
.calc-cite-box{border:1px solid var(--acad-border,#cbd5e1);border-radius:8px;padding:0.85rem 1rem;background:var(--acad-surface-subtle,#f8fafc);margin:0.85rem 0 1.15rem;color:var(--acad-text,#0f172a);}
.calc-cite-header{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.45rem;}
.calc-cite-btns{display:flex;gap:0.4rem;}
.calc-cite-apa{font-size:0.84rem;line-height:1.5;margin:0 0 0.55rem;overflow-wrap:anywhere;}
.calc-cite-bib{font-size:0.76rem;line-height:1.45;padding:0.6rem 0.75rem;border-radius:6px;background:var(--acad-surface,#ffffff);border:1px solid var(--acad-border,#cbd5e1);color:var(--acad-text,#0f172a);overflow-x:auto;max-width:100%;box-sizing:border-box;margin:0;}
@media print{
  .masthead,.sidebar,.page__footer,.calc-presets,.calc-actions,.lab-jump-nav,.calc-load-iso,.calc-cite-btns{display:none !important;}
  .page__content{width:100% !important;margin:0 !important;padding:0 !important;}
  .calc-cite-bib{white-space:pre-wrap;overflow-wrap:anywhere;overflow:visible;}
  .calc-print-watermark{display:block;border:2px solid #000;padding:0.5rem;font-weight:700;text-align:center;margin-top:1rem;font-size:0.85rem;}
}
</style>

<script>
(function(){
  var LN2 = Math.LN2;
  var YEAR_DAYS = 365.2422;
  var ISOTOPES = {
    {% for iso in site.data.radionuclides_clinical %}
    "{{ iso.id }}": {
      id: "{{ iso.id }}",
      symbol: "{{ iso.symbol }}",
      name: "{{ iso.name }}",
      hlH: {{ iso.half_life_hours }},
      hlVal: {{ iso.half_life_val }},
      hlUnit: "{{ iso.half_life_unit }}",
      hlDisp: "{{ iso.half_life_display }}",
      variant: "{{ iso.variant_note }}",
      skFactor: {% if iso.sk_factor_u_per_mci %}{{ iso.sk_factor_u_per_mci }}{% else %}null{% endif %},
      isBrachy: {% if iso.is_brachy %}true{% else %}false{% endif %}
    }{% unless forloop.last %},{% endunless %}
    {% endfor %}
  };

  function fmt(x, d){
    if(!isFinite(x)) return "—";
    if(Math.abs(x) >= 1e6 || (Math.abs(x) > 0 && Math.abs(x) < 1e-3)){
      return x.toExponential(4);
    }
    return x.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  }

  function clearDecay(msg){
    var err = document.getElementById("dk-error");
    err.textContent = msg;
    err.hidden = false;
    document.getElementById("dk-warn").hidden = true;
    document.getElementById("dk-out-primary").textContent = "—";
    document.getElementById("dk-out-df").textContent = "—";
    document.getElementById("dk-out-equiv").textContent = "—";
    document.getElementById("dk-out-lambda").textContent = "—";
  }

  function updateDecay(){
    var iso = ISOTOPES[document.getElementById("dk-iso").value];
    var a0 = parseFloat(document.getElementById("dk-a0").value);
    var unit = document.getElementById("dk-unit").value;
    var tmode = document.getElementById("dk-tmode").value;
    var err = document.getElementById("dk-error");
    var warn = document.getElementById("dk-warn");
    err.hidden = true;
    warn.hidden = true;

    if(!isFinite(a0) || a0 <= 0 || a0 > 1e9){
      clearDecay("Invalid input: Initial quantity must be > 0 and <= 1e9.");
      return;
    }

    var tHours = NaN;
    if(tmode === "numeric"){
      var tval = parseFloat(document.getElementById("dk-tval").value);
      var tunit = document.getElementById("dk-tunit").value;
      if(!isFinite(tval)){ clearDecay("Invalid elapsed time."); return; }
      if(tunit === "min"){ tHours = tval / 60.0; }
      else if(tunit === "h"){ tHours = tval; }
      else if(tunit === "d"){ tHours = tval * 24.0; }
      else { tHours = tval * YEAR_DAYS * 24.0; }
    } else {
      var s0 = document.getElementById("dk-dt0").value;
      var s1 = document.getElementById("dk-dt1").value;
      var tz = document.getElementById("dk-tz").value;
      if(!s0 || !s1){ clearDecay("Please select both reference and target date/time."); return; }
      var ms0 = (tz === "UTC") ? Date.parse(s0 + "Z") : Date.parse(s0);
      var ms1 = (tz === "UTC") ? Date.parse(s1 + "Z") : Date.parse(s1);
      if(!isFinite(ms0) || !isFinite(ms1)){ clearDecay("Invalid date/time format."); return; }
      tHours = (ms1 - ms0) / 3600000.0;
    }

    var nHL = tHours / iso.hlH;
    if(!isFinite(nHL) || Math.abs(nHL) > 100.0){
      clearDecay("Fail-closed bound: |t / T1/2| exceeds 100 half-lives (prevents floating-point overflow/underflow).");
      return;
    }
    if(nHL < -5.0){
      warn.textContent = "Back-decay warning: elapsed time is more than 5 half-lives before reference (" + nHL.toFixed(2) + " T1/2); tiny half-life uncertainties amplify exponentially.";
      warn.hidden = false;
    } else if(iso.id === "Ac-225"){
      warn.textContent = "Note: ²²⁵Ac decays through a 4-α daughter cascade; this calculation tracks parent ²²⁵Ac decay only.";
      warn.hidden = false;
    }

    var df = Math.exp(-LN2 * nHL);
    var at = a0 * df;

    document.getElementById("dk-out-primary").textContent = fmt(at, 4) + " " + unit;
    document.getElementById("dk-out-df").textContent = fmt(df, 6) + " (" + fmt(df * 100.0, 2) + "%)";
    document.getElementById("dk-out-hlcount").textContent = "Elapsed: " + fmt(nHL, 4) + " half-lives (" + fmt(tHours / 24.0, 3) + " d = " + fmt(tHours, 2) + " h)";

    if(unit === "U"){
      document.getElementById("dk-out-equiv").textContent = fmt(at, 3) + " µGy·m²/h (= cGy·cm²/h)";
      document.getElementById("dk-out-exactnote").textContent = "Exact S_K(t) decay in Air-Kerma Strength units (TG-43U1).";
    } else {
      var mci = (unit === "Ci") ? at * 1000.0 : (unit === "mCi") ? at : (unit === "GBq") ? (at / 0.037) : (at / 37.0);
      var gbq = mci * 0.037;
      var eqText = fmt(gbq, 3) + " GBq · " + fmt(mci, 2) + " mCi";
      if(iso.skFactor !== null){
        eqText += " (approx. " + fmt(mci * iso.skFactor, 1) + " U)";
      }
      document.getElementById("dk-out-equiv").textContent = eqText;
      document.getElementById("dk-out-exactnote").textContent = (iso.skFactor !== null) ? "1 Ci = 37 GBq exact; S_K [U] estimate is approximate/vendor-dependent." : "Exact SI identity: 1 Ci = 37 GBq = 3.7×10¹⁰ Bq.";
    }

    var lamNative = LN2 / iso.hlVal;
    document.getElementById("dk-out-lambda").textContent = fmt(lamNative, 6) + " " + iso.hlUnit + "⁻¹";
    document.getElementById("dk-out-source").textContent = iso.variant;

    /* Update inline SVG exponential curve (0 to 4 T1/2) */
    var pts = [];
    for(var i = 0; i <= 40; i++){
      var f = (i / 40.0) * 4.0;
      var x = 60.0 + (f / 4.0) * 550.0;
      var y = 215.0 - Math.exp(-LN2 * f) * 190.0;
      pts.push((i === 0 ? "M " : "L ") + x.toFixed(1) + " " + y.toFixed(1));
    }
    document.getElementById("dk-svg-path").setAttribute("d", pts.join(" "));
    var dot = document.getElementById("dk-svg-pt");
    var lbl = document.getElementById("dk-svg-pt-lbl");
    if(nHL >= 0 && nHL <= 4.0){
      var px = 60.0 + (nHL / 4.0) * 550.0;
      var py = 215.0 - df * 190.0;
      dot.setAttribute("cx", px.toFixed(1));
      dot.setAttribute("cy", py.toFixed(1));
      dot.style.display = "inline";
      lbl.setAttribute("x", (px > 470 ? px - 140 : px + 10).toFixed(1));
      lbl.setAttribute("y", Math.max(38, py - 8).toFixed(1));
      lbl.textContent = "t = " + nHL.toFixed(2) + " T½ (" + (df * 100).toFixed(1) + "%)";
    } else {
      dot.style.display = "none";
      lbl.setAttribute("x", "320");
      lbl.setAttribute("y", "48");
      lbl.textContent = (nHL < 0 ? "Back-decay: t = " : "Beyond 4 T½: t = ") + nHL.toFixed(2) + " T½ (" + (df * 100).toFixed(1) + "%)";
    }
    var uLbl = iso.hlUnit;
    document.getElementById("dk-svg-x1").textContent = "1 T½ (" + (iso.hlVal).toFixed(1) + " " + uLbl + ")";
    document.getElementById("dk-svg-x2").textContent = "2 T½ (" + (iso.hlVal * 2).toFixed(1) + " " + uLbl + ")";
    document.getElementById("dk-svg-x3").textContent = "3 T½ (" + (iso.hlVal * 3).toFixed(1) + " " + uLbl + ")";
  }

  function updateSK(){
    var id = document.getElementById("sk-iso").value;
    var iso = ISOTOPES[id];
    var dir = document.getElementById("sk-dir").value;
    var val = parseFloat(document.getElementById("sk-val").value);
    var customG = parseFloat(document.getElementById("sk-custom-gamma").value);
    var err = document.getElementById("sk-error");
    err.hidden = true;
    document.getElementById("sk-in-unit-lbl").textContent = (dir === "a2sk") ? "mCi" : "U";

    var gamma = (isFinite(customG) && customG > 0) ? customG : iso.skFactor;
    if(!isFinite(val) || val <= 0 || val > 1e9){
      err.textContent = "Invalid input: Value must be > 0 and <= 1e9.";
      err.hidden = false;
      document.getElementById("sk-out-u").textContent = "—";
      document.getElementById("sk-out-a").textContent = "—";
    } else if(gamma === null){
      err.textContent = iso.symbol + " is S_K-only per AAPM TG-43U1S1 / TG-229 (no universal apparent-activity constant). Enter a vendor/certificate Γ_eff [U/mCi] override to illustrate conversion.";
      err.hidden = false;
      document.getElementById("sk-out-u").textContent = (dir === "sk2a") ? (fmt(val, 2) + " U") : "— (S_K-only)";
      document.getElementById("sk-out-a").textContent = "— (S_K-only)";
    } else {
      var uVal = (dir === "a2sk") ? (val * gamma) : val;
      var mciVal = (dir === "a2sk") ? val : (val / gamma);
      document.getElementById("sk-out-u").textContent = fmt(uVal, 2) + " U";
      document.getElementById("sk-out-u-sub").textContent = fmt(uVal, 2) + " µGy·m²/h (Γ = " + gamma.toFixed(3) + " U/mCi)";
      document.getElementById("sk-out-a").textContent = fmt(mciVal, 2) + " mCi (" + fmt(mciVal / 1000.0, 4) + " Ci)";
      document.getElementById("sk-out-a-sub").textContent = fmt(mciVal * 0.037, 3) + " GBq · Illustrative only (prescribe in S_K [U])";
    }

    /* HDR exchange interval */
    var exErr = document.getElementById("ex-error");
    exErr.hidden = true;
    var ex0 = parseFloat(document.getElementById("ex-a0").value);
    var exF = parseFloat(document.getElementById("ex-floor").value);
    if(!isFinite(ex0) || !isFinite(exF) || ex0 <= 0 || exF <= 0 || exF >= ex0){
      exErr.textContent = "Exchange floor must be > 0 and strictly less than initial source strength.";
      exErr.hidden = false;
      document.getElementById("ex-days").textContent = "—";
    } else {
      var days = (iso.hlH / 24.0) * Math.log(ex0 / exF) / LN2;
      document.getElementById("ex-days").textContent = fmt(days, 2) + " days (" + fmt(days / 30.437, 2) + " mo)";
    }
  }

  function updateMIRD(){
    var id = document.getElementById("mird-iso").value;
    var iso = ISOTOPES[id];
    var a0 = parseFloat(document.getElementById("mird-a0").value);
    var physOnly = document.getElementById("mird-phys-only").checked;
    var tbiolEl = document.getElementById("mird-tbiol");
    var tbiol = parseFloat(tbiolEl.value);
    var err = document.getElementById("mird-error");
    err.hidden = true;
    tbiolEl.disabled = physOnly;
    document.getElementById("mird-ac225-warn").hidden = (id !== "Ac-225");

    if(!isFinite(a0) || a0 <= 0 || a0 > 1e9){
      err.textContent = "Source-region initial activity A(r_S, 0) must be > 0.";
      err.hidden = false;
      document.getElementById("mird-teff").textContent = "—";
      document.getElementById("mird-tiac").textContent = "—";
      document.getElementById("mird-atilde").textContent = "—";
      document.getElementById("mird-bqs").textContent = "—";
      return;
    }
    var teffH;
    if(physOnly){
      teffH = iso.hlH;
    } else {
      if(!isFinite(tbiol) || tbiol <= 0){
        err.textContent = "Biological half-life T_biol must be > 0 hours (or check Physical decay only).";
        err.hidden = false;
        document.getElementById("mird-teff").textContent = "—";
        document.getElementById("mird-tiac").textContent = "—";
        document.getElementById("mird-atilde").textContent = "—";
        document.getElementById("mird-bqs").textContent = "—";
        return;
      }
      teffH = (iso.hlH * tbiol) / (iso.hlH + tbiol);
    }
    var tiacH = teffH / LN2;
    var atildeMBqh = a0 * tiacH;
    var bqs = atildeMBqh * 3.6e9;
    document.getElementById("mird-teff").textContent = fmt(teffH, 3) + " h (" + fmt(teffH / 24.0, 3) + " d)";
    document.getElementById("mird-tiac").textContent = fmt(tiacH, 3) + " h";
    document.getElementById("mird-atilde").textContent = fmt(atildeMBqh, 2) + " MBq·h (" + fmt(atildeMBqh / 1000.0, 4) + " GBq·h)";
    document.getElementById("mird-bqs").textContent = bqs.toExponential(4) + " Bq·s (total disintegrations)";
  }

  ["dk-iso","dk-a0","dk-unit","dk-tmode","dk-tval","dk-tunit","dk-dt0","dk-dt1","dk-tz"].forEach(function(id){
    var el = document.getElementById(id);
    if(el){
      el.addEventListener("input", updateDecay);
      el.addEventListener("change", function(){
        if(id === "dk-tmode"){
          var isNum = (el.value === "numeric");
          document.getElementById("dk-numeric-row").hidden = !isNum;
          document.getElementById("dk-datetime-row").hidden = isNum;
        }
        updateDecay();
      });
    }
  });
  ["sk-iso","sk-dir","sk-val","sk-custom-gamma","ex-a0","ex-floor"].forEach(function(id){
    var el = document.getElementById(id);
    if(el){ el.addEventListener("input", updateSK); el.addEventListener("change", updateSK); }
  });
  ["mird-iso","mird-a0","mird-tbiol","mird-phys-only"].forEach(function(id){
    var el = document.getElementById(id);
    if(el){ el.addEventListener("input", updateMIRD); el.addEventListener("change", updateMIRD); }
  });

  var presets = {
    ir192: { iso:"Ir-192", a0:"10.000", unit:"Ci", tval:"73.829", tunit:"d" },
    lu177: { iso:"Lu-177", a0:"7.400", unit:"GBq", tval:"48", tunit:"h" },
    i125:  { iso:"I-125",  a0:"0.450", unit:"U",  tval:"59.407", tunit:"d" },
    ac225: { iso:"Ac-225", a0:"8.000", unit:"MBq",tval:"9.920",  tunit:"d" },
    f18:   { iso:"F-18",   a0:"370.0", unit:"MBq",tval:"-2",     tunit:"h" }
  };
  document.querySelectorAll("[data-preset]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var pr = presets[btn.getAttribute("data-preset")];
      document.getElementById("dk-iso").value = pr.iso;
      document.getElementById("dk-a0").value = pr.a0;
      document.getElementById("dk-unit").value = pr.unit;
      document.getElementById("dk-tmode").value = "numeric";
      document.getElementById("dk-numeric-row").hidden = false;
      document.getElementById("dk-datetime-row").hidden = true;
      document.getElementById("dk-tval").value = pr.tval;
      document.getElementById("dk-tunit").value = pr.tunit;
      updateDecay();
    });
  });

  document.querySelectorAll(".calc-load-iso").forEach(function(btn){
    btn.addEventListener("click", function(){
      var id = btn.getAttribute("data-load-iso");
      var iso = ISOTOPES[id];
      document.getElementById("dk-iso").value = id;
      document.getElementById("dk-tmode").value = "numeric";
      document.getElementById("dk-numeric-row").hidden = false;
      document.getElementById("dk-datetime-row").hidden = true;
      document.getElementById("dk-tval").value = String(iso.hlVal);
      document.getElementById("dk-tunit").value = iso.hlUnit;
      updateDecay();
      document.getElementById("calc-decay").scrollIntoView({ behavior: "smooth" });
    });
  });

  document.getElementById("dk-copy-btn").addEventListener("click", function(){
    var iso = ISOTOPES[document.getElementById("dk-iso").value];
    var summary = [
      "EDUCATIONAL SIMULATION ONLY — NOT FDA-CLEARED — NOT FOR CLINICAL CALIBRATION OR PATIENT CARE",
      "Source: https://thanhtaiduong.com/research/brachytherapy-radiotheranostics-decay-calculator/",
      "Isotope: " + iso.symbol + " (" + iso.name + ", T1/2 = " + iso.hlDisp + "; " + iso.variant + ")",
      "Decayed Quantity: " + document.getElementById("dk-out-primary").textContent,
      "Decay Factor: " + document.getElementById("dk-out-df").textContent,
      "Equivalents: " + document.getElementById("dk-out-equiv").textContent
    ].join("\n");
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(summary).then(function(){
        var st = document.getElementById("dk-copy-status");
        st.textContent = "Copied educational summary!";
        setTimeout(function(){ st.textContent = ""; }, 2000);
      });
    }
  });
  document.getElementById("dk-print-btn").addEventListener("click", function(){ window.print(); });

  function wireDkCite(btnId, srcId, label){
    var b = document.getElementById(btnId);
    if(!b) return;
    b.addEventListener("click", function(){
      var txt = document.getElementById(srcId).innerText;
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(txt).then(function(){ b.textContent = "Copied!"; setTimeout(function(){ b.textContent = label; }, 1800); });
      }
    });
  }
  wireDkCite("dk-copy-apa", "dk-apa-txt", "Copy APA");
  wireDkCite("dk-copy-bib", "dk-bib-txt", "Copy BibTeX");

  updateDecay();
  updateSK();
  updateMIRD();
})();
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": "https://thanhtaiduong.com/research/brachytherapy-radiotheranostics-decay-calculator/#app",
      "name": "Brachytherapy & RPT Decay, Air-Kerma & MIRD Calculator",
      "url": "https://thanhtaiduong.com/research/brachytherapy-radiotheranostics-decay-calculator/",
      "applicationCategory": "EducationalApplication",
      "applicationSubCategory": "Medical Physics Calculator",
      "operatingSystem": "Any (Web Browser)",
      "browserRequirements": "HTML5; progressive enhancement with JavaScript",
      "isAccessibleForFree": true,
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      "featureList": [
        "Radioactive decay and pre-calibration back-decay for 14 NuDat 3 clinical isotopes",
        "Brachytherapy Air-Kerma Strength (S_K in U) converter and HDR source-exchange estimator",
        "MIRD Pamphlet No. 21 effective half-life, TIAC, and Time-Integrated Activity calculator",
        "100% client-side zero-PHI computation with interactive SVG decay plot"
      ],
      "author": { "@id": "https://thanhtaiduong.com/#person" }
    },
    {
      "@type": "TechArticle",
      "@id": "https://thanhtaiduong.com/research/brachytherapy-radiotheranostics-decay-calculator/#article",
      "headline": "Brachytherapy & RPT Decay, Air-Kerma & MIRD Calculator",
      "description": "Free brachytherapy & radiotheranostics decay calculator for 14 isotopes (Ir-192, Lu-177, Ac-225, I-125): back-decay, air-kerma strength, and MIRD activity.",
      "proficiencyLevel": "Expert",
      "inLanguage": "en-US",
      "datePublished": "2026-12-19T00:00:00Z",
      "dateModified": "2026-12-19T00:00:00Z",
      "image": "https://thanhtaiduong.com/images/labs/3d-egs-brachy-hdr-cervical-dosimetry.jpg",
      "mainEntityOfPage": "https://thanhtaiduong.com/research/brachytherapy-radiotheranostics-decay-calculator/",
      "author": { "@id": "https://thanhtaiduong.com/#person" },
      "publisher": { "@id": "https://thanhtaiduong.com/#person" },
      "isPartOf": { "@id": "https://thanhtaiduong.com/#website" },
      "keywords": [
        "Ir-192 decay calculator",
        "Lu-177 decay calculator",
        "air-kerma strength to mCi converter",
        "MIRD time-integrated activity calculator",
        "effective half-life calculator",
        "Ac-225 decay",
        "brachytherapy physics"
      ],
      "citation": [
        "https://doi.org/10.1118/1.1646040",
        "https://doi.org/10.1118/1.3703892",
        "https://doi.org/10.2967/jnumed.108.056036",
        "https://doi.org/10.1002/acm2.70144",
        "https://doi.org/10.1002/acm2.70627",
        "https://doi.org/10.3389/fonc.2025.1600821"
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://thanhtaiduong.com/" },
        { "@type": "ListItem", "position": 2, "name": "Research", "item": "https://thanhtaiduong.com/research/" },
        { "@type": "ListItem", "position": 3, "name": "Brachytherapy & RPT Decay Calculator", "item": "https://thanhtaiduong.com/research/brachytherapy-radiotheranostics-decay-calculator/" }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Why does AAPM TG-43U1 require Air-Kerma Strength (S_K in U) instead of apparent activity (mCi or Ci)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Air-Kerma Strength (S_K, in units of 1 U = 1 uGy*m2/h = 1 cGy*cm2/h) directly quantifies the photon air-kerma rate outside the encapsulated source in vacuum and is traceable to NIST/ADCL primary standards. Apparent activity depends on an assumed exposure-rate constant and source encapsulation geometry, so relying on apparent activity introduces systematic dose-calculation inconsistencies across seed and HDR wire models."
          }
        },
        {
          "@type": "Question",
          "name": "Why do Lu-177 half-life tables show 6.6443 days in NuDat 3 versus 6.647 days in DDEP?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nuclear data committees periodically re-evaluate experimental half-life measurements: NNDC NuDat 3 / IAEA LiveChart lists 6.6443 days (159.46 h), whereas DDEP historically lists 6.647 days. Over a 14-day clinical shipping or dosimetry interval, the difference is approximately 0.06%—small, yet precision dosimetry protocols should always state the exact evaluation source and match the calibration certificate."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between MIRD Time-Integrated Activity (Ã) and TIAC (ã)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Under MIRD Pamphlet No. 21 (Bolch et al., 2009), Time-Integrated Activity Ã (historically cumulated activity, in MBq*h or Bq*s) is the total number of nuclear transformations occurring in a source region over time, while the Time-Integrated Activity Coefficient ã = Ã / A0 (historically residence time tau, in hours) normalizes Ã by initial or administered activity. For an idealized mono-exponential source region with instantaneous uptake, ã = T_eff / ln(2) ~= 1.4427 * T_eff."
          }
        },
        {
          "@type": "Question",
          "name": "Why is a single mono-exponential decay calculation inadequate for Ac-225 internal dosimetry?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Actinium-225 (T1/2 = 9.920 d) decays through four alpha-emitting and two beta-emitting progeny (Fr-221, At-217, Bi-213, Po-213/Tl-209, Pb-209). Nuclear recoil during alpha emission exceeds chemical chelation bond energies, releasing free daughters—especially Bi-213 (T1/2 = 45.6 min)—that redistribute to kidneys and off-target organs, violating single-compartment parent-only MIRD assumptions."
          }
        }
      ]
    }
  ]
}
</script>
