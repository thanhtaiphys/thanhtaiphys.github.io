---
layout: single
title: "SBRT Plan Quality: RTOG 0813/0915 R50%, D2cm, Paddick CI & GI"
permalink: /research/sbrt-plan-quality-rtog-0813-0915-paddick-calculator/
author_profile: true
og_image: "labs/3d-vmat-halcyon-adaptive-radiotherapy.jpg"
description: "Interactive SBRT plan quality calculator with RTOG 0813/0915 linear interpolation for R50% and D2cm, Paddick CI, RTOG CI, and Gradient Index (GI)."
---

<nav aria-label="Breadcrumb" class="sbrt-breadcrumb">
  <a href="/">Home</a> <span aria-hidden="true">/</span>
  <a href="/research/">Research</a> <span aria-hidden="true">/</span>
  <span>SBRT Plan Quality (RTOG 0813/0915, Paddick CI &amp; GI)</span>
</nav>

<p class="section-kicker">RADIOTHERAPY PHYSICS &amp; STEREOTACTIC PLAN EVALUATION · THANH-TAI DUONG, PH.D. · THERAPEUTIC MEDICAL PHYSICIST</p>

<div class="sbrt-disclaimer-top" role="note" aria-label="Educational and non-clinical reference notice">
  <strong>Educational &amp; Non-Clinical Reference Notice:</strong> This interactive calculator is provided strictly for medical physics education, academic study, and literature comparison across published <strong>RTOG 0813 / RTOG 0915</strong>, <strong>Paddick (2000)</strong>, <strong>Paddick &amp; Lippitz (2006)</strong>, and <strong>ICRU Report 91</strong> stereotactic plan-quality formalisms. Note that <strong>RTOG 0813 / 0915 <em>R</em><sub>50%</sub> and <em>D</em><sub>2cm</sub> limits apply specifically to lung SBRT (PTV 1.8–163.0 cc)</strong> and are <em>not</em> universal compliance standards for intracranial SRS or non-lung SBRT sites (where site-specific protocols and ICRU 91 PCI/GI apply). This tool is <strong>not</strong> a cleared medical device, treatment planning system, or clinical SOP; clinical plan approval always requires the attending Radiation Oncologist and a Qualified Medical Physicist (QMP).
</div>

<div class="research-note">
  <strong>Answer-First Executive Summary:</strong> Evaluating high-gradient Stereotactic Body Radiation Therapy (SBRT) and Radiosurgery (SRS) plans requires pairing target coverage (≥ 95% PTV receiving 100% Rx in RTOG 0813/0915) with both <strong>high-dose conformity</strong> and <strong>intermediate-dose fall-off</strong>: <strong>Paddick Conformity Index</strong> (<code>PCI = TV<sub>PIV</sub>² / (TV × PIV)</code>, ideal = 1.0), <strong>Paddick–Lippitz Gradient Index</strong> (<code>GI = V<sub>50%</sub> / V<sub>100%</sub></code>, typically &lt; 3.0 for sharp stereotactic gradients), and volume-dependent <strong>RTOG 0813 / 0915</strong> lung SBRT criteria—<strong>R<sub>50%</sub> = V<sub>50%</sub> / V<sub>PTV</sub></strong> and <strong>D<sub>2cm</sub> (% of Rx)</strong> linearly interpolated across 11 PTV bins from <code>1.8 cc</code> to <code>163.0 cc</code>. Companion to our <a href="/research/sbrt-conventional-oar-dose-constraints/">22-OAR Dose Constraints Lookup (AAPM TG-101, HyTEC &amp; QUANTEC) →</a>.
</div>

<nav class="lab-jump-nav" aria-label="Section navigation">
  <a class="lab-jump-pill" href="#sbrt-calc">Interactive Calculator</a>
  <a class="lab-jump-pill" href="#rtog-table">RTOG 0813/0915 Table (11 Bins)</a>
  <a class="lab-jump-pill" href="#formulas">Equations &amp; Physics Notes</a>
  <a class="lab-jump-pill" href="#sbrt-faqs">FAQs</a>
  <a class="lab-jump-pill" href="#primary-sources">Primary DOIs &amp; SBRT Hub</a>
</nav>

---

<h2 id="sbrt-calc">1. Interactive SBRT / SRS Plan Quality &amp; RTOG 0813/0915 Evaluator</h2>

<p class="sbrt-lead">Enter hypothetical DVH metrics below (or load an educational preset) to compute <strong>RTOG CI</strong>, <strong>Paddick CI (PCI)</strong>, <strong>Gradient Index (GI)</strong>, <strong>R<sub>50%</sub></strong>, and <strong>D<sub>2cm</sub></strong> with exact linear interpolation against the lung-SBRT RTOG 0813 / 0915 compliance table.</p>

<div class="sbrt-card" role="region" aria-label="SBRT Plan Quality Calculator">
  <div class="sbrt-preset-row">
    <span class="sbrt-preset-label">Educational Presets:</span>
    <button type="button" class="sbrt-chip" id="pre-opt">Peripheral Lung 18.0 cc (Optimal)</button>
    <button type="button" class="sbrt-chip" id="pre-minor">Central Lung 42.0 cc (Minor R50% &amp; D2cm)</button>
    <button type="button" class="sbrt-chip" id="pre-srs">Brain SRS 3.2 cc (ICRU 91 PCI &amp; GI)</button>
  </div>

  <div class="sbrt-grid">
    <label class="sbrt-field">
      <span>PTV Volume, <em>V</em><sub>PTV</sub> (cc)</span>
      <input id="in-ptv" type="number" min="0.1" max="500" step="0.1" value="18.0">
    </label>
    <label class="sbrt-field">
      <span>Prescription Dose, <em>D</em><sub>Rx</sub> (Gy)</span>
      <input id="in-rx" type="number" min="1" max="100" step="0.5" value="50.0">
    </label>
    <label class="sbrt-field">
      <span>100% Rx Isodose Vol, <em>V</em><sub>100%</sub> / PIV (cc)</span>
      <input id="in-v100" type="number" min="0.1" max="1000" step="0.1" value="19.8">
    </label>
    <label class="sbrt-field">
      <span>PTV Covered by 100% Rx, <em>TV</em><sub>PIV</sub> (cc)</span>
      <input id="in-tvpiv" type="number" min="0" max="500" step="0.1" value="17.5">
    </label>
    <label class="sbrt-field">
      <span>50% Rx Isodose Vol, <em>V</em><sub>50%</sub> (cc)</span>
      <input id="in-v50" type="number" min="0.1" max="3000" step="0.1" value="72.0">
    </label>
    <label class="sbrt-field">
      <span>Max Dose ≥ 2 cm from PTV, <em>D</em><sub>2cm</sub> (Gy)</span>
      <input id="in-d2cm" type="number" min="0" max="100" step="0.1" value="24.5">
    </label>
    <label class="sbrt-field">
      <span>Global Plan Max Dose, <em>D</em><sub>max</sub> (Gy, opt.)</span>
      <input id="in-dmax" type="number" min="0" max="150" step="0.1" value="62.5">
    </label>
  </div>

  <p id="sbrt-err" class="sbrt-alert-box" role="alert" hidden></p>
  <p id="sbrt-site-note" class="sbrt-note-box" hidden></p>
  <p id="sbrt-range-note" class="sbrt-note-box" hidden></p>

  <div id="sbrt-results" class="sbrt-out" aria-live="polite">
    <div class="sbrt-kpi-grid">
      <div class="sbrt-kpi">
        <span class="sbrt-kpi-label">RTOG Conformity Index (<em>V</em><sub>100%</sub>/<em>V</em><sub>PTV</sub>)</span>
        <strong class="sbrt-kpi-val" id="out-rci">1.10</strong>
        <span class="sbrt-kpi-sub sbrt-ok" id="out-rci-st">No Deviation (&lt; 1.20)</span>
      </div>
      <div class="sbrt-kpi">
        <span class="sbrt-kpi-label">Paddick Conformity Index (<em>PCI</em>)</span>
        <strong class="sbrt-kpi-val" id="out-pci">0.859</strong>
        <span class="sbrt-kpi-sub sbrt-ok" id="out-pci-sub">Cov 97.2% (≥ 95%) · Sel 88.4%</span>
      </div>
      <div class="sbrt-kpi">
        <span class="sbrt-kpi-label">Gradient Index (<em>GI = V</em><sub>50%</sub>/<em>V</em><sub>100%</sub>)</span>
        <strong class="sbrt-kpi-val" id="out-gi">3.64</strong>
        <span class="sbrt-kpi-sub" id="out-gi-sub">Paddick–Lippitz 2006</span>
      </div>
      <div class="sbrt-kpi">
        <span class="sbrt-kpi-label">Intermediate Spillage (<em>R</em><sub>50%</sub>, Lung SBRT)</span>
        <strong class="sbrt-kpi-val" id="out-r50">4.00</strong>
        <span class="sbrt-kpi-sub sbrt-ok" id="out-r50-st">No Deviation (Limit &lt; 4.59)</span>
      </div>
      <div class="sbrt-kpi">
        <span class="sbrt-kpi-label"><em>D</em><sub>2cm</sub> (% of Rx, Lung SBRT)</span>
        <strong class="sbrt-kpi-val" id="out-d2cm">49.0%</strong>
        <span class="sbrt-kpi-sub sbrt-ok" id="out-d2cm-st">No Deviation (Limit &lt; 52.2%)</span>
      </div>
      <div class="sbrt-kpi">
        <span class="sbrt-kpi-label">Prescription Isodose Line (<em>Rx / D</em><sub>max</sub>)</span>
        <strong class="sbrt-kpi-val" id="out-idl">80.0%</strong>
        <span class="sbrt-kpi-sub" id="out-idl-sub">Hotspot 125.0% of Rx</span>
      </div>
    </div>

    <div class="sbrt-interp-box" id="out-interp">
      Linear interpolation at PTV = 18.0 cc (between 13.2 cc and 22.0 cc RTOG 0813/0915 lung SBRT bins): R50% limits are &lt; 4.59 (No Deviation) and &lt; 5.64 (Minor Deviation); D2cm limits are &lt; 52.2% (No Deviation) and &lt; 60.7% (Minor Deviation). Educational plan check: RTOG CI, PTV coverage (≥ 95%), R50%, and D2cm all fall within lung SBRT No Deviation criteria, with 97.2% PTV coverage and PCI = 0.859.
    </div>
  </div>
</div>

---

<h2 id="rtog-table">2. RTOG 0813 &amp; RTOG 0915 Lung SBRT Compliance Table (11 PTV Bins)</h2>

<p class="sbrt-lead">Published intermediate-dose spillage criteria specifically for <strong>lung SBRT</strong> (1.8–163.0 cc). For PTV volumes falling between tabulated entries, both protocols specify <strong>linear interpolation</strong>. The active bin (or bracketing pair) for your current PTV input is highlighted below:</p>

<div class="sbrt-table-wrap" tabindex="0" role="region" aria-label="RTOG 0813 and 0915 Lung SBRT Compliance Table">
  <table id="rtog-ref-table" class="sbrt-table">
    <caption class="sr-only">RTOG 0813 and RTOG 0915 lung SBRT conformity and intermediate-dose spillage limits across 11 PTV volume bins</caption>
    <thead>
      <tr>
        <th scope="col">PTV Volume (cc)</th>
        <th scope="col"><em>R</em><sub>50%</sub> No Deviation (&lt;)</th>
        <th scope="col"><em>R</em><sub>50%</sub> Minor Deviation (&lt;)</th>
        <th scope="col"><em>D</em><sub>2cm</sub> % Rx No Deviation (&lt;)</th>
        <th scope="col"><em>D</em><sub>2cm</sub> % Rx Minor Deviation (&lt;)</th>
      </tr>
    </thead>
    <tbody>
      <tr data-ptv="1.8"><td>1.8</td><td>5.9</td><td>7.5</td><td>50.0%</td><td>57.0%</td></tr>
      <tr data-ptv="3.8"><td>3.8</td><td>5.5</td><td>6.5</td><td>50.0%</td><td>57.0%</td></tr>
      <tr data-ptv="7.4"><td>7.4</td><td>5.1</td><td>6.0</td><td>50.0%</td><td>58.0%</td></tr>
      <tr data-ptv="13.2" class="sbrt-row-bracket"><td>13.2</td><td>4.7</td><td>5.8</td><td>50.0%</td><td>58.0%</td></tr>
      <tr data-ptv="22.0" class="sbrt-row-bracket"><td>22.0</td><td>4.5</td><td>5.5</td><td>54.0%</td><td>63.0%</td></tr>
      <tr data-ptv="34.0"><td>34.0</td><td>4.3</td><td>5.3</td><td>58.0%</td><td>68.0%</td></tr>
      <tr data-ptv="50.0"><td>50.0</td><td>4.0</td><td>5.0</td><td>62.0%</td><td>77.0%</td></tr>
      <tr data-ptv="70.0"><td>70.0</td><td>3.5</td><td>4.8</td><td>66.0%</td><td>86.0%</td></tr>
      <tr data-ptv="95.0"><td>95.0</td><td>3.3</td><td>4.4</td><td>70.0%</td><td>89.0%</td></tr>
      <tr data-ptv="126.0"><td>126.0</td><td>3.1</td><td>4.0</td><td>73.0%</td><td>91.0%</td></tr>
      <tr data-ptv="163.0"><td>163.0</td><td>2.9</td><td>3.7</td><td>77.0%</td><td>94.0%</td></tr>
    </tbody>
  </table>
</div>

<p class="sbrt-table-foot"><strong>Site Scope &amp; Additional RTOG 0813 / 0915 Lung SBRT Criteria:</strong> This table is derived specifically for <strong>lung SBRT (PTV 1.8–163.0 cc)</strong> and must not be linearly extrapolated beyond 1.8–163.0 cc or treated as a universal compliance limit for intracranial SRS or non-lung SBRT sites. Companion RTOG 0813 / 0915 lung SBRT rules include: prescription isodose conformity <code>V<sub>100%</sub> / V<sub>PTV</sub> &lt; 1.2</code> (No Deviation) / <code>&lt; 1.5</code> (Minor Deviation); target coverage <code>≥ 95%</code> of PTV receiving <code>100%</code> Rx and <code>≥ 99%</code> of PTV receiving <code>≥ 90%</code> Rx; high-dose spillage outside PTV <code>V<sub>105% outside PTV</sub> ≤ 15%</code> of PTV; prescription isodose line typically <code>≥ 60% and &lt; 90%</code> of global <em>D</em><sub>max</sub> (with <em>D</em><sub>max</sub> inside PTV); and <strong>total (bilateral) normal lung minus GTV</strong> <em>V</em><sub>20Gy</sub> &lt; 10% (No Deviation) / &lt; 15% (Minor Deviation).</p>

---

<h2 id="formulas">3. Core Mathematical Formalisms &amp; Clinical Physics Notes</h2>

<div class="sbrt-formula-grid">
  <div class="sbrt-formula-card">
    <h3>Paddick Conformity Index (PCI)</h3>
    <p class="sbrt-eq"><code>PCI = (TV<sub>PIV</sub>)² / (V<sub>PTV</sub> × V<sub>100%</sub>) = Coverage × Selectivity</code></p>
    <p>Introduced by Paddick (2000) and recommended by ICRU Report 91 across both SRS and SBRT to resolve the blind spot of RTOG CI (which can equal 1.0 even when the prescription isodose completely misses the target). Ranges from <code>0</code> to <code>1.0</code> (ideal).</p>
  </div>
  <div class="sbrt-formula-card">
    <h3>Gradient Index (GI) vs. R<sub>50%</sub></h3>
    <p class="sbrt-eq"><code>GI = V<sub>50%</sub> / V<sub>100%</sub></code> · <code>R<sub>50%</sub> = V<sub>50%</sub> / V<sub>PTV</sub></code></p>
    <p>Note the exact relationship: <code>R<sub>50%</sub> = GI × CI<sub>RTOG</sub></code>. A sharp stereotactic plan can still fail lung SBRT <code>R<sub>50%</sub></code> if high-dose conformity (<code>CI<sub>RTOG</sub></code>) is loose, or pass <code>CI<sub>RTOG</sub></code> while failing <code>R<sub>50%</sub></code> due to shallow penumbra or too few non-coplanar beam angles.</p>
  </div>
  <div class="sbrt-formula-card">
    <h3>Why Deliberate PTV Hotspots Sharpen R<sub>50%</sub></h3>
    <p class="sbrt-eq"><code>IDL (%) = (D<sub>Rx</sub> / D<sub>max</sub>) × 100%</code></p>
    <p>Unlike homogeneous conventional IMRT/VMAT (historically 95%–107% per ICRU 50/62, with <em>D</em><sub>98%</sub>/<em>D</em><sub>50%</sub>/<em>D</em><sub>2%</sub> reporting per ICRU 83), lung SBRT and brain SRS intentionally prescribe to the <code>60%–85%</code> isodose line so the steepest portion of the beam penumbra aligns with the PTV boundary—reducing <em>V</em><sub>50%</sub>, <em>R</em><sub>50%</sub>, and <em>D</em><sub>2cm</sub> without compromising tumor coverage.</p>
  </div>
  <div class="sbrt-formula-card">
    <h3>Small-Field Calculation &amp; Grid Resolution</h3>
    <p class="sbrt-eq"><code>Dose Grid ≤ 1.0–2.0 mm (SRS/SBRT)</code></p>
    <p>For small PTVs (&lt; 10 cc), coarse 3 mm dose grids artificially smear <em>V</em><sub>100%</sub> and <em>V</em><sub>50%</sub>. In low-density lung parenchyma, Type-B/Type-C heterogeneity algorithms (Collapsed Cone, Acuros XB, or Monte Carlo) are essential to capture lateral electronic disequilibrium accurately.</p>
  </div>
</div>

---

<h2 id="sbrt-faqs">4. Frequently Asked Questions (SBRT Plan Quality &amp; RTOG 0813/0915)</h2>

<div class="sbrt-faq-list">
  <div class="sbrt-faq-item">
    <h3>What is the difference between RTOG Conformity Index and Paddick Conformity Index?</h3>
    <p>RTOG Conformity Index (V100% / VPTV) measures only the volume ratio between the prescription isodose and the PTV, so it ignores geometric overlap and can equal 1.0 even if the dose cloud is shifted off-target. Paddick Conformity Index (PCI = TV_PIV^2 / [VPTV * V100%]) multiplies target coverage (TV_PIV / VPTV) by selectivity (TV_PIV / V100%), penalizing both under-coverage and excess normal-tissue irradiation simultaneously.</p>
  </div>
  <div class="sbrt-faq-item">
    <h3>How are R50% and D2cm limits calculated for a PTV volume between RTOG 0813/0915 table rows?</h3>
    <p>Both RTOG 0813 and RTOG 0915 specify linear interpolation between the two bracketing PTV volume bins (across the 11 tabulated bins from 1.8 cc to 163.0 cc). For example, at PTV = 18.0 cc (between 13.2 cc and 22.0 cc), the interpolation fraction is (18.0 - 13.2) / (22.0 - 13.2) = 0.5455, yielding R50% No Deviation &lt; 4.59 and Minor Deviation &lt; 5.64.</p>
  </div>
  <div class="sbrt-faq-item">
    <h3>How are Gradient Index (GI) and R50% mathematically related?</h3>
    <p>Because GI = V50% / V100% and RTOG CI = V100% / VPTV, their product equals R50% = V50% / VPTV = GI * CI_RTOG. Improving either high-dose conformity (lowering V100% / VPTV) or intermediate-dose fall-off (lowering V50% / V100%) directly reduces R50%.</p>
  </div>
  <div class="sbrt-faq-item">
    <h3>Why do SBRT protocols allow tighter R50% values for larger PTV volumes?</h3>
    <p>By spherical surface-to-volume scaling, expanding a small sphere by a fixed physical penumbra margin (e.g., 5–10 mm) multiplies its volume by a much larger factor than expanding a large sphere by the same margin. Consequently, RTOG 0813/0915 allows R50% up to 5.9 (No Deviation) at 1.8 cc but tightens the limit to 2.9 at 163.0 cc.</p>
  </div>
  <div class="sbrt-faq-item">
    <h3>Are RTOG 0813/0915 limits universal across all body sites, or what if PTV is outside 1.8–163.0 cc?</h3>
    <p>No. The RTOG 0813/0915 R50% and D2cm compliance table was derived specifically for lung SBRT from 1.8 cc to 163.0 cc and should not be linearly extrapolated beyond its endpoints or used as a standalone compliance standard for brain SRS or non-lung SBRT. Plans outside 1.8–163.0 cc or at other anatomical sites require site-specific protocols, ICRU Report 91 metrics (PCI and GI), and attending physician / QMP judgment.</p>
  </div>
</div>

---

<h2 id="primary-sources">5. Verified Primary Literature &amp; Complete SBRT Physics Hub</h2>

<div class="sbrt-table-wrap" tabindex="0" role="region" aria-label="Verified Primary Literature and DOIs">
  <table class="sbrt-table">
    <thead>
      <tr>
        <th scope="col">Protocol / Standard</th>
        <th scope="col">Primary Peer-Reviewed Citation</th>
        <th scope="col">Verified DOI</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>NRG / RTOG 0813 (2019)</strong></td>
        <td>Bezjak A, Paulus R, Gaspar LE, et al. Safety and efficacy of a five-fraction stereotactic body radiotherapy schedule for centrally located non-small-cell lung cancer: NRG Oncology/RTOG 0813 trial. <em>J Clin Oncol.</em> 2019;37(15):1316–1325.</td>
        <td><a href="https://doi.org/10.1200/JCO.18.00622" target="_blank" rel="noopener"><code>10.1200/JCO.18.00622</code></a></td>
      </tr>
      <tr>
        <td><strong>NRG / RTOG 0915 (2015)</strong></td>
        <td>Videtic GMM, Hu C, Singh AK, et al. A randomized phase 2 study comparing 2 stereotactic body radiation therapy schedules for medically inoperable patients with stage I peripheral non-small cell lung cancer: NRG Oncology RTOG 0915. <em>Int J Radiat Oncol Biol Phys.</em> 2015;93(4):757–764.</td>
        <td><a href="https://doi.org/10.1016/j.ijrobp.2015.07.2260" target="_blank" rel="noopener"><code>10.1016/j.ijrobp.2015.07.2260</code></a></td>
      </tr>
      <tr>
        <td><strong>Paddick CI (2000)</strong></td>
        <td>Paddick I. A simple scoring ratio to index the conformity of radiosurgical treatment plans. Technical note. <em>J Neurosurg.</em> 2000;93(Suppl 3):219–222.</td>
        <td><a href="https://doi.org/10.3171/jns.2000.93.supplement_3.0219" target="_blank" rel="noopener"><code>10.3171/jns.2000.93.supplement_3.0219</code></a></td>
      </tr>
      <tr>
        <td><strong>Gradient Index (2006)</strong></td>
        <td>Paddick I, Lippitz B. A simple dose gradient measurement tool to complement the conformity index. <em>J Neurosurg.</em> 2006;105(Suppl):194–201.</td>
        <td><a href="https://doi.org/10.3171/sup.2006.105.7.194" target="_blank" rel="noopener"><code>10.3171/sup.2006.105.7.194</code></a></td>
      </tr>
      <tr>
        <td><strong>AAPM TG-101 (2010)</strong></td>
        <td>Benedict SH, Yenice KM, Followill D, et al. Stereotactic body radiation therapy: The report of AAPM Task Group 101. <em>Med Phys.</em> 2010;37(8):4078–4101.</td>
        <td><a href="https://doi.org/10.1118/1.3438081" target="_blank" rel="noopener"><code>10.1118/1.3438081</code></a></td>
      </tr>
      <tr>
        <td><strong>ICRU Report 91 (2014/2017)</strong></td>
        <td>International Commission on Radiation Units and Measurements. ICRU Report 91: Prescribing, Recording, and Reporting of Stereotactic Treatments with Small Photon Beams. <em>J ICRU.</em> 2014 (published 2017);14(2):1–160.</td>
        <td><a href="https://doi.org/10.1093/jicru/ndx017" target="_blank" rel="noopener"><code>10.1093/jicru/ndx017</code></a></td>
      </tr>
    </tbody>
  </table>
</div>

### Companion Educational SBRT &amp; Medical Physics Workbenches

- **SBRT &amp; Conventional OAR Constraints:** [22-OAR Dose Constraints Lookup (AAPM TG-101, HyTEC &amp; QUANTEC)](/research/sbrt-conventional-oar-dose-constraints/)
- **Radiobiology (BED / EQD2 / Gap Compensation):** [BED, EQD2, EBRT-HDR Boost &amp; Gap Compensation Calculator](/research/bed-eqd2-gap-compensation-radiobiology-calculator/) · `pip install radiobio-plan-eval` ([PyPI](https://pypi.org/project/radiobio-plan-eval/))
- **LINAC QA (TG-142 / TG-198 / MPPG 8.b):** [Interactive LINAC QA Tolerance &amp; Action Explorer](/research/aapm-tg142-tg198-mppg8b-linac-qa-tolerances/) · [3D VMAT Halcyon vs. Versa HD Studio](/3d-vmat/)
- **Reference Dosimetry &amp; Decay:** [AAPM TG-51 vs. IAEA TRS-398 Calculator](/research/aapm-tg51-iaea-trs398-dosimetry-workbench/) · [Brachytherapy &amp; RPT Decay Calculator](/research/brachytherapy-radiotheranostics-decay-calculator/) · [All 15 Labs (Innovation Hub)](/innovation/)

<div class="sbrt-cite-box">
  <div class="sbrt-cite-header">
    <strong>Cite This Educational Calculator (APA &amp; BibTeX)</strong>
    <div class="sbrt-cite-btns">
      <button type="button" class="sbrt-chip" id="sbrt-copy-apa">Copy APA</button>
      <button type="button" class="sbrt-chip" id="sbrt-copy-bib">Copy BibTeX</button>
    </div>
  </div>
  <p class="sbrt-cite-apa" id="sbrt-apa-txt">Duong, T.-T. (2026). <em>SBRT Plan Quality Calculator: RTOG 0813/0915 R50% &amp; D2cm, Paddick CI &amp; Gradient Index</em> [Interactive web reference]. ThanhTaiDuong.com. https://thanhtaiduong.com/research/sbrt-plan-quality-rtog-0813-0915-paddick-calculator/</p>
  <pre class="sbrt-cite-bib" id="sbrt-bib-txt" tabindex="0">@misc{duong2026sbrtplanquality,
  author = {Duong, Thanh-Tai},
  title  = {SBRT Plan Quality Calculator: RTOG 0813/0915 R50%, D2cm, Paddick CI and Gradient Index},
  year   = {2026},
  url    = {https://thanhtaiduong.com/research/sbrt-plan-quality-rtog-0813-0915-paddick-calculator/},
  note   = {Educational medical physics reference tool}
}</pre>
</div>

<div class="sbrt-governance-footer">
  <strong>Independence, Scope &amp; Zero-PHI Attestation:</strong> This calculator is an independent personal educational publication by Thanh-Tai Duong, Ph.D., and is not endorsed by NRG Oncology, RTOG, AAPM, ICRU, Jaeger Corporation, Spencer Hospital (Abben Cancer Center), June E. Nylen Cancer Center, Nguyen Tat Thanh University, or Western University. All calculations execute 100% client-side in your browser with zero patient health information (PHI) stored or transmitted.
</div>

<style>
.sbrt-breadcrumb{font-size:0.82rem;color:var(--acad-muted,#475569);margin-bottom:0.65rem;}
.sbrt-breadcrumb a{color:var(--acad-navy,#1b365d);text-decoration:none;}
.sbrt-breadcrumb a:hover{text-decoration:underline;}
.sbrt-disclaimer-top{border-left:4px solid #b45309;background:var(--acad-surface-subtle,#fffbeb);border-top:1px solid var(--acad-border,#fde68a);border-right:1px solid var(--acad-border,#fde68a);border-bottom:1px solid var(--acad-border,#fde68a);padding:0.85rem 1rem;border-radius:6px;margin:0.85rem 0 1.2rem;font-size:0.88rem;line-height:1.55;color:var(--acad-text,#1e293b);}
.sbrt-lead{font-size:0.93rem;color:var(--acad-muted,#475569);margin-bottom:0.85rem;}
.sbrt-card{border:1px solid var(--acad-border,#cbd5e1);border-radius:10px;padding:1rem 1.1rem;background:var(--acad-surface-subtle,#f8fafc);margin:0.85rem 0 1.4rem;}
.sbrt-preset-row{display:flex;flex-wrap:wrap;gap:0.45rem;align-items:center;margin-bottom:0.9rem;}
.sbrt-preset-label{font-size:0.8rem;font-weight:700;color:var(--acad-muted,#475569);}
.sbrt-chip{min-height:34px;padding:0.3rem 0.7rem;border:1px solid #64748b;border-radius:999px;background:var(--acad-surface,#ffffff);color:var(--acad-text,#1e293b);font-size:0.79rem;font-weight:600;cursor:pointer;}
.sbrt-chip:hover{border-color:#0f766e;color:#0f766e;}
.sbrt-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:0.75rem;margin-bottom:0.95rem;}
.sbrt-field{display:flex;flex-direction:column;gap:0.25rem;font-size:0.79rem;font-weight:600;color:var(--acad-muted,#475569);}
.sbrt-field input{min-height:38px;padding:0.35rem 0.55rem;border:1px solid #64748b;border-radius:6px;background:var(--acad-surface,#ffffff);color:var(--acad-text,#0f172a);font-size:0.88rem;width:100%;box-sizing:border-box;}
.sbrt-alert-box{padding:0.55rem 0.75rem;border-radius:6px;border-left:4px solid #b91c1c;background:rgba(185,28,28,0.1);color:#991b1b;font-size:0.84rem;font-weight:600;margin:0 0 0.75rem;}
.sbrt-note-box{padding:0.5rem 0.75rem;border-radius:6px;border-left:4px solid #b45309;background:rgba(217,119,6,0.12);color:#92400e;font-size:0.82rem;font-weight:600;margin:0 0 0.75rem;}
.sbrt-kpi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:0.65rem;margin-bottom:0.85rem;}
.sbrt-kpi{background:var(--acad-surface,#ffffff);border:1px solid var(--acad-border,#cbd5e1);border-radius:8px;padding:0.7rem 0.8rem;display:flex;flex-direction:column;gap:0.18rem;}
.sbrt-kpi-label{font-size:0.73rem;font-weight:600;color:var(--acad-muted,#475569);}
.sbrt-kpi-val{font-size:1.12rem;color:var(--acad-heading,#0f172a);}
.sbrt-kpi-sub{font-size:0.76rem;font-weight:600;color:var(--acad-muted,#475569);}
.sbrt-ok{color:#047857 !important;}
.sbrt-warn{color:#b45309 !important;}
.sbrt-fail{color:#b91c1c !important;}
.sbrt-interp-box{font-size:0.86rem;line-height:1.55;color:var(--acad-text,#1e293b);padding-top:0.65rem;border-top:1px solid var(--acad-border,#cbd5e1);}
.sbrt-table-wrap{overflow-x:auto;margin:0.85rem 0 1.1rem;border:1px solid var(--acad-border,#cbd5e1);border-radius:8px;background:var(--acad-surface,#ffffff);}
.sbrt-table{width:100%;border-collapse:collapse;border:0;font-size:0.85rem;line-height:1.45;color:var(--acad-text,#1e293b);margin:0;}
.sbrt-table th{background:var(--acad-surface-subtle,#f1f5f9);color:var(--acad-heading,#0f172a);font-weight:700;text-align:left;padding:0.62rem 0.7rem;border-bottom:2px solid #64748b;border-right:0;}
.sbrt-table td{padding:0.55rem 0.7rem;border-bottom:1px solid var(--acad-border,#e2e8f0);border-right:0;}
.sbrt-table tbody tr:last-child td{border-bottom:none;}
.sbrt-row-bracket{background:rgba(15,118,110,0.11);font-weight:700;}
.sbrt-table-foot{font-size:0.83rem;color:var(--acad-muted,#475569);line-height:1.55;}
.sbrt-formula-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:0.85rem;margin:0.85rem 0 1.4rem;}
.sbrt-formula-card{border:1px solid var(--acad-border,#cbd5e1);border-radius:8px;padding:0.85rem 1rem;background:var(--acad-surface,#ffffff);}
.sbrt-formula-card h3{margin:0 0 0.35rem;font-size:0.95rem;color:var(--acad-heading,#0f172a);}
.sbrt-formula-card p{margin:0 0 0.45rem;font-size:0.85rem;line-height:1.5;}
.sbrt-formula-card p:last-child{margin-bottom:0;}
.sbrt-eq{font-size:0.86rem;overflow-wrap:anywhere;}
.sbrt-faq-item{border:1px solid var(--acad-border,#cbd5e1);border-radius:8px;padding:0.85rem 1rem;margin-bottom:0.75rem;background:var(--acad-surface,#ffffff);}
.sbrt-faq-item h3{margin:0 0 0.4rem;font-size:0.96rem;color:var(--acad-heading,#0f172a);}
.sbrt-faq-item p{margin:0;font-size:0.87rem;line-height:1.55;}
.sbrt-cite-box{border:1px solid var(--acad-border,#cbd5e1);border-radius:8px;padding:0.9rem 1rem;background:var(--acad-surface-subtle,#f8fafc);margin:1.2rem 0;}
.sbrt-cite-header{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.5rem;}
.sbrt-cite-btns{display:flex;gap:0.4rem;}
.sbrt-cite-apa{font-size:0.85rem;margin:0 0 0.6rem;line-height:1.5;overflow-wrap:anywhere;}
.sbrt-cite-bib{margin:0;padding:0.65rem;font-size:0.78rem;max-width:100%;box-sizing:border-box;overflow-x:auto;border-radius:6px;background:var(--acad-surface,#ffffff);border:1px solid var(--acad-border,#cbd5e1);color:var(--acad-text,#0f172a);}
.sbrt-governance-footer{margin-top:1.25rem;padding:0.85rem 1rem;border-radius:8px;border:1px solid var(--acad-border,#cbd5e1);background:var(--acad-surface-subtle,#f8fafc);font-size:0.81rem;line-height:1.55;color:var(--acad-muted,#475569);}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);clip-path:inset(50%);white-space:nowrap;border:0;}
[data-theme="dark"] .sbrt-disclaimer-top{background:rgba(180,83,9,0.16);border-color:#d97706;color:#f8fafc;}
[data-theme="dark"] .sbrt-breadcrumb a{color:#5eead4;}
[data-theme="dark"] .sbrt-chip:hover{border-color:#5eead4;color:#5eead4;}
[data-theme="dark"] .sbrt-ok{color:#34d399 !important;}
[data-theme="dark"] .sbrt-warn{color:#fbbf24 !important;}
[data-theme="dark"] .sbrt-fail{color:#f87171 !important;}
[data-theme="dark"] .sbrt-alert-box{background:rgba(248,113,113,0.16);border-left-color:#f87171;color:#fecaca;}
[data-theme="dark"] .sbrt-note-box{background:rgba(251,191,36,0.16);border-left-color:#fbbf24;color:#fef3c7;}
[data-theme="dark"] .sbrt-row-bracket{background:rgba(45,212,191,0.18);box-shadow:inset 3px 0 0 #2dd4bf;}
@media print{
  .sbrt-preset-row,.lab-jump-nav,.sbrt-cite-btns{display:none !important;}
  .sbrt-cite-bib{white-space:pre-wrap;overflow-wrap:anywhere;}
}
</style>

<script>
(function () {
  var BINS = [
    { v: 1.8, rNone: 5.9, rMin: 7.5, dNone: 50.0, dMin: 57.0 },
    { v: 3.8, rNone: 5.5, rMin: 6.5, dNone: 50.0, dMin: 57.0 },
    { v: 7.4, rNone: 5.1, rMin: 6.0, dNone: 50.0, dMin: 58.0 },
    { v: 13.2, rNone: 4.7, rMin: 5.8, dNone: 50.0, dMin: 58.0 },
    { v: 22.0, rNone: 4.5, rMin: 5.5, dNone: 54.0, dMin: 63.0 },
    { v: 34.0, rNone: 4.3, rMin: 5.3, dNone: 58.0, dMin: 68.0 },
    { v: 50.0, rNone: 4.0, rMin: 5.0, dNone: 62.0, dMin: 77.0 },
    { v: 70.0, rNone: 3.5, rMin: 4.8, dNone: 66.0, dMin: 86.0 },
    { v: 95.0, rNone: 3.3, rMin: 4.4, dNone: 70.0, dMin: 89.0 },
    { v: 126.0, rNone: 3.1, rMin: 4.0, dNone: 73.0, dMin: 91.0 },
    { v: 163.0, rNone: 2.9, rMin: 3.7, dNone: 77.0, dMin: 94.0 }
  ];

  var inPtv = document.getElementById("in-ptv");
  var inRx = document.getElementById("in-rx");
  var inV100 = document.getElementById("in-v100");
  var inTvpiv = document.getElementById("in-tvpiv");
  var inV50 = document.getElementById("in-v50");
  var inD2cm = document.getElementById("in-d2cm");
  var inDmax = document.getElementById("in-dmax");

  var errBox = document.getElementById("sbrt-err");
  var siteBox = document.getElementById("sbrt-site-note");
  var rangeBox = document.getElementById("sbrt-range-note");
  var outRci = document.getElementById("out-rci");
  var outRciSt = document.getElementById("out-rci-st");
  var outPci = document.getElementById("out-pci");
  var outPciSub = document.getElementById("out-pci-sub");
  var outGi = document.getElementById("out-gi");
  var outGiSub = document.getElementById("out-gi-sub");
  var outR50 = document.getElementById("out-r50");
  var outR50St = document.getElementById("out-r50-st");
  var outD2cm = document.getElementById("out-d2cm");
  var outD2cmSt = document.getElementById("out-d2cm-st");
  var outIdl = document.getElementById("out-idl");
  var outIdlSub = document.getElementById("out-idl-sub");
  var outInterp = document.getElementById("out-interp");
  var tableRows = Array.prototype.slice.call(document.querySelectorAll("#rtog-ref-table tbody tr"));
  var srsPresetActive = false;

  function interpLimits(ptv) {
    if (ptv < BINS[0].v - 1e-9) {
      return { rNone: BINS[0].rNone, rMin: BINS[0].rMin, dNone: BINS[0].dNone, dMin: BINS[0].dMin, lo: BINS[0].v, hi: BINS[0].v, clamped: "low" };
    }
    var last = BINS[BINS.length - 1];
    if (ptv > last.v + 1e-9) {
      return { rNone: last.rNone, rMin: last.rMin, dNone: last.dNone, dMin: last.dMin, lo: last.v, hi: last.v, clamped: "high" };
    }
    for (var j = 0; j < BINS.length; j++) {
      if (Math.abs(ptv - BINS[j].v) < 1e-9) {
        return { rNone: BINS[j].rNone, rMin: BINS[j].rMin, dNone: BINS[j].dNone, dMin: BINS[j].dMin, lo: BINS[j].v, hi: BINS[j].v, clamped: "" };
      }
    }
    for (var i = 0; i < BINS.length - 1; i++) {
      var a = BINS[i];
      var b = BINS[i + 1];
      if (ptv > a.v && ptv < b.v) {
        var t = (ptv - a.v) / (b.v - a.v);
        return {
          rNone: a.rNone + t * (b.rNone - a.rNone),
          rMin: a.rMin + t * (b.rMin - a.rMin),
          dNone: a.dNone + t * (b.dNone - a.dNone),
          dMin: a.dMin + t * (b.dMin - a.dMin),
          lo: a.v,
          hi: b.v,
          clamped: ""
        };
      }
    }
    return { rNone: last.rNone, rMin: last.rMin, dNone: last.dNone, dMin: last.dMin, lo: last.v, hi: last.v, clamped: "" };
  }

  function setStatus(el, text, cls) {
    el.textContent = text;
    el.classList.remove("sbrt-ok", "sbrt-warn", "sbrt-fail");
    if (cls) { el.classList.add(cls); }
  }

  function compute() {
    var ptv = parseFloat(inPtv.value);
    var rx = parseFloat(inRx.value);
    var v100 = parseFloat(inV100.value);
    var tvpiv = parseFloat(inTvpiv.value);
    var v50 = parseFloat(inV50.value);
    var d2 = parseFloat(inD2cm.value);
    var rawDmax = (inDmax.value || "").trim();
    var dmax = rawDmax === "" ? NaN : parseFloat(rawDmax);

    var errs = [];
    if (!isFinite(ptv) || ptv <= 0) { errs.push("PTV volume must be > 0 cc."); }
    if (!isFinite(rx) || rx <= 0) { errs.push("Prescription dose must be > 0 Gy."); }
    if (!isFinite(v100) || v100 <= 0) { errs.push("V100% (PIV) must be > 0 cc."); }
    if (!isFinite(tvpiv) || tvpiv < 0) { errs.push("TV_PIV must be >= 0 cc."); }
    if (isFinite(tvpiv) && isFinite(ptv) && isFinite(v100) && tvpiv > Math.min(ptv, v100) + 1e-6) {
      errs.push("TV_PIV cannot exceed min(PTV, V100%).");
    }
    if (!isFinite(v50) || v50 <= 0) { errs.push("V50% must be > 0 cc."); }
    if (isFinite(v50) && isFinite(v100) && v50 < v100 - 1e-6) {
      errs.push("V50% must be >= V100% (lower isodose volume encloses higher isodose volume).");
    }
    if (!isFinite(d2) || d2 < 0) { errs.push("D2cm must be >= 0 Gy."); }
    if (rawDmax !== "") {
      if (!isFinite(dmax) || dmax <= 0) {
        errs.push("Optional Dmax must be > 0 Gy (or leave blank).");
      } else {
        if (isFinite(rx) && isFinite(tvpiv) && tvpiv > 0 && dmax < rx - 1e-6) {
          errs.push("Global Dmax cannot be less than Rx when TV_PIV > 0.");
        }
        if (isFinite(d2) && d2 > dmax + 1e-6) {
          errs.push("D2cm cannot exceed global plan Dmax.");
        }
      }
    }

    if (errs.length > 0) {
      errBox.hidden = false;
      errBox.textContent = "Input validation: " + errs.join(" ");
      siteBox.hidden = true;
      rangeBox.hidden = true;
      outRci.textContent = "—"; setStatus(outRciSt, "Check inputs", "sbrt-fail");
      outPci.textContent = "—"; setStatus(outPciSub, "—", "");
      outGi.textContent = "—"; setStatus(outGiSub, "—", "");
      outR50.textContent = "—"; setStatus(outR50St, "Check inputs", "sbrt-fail");
      outD2cm.textContent = "—"; setStatus(outD2cmSt, "Check inputs", "sbrt-fail");
      outIdl.textContent = "—"; setStatus(outIdlSub, "—", "");
      outInterp.textContent = "Correct the input validation warning above to evaluate plan quality metrics.";
      tableRows.forEach(function (tr) { tr.classList.remove("sbrt-row-bracket"); });
      return;
    }

    errBox.hidden = true;
    var rci = v100 / ptv;
    var cov = (tvpiv / ptv) * 100.0;
    var sel = (tvpiv / v100) * 100.0;
    var pci = (tvpiv * tvpiv) / (ptv * v100);
    var gi = v50 / v100;
    var r50 = v50 / ptv;
    var d2pct = (d2 / rx) * 100.0;
    var lim = interpLimits(ptv);

    tableRows.forEach(function (tr) {
      var v = parseFloat(tr.getAttribute("data-ptv"));
      var match = Math.abs(v - lim.lo) < 1e-6 || Math.abs(v - lim.hi) < 1e-6;
      tr.classList.toggle("sbrt-row-bracket", match);
    });

    if (srsPresetActive) {
      siteBox.hidden = false;
      siteBox.textContent = "Brain SRS Scope Notice: ICRU Report 91 Paddick CI (PCI), Gradient Index (GI < 3.0), and HyTEC Brain+GTV V12Gy are the primary intracranial SRS metrics. RTOG 0813/0915 R50% and D2cm benchmarks below are lung-SBRT standards shown for educational comparison only.";
    } else {
      siteBox.hidden = true;
    }

    if (lim.clamped === "low") {
      rangeBox.hidden = false;
      rangeBox.textContent = "Out-of-Table Notice: PTV (" + ptv.toFixed(1) + " cc) is smaller than the 1.8 cc minimum bin of RTOG 0813/0915; showing 1.8 cc endpoint reference without extrapolation.";
    } else if (lim.clamped === "high") {
      rangeBox.hidden = false;
      rangeBox.textContent = "Out-of-Table Notice: PTV (" + ptv.toFixed(1) + " cc) exceeds the 163.0 cc maximum bin of RTOG 0813/0915; showing 163.0 cc endpoint reference without extrapolation.";
    } else {
      rangeBox.hidden = true;
    }

    outRci.textContent = rci.toFixed(2);
    if (rci < 0.95) { setStatus(outRciSt, "Under-coverage risk (< 0.95)", "sbrt-fail"); }
    else if (rci < 1.0) { setStatus(outRciSt, "Tight — verify coverage (< 1.00)", "sbrt-warn"); }
    else if (rci < 1.2) { setStatus(outRciSt, "No Deviation (< 1.20)", "sbrt-ok"); }
    else if (rci < 1.5) { setStatus(outRciSt, "Minor Deviation (< 1.50)", "sbrt-warn"); }
    else { setStatus(outRciSt, "Major Deviation (>= 1.50)", "sbrt-fail"); }

    outPci.textContent = pci.toFixed(3);
    if (cov < 90.0) {
      setStatus(outPciSub, "Cov " + cov.toFixed(1) + "% (< 95% FAIL) \u00b7 Sel " + sel.toFixed(1) + "%", "sbrt-fail");
    } else if (cov < 95.0) {
      setStatus(outPciSub, "Cov " + cov.toFixed(1) + "% (< 95% target) \u00b7 Sel " + sel.toFixed(1) + "%", "sbrt-warn");
    } else {
      setStatus(outPciSub, "Cov " + cov.toFixed(1) + "% (\u2265 95%) \u00b7 Sel " + sel.toFixed(1) + "%", "sbrt-ok");
    }

    outGi.textContent = gi.toFixed(2);
    setStatus(outGiSub, gi < 3.0 ? "Sharp SRS/SBRT fall-off (< 3.0)" : "Paddick\u2013Lippitz 2006", gi < 3.0 ? "sbrt-ok" : "");

    outR50.textContent = r50.toFixed(2);
    if (lim.clamped !== "") {
      setStatus(outR50St, "Out of Table Range (Ref < " + lim.rNone.toFixed(2) + " / " + lim.rMin.toFixed(2) + ")", "sbrt-warn");
    } else if (srsPresetActive) {
      setStatus(outR50St, "Lung Ref < " + lim.rNone.toFixed(2) + " (SRS uses GI)", "");
    } else if (r50 < lim.rNone) {
      setStatus(outR50St, "No Deviation (Limit < " + lim.rNone.toFixed(2) + ")", "sbrt-ok");
    } else if (r50 < lim.rMin) {
      setStatus(outR50St, "Minor Deviation (Limit < " + lim.rMin.toFixed(2) + ")", "sbrt-warn");
    } else {
      setStatus(outR50St, "Major Deviation (>= " + lim.rMin.toFixed(2) + ")", "sbrt-fail");
    }

    outD2cm.textContent = d2pct.toFixed(1) + "%";
    if (lim.clamped !== "") {
      setStatus(outD2cmSt, "Out of Table Range (Ref < " + lim.dNone.toFixed(1) + "% / " + lim.dMin.toFixed(1) + "%)", "sbrt-warn");
    } else if (srsPresetActive) {
      setStatus(outD2cmSt, "Lung Ref < " + lim.dNone.toFixed(1) + "% (SRS uses V12Gy)", "");
    } else if (d2pct < lim.dNone) {
      setStatus(outD2cmSt, "No Deviation (Limit < " + lim.dNone.toFixed(1) + "%)", "sbrt-ok");
    } else if (d2pct < lim.dMin) {
      setStatus(outD2cmSt, "Minor Deviation (Limit < " + lim.dMin.toFixed(1) + "%)", "sbrt-warn");
    } else {
      setStatus(outD2cmSt, "Major Deviation (>= " + lim.dMin.toFixed(1) + "%)", "sbrt-fail");
    }

    if (rawDmax !== "" && isFinite(dmax) && dmax >= rx) {
      outIdl.textContent = ((rx / dmax) * 100.0).toFixed(1) + "%";
      setStatus(outIdlSub, "Hotspot " + ((dmax / rx) * 100.0).toFixed(1) + "% of Rx", "");
    } else if (rawDmax !== "" && isFinite(dmax) && dmax > 0) {
      outIdl.textContent = "—";
      setStatus(outIdlSub, "Dmax < Rx (verify input)", "sbrt-warn");
    } else {
      outIdl.textContent = "—";
      setStatus(outIdlSub, "Optional input", "");
    }

    var binTxt = lim.lo === lim.hi ? "at the " + lim.lo.toFixed(1) + " cc RTOG 0813/0915 lung SBRT bin" : "between " + lim.lo.toFixed(1) + " cc and " + lim.hi.toFixed(1) + " cc RTOG 0813/0915 lung SBRT bins";
    var prefix = lim.clamped !== "" ? "Out-of-table endpoint reference (clamped, not interpolated) at PTV = " + ptv.toFixed(1) + " cc (" + binTxt + ")" : "Linear interpolation at PTV = " + ptv.toFixed(1) + " cc (" + binTxt + ")";
    var flags = [];
    if (cov < 95.0) { flags.push("PTV coverage < 95% (" + cov.toFixed(1) + "%)"); }
    if (rci < 0.95) { flags.push("RTOG CI < 0.95 under-coverage risk"); }
    else if (rci >= 1.5) { flags.push("RTOG CI Major Deviation"); }
    else if (rci >= 1.2) { flags.push("RTOG CI Minor Deviation"); }
    if (lim.clamped === "" && !srsPresetActive) {
      if (r50 >= lim.rMin) { flags.push("R50% Major Deviation"); }
      else if (r50 >= lim.rNone) { flags.push("R50% Minor Deviation"); }
      if (d2pct >= lim.dMin) { flags.push("D2cm Major Deviation"); }
      else if (d2pct >= lim.dNone) { flags.push("D2cm Minor Deviation"); }
    }
    var summary = "";
    if (srsPresetActive) {
      summary = "Intracranial SRS educational review: PCI = " + pci.toFixed(3) + " and GI = " + gi.toFixed(2) + " (primary ICRU 91 metrics); RTOG 0813/0915 lung limits shown for comparison only";
    } else if (lim.clamped !== "") {
      summary = "PTV outside 1.8–163.0 cc RTOG 0813/0915 bounds (evaluate with ICRU 91 PCI/GI and institutional protocol)" + (flags.length ? "; flagged: " + flags.join(", ") : "");
    } else if (flags.length === 0) {
      summary = "RTOG CI, PTV coverage (\u2265 95%), R50%, and D2cm all fall within lung SBRT No Deviation criteria, with " + cov.toFixed(1) + "% PTV coverage and PCI = " + pci.toFixed(3);
    } else {
      summary = "Flagged metrics: " + flags.join(", ") + " (PTV coverage " + cov.toFixed(1) + "%, PCI = " + pci.toFixed(3) + ")";
    }
    outInterp.textContent = prefix + ": R50% limits are < " + lim.rNone.toFixed(2) + " (No Deviation) and < " + lim.rMin.toFixed(2) + " (Minor Deviation); D2cm limits are < " + lim.dNone.toFixed(1) + "% (No Deviation) and < " + lim.dMin.toFixed(1) + "% (Minor Deviation). Educational plan check: " + summary + ".";
  }

  [inPtv, inRx, inV100, inTvpiv, inV50, inD2cm, inDmax].forEach(function (el) {
    if (el) {
      el.addEventListener("input", function () {
        srsPresetActive = false;
        compute();
      });
    }
  });

  function loadPreset(ptv, rx, v100, tvpiv, v50, d2, dmax, isSrs) {
    srsPresetActive = !!isSrs;
    inPtv.value = ptv; inRx.value = rx; inV100.value = v100; inTvpiv.value = tvpiv;
    inV50.value = v50; inD2cm.value = d2; inDmax.value = dmax;
    compute();
  }
  var bOpt = document.getElementById("pre-opt");
  var bMin = document.getElementById("pre-minor");
  var bSrs = document.getElementById("pre-srs");
  if (bOpt) { bOpt.addEventListener("click", function () { loadPreset("18.0", "50.0", "19.8", "17.5", "72.0", "24.5", "62.5", false); }); }
  if (bMin) { bMin.addEventListener("click", function () { loadPreset("42.0", "50.0", "49.5", "40.2", "195.0", "32.5", "60.0", false); }); }
  if (bSrs) { bSrs.addEventListener("click", function () { loadPreset("3.2", "20.0", "3.5", "3.15", "9.1", "8.2", "26.0", true); }); }

  function bindCopy(btnId, srcId, label) {
    var b = document.getElementById(btnId);
    var s = document.getElementById(srcId);
    if (!b || !s) { return; }
    b.addEventListener("click", function () {
      var txt = s.textContent || "";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () {
          b.textContent = "Copied!";
          setTimeout(function () { b.textContent = label; }, 1600);
        }).catch(function () {
          b.textContent = "Copy Failed";
          setTimeout(function () { b.textContent = label; }, 1600);
        });
      } else {
        b.textContent = "Select & Copy";
        setTimeout(function () { b.textContent = label; }, 1600);
      }
    });
  }
  bindCopy("sbrt-copy-apa", "sbrt-apa-txt", "Copy APA");
  bindCopy("sbrt-copy-bib", "sbrt-bib-txt", "Copy BibTeX");

  compute();
})();
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": "https://thanhtaiduong.com/research/sbrt-plan-quality-rtog-0813-0915-paddick-calculator/#article",
      "mainEntityOfPage": "https://thanhtaiduong.com/research/sbrt-plan-quality-rtog-0813-0915-paddick-calculator/",
      "headline": "SBRT Plan Quality Calculator: RTOG 0813/0915 R50%, D2cm, Paddick CI & Gradient Index",
      "name": "SBRT Plan Quality: RTOG 0813/0915 R50%, D2cm, Paddick CI & GI",
      "description": "Educational interactive SBRT and SRS plan quality calculator with RTOG 0813/0915 linear interpolation for R50% and D2cm across 11 lung SBRT PTV bins, Paddick Conformity Index (PCI), RTOG CI, and Paddick-Lippitz Gradient Index (GI).",
      "url": "https://thanhtaiduong.com/research/sbrt-plan-quality-rtog-0813-0915-paddick-calculator/",
      "image": "https://thanhtaiduong.com/images/labs/3d-vmat-halcyon-adaptive-radiotherapy.jpg",
      "datePublished": "2026-12-20T17:45:00Z",
      "dateModified": "2026-12-20T17:58:00Z",
      "inLanguage": "en-US",
      "author": { "@id": "https://thanhtaiduong.com/#person" },
      "publisher": { "@id": "https://thanhtaiduong.com/#person" },
      "isPartOf": { "@id": "https://thanhtaiduong.com/#website" },
      "keywords": [
        "RTOG 0813 R50% D2cm calculator",
        "RTOG 0915 lung SBRT conformity",
        "Paddick Conformity Index calculator",
        "Paddick Lippitz Gradient Index",
        "ICRU 91 stereotactic plan evaluation"
      ],
      "citation": [
        "https://doi.org/10.1200/JCO.18.00622",
        "https://doi.org/10.1016/j.ijrobp.2015.07.2260",
        "https://doi.org/10.3171/jns.2000.93.supplement_3.0219",
        "https://doi.org/10.3171/sup.2006.105.7.194",
        "https://doi.org/10.1118/1.3438081",
        "https://doi.org/10.1093/jicru/ndx017"
      ]
    },
    {
      "@type": "WebApplication",
      "@id": "https://thanhtaiduong.com/research/sbrt-plan-quality-rtog-0813-0915-paddick-calculator/#app",
      "name": "Interactive SBRT Plan Quality Calculator (RTOG 0813/0915, Paddick CI & GI)",
      "url": "https://thanhtaiduong.com/research/sbrt-plan-quality-rtog-0813-0915-paddick-calculator/#sbrt-calc",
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
        { "@type": "ListItem", "position": 3, "name": "SBRT Plan Quality (RTOG 0813/0915, Paddick CI & GI)", "item": "https://thanhtaiduong.com/research/sbrt-plan-quality-rtog-0813-0915-paddick-calculator/" }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the difference between RTOG Conformity Index and Paddick Conformity Index?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "RTOG Conformity Index (V100% / VPTV) measures only the volume ratio between the prescription isodose and the PTV, so it ignores geometric overlap and can equal 1.0 even if the dose cloud is shifted off-target. Paddick Conformity Index (PCI = TV_PIV^2 / [VPTV * V100%]) multiplies target coverage (TV_PIV / VPTV) by selectivity (TV_PIV / V100%), penalizing both under-coverage and excess normal-tissue irradiation simultaneously."
          }
        },
        {
          "@type": "Question",
          "name": "How are R50% and D2cm limits calculated for a PTV volume between RTOG 0813/0915 table rows?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Both RTOG 0813 and RTOG 0915 specify linear interpolation between the two bracketing PTV volume bins (across the 11 tabulated bins from 1.8 cc to 163.0 cc). For example, at PTV = 18.0 cc (between 13.2 cc and 22.0 cc), the interpolation fraction is (18.0 - 13.2) / (22.0 - 13.2) = 0.5455, yielding R50% No Deviation < 4.59 and Minor Deviation < 5.64."
          }
        },
        {
          "@type": "Question",
          "name": "How are Gradient Index (GI) and R50% mathematically related?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Because GI = V50% / V100% and RTOG CI = V100% / VPTV, their product equals R50% = V50% / VPTV = GI * CI_RTOG. Improving either high-dose conformity (lowering V100% / VPTV) or intermediate-dose fall-off (lowering V50% / V100%) directly reduces R50%."
          }
        },
        {
          "@type": "Question",
          "name": "Why do SBRT protocols allow tighter R50% values for larger PTV volumes?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "By spherical surface-to-volume scaling, expanding a small sphere by a fixed physical penumbra margin (e.g., 5–10 mm) multiplies its volume by a much larger factor than expanding a large sphere by the same margin. Consequently, RTOG 0813/0915 allows R50% up to 5.9 (No Deviation) at 1.8 cc but tightens the limit to 2.9 at 163.0 cc."
          }
        },
        {
          "@type": "Question",
          "name": "Are RTOG 0813/0915 limits universal across all body sites, or what if PTV is outside 1.8–163.0 cc?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. The RTOG 0813/0915 R50% and D2cm compliance table was derived specifically for lung SBRT from 1.8 cc to 163.0 cc and should not be linearly extrapolated beyond its endpoints or used as a standalone compliance standard for brain SRS or non-lung SBRT. Plans outside 1.8–163.0 cc or at other anatomical sites require site-specific protocols, ICRU Report 91 metrics (PCI and GI), and attending physician / QMP judgment."
          }
        }
      ]
    }
  ]
}
</script>
