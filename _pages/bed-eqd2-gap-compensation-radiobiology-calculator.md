---
layout: single
title: "Radiotherapy Gap Compensation (RCR/Dale), EBRT+HDR Boost & BED/EQD2"
seo_title: "Radiotherapy Gap Compensation (RCR/Dale), EBRT+HDR & BED/EQD2"
permalink: /research/bed-eqd2-gap-compensation-radiobiology-calculator/
author_profile: true
og_image: "labs/bed-eqd2-calculator-ebrt-hdr-brachytherapy.jpg"
description: "Free RCR/Dale radiotherapy treatment gap compensation, multi-phase EBRT + HDR boost, re-irradiation recovery & LQ BED/EQD2 educational workbench."
---

<nav aria-label="Breadcrumb" class="rb-breadcrumb">
  <a href="/">Home</a> <span aria-hidden="true">/</span>
  <a href="/research/">Research</a> <span aria-hidden="true">/</span>
  <span>BED, EQD2, EBRT-HDR Boost &amp; Gap Compensation Calculator</span>
</nav>

<p class="section-kicker">EDUCATIONAL &amp; ACADEMIC RADIOBIOLOGY WORKBENCH · THANH-TAI DUONG, PH.D. · THERAPEUTIC MEDICAL PHYSICIST &amp; BRACHYTHERAPY AMP</p>

<div class="rb-badge-row" role="note" aria-label="Model type and privacy assurances">
  <span class="rb-pill-model">Model Type: Analytical Physics Model (Linear-Quadratic)</span>
  <span class="rb-pill-privacy">100% Client-Side · Zero Server Upload · Zero PHI Accepted — Do Not Enter Patient Identifiers</span>
</div>

<div class="rb-disclaimer-top" role="note" aria-label="Educational and non-clinical disclaimer">
  <strong>Educational &amp; Non-Clinical Notice:</strong> This browser-based Linear-Quadratic (LQ) radiobiology workbench is provided strictly for medical physics education, teaching, and literature cross-checking. It is <strong>NOT FDA-cleared</strong>, <strong>NOT CE-marked</strong>, <strong>NOT a Software as a Medical Device (SaMD)</strong>, and <strong>not</strong> validated clinical treatment-planning software or medical advice. Clinical prescriptions, gap compensations, and re-irradiation constraints must always be governed by the radiation oncologist, Qualified Medical Physicist (QMP), and institutional QA policies. Standard LQ formulations carry known uncertainties above 8–10 Gy/fx, for incomplete repair intervals (&lt;6–8 h), and across heterogeneous organ recovery.
</div>

<div class="research-note">
  <strong>Answer-First Summary:</strong> This free, zero-login client-side workbench unites three daily clinical radiobiology calculations in one audited interface (for a fast single-screen GEC-ESTRO converter, see also our <a href="/bed-eqd2/"><strong>Visual EQD2 &amp; BED Calculator →</strong></a>): (1) <strong>BED, EQD2 &amp; Isoeffective Fractionation Converter</strong> (Fowler 1989) with simultaneous Late-OAR (&alpha;/&beta; = 3 Gy, 100%-dose comparison) and ultra-hypofractionation guardrails; (2) <strong>Multi-Phase EBRT + HDR Brachytherapy Boost &amp; Re-Irradiation Accumulator</strong> (GEC-ESTRO / EMBRACE-I / ABS) with separate <strong>Phase 2 OAR <em>D</em><sub>2cm&sup3;</sub></strong> physical dose and optional OAR recovery factor <em>R</em>; and (3) <strong>Unscheduled Treatment Gap Compensation</strong> (RCR 2019 / Dale et al. 2002) distinguishing RCR Priority 1 (maintaining planned time <em>T</em><sub>plan</sub> with zero extra fractions) from Option A (extra fractions within extended time) and Option B (raising remaining dose/fx), displaying the exact Late-OAR EQD2 penalty for both. Companion Python package: <code>pip install radiobio-plan-eval</code> (<a href="https://pypi.org/project/radiobio-plan-eval/" target="_blank" rel="noopener">PyPI</a> · <a href="https://github.com/thanhtaiphys/Biological-model-for-breast-cancer" target="_blank" rel="noopener">GitHub</a> · <a href="https://colab.research.google.com/github/thanhtaiphys/Biological-model-for-breast-cancer/blob/main/notebooks/quickstart_colab.ipynb" target="_blank" rel="noopener">Open in Colab</a>).
</div>

<div class="lab-jump-nav" aria-label="Section navigation">
  <a class="lab-jump-pill" href="#mod-bed">1. BED / EQD2 Converter</a>
  <a class="lab-jump-pill" href="#mod-hdr">2. EBRT + HDR / Re-Irradiation</a>
  <a class="lab-jump-pill" href="#mod-gap">3. Treatment Gap Compensation</a>
  <a class="lab-jump-pill" href="#ab-table">&alpha;/&beta; Reference Table</a>
  <a class="lab-jump-pill" href="#rb-faqs">FAQs</a>
  <a class="lab-jump-pill" href="#cite-tool">Cite &amp; Primary DOIs</a>
</div>

---

<h2 id="mod-bed">1. BED, EQD2 &amp; Isoeffective Schedule Converter (Timeless LQ Model)</h2>

<div class="rb-card" id="rb-engine">
  <div class="rb-preset-bar" role="group" aria-label="Radiobiology presets">
    <span class="rb-preset-lbl">Presets:</span>
    <button type="button" class="rb-chip" data-rpreset="prostate">Prostate CHHiP (60/20, &alpha;/&beta;=1.5)</button>
    <button type="button" class="rb-chip" data-rpreset="breast">Breast Hypofrac (40.05/15, &alpha;/&beta;=4)</button>
    <button type="button" class="rb-chip" data-rpreset="hn">H&amp;N SCC (70/35, &alpha;/&beta;=10)</button>
    <button type="button" class="rb-chip" data-rpreset="sbrt">Lung SBRT (50/5, &alpha;/&beta;=10)</button>
    <button type="button" class="rb-chip" data-rpreset="cord">Spinal Cord OAR (45/25, &alpha;/&beta;=2)</button>
  </div>

  <p class="rb-note-inline"><em>Model Scope:</em> Uses the timeless LQ model (no repopulation term—use Module 3 when overall treatment time changes materially in rapidly proliferating tumors). The Late OAR EQD2 comparison evaluates a reference OAR receiving <strong>100% of the prescription physical dose</strong> under each schedule.</p>

  <div class="rb-grid">
    <label class="rb-field"><span>Total Dose <em>D</em> (Gy)</span><input type="number" id="rb-d" value="60.0" step="0.1" min="0.1" max="500"></label>
    <label class="rb-field"><span>Fractions <em>n</em> (integer)</span><input type="number" id="rb-n" value="20" step="1" min="1" max="200"></label>
    <label class="rb-field"><span>Tissue &alpha;/&beta; (Gy)</span><input type="number" id="rb-ab" value="1.5" step="0.1" min="0.5" max="30"></label>
    <label class="rb-field"><span>Comparison Late OAR &alpha;/&beta; (Gy)</span><input type="number" id="rb-aboar" value="3.0" step="0.1" min="0.5" max="30"></label>
    <label class="rb-field"><span>Target Isoeffective Fractions <em>n</em><sub>new</sub> (integer)</span><input type="number" id="rb-nnew" value="39" step="1" min="1" max="200"></label>
  </div>

  <div id="rb-m1-err" class="rb-alert-err" role="alert" hidden></div>
  <div id="rb-m1-warn" class="rb-alert-warn" role="status" hidden></div>

  <div class="rb-kpi-grid" aria-live="polite">
    <div class="rb-kpi"><div class="rb-kpi-lbl">Dose / Fraction (<em>d</em>)</div><div class="rb-kpi-val" id="out-m1-dfx">3.00 Gy/fx</div><div class="rb-kpi-sub">Current schedule</div></div>
    <div class="rb-kpi"><div class="rb-kpi-lbl">BED (at &alpha;/&beta;)</div><div class="rb-kpi-val" id="out-m1-bed">180.00 Gy BED</div><div class="rb-kpi-sub" id="out-m1-bed-sub">BED<sub>1.5</sub></div></div>
    <div class="rb-kpi"><div class="rb-kpi-lbl">EQD2 (at &alpha;/&beta;)</div><div class="rb-kpi-val" id="out-m1-eqd2">77.14 Gy</div><div class="rb-kpi-sub" id="out-m1-eqd2-sub">EQD2<sub>1.5</sub></div></div>
    <div class="rb-kpi"><div class="rb-kpi-lbl">Isoeffective Schedule</div><div class="rb-kpi-val" id="out-m1-iso">77.45 Gy / 39 fx</div><div class="rb-kpi-sub" id="out-m1-iso-sub">1.986 Gy/fx (same BED)</div></div>
    <div class="rb-kpi"><div class="rb-kpi-lbl">Late OAR EQD2 (Current, 100% Rx)</div><div class="rb-kpi-val" id="out-m1-oar-cur">72.00 Gy</div><div class="rb-kpi-sub" id="out-m1-oar-cur-sub">at &alpha;/&beta; = 3.0 Gy</div></div>
    <div class="rb-kpi"><div class="rb-kpi-lbl">Late OAR EQD2 (Isoeffective, 100% Rx)</div><div class="rb-kpi-val" id="out-m1-oar-new">77.24 Gy</div><div class="rb-kpi-sub" id="out-m1-oar-delta">&Delta; OAR: -5.24 Gy (current spares OAR)</div></div>
  </div>

  <div class="rb-svg-wrap">
    <div class="rb-svg-title">EQD2 Sensitivity Across &alpha;/&beta; (1.5–10 Gy): Current Schedule (Solid Teal) vs. Isoeffective Comparison (Dashed Blue)</div>
    <svg id="rb-svg" width="640" height="218" viewBox="0 0 640 218" role="img" aria-label="EQD2 sensitivity curve across alpha over beta ratios from 1.5 to 10 Gy">
      <title>EQD2 Sensitivity Across Tissue alpha/beta Ratios</title>
      <desc>Compares EQD2 of the current schedule against the BED-matched isoeffective schedule from alpha/beta 1.5 to 10.0 Gy.</desc>
      <line x1="56" y1="20" x2="56" y2="175" stroke="var(--acad-border-strong,#94a3b8)" stroke-width="1"/>
      <line x1="56" y1="175" x2="615" y2="175" stroke="var(--acad-border-strong,#94a3b8)" stroke-width="1"/>
      <path id="rb-svg-cur" class="rb-svg-line-cur" fill="none" stroke-width="2.6" d="M56.0,46.1 L72.4,56.5 L88.9,65.6 L105.3,73.6 L121.8,80.8 L138.2,87.2 L154.6,92.9 L171.1,98.2 L187.5,102.9 L204.0,107.2 L220.4,111.2 L236.9,114.8 L253.3,118.2 L269.7,121.3 L286.2,124.2 L302.6,126.9 L319.1,129.4 L335.5,131.8 L351.9,134.0 L368.4,136.0 L384.8,138.0 L401.3,139.8 L417.7,141.6 L434.1,143.2 L450.6,144.8 L467.0,146.2 L483.5,147.6 L499.9,149.0 L516.4,150.3 L532.8,151.5 L549.2,152.6 L565.7,153.7 L582.1,154.8 L598.6,155.8 L615.0,156.8"/>
      <path id="rb-svg-new" class="rb-svg-line-new" fill="none" stroke-width="2.2" stroke-dasharray="6,4" d="M56.0,46.1 L72.4,45.9 L88.9,45.7 L105.3,45.6 L121.8,45.4 L138.2,45.3 L154.6,45.2 L171.1,45.1 L187.5,45.0 L204.0,44.9 L220.4,44.9 L236.9,44.8 L253.3,44.7 L269.7,44.7 L286.2,44.6 L302.6,44.6 L319.1,44.5 L335.5,44.5 L351.9,44.5 L368.4,44.4 L384.8,44.4 L401.3,44.4 L417.7,44.3 L434.1,44.3 L450.6,44.3 L467.0,44.2 L483.5,44.2 L499.9,44.2 L516.4,44.2 L532.8,44.1 L549.2,44.1 L565.7,44.1 L582.1,44.1 L598.6,44.1 L615.0,44.0"/>
      <circle id="rb-svg-pt" cx="56.0" cy="46.1" r="4.5" fill="#b45309"/>
      <text id="rb-svg-ymin" x="48" y="178" text-anchor="end" font-size="11" fill="var(--acad-muted,#475569)">63</text>
      <text id="rb-svg-ymax" x="48" y="26" text-anchor="end" font-size="11" fill="var(--acad-muted,#475569)">80</text>
      <text x="56" y="195" text-anchor="middle" font-size="11" fill="var(--acad-muted,#475569)">1.5 Gy</text>
      <text x="220" y="195" text-anchor="middle" font-size="11" fill="var(--acad-muted,#475569)">4.0 Gy</text>
      <text x="418" y="195" text-anchor="middle" font-size="11" fill="var(--acad-muted,#475569)">7.0 Gy</text>
      <text x="615" y="195" text-anchor="end" font-size="11" fill="var(--acad-muted,#475569)">10.0 Gy</text>
      <text x="335" y="212" text-anchor="middle" font-size="11" font-weight="600" fill="var(--acad-muted,#475569)">Tissue &alpha;/&beta; Ratio (Gy)</text>
    </svg>
  </div>

  <div class="rb-actions">
    <button type="button" id="rb-copy-url" class="rb-chip">Copy Shareable Link (All 24 Inputs)</button>
    <button type="button" id="rb-print-btn" class="rb-chip">Print 1-Page Cheat Sheet</button>
    <span id="rb-copy-status" class="rb-status-msg" aria-live="polite"></span>
  </div>
</div>

---

<h2 id="mod-hdr">2. Multi-Phase EBRT + HDR Brachytherapy Boost &amp; Re-Irradiation EQD2</h2>

<div class="rb-card">
  <div class="rb-preset-bar" role="group" aria-label="Multi-phase boost presets">
    <span class="rb-preset-lbl">Boost Presets:</span>
    <button type="button" class="rb-chip" data-hpreset="cervix">Cervix EBRT + HDR (45/25 + 28/4; OAR D2cc 18/4)</button>
    <button type="button" class="rb-chip" data-hpreset="prostate_hdr">Prostate EBRT + HDR (46/23 + 15/1; OAR 10/1)</button>
    <button type="button" class="rb-chip" data-hpreset="breast_boost">Breast + EBRT Boost (40.05/15 + 10/5)</button>
    <button type="button" class="rb-chip" data-hpreset="reirr">Re-Irradiation Example (30/10 + Prior 50/25, R=50%)</button>
  </div>

  <p class="rb-note-inline"><em>GEC-ESTRO / ABS &amp; Re-Irradiation Physics Scope:</em> Because HDR brachytherapy has a steep 1/<em>r</em>&sup2; dose gradient, enter the <strong>Phase 2 OAR physical dose (<em>D</em><sub>2,OAR</sub>, e.g., <em>D</em><sub>2cm&sup3;</sub>)</strong> separately from the target prescription <em>D</em><sub>2</sub> (HR-CTV <em>D</em><sub>90</sub>). Uniform EBRT + HDR summation assumes worst-case spatial hotspot overlap and identical fraction geometry (sum fraction-by-fraction clinically when implant/OAR anatomy changes). Optional prior-course recovery <em>R</em> applies <strong>only to prior OAR EQD2</strong> as an illustrative, organ- and interval-dependent literature assumption—never assume uniform recovery clinically.</p>

  <div class="rb-grid">
    <label class="rb-field"><span>Phase 1 EBRT Dose <em>D</em><sub>1</sub> (Gy)</span><input type="number" id="h-d1" value="45.0" step="0.1" min="0" max="200"></label>
    <label class="rb-field"><span>Phase 1 Fractions <em>n</em><sub>1</sub> (integer)</span><input type="number" id="h-n1" value="25" step="1" min="1" max="200"></label>
    <label class="rb-field"><span>Phase 2 Target Boost/HDR <em>D</em><sub>2</sub> (Gy)</span><input type="number" id="h-d2" value="28.0" step="0.1" min="0" max="200"></label>
    <label class="rb-field"><span>Phase 2 OAR Physical Dose <em>D</em><sub>2,OAR</sub> (Gy)</span><input type="number" id="h-d2oar" value="18.0" step="0.1" min="0" max="200"></label>
    <label class="rb-field"><span>Phase 2 Fractions <em>n</em><sub>2</sub> (integer)</span><input type="number" id="h-n2" value="4" step="1" min="1" max="200"></label>
    <label class="rb-field"><span>Tumor &alpha;/&beta; (Gy)</span><input type="number" id="h-abt" value="10.0" step="0.1" min="0.5" max="30"></label>
    <label class="rb-field"><span>Late OAR &alpha;/&beta; (Gy)</span><input type="number" id="h-abo" value="3.0" step="0.1" min="0.5" max="30"></label>
    <label class="rb-field"><span>Prior Course OAR Dose <em>D</em><sub>prior</sub> (Gy)</span><input type="number" id="h-dp" value="0.0" step="0.1" min="0" max="200"></label>
    <label class="rb-field"><span>Prior Course Fractions <em>n</em><sub>prior</sub></span><input type="number" id="h-np" value="25" step="1" min="1" max="200"></label>
    <label class="rb-field"><span>Prior OAR Tissue Recovery <em>R</em> (%)</span><input type="number" id="h-rec" value="0" step="5" min="0" max="80"></label>
  </div>

  <div id="rb-m2-err" class="rb-alert-err" role="alert" hidden></div>
  <div id="rb-m2-warn" class="rb-alert-warn" role="status" hidden></div>

  <div class="rb-kpi-grid" aria-live="polite">
    <div class="rb-kpi"><div class="rb-kpi-lbl">Phase 1 Tumor EQD2</div><div class="rb-kpi-val" id="out-h-t1">44.25 Gy</div><div class="rb-kpi-sub" id="out-h-t1-sub">45.0 Gy / 25 fx (1.80 Gy/fx)</div></div>
    <div class="rb-kpi"><div class="rb-kpi-lbl">Phase 2 Target Boost EQD2</div><div class="rb-kpi-val" id="out-h-t2">39.67 Gy</div><div class="rb-kpi-sub" id="out-h-t2-sub">28.0 Gy / 4 fx (7.00 Gy/fx)</div></div>
    <div class="rb-kpi"><div class="rb-kpi-lbl">Total Target EQD2</div><div class="rb-kpi-val" id="out-h-ttot">83.92 Gy</div><div class="rb-kpi-sub" id="out-h-ttot-sub">at &alpha;/&beta; = 10.0 Gy</div></div>
    <div class="rb-kpi"><div class="rb-kpi-lbl">Phase 1 OAR EQD2 (Uniform EBRT)</div><div class="rb-kpi-val" id="out-h-o1">43.20 Gy</div><div class="rb-kpi-sub" id="out-h-o1-sub">45.0 Gy / 25 fx (1.80 Gy/fx)</div></div>
    <div class="rb-kpi"><div class="rb-kpi-lbl">Phase 2 OAR EQD2 (<em>D</em><sub>2,OAR</sub>)</div><div class="rb-kpi-val" id="out-h-o2">27.00 Gy</div><div class="rb-kpi-sub" id="out-h-o2-sub">18.0 Gy / 4 fx (4.50 Gy/fx)</div></div>
    <div class="rb-kpi"><div class="rb-kpi-lbl">Cumulative OAR EQD2 (Worst-Case Overlap)</div><div class="rb-kpi-val" id="out-h-otot">70.20 Gy</div><div class="rb-kpi-sub" id="out-h-otot-sub">at &alpha;/&beta; = 3.0 Gy (no prior course)</div></div>
  </div>
</div>

---

<h2 id="mod-gap">3. Unscheduled Treatment Gap Compensation (RCR 2019 / Dale 2002)</h2>

<div class="rb-card">
  <div class="rb-preset-bar" role="group" aria-label="Treatment gap presets">
    <span class="rb-preset-lbl">Category 1 Site Presets:</span>
    <button type="button" class="rb-chip" data-gpreset="hn">H&amp;N SCC (70/35, <em>T</em><sub>k</sub>=28d, <em>K</em>=0.60)</button>
    <button type="button" class="rb-chip" data-gpreset="cervix">Cervix SCC (45/25, <em>T</em><sub>k</sub>=21d, <em>K</em>=0.50)</button>
    <button type="button" class="rb-chip" data-gpreset="nsclc">NSCLC Radical (60/30, <em>T</em><sub>k</sub>=28d, <em>K</em>=0.45)</button>
  </div>

  <p class="rb-note-inline"><em>RCR (2019) Priority Hierarchy:</em> <strong>Priority 1 (Preferred)</strong> is catching up missed fractions via weekend or BID (&ge;6–8 h inter-fraction interval) to <strong>retain planned overall time <em>T</em><sub>plan</sub></strong> (0 extra fractions beyond <em>n</em>, 0.00 Gy repopulation loss, 0.00 Gy OAR penalty). Options A and B below model salvage compensation <em>only when overall time is unavoidably extended to T<sub>actual</sub></em> (and note that adding extra calendar days beyond <em>T</em><sub>actual</sub> incurs further <em>K</em> Gy BED/day loss).</p>

  <div class="rb-grid">
    <label class="rb-field"><span>Prescribed Total Dose <em>D</em> (Gy)</span><input type="number" id="g-d" value="70.0" step="0.5" min="1" max="150"></label>
    <label class="rb-field"><span>Prescribed Fractions <em>n</em> (integer)</span><input type="number" id="g-n" value="35" step="1" min="1" max="100"></label>
    <label class="rb-field"><span>Tumor &alpha;/&beta; (Gy)</span><input type="number" id="g-abt" value="10.0" step="0.5" min="0.5" max="30"></label>
    <label class="rb-field"><span>Late OAR &alpha;/&beta; (Gy)</span><input type="number" id="g-abo" value="3.0" step="0.5" min="0.5" max="30"></label>
    <label class="rb-field"><span>Planned Overall Time <em>T</em><sub>plan</sub> (days)</span><input type="number" id="g-tplan" value="47" step="1" min="1" max="150"></label>
    <label class="rb-field"><span>Kick-Off Time <em>T</em><sub>k</sub> (days)</span><input type="number" id="g-tk" value="28" step="1" min="0" max="100"></label>
    <label class="rb-field"><span>Repopulation Rate <em>K</em> (Gy BED/day)</span><input type="number" id="g-k" value="0.60" step="0.05" min="0" max="2.5"></label>
    <label class="rb-field"><span>Unscheduled Extension &Delta;<em>T</em> (days)</span><input type="number" id="g-gap" value="7" step="1" min="0" max="60"></label>
    <label class="rb-field"><span>Remaining Fractions <em>n</em><sub>rem</sub> (integer)</span><input type="number" id="g-nrem" value="15" step="1" min="1" max="100"></label>
  </div>

  <div id="rb-m3-err" class="rb-alert-err" role="alert" hidden></div>
  <div id="rb-m3-warn" class="rb-alert-warn" role="status">Late-OAR Escalation Warning: Both extended-time salvage options increase Late OAR EQD2_3 (Option A: +3.50 Gy exact / +4.00 Gy for 2 integer fx; Option B: +4.26 Gy). Per RCR (2019) Priority 1, catching up missed fractions via weekend or BID (&ge;6–8 h interval) to retain T_plan (47 d) avoids both repopulation loss and this OAR penalty.</div>

  <div class="rb-kpi-grid" aria-live="polite">
    <div class="rb-kpi"><div class="rb-kpi-lbl">Time-Corrected BED (Planned)</div><div class="rb-kpi-val" id="out-g-bedplan">72.60 Gy BED</div><div class="rb-kpi-sub" id="out-g-bedplan-sub">Nominal BED 84.00 Gy BED, T_plan = 47 d</div></div>
    <div class="rb-kpi"><div class="rb-kpi-lbl">Time-Corrected BED (Extended)</div><div class="rb-kpi-val" id="out-g-bedact">68.40 Gy BED</div><div class="rb-kpi-sub" id="out-g-bedact-sub">T_actual = 54 d (+7 d beyond T_plan)</div></div>
    <div class="rb-kpi"><div class="rb-kpi-lbl">Repopulation Loss</div><div class="rb-kpi-val" id="out-g-loss">4.20 Gy BED</div><div class="rb-kpi-sub" id="out-g-loss-eqd2">Equivalent to -3.50 Gy EQD2</div></div>
    <div class="rb-kpi"><div class="rb-kpi-lbl">Option A: Extra Fx (Within <em>T</em><sub>actual</sub>)</div><div class="rb-kpi-val" id="out-g-opta">1.75 fx (~2 fx)</div><div class="rb-kpi-sub" id="out-g-opta-sub">OAR EQD2: 73.50 Gy exact / 74.00 Gy (2 fx, +4.00 Gy)</div></div>
    <div class="rb-kpi"><div class="rb-kpi-lbl">Option B: Raise Remaining <em>d</em>/fx</div><div class="rb-kpi-val" id="out-g-optb">2.197 Gy/fx</div><div class="rb-kpi-sub" id="out-g-optb-sub">+0.197 Gy/fx over 15 remaining fx</div></div>
    <div class="rb-kpi"><div class="rb-kpi-lbl">Option B Late OAR Penalty</div><div class="rb-kpi-val" id="out-g-oar">74.26 Gy</div><div class="rb-kpi-sub" id="out-g-oar-sub">+4.26 Gy OAR EQD2 vs. 70.00 Gy planned</div></div>
  </div>
</div>

---

<h2 id="ab-table">4. Published &alpha;/&beta; &amp; Repopulation Reference Table (Educational Summary)</h2>

<div class="rb-table-wrap">
  <table class="rb-table">
    <thead>
      <tr>
        <th>Tissue / Tumor Site</th>
        <th>Representative &alpha;/&beta; (Gy)</th>
        <th>Kick-Off <em>T<sub>k</sub></em> &amp; <em>K</em> (BED/day)</th>
        <th>Primary Literature Context</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Head &amp; Neck SCC (Category 1)</strong></td>
        <td>10.0 Gy</td>
        <td><em>T<sub>k</sub></em> &approx; 21–28 d; <em>K</em> &approx; 0.50–0.70 Gy/d</td>
        <td>RCR 4th Ed. (2019); Dale et al., <em>Clin. Oncol.</em> 2002; Fowler 2007</td>
      </tr>
      <tr>
        <td><strong>Cervical SCC (EBRT + HDR Boost)</strong></td>
        <td>10.0 Gy (HR-CTV) / 3.0 Gy (OARs)</td>
        <td><em>T<sub>k</sub></em> &approx; 19–21 d; <em>K</em> &approx; 0.50 Gy/d</td>
        <td>GEC-ESTRO / EMBRACE-I (P&ouml;tter et al., <em>Lancet Oncol.</em> 2021); ABS</td>
      </tr>
      <tr>
        <td><strong>Breast Adenocarcinoma</strong></td>
        <td>3.5–4.0 Gy</td>
        <td>Slow proliferation (Category 2)</td>
        <td>START-A/B 10-yr follow-up (Haviland et al., <em>Lancet Oncol.</em> 2013)</td>
      </tr>
      <tr>
        <td><strong>Prostate Adenocarcinoma</strong></td>
        <td>1.5–3.0 Gy</td>
        <td>Slow proliferation (Category 2)</td>
        <td>CHHiP (Dearnaley 2016); Fowler (2001); Vogelius &amp; Bentzen (2018)</td>
      </tr>
      <tr>
        <td><strong>Late Normal Tissue (Rectum / Bladder / Lung)</strong></td>
        <td>3.0 Gy</td>
        <td>No accelerated repopulation credit</td>
        <td>QUANTEC (Marks et al., <em>IJROBP</em> 2010); GEC-ESTRO <em>D</em><sub>2cm&sup3;</sub></td>
      </tr>
      <tr>
        <td><strong>Spinal Cord / Brainstem / Optic Pathway</strong></td>
        <td>2.0 Gy</td>
        <td>Repair half-time &approx; 1.5–4 h (&ge;6–8 h BID)</td>
        <td>QUANTEC (Kirkpatrick 2010); Nieder et al. (2006); HyTEC (Sahgal / Milano 2021)</td>
      </tr>
    </tbody>
  </table>
</div>

---

<h2 id="rb-faqs">5. Frequently Asked Questions</h2>

<div class="rb-faq-item">
  <h3>Why does moderate hypofractionation spare late normal tissues in prostate cancer?</h3>
  <p>Because prostate adenocarcinoma exhibits a lower &alpha;/&beta; ratio (~1.5 Gy) than nearby late-responding rectum and bladder (~3.0 Gy). Delivering 60 Gy in 20 fractions (3.0 Gy/fx) achieves an EQD2<sub>1.5</sub> of 77.14 Gy for the prostate while keeping 100%-dose EQD2<sub>3</sub> at 72.00 Gy for late tissues—5.24 Gy lower than a 77.45 Gy / 39 fx schedule matched to the same prostate BED.</p>
</div>

<div class="rb-faq-item">
  <h3>Why must EBRT + HDR brachytherapy enter OAR <em>D</em><sub>2cm&sup3;</sub> separately from HR-CTV <em>D</em><sub>90</sub>?</h3>
  <p>Because HDR brachytherapy follows a steep 1/<em>r</em>&sup2; radial falloff, pelvic OARs (rectum, sigmoid, bladder) receive much lower physical dose per fraction than the HR-CTV prescription (for example, 4.5 Gy/fx rectum <em>D</em><sub>2cm&sup3;</sub> vs. 7.0 Gy/fx HR-CTV <em>D</em><sub>90</sub>). Under GEC-ESTRO / EMBRACE-I guidelines, uniform EBRT EQD2<sub>3</sub> is summed with each HDR fraction's OAR <em>D</em><sub>2cm&sup3;</sub> EQD2<sub>3</sub> assuming worst-case spatial hotspot overlap.</p>
</div>

<div class="rb-faq-item">
  <h3>Why does RCR (2019) prioritize retaining planned overall time over adding extra fractions or raising dose/fx?</h3>
  <p>Catching up missed fractions via weekend or BID delivery (&ge;6–8 h inter-fraction interval) to keep <em>T</em><sub>actual</sub> = <em>T</em><sub>plan</sub> recovers tumor control with zero extra fractions and zero late-OAR penalty. Once overall time is unavoidably extended, both extra fractions (Option A: +3.50 to +4.00 Gy OAR EQD2<sub>3</sub>) and raising remaining dose/fx (Option B: +4.26 Gy OAR EQD2<sub>3</sub>) increase late normal tissue dose.</p>
</div>

---

<h2 id="cite-tool">6. Cite This Resource, Companion Python Package &amp; Primary Sources</h2>

<div class="rb-cite-box">
  <div class="rb-cite-header">
    <strong>Cite This Educational Workbench (APA &amp; BibTeX)</strong>
    <div class="rb-cite-btns">
      <button type="button" class="rb-chip" id="rb-copy-apa">Copy APA</button>
      <button type="button" class="rb-chip" id="rb-copy-bib">Copy BibTeX</button>
    </div>
  </div>
  <p class="rb-cite-apa" id="rb-apa-txt">Duong, T.-T. (2026). <em>BED, EQD2, EBRT-HDR Boost &amp; Gap Compensation Radiobiology Workbench</em> [Interactive web software]. ThanhTaiDuong.com. https://thanhtaiduong.com/research/bed-eqd2-gap-compensation-radiobiology-calculator/</p>
  <pre class="rb-cite-bib" id="rb-bib-txt">@misc{duong2026bedeqd2workbench,
  author = {Duong, Thanh-Tai},
  title  = {BED, EQD2, EBRT-HDR Boost and Gap Compensation Radiobiology Workbench},
  year   = {2026},
  url    = {https://thanhtaiduong.com/research/bed-eqd2-gap-compensation-radiobiology-calculator/},
  note   = {Educational medical physics web application}
}</pre>
</div>

### Primary Peer-Reviewed Standards &amp; Companion Ecosystem
- **Fowler JF.** The linear-quadratic formula and progress in fractionated radiotherapy. *Br. J. Radiol.* 1989;62(740):679–694. DOI: [`10.1259/0007-1285-62-740-679`](https://doi.org/10.1259/0007-1285-62-740-679)
- **Dale RG, Hendry JH, Jones B, et al.** Practical methods for compensating for missed treatment days in radiotherapy, with particular reference to head and neck schedules. *Clin. Oncol.* 2002;14(5):382–393. DOI: [`10.1053/clon.2002.0111`](https://doi.org/10.1053/clon.2002.0111)
- **Royal College of Radiologists (RCR).** *The timely delivery of radical radiotherapy: guidelines for the management of unscheduled treatment interruptions*, 4th ed. London: RCR; 2019 (BFCO(19)1).
- **P&ouml;tter R, Tanderup K, Schmid MP, et al. (EMBRACE-I / GEC-ESTRO).** MRI-guided adaptive brachytherapy in locally advanced cervical cancer (EMBRACE-I): a multicentre prospective cohort study. *Lancet Oncol.* 2021;22(4):538–547. DOI: [`10.1016/S1470-2045(20)30753-1`](https://doi.org/10.1016/S1470-2045(20)30753-1)
- **Andratschke N, Willmann J, Appelt AL, et al. (ESTRO/EORTC).** European Society for Radiotherapy and Oncology and European Organisation for Research and Treatment of Cancer consensus on re-irradiation: definition, reporting, and clinical decision making. *Lancet Oncol.* 2022;23(10):e469–e478. DOI: [`10.1016/S1470-2045(22)00455-7`](https://doi.org/10.1016/S1470-2045(22)00455-7)
- **Haviland JS, Owen JR, Dewar JA, et al. (START Trialists' Group).** The UK Standardisation of Breast Radiotherapy (START) trials: 10-year follow-up. *Lancet Oncol.* 2013;14(11):1086–1094. DOI: [`10.1016/S1470-2045(13)70386-3`](https://doi.org/10.1016/S1470-2045(13)70386-3)
- **Marks LB, Yorke ED, Jackson A, et al. (QUANTEC).** Use of normal tissue complication probability models in the clinic. *Int. J. Radiat. Oncol. Biol. Phys.* 2010;76(3 Suppl):S10–S19. DOI: [`10.1016/j.ijrobp.2009.07.1754`](https://doi.org/10.1016/j.ijrobp.2009.07.1754)
- **Companion Interactive Tools &amp; Python Code:** [Interactive Visual BED-EQD2 Lab (`/bed-eqd2/`)](/bed-eqd2/) · [Radiobiology TCP/NTCP Lab (`/radiobiology-tcp/`)](/radiobiology-tcp/) · [Brachytherapy &amp; RPT Decay / *S*<sub>K</sub> / MIRD Calculator](/research/brachytherapy-radiotheranostics-decay-calculator/) · [AAPM TG-51 vs. IAEA TRS-398 Workbench](/research/aapm-tg51-iaea-trs398-dosimetry-workbench/) · [AAPM TG-142 vs. MPPG 8.b LINAC QA Hub](/research/aapm-tg142-tg198-mppg8b-linac-qa-tolerances/) · `pip install radiobio-plan-eval` ([PyPI](https://pypi.org/project/radiobio-plan-eval/) · [GitHub](https://github.com/thanhtaiphys/Biological-model-for-breast-cancer) · [Open in Colab](https://colab.research.google.com/github/thanhtaiphys/Biological-model-for-breast-cancer/blob/main/notebooks/quickstart_colab.ipynb))

<div class="rb-governance-footer">
  <strong>Personal-Capacity Independence &amp; Privacy Statement (v1.0 · Dec 2026):</strong> Authored strictly in a personal academic capacity by <a href="/cv/">Thanh-Tai Duong, Ph.D.</a> (Iowa-Licensed Therapeutic Medical Physicist; facility-specific Authorized Medical Physicist — Brachytherapy). Educational equations are independently verified against published analytical benchmarks; this tool is <strong>not</strong> FDA-cleared, CE-marked, or clinically validated, and does not represent or reflect the endorsement of AAPM, RCR, GEC-ESTRO, ESTRO/EORTC, ABS, any hospital, or any employer. <strong>Zero-PHI Guarantee:</strong> 100% client-side execution with zero server uploads, zero cookies, and zero patient data storage.
</div>

<div class="rb-print-watermark">EDUCATIONAL SIMULATION ONLY — NOT FDA-CLEARED — NOT FOR CLINICAL PRESCRIPTION OR PATIENT CARE — thanhtaiduong.com</div>

<style>
.rb-breadcrumb{font-size:0.82rem;color:var(--acad-muted,#475569);margin-bottom:0.65rem;}
.rb-breadcrumb a{color:var(--acad-navy,#1b365d);text-decoration:none;}
.rb-breadcrumb a:hover{text-decoration:underline;}
.rb-badge-row{display:flex;flex-wrap:wrap;gap:0.45rem;margin:0.45rem 0 0.75rem;}
.rb-pill-model,.rb-pill-privacy{display:inline-block;font-size:0.76rem;font-weight:700;padding:0.24rem 0.62rem;border-radius:999px;border:1px solid var(--acad-border,#cbd5e1);background:var(--acad-surface-subtle,#f1f5f9);color:var(--acad-heading,#0f172a);}
.rb-disclaimer-top{border-left:4px solid #b45309;background:var(--acad-surface-subtle,#fffbeb);border-top:1px solid var(--acad-border,#fde68a);border-right:1px solid var(--acad-border,#fde68a);border-bottom:1px solid var(--acad-border,#fde68a);padding:0.85rem 1rem;border-radius:6px;margin:0.65rem 0 1.2rem;font-size:0.88rem;line-height:1.55;color:var(--acad-text,#1e293b);}
.rb-card{border:1px solid var(--acad-border,#cbd5e1);border-radius:10px;padding:1rem 1.05rem;background:var(--acad-surface-subtle,#f8fafc);margin:0.75rem 0 1.35rem;color:var(--acad-text,#0f172a);}
.rb-note-inline{font-size:0.82rem;line-height:1.5;color:var(--acad-muted,#475569);margin:0 0 0.75rem;}
.rb-preset-bar{display:flex;flex-wrap:wrap;gap:0.42rem;align-items:center;margin-bottom:0.75rem;}
.rb-preset-lbl{font-size:0.78rem;font-weight:700;color:var(--acad-muted,#475569);margin-right:0.15rem;}
.rb-chip{min-height:36px;padding:0.28rem 0.68rem;border:1px solid var(--acad-border-strong,#94a3b8);border-radius:999px;background:var(--acad-surface,#ffffff);color:var(--acad-text,#1e293b);font-size:0.79rem;font-weight:600;cursor:pointer;line-height:1.25;}
.rb-chip:hover{border-color:#0f766e;color:#0f766e;}
.rb-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,175px),1fr));gap:0.65rem;margin-bottom:0.85rem;}
.rb-field{display:flex;flex-direction:column;gap:0.22rem;min-width:0;font-size:0.78rem;font-weight:600;color:var(--acad-muted,#475569);}
.rb-field input{min-height:38px;padding:0.35rem 0.55rem;border:1px solid var(--acad-border-strong,#94a3b8);border-radius:6px;font-size:0.88rem;background:var(--acad-surface,#ffffff);color:var(--acad-text,#0f172a);width:100%;box-sizing:border-box;}
.rb-kpi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,175px),1fr));gap:0.6rem;margin-top:0.4rem;}
.rb-kpi{border:1px solid var(--acad-border,#cbd5e1);border-radius:8px;padding:0.65rem 0.78rem;background:var(--acad-surface,#ffffff);min-width:0;overflow-wrap:anywhere;}
.rb-kpi-lbl{font-size:0.73rem;font-weight:700;text-transform:uppercase;letter-spacing:0.02em;color:var(--acad-muted,#475569);margin-bottom:0.18rem;}
.rb-kpi-val{font-size:1.12rem;font-weight:700;color:var(--acad-heading,#0f172a);line-height:1.25;}
.rb-kpi-sub{font-size:0.75rem;color:var(--acad-muted,#475569);margin-top:0.18rem;line-height:1.35;}
.rb-alert-err{padding:0.6rem 0.8rem;border-radius:6px;border:1px solid #dc2626;background:rgba(220,38,38,0.10);color:var(--acad-heading,#991b1b);font-size:0.84rem;font-weight:600;margin-bottom:0.65rem;}
.rb-alert-warn{padding:0.6rem 0.8rem;border-radius:6px;border:1px solid #d97706;background:rgba(217,119,6,0.12);color:var(--acad-text,#1e293b);font-size:0.83rem;line-height:1.45;margin-bottom:0.65rem;}
.rb-svg-wrap{margin-top:0.9rem;border:1px solid var(--acad-border,#cbd5e1);border-radius:8px;padding:0.65rem 0.75rem;background:var(--acad-surface,#ffffff);}
.rb-svg-title{font-size:0.8rem;font-weight:700;color:var(--acad-heading,#0f172a);margin-bottom:0.35rem;}
.rb-svg-line-cur{stroke:#0f766e;}
.rb-svg-line-new{stroke:var(--acad-navy,#1b365d);}
#rb-svg{width:100%;height:auto;display:block;}
.rb-actions{display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;margin-top:0.8rem;}
.rb-status-msg{font-size:0.8rem;color:#0f766e;font-weight:600;}
.rb-table-wrap{width:100%;max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch;margin:0.75rem 0 1.25rem;}
.rb-table{width:100%;border-collapse:collapse;font-size:0.85rem;background:var(--acad-surface,#ffffff);color:var(--acad-text,#0f172a);border:1px solid var(--acad-border,#cbd5e1);}
.rb-table th{background:#1b365d;color:#ffffff;text-align:left;padding:0.55rem 0.65rem;font-weight:600;}
.rb-table td{padding:0.55rem 0.65rem;border-top:1px solid var(--acad-border,#e2e8f0);vertical-align:top;overflow-wrap:anywhere;}
.rb-table tbody tr:nth-child(even){background:var(--acad-surface-subtle,#f8fafc);}
.rb-faq-item{border-bottom:1px solid var(--acad-border,#e2e8f0);padding:0.6rem 0;}
.rb-faq-item h3{font-size:0.97rem;margin:0 0 0.3rem;color:var(--acad-heading,#1b365d);}
.rb-faq-item p{margin:0;font-size:0.89rem;line-height:1.6;}
.rb-cite-box{border:1px solid var(--acad-border,#cbd5e1);border-radius:8px;padding:0.85rem 1rem;background:var(--acad-surface-subtle,#f8fafc);margin:0.75rem 0 1.2rem;color:var(--acad-text,#0f172a);}
.rb-cite-header{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.45rem;}
.rb-cite-btns{display:flex;gap:0.4rem;}
.rb-cite-apa{font-size:0.84rem;line-height:1.5;margin:0 0 0.55rem;overflow-wrap:anywhere;}
.rb-cite-bib{font-size:0.76rem;line-height:1.45;padding:0.6rem 0.75rem;border-radius:6px;background:var(--acad-surface,#ffffff);border:1px solid var(--acad-border,#cbd5e1);color:var(--acad-text,#0f172a);overflow-x:auto;max-width:100%;box-sizing:border-box;margin:0;}
.rb-governance-footer{font-size:0.82rem;line-height:1.55;color:var(--acad-muted,#475569);background:var(--acad-surface-subtle,#f8fafc);border:1px solid var(--acad-border,#cbd5e1);border-radius:8px;padding:0.85rem 1rem;margin:1rem 0 1.4rem;overflow-wrap:anywhere;}
.rb-print-watermark{display:none;}
html[data-theme="dark"] .rb-status-msg{color:#5eead4;}
html[data-theme="dark"] .rb-chip:hover{border-color:#5eead4;color:#5eead4;}
html[data-theme="dark"] .rb-svg-line-cur{stroke:#5eead4;}
@media (max-width: 720px){
  .rb-field input{font-size:16px;min-height:44px;}
}
@media print{
  .masthead,.sidebar,.page__footer,.lab-jump-nav,.rb-preset-bar,.rb-actions,.rb-cite-btns{display:none !important;}
  .page__content{width:100% !important;margin:0 !important;padding:0 !important;}
  .rb-card,.rb-table-wrap{break-inside:avoid;border-color:#94a3b8 !important;}
  .rb-cite-bib{white-space:pre-wrap;overflow-wrap:anywhere;overflow:visible;}
  .rb-print-watermark{display:block;border:2px solid #000;padding:0.5rem;font-weight:700;text-align:center;margin-top:1rem;font-size:0.85rem;}
}
</style>

<script>
(function(){
  var ALL_PARAM_IDS = [
    "rb-d","rb-n","rb-ab","rb-aboar","rb-nnew",
    "h-d1","h-n1","h-d2","h-d2oar","h-n2","h-abt","h-abo","h-dp","h-np","h-rec",
    "g-d","g-n","g-abt","g-abo","g-tplan","g-tk","g-k","g-gap","g-nrem"
  ];
  function num(id){ return parseFloat(document.getElementById(id).value); }
  function isPosInt(v){ return isFinite(v) && v >= 1 && Math.floor(v) === v; }
  function setText(id, txt){ var el = document.getElementById(id); if(el) el.textContent = txt; }
  function setSubLabel(id, prefix, subVal){
    var el = document.getElementById(id);
    if(!el) return;
    el.textContent = "";
    el.appendChild(document.createTextNode(prefix));
    var s = document.createElement("sub");
    s.textContent = subVal;
    el.appendChild(s);
  }
  function blankIds(ids){ ids.forEach(function(id){ setText(id, "\u2014"); }); }
  function bed(D, d, ab){ return D * (1.0 + d / ab); }
  function eqd2(D, d, ab){ return D * (d + ab) / (2.0 + ab); }

  function calcM1(){
    var D = num("rb-d"), n = num("rb-n"), ab = num("rb-ab"), abOar = num("rb-aboar"), nNew = num("rb-nnew");
    var errEl = document.getElementById("rb-m1-err"), warnEl = document.getElementById("rb-m1-warn");
    errEl.hidden = true; warnEl.hidden = true;
    if(!(D > 0) || !isPosInt(n) || !(ab > 0) || !(abOar > 0) || !isPosInt(nNew)){
      errEl.textContent = "Enter strictly positive dose and alpha/beta ratios, and integer fractions >= 1.";
      errEl.hidden = false;
      blankIds(["out-m1-dfx","out-m1-bed","out-m1-eqd2","out-m1-iso","out-m1-oar-cur","out-m1-oar-new"]);
      return;
    }
    var d = D / n;
    var bedCur = bed(D, d, ab);
    var eqd2Cur = eqd2(D, d, ab);
    var dNew = (-ab + Math.sqrt(ab * ab + 4.0 * ab * bedCur / nNew)) / 2.0;
    var DNew = dNew * nNew;
    var oarCur = eqd2(D, d, abOar);
    var oarNew = eqd2(DNew, dNew, abOar);
    var dOar = oarCur - oarNew;

    setText("out-m1-dfx", d.toFixed(2) + " Gy/fx");
    setText("out-m1-bed", bedCur.toFixed(2) + " Gy BED");
    setSubLabel("out-m1-bed-sub", "BED", ab.toFixed(1));
    setText("out-m1-eqd2", eqd2Cur.toFixed(2) + " Gy");
    setSubLabel("out-m1-eqd2-sub", "EQD2", ab.toFixed(1));
    setText("out-m1-iso", DNew.toFixed(2) + " Gy / " + nNew + " fx");
    setText("out-m1-iso-sub", dNew.toFixed(3) + " Gy/fx (same BED)");
    setText("out-m1-oar-cur", oarCur.toFixed(2) + " Gy");
    setText("out-m1-oar-cur-sub", "at \u03b1/\u03b2 = " + abOar.toFixed(1) + " Gy");
    setText("out-m1-oar-new", oarNew.toFixed(2) + " Gy");
    var oarNote = dOar < -0.05 ? " (current spares OAR)" : (dOar > 0.05 ? " (current increases OAR)" : " (matched OAR)");
    setText("out-m1-oar-delta", "\u0394 OAR: " + (dOar >= 0 ? "+" : "") + dOar.toFixed(2) + " Gy" + oarNote);

    if(d > 8.0 || dNew > 8.0){
      warnEl.textContent = "High-Dose-Per-Fraction Guardrail (>8 Gy/fx): Standard LQ survival curves may overestimate biological effect at SBRT/SRS doses; verify against site-specific clinical constraints (e.g., HyTEC/AAPM TG-101).";
      warnEl.hidden = false;
    }

    var xs = [], yc = [], yn = [], yMin = 1e9, yMax = -1e9;
    for(var i = 0; i <= 34; i++){
      var a = 1.5 + (8.5 * i / 34.0);
      var v1 = eqd2(D, d, a), v2 = eqd2(DNew, dNew, a);
      xs.push(a); yc.push(v1); yn.push(v2);
      if(v1 < yMin) yMin = v1; if(v2 < yMin) yMin = v2;
      if(v1 > yMax) yMax = v1; if(v2 > yMax) yMax = v2;
    }
    var pad = Math.max(2.0, (yMax - yMin) * 0.12);
    yMin = Math.max(0.0, Math.floor(yMin - pad));
    yMax = Math.ceil(yMax + pad);
    if(yMax <= yMin) yMax = yMin + 10;
    function mapX(a){ return 56 + ((a - 1.5) / 8.5) * 559; }
    function mapY(v){ return 175 - ((v - yMin) / (yMax - yMin)) * 155; }
    var p1 = "", p2 = "";
    for(var j = 0; j < xs.length; j++){
      var cmd = (j === 0 ? "M" : "L");
      p1 += cmd + mapX(xs[j]).toFixed(1) + "," + mapY(yc[j]).toFixed(1) + " ";
      p2 += cmd + mapX(xs[j]).toFixed(1) + "," + mapY(yn[j]).toFixed(1) + " ";
    }
    document.getElementById("rb-svg-cur").setAttribute("d", p1.trim());
    document.getElementById("rb-svg-new").setAttribute("d", p2.trim());
    var ptEl = document.getElementById("rb-svg-pt");
    if(ab >= 1.5 && ab <= 10.0){
      ptEl.style.display = "";
      ptEl.setAttribute("cx", mapX(ab).toFixed(1));
      ptEl.setAttribute("cy", mapY(eqd2(D, d, ab)).toFixed(1));
    } else {
      ptEl.style.display = "none";
    }
    setText("rb-svg-ymin", yMin.toFixed(0));
    setText("rb-svg-ymax", yMax.toFixed(0));
  }

  function calcM2(){
    var d1 = num("h-d1"), n1 = num("h-n1"), d2 = num("h-d2"), d2oar = num("h-d2oar"), n2 = num("h-n2");
    var abt = num("h-abt"), abo = num("h-abo"), dp = num("h-dp"), np = num("h-np"), rec = num("h-rec");
    var errEl = document.getElementById("rb-m2-err"), warnEl = document.getElementById("rb-m2-warn");
    errEl.hidden = true; warnEl.hidden = true;
    if(!(d1 >= 0) || !isPosInt(n1) || !(d2 >= 0) || !(d2oar >= 0) || !isPosInt(n2) || !(abt > 0) || !(abo > 0) || !(dp >= 0) || !isPosInt(np) || !(rec >= 0 && rec <= 80)){
      errEl.textContent = "Enter non-negative doses, integer fractions >= 1, positive alpha/beta ratios, and recovery R between 0% and 80%.";
      errEl.hidden = false;
      blankIds(["out-h-t1","out-h-t2","out-h-ttot","out-h-o1","out-h-o2","out-h-otot"]);
      return;
    }
    var dfx1 = d1 / n1, dfx2 = d2 / n2, dfx2o = d2oar / n2, dfxp = dp / np;
    var t1 = eqd2(d1, dfx1, abt), t2 = eqd2(d2, dfx2, abt);
    var o1 = eqd2(d1, dfx1, abo), o2 = eqd2(d2oar, dfx2o, abo);
    var opDisc = dp > 0 ? eqd2(dp, dfxp, abo) * (1.0 - rec / 100.0) : 0.0;
    var tTot = t1 + t2;
    var oTot = o1 + o2 + opDisc;

    setText("out-h-t1", t1.toFixed(2) + " Gy");
    setText("out-h-t1-sub", d1.toFixed(1) + " Gy / " + n1 + " fx (" + dfx1.toFixed(2) + " Gy/fx)");
    setText("out-h-t2", t2.toFixed(2) + " Gy");
    setText("out-h-t2-sub", d2.toFixed(1) + " Gy / " + n2 + " fx (" + dfx2.toFixed(2) + " Gy/fx)");
    setText("out-h-ttot", tTot.toFixed(2) + " Gy");
    setText("out-h-ttot-sub", "at \u03b1/\u03b2 = " + abt.toFixed(1) + " Gy");
    setText("out-h-o1", o1.toFixed(2) + " Gy");
    setText("out-h-o1-sub", d1.toFixed(1) + " Gy / " + n1 + " fx (" + dfx1.toFixed(2) + " Gy/fx)");
    setText("out-h-o2", o2.toFixed(2) + " Gy");
    setText("out-h-o2-sub", d2oar.toFixed(1) + " Gy / " + n2 + " fx (" + dfx2o.toFixed(2) + " Gy/fx)");
    setText("out-h-otot", oTot.toFixed(2) + " Gy");
    setText("out-h-otot-sub", dp > 0 ? "at \u03b1/\u03b2 = " + abo.toFixed(1) + " Gy (incl. +" + opDisc.toFixed(2) + " Gy prior)" : "at \u03b1/\u03b2 = " + abo.toFixed(1) + " Gy (no prior course)");

    var warns = [];
    if(dp > 0){
      warns.push("Re-Irradiation Recovery Notice: Discounted prior OAR EQD2 adds +" + opDisc.toFixed(2) + " Gy (recovery R = " + rec.toFixed(0) + "%). Tissue recovery factors are organ- and interval-dependent literature estimates (ESTRO/EORTC, Andratschke et al. 2022)—never assume uniform recovery clinically.");
    }
    var hiPhases = [];
    if(dfx1 > 8.0) hiPhases.push("Phase 1 (" + dfx1.toFixed(2) + " Gy/fx)");
    if(dfx2 > 8.0) hiPhases.push("Phase 2 Target (" + dfx2.toFixed(2) + " Gy/fx)");
    if(dfx2o > 8.0) hiPhases.push("Phase 2 OAR (" + dfx2o.toFixed(2) + " Gy/fx)");
    if(dp > 0 && dfxp > 8.0) hiPhases.push("Prior Course (" + dfxp.toFixed(2) + " Gy/fx)");
    if(hiPhases.length){
      warns.push("High Dose/Fraction Guardrail (>8 Gy/fx in " + hiPhases.join(", ") + "): Standard LQ extrapolation may diverge at ultra-high dose/fx; verify against GEC-ESTRO/ABS or HyTEC guidelines.");
    }
    if(warns.length){ warnEl.textContent = warns.join(" "); warnEl.hidden = false; }
  }

  function calcM3(){
    var D = num("g-d"), n = num("g-n"), abt = num("g-abt"), abo = num("g-abo");
    var tPlan = num("g-tplan"), tk = num("g-tk"), K = num("g-k"), gap = num("g-gap"), nRem = num("g-nrem");
    var errEl = document.getElementById("rb-m3-err"), warnEl = document.getElementById("rb-m3-warn");
    errEl.hidden = true; warnEl.hidden = true;
    if(!(D > 0) || !isPosInt(n) || !(abt > 0) || !(abo > 0) || !(tPlan >= 1) || !(tk >= 0) || !(K >= 0) || !(gap >= 0) || !isPosInt(nRem) || nRem > n){
      errEl.textContent = "Check inputs: positive doses/alpha-beta, integer fractions n >= 1, gap >= 0, and integer remaining fractions between 1 and n.";
      errEl.hidden = false;
      blankIds(["out-g-bedplan","out-g-bedact","out-g-loss","out-g-opta","out-g-optb","out-g-oar"]);
      return;
    }
    var d = D / n;
    var tAct = tPlan + gap;
    var bedNom = bed(D, d, abt);
    var repPlan = K * Math.max(0.0, tPlan - tk);
    var repAct = K * Math.max(0.0, tAct - tk);
    var bedPlan = bedNom - repPlan;
    var bedAct = bedNom - repAct;
    var bedLoss = Math.max(0.0, bedPlan - bedAct);
    var eqd2Loss = bedLoss / (1.0 + 2.0 / abt);
    var bedPerFx = d * (1.0 + d / abt);
    var extraFx = bedPerFx > 0 ? bedLoss / bedPerFx : 0.0;
    var extraFxCeil = extraFx < 1e-6 ? 0 : Math.ceil(extraFx - 1e-9);
    var bedRemTarget = nRem * bedPerFx + bedLoss;
    var dComp = (-abt + Math.sqrt(abt * abt + 4.0 * abt * bedRemTarget / nRem)) / 2.0;
    var oarNom = eqd2(D, d, abo);
    var oarPerFx = d * (d + abo) / (2.0 + abo);
    var oarOptAExact = oarNom + extraFx * oarPerFx;
    var oarOptACeil = oarNom + extraFxCeil * oarPerFx;
    var oarOptADeltaExact = oarOptAExact - oarNom;
    var oarOptADeltaCeil = oarOptACeil - oarNom;
    var oarComp = ((n - nRem) * d * (d + abo) + nRem * dComp * (dComp + abo)) / (2.0 + abo);
    var oarDelta = oarComp - oarNom;

    setText("out-g-bedplan", bedPlan.toFixed(2) + " Gy BED");
    setText("out-g-bedplan-sub", "Nominal BED " + bedNom.toFixed(2) + " Gy BED, T_plan = " + Math.round(tPlan) + " d");
    setText("out-g-bedact", bedAct.toFixed(2) + " Gy BED");
    setText("out-g-bedact-sub", "T_actual = " + Math.round(tAct) + " d (+" + Math.round(gap) + " d beyond T_plan)");
    setText("out-g-loss", bedLoss.toFixed(2) + " Gy BED");
    setText("out-g-loss-eqd2", "Equivalent to " + (eqd2Loss > 1e-6 ? "-" : "") + eqd2Loss.toFixed(2) + " Gy EQD2");
    setText("out-g-opta", extraFx.toFixed(2) + " fx (~" + extraFxCeil + " fx)");
    setText("out-g-opta-sub", "OAR EQD2: " + oarOptAExact.toFixed(2) + " Gy exact / " + oarOptACeil.toFixed(2) + " Gy (" + extraFxCeil + " fx, +" + Math.max(0.0, oarOptADeltaCeil).toFixed(2) + " Gy)");
    setText("out-g-optb", dComp.toFixed(3) + " Gy/fx");
    setText("out-g-optb-sub", "+" + Math.max(0.0, dComp - d).toFixed(3) + " Gy/fx over " + nRem + " remaining fx");
    setText("out-g-oar", oarComp.toFixed(2) + " Gy");
    setText("out-g-oar-sub", "+" + Math.max(0.0, oarDelta).toFixed(2) + " Gy OAR EQD2 vs. " + oarNom.toFixed(2) + " Gy planned");

    var warns = [];
    if(tAct <= tk && gap > 0){
      warns.push("Extended time T_actual (" + Math.round(tAct) + " d) does not exceed kick-off time T_k (" + Math.round(tk) + " d), so modeled accelerated repopulation loss is 0.00 Gy.");
    }
    if(oarDelta > 2.5){
      warns.push("Late-OAR Escalation Warning: Both extended-time salvage options increase Late OAR EQD2_" + abo.toFixed(0) + " (Option A: +" + oarOptADeltaExact.toFixed(2) + " Gy exact / +" + oarOptADeltaCeil.toFixed(2) + " Gy for " + extraFxCeil + " integer fx; Option B: +" + oarDelta.toFixed(2) + " Gy). Per RCR (2019) Priority 1, catching up missed fractions via weekend or BID (\u22656\u20138 h interval) to retain T_plan (" + Math.round(tPlan) + " d) avoids both repopulation loss and this OAR penalty.");
    }
    if(d > 8.0 || dComp > 8.0){
      warns.push("High Dose/Fraction Guardrail (>8 Gy/fx): Linear repopulation + standard LQ compensation is not validated for ultra-hypofractionated SBRT schedules.");
    }
    if(warns.length){ warnEl.textContent = warns.join(" "); warnEl.hidden = false; }
  }

  var m1Presets = {
    prostate: {d:60.0, n:20, ab:1.5, aboar:3.0, nnew:39},
    breast: {d:40.05, n:15, ab:4.0, aboar:3.0, nnew:25},
    hn: {d:70.0, n:35, ab:10.0, aboar:3.0, nnew:30},
    sbrt: {d:50.0, n:5, ab:10.0, aboar:3.0, nnew:25},
    cord: {d:45.0, n:25, ab:2.0, aboar:2.0, nnew:15}
  };
  document.querySelectorAll("button[data-rpreset]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var p = m1Presets[btn.dataset.rpreset]; if(!p) return;
      document.getElementById("rb-d").value = p.d;
      document.getElementById("rb-n").value = p.n;
      document.getElementById("rb-ab").value = p.ab;
      document.getElementById("rb-aboar").value = p.aboar;
      document.getElementById("rb-nnew").value = p.nnew;
      calcM1();
    });
  });

  var m2Presets = {
    cervix: {d1:45.0, n1:25, d2:28.0, d2oar:18.0, n2:4, abt:10.0, abo:3.0, dp:0.0, np:25, rec:0},
    prostate_hdr: {d1:46.0, n1:23, d2:15.0, d2oar:10.0, n2:1, abt:1.5, abo:3.0, dp:0.0, np:25, rec:0},
    breast_boost: {d1:40.05, n1:15, d2:10.0, d2oar:10.0, n2:5, abt:4.0, abo:3.0, dp:0.0, np:25, rec:0},
    reirr: {d1:30.0, n1:10, d2:0.0, d2oar:0.0, n2:1, abt:10.0, abo:2.0, dp:50.0, np:25, rec:50}
  };
  document.querySelectorAll("button[data-hpreset]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var p = m2Presets[btn.dataset.hpreset]; if(!p) return;
      document.getElementById("h-d1").value = p.d1;
      document.getElementById("h-n1").value = p.n1;
      document.getElementById("h-d2").value = p.d2;
      document.getElementById("h-d2oar").value = p.d2oar;
      document.getElementById("h-n2").value = p.n2;
      document.getElementById("h-abt").value = p.abt;
      document.getElementById("h-abo").value = p.abo;
      document.getElementById("h-dp").value = p.dp;
      document.getElementById("h-np").value = p.np;
      document.getElementById("h-rec").value = p.rec;
      calcM2();
    });
  });

  var m3Presets = {
    hn: {d:70.0, n:35, abt:10.0, abo:3.0, tplan:47, tk:28, k:0.60, gap:7, nrem:15},
    cervix: {d:45.0, n:25, abt:10.0, abo:3.0, tplan:33, tk:21, k:0.50, gap:7, nrem:10},
    nsclc: {d:60.0, n:30, abt:10.0, abo:3.0, tplan:40, tk:28, k:0.45, gap:7, nrem:12}
  };
  document.querySelectorAll("button[data-gpreset]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var p = m3Presets[btn.dataset.gpreset]; if(!p) return;
      document.getElementById("g-d").value = p.d;
      document.getElementById("g-n").value = p.n;
      document.getElementById("g-abt").value = p.abt;
      document.getElementById("g-abo").value = p.abo;
      document.getElementById("g-tplan").value = p.tplan;
      document.getElementById("g-tk").value = p.tk;
      document.getElementById("g-k").value = p.k;
      document.getElementById("g-gap").value = p.gap;
      document.getElementById("g-nrem").value = p.nrem;
      calcM3();
    });
  });

  ["rb-d","rb-n","rb-ab","rb-aboar","rb-nnew"].forEach(function(id){ document.getElementById(id).addEventListener("input", calcM1); });
  ["h-d1","h-n1","h-d2","h-d2oar","h-n2","h-abt","h-abo","h-dp","h-np","h-rec"].forEach(function(id){ document.getElementById(id).addEventListener("input", calcM2); });
  ["g-d","g-n","g-abt","g-abo","g-tplan","g-tk","g-k","g-gap","g-nrem"].forEach(function(id){ document.getElementById(id).addEventListener("input", calcM3); });

  var qp = new URLSearchParams(window.location.search);
  ALL_PARAM_IDS.forEach(function(id){
    if(qp.get(id) !== null){ document.getElementById(id).value = qp.get(id); }
  });

  document.getElementById("rb-copy-url").addEventListener("click", function(){
    var p = new URLSearchParams();
    ALL_PARAM_IDS.forEach(function(id){ p.set(id, document.getElementById(id).value); });
    var u = window.location.origin + window.location.pathname + "?" + p.toString();
    var st = document.getElementById("rb-copy-status");
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(u).then(function(){ if(st){ st.textContent = "Shareable URL copied!"; setTimeout(function(){ st.textContent = ""; }, 2200); } });
    }
  });
  document.getElementById("rb-print-btn").addEventListener("click", function(){ window.print(); });
  function wireRbCite(btnId, srcId, label){
    var b = document.getElementById(btnId);
    if(!b) return;
    b.addEventListener("click", function(){
      var txt = document.getElementById(srcId).innerText;
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(txt).then(function(){ b.textContent = "Copied!"; setTimeout(function(){ b.textContent = label; }, 1800); });
      }
    });
  }
  wireRbCite("rb-copy-apa", "rb-apa-txt", "Copy APA");
  wireRbCite("rb-copy-bib", "rb-bib-txt", "Copy BibTeX");

  calcM1(); calcM2(); calcM3();
})();
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": "https://thanhtaiduong.com/research/bed-eqd2-gap-compensation-radiobiology-calculator/#app",
      "name": "Radiotherapy Treatment Gap Compensation (RCR/Dale), EBRT+HDR & BED/EQD2 Workbench",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Web Browser",
      "isAccessibleForFree": true,
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      "url": "https://thanhtaiduong.com/research/bed-eqd2-gap-compensation-radiobiology-calculator/",
      "image": "https://thanhtaiduong.com/images/labs/bed-eqd2-calculator-ebrt-hdr-brachytherapy.jpg",
      "author": { "@id": "https://thanhtaiduong.com/#person" },
      "description": "Free educational radiotherapy radiobiology calculator computing Linear-Quadratic BED, EQD2, isoeffective schedules, multi-phase EBRT + HDR brachytherapy EQD2 (separate target D90 and OAR D2cc), re-irradiation recovery, and RCR/Dale treatment gap compensation."
    },
    {
      "@type": "TechArticle",
      "@id": "https://thanhtaiduong.com/research/bed-eqd2-gap-compensation-radiobiology-calculator/#article",
      "headline": "Radiotherapy Gap Compensation (RCR/Dale), EBRT+HDR Boost & Re-Irradiation Radiobiology Workbench",
      "description": "Educational Linear-Quadratic radiobiology workbench covering BED, EQD2, isoeffective conversion, EBRT + HDR brachytherapy boost, re-irradiation recovery, and RCR (2019) treatment gap compensation.",
      "mainEntityOfPage": "https://thanhtaiduong.com/research/bed-eqd2-gap-compensation-radiobiology-calculator/",
      "image": "https://thanhtaiduong.com/images/labs/bed-eqd2-calculator-ebrt-hdr-brachytherapy.jpg",
      "proficiencyLevel": "Expert",
      "keywords": ["radiotherapy gap compensation calculator", "RCR gap compensation", "EBRT HDR boost EQD2", "re-irradiation recovery BED", "EBRT HDR brachytherapy EQD2", "treatment gap compensation", "RCR 2019", "GEC-ESTRO EMBRACE-I", "radiobiology medical physics"],
      "datePublished": "2026-12-19T00:00:00Z",
      "dateModified": "2026-12-26T00:00:00Z",
      "inLanguage": "en-US",
      "author": { "@id": "https://thanhtaiduong.com/#person" },
      "publisher": { "@id": "https://thanhtaiduong.com/#person" },
      "isPartOf": { "@id": "https://thanhtaiduong.com/#website" },
      "citation": [
        "https://doi.org/10.1259/0007-1285-62-740-679",
        "https://doi.org/10.1053/clon.2002.0111",
        "https://doi.org/10.1016/S1470-2045(20)30753-1",
        "https://doi.org/10.1016/S1470-2045(22)00455-7",
        "https://doi.org/10.1016/S1470-2045(13)70386-3",
        "https://doi.org/10.1016/j.ijrobp.2009.07.1754"
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://thanhtaiduong.com/research/bed-eqd2-gap-compensation-radiobiology-calculator/#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://thanhtaiduong.com/" },
        { "@type": "ListItem", "position": 2, "name": "Research", "item": "https://thanhtaiduong.com/research/" },
        { "@type": "ListItem", "position": 3, "name": "BED, EQD2, EBRT-HDR Boost & Gap Compensation Calculator", "item": "https://thanhtaiduong.com/research/bed-eqd2-gap-compensation-radiobiology-calculator/" }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://thanhtaiduong.com/research/bed-eqd2-gap-compensation-radiobiology-calculator/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Why does moderate hypofractionation spare late normal tissues in prostate cancer?",
          "acceptedAnswer": { "@type": "Answer", "text": "Prostate adenocarcinoma has a lower alpha/beta ratio (~1.5 Gy) than nearby late-responding rectum and bladder (~3.0 Gy). Delivering 60 Gy in 20 fractions achieves an EQD2_1.5 of 77.14 Gy while keeping 100%-dose late OAR EQD2_3 at 72.00 Gy, 5.24 Gy lower than a BED-matched 77.45 Gy / 39 fx schedule." }
        },
        {
          "@type": "Question",
          "name": "Why must EBRT + HDR brachytherapy enter OAR D2cm3 separately from HR-CTV D90?",
          "acceptedAnswer": { "@type": "Answer", "text": "Because HDR brachytherapy exhibits a steep 1/r^2 radial gradient, OAR D2cm3 receives a much lower physical dose per fraction than the HR-CTV prescription. GEC-ESTRO / EMBRACE-I sums uniform EBRT EQD2_3 with fraction-specific OAR D2cm3 EQD2_3 assuming worst-case hotspot overlap." }
        },
        {
          "@type": "Question",
          "name": "Why does RCR (2019) prioritize retaining planned overall time over adding extra fractions or raising dose/fx?",
          "acceptedAnswer": { "@type": "Answer", "text": "Catching up missed fractions via weekend or BID delivery (>=6-8 h inter-fraction interval) to keep T_actual equal to T_plan recovers tumor control with zero extra fractions and zero late-OAR penalty, whereas extended-time salvage options increase late normal tissue EQD2_3." }
        }
      ]
    }
  ]
}
</script>
