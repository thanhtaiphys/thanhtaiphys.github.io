---
layout: single
title: "OAR Dose Constraints: AAPM TG-101, HyTEC & QUANTEC Lookup"
permalink: /research/sbrt-conventional-oar-dose-constraints/
author_profile: true
og_image: "labs/3d-vmat-halcyon-adaptive-radiotherapy.jpg"
description: "Interactive 22-OAR dose constraints lookup comparing AAPM TG-101 SBRT (1/3/5 fx), HyTEC CNS/Spine updates (V12Gy, 25.3 Gy), and QUANTEC limits."
---

<nav aria-label="Breadcrumb" class="oar-breadcrumb">
  <a href="/">Home</a> <span aria-hidden="true">/</span>
  <a href="/research/">Research</a> <span aria-hidden="true">/</span>
  <span>OAR Dose Constraints (TG-101, HyTEC &amp; QUANTEC)</span>
</nav>

<p class="section-kicker">RADIOTHERAPY PHYSICS &amp; RADIOBIOLOGY EDUCATIONAL REFERENCE · THANH-TAI DUONG, PH.D. · THERAPEUTIC MEDICAL PHYSICIST</p>

<div class="oar-disclaimer-top" role="note" aria-label="Educational and non-clinical reference notice">
  <strong>Educational &amp; Non-Clinical Reference Notice:</strong> This interactive lookup table and dose-comparison checker are provided strictly for medical physics education, academic study, and literature comparison across published <strong>AAPM TG-101 (2010 &amp; 2012 Erratum)</strong>, <strong>QUANTEC (2010)</strong>, and <strong>HyTEC (2021)</strong> normal tissue guidelines. It is <strong>not</strong> medical advice, a clinical prescription tool, or an institutional Standard Operating Procedure (SOP). Clinical treatment planning constraints must always be determined by the attending Radiation Oncologist and verified by a Qualified Medical Physicist (QMP) according to institutional protocols, active cooperative-group trials (e.g., NRG/RTOG), prior irradiation history (re-irradiation), concurrent systemic therapy, baseline organ function (e.g., Child-Pugh class), and structure-specific contouring rules.
</div>

<div class="research-note">
  <strong>Answer-First Executive Summary:</strong> Evaluating Organs at Risk (OARs) across modern external-beam radiotherapy requires matching the fractionation schedule and tissue architecture to the appropriate consensus benchmark: <strong>QUANTEC (2010)</strong> for conventional 1.8–2.0 Gy/fraction plans, <strong>AAPM TG-101 Table III (2010 &amp; 2012 Erratum)</strong> for 1-, 3-, and 5-fraction SBRT (explicitly defining maximum "point" dose as <code>≤ 0.035 cc</code> and separating <em>serial</em> critical-volume limits from <em>parallel</em> minimum spared-volume limits), and <strong>HyTEC (2021)</strong> for modern risk-calibrated SRS/SBRT updates—highlighting here selected CNS &amp; Spine updates including tighter <em>de novo</em> thecal sac / spinal cord surrogate limits (<strong>5 fx: 25.3 Gy</strong> for 1–5% myelopathy risk vs. TG-101 30.0 Gy), quantitative brain plus target (GTV) SRS/fSRS radionecrosis thresholds (<strong>V<sub>12Gy</sub></strong>, <strong>V<sub>20Gy</sub></strong>, <strong>V<sub>24Gy</sub></strong>), and optic pathway limits (&lt; 1% RION risk). Curated by <strong>Thanh-Tai Duong, Ph.D.</strong> (Iowa-Licensed Therapeutic Medical Physicist; Authorized Medical Physicist — Brachytherapy).
</div>

<nav class="lab-jump-nav" aria-label="Section navigation">
  <a class="lab-jump-pill" href="#framework-compare">TG-101 vs. HyTEC vs. QUANTEC</a>
  <a class="lab-jump-pill" href="#oar-explorer">Interactive Matrix ({{ site.data.oar_dose_constraints.size }} OARs)</a>
  <a class="lab-jump-pill" href="#oar-checker">Quick Plan Dose Checker</a>
  <a class="lab-jump-pill" href="#clinical-pitfalls">5 Physics Pitfalls</a>
  <a class="lab-jump-pill" href="#oar-faqs">FAQs</a>
  <a class="lab-jump-pill" href="#primary-sources">Primary DOIs &amp; Tools</a>
</nav>

---

<h2 id="framework-compare">1. Comparing AAPM TG-101, HyTEC &amp; QUANTEC</h2>

<p>Selecting the wrong constraint framework—or mixing up serial maximum-volume limits with parallel minimum-spared-volume limits—is one of the most common pitfalls in radiotherapy plan evaluation. The table below summarizes the scope and key physics definitions of the three foundational standards:</p>

<div class="oar-simple-wrap" tabindex="0" role="region" aria-label="Comparing AAPM TG-101, HyTEC, and QUANTEC">
  <table class="oar-simple-table">
    <thead>
      <tr>
        <th scope="col">Consensus Framework</th>
        <th scope="col">Primary Fractionation Scope</th>
        <th scope="col">Core Dosimetric &amp; Risk Principle</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>QUANTEC (2010)</strong><br><code>10.1016/j.ijrobp.2009.07.1754</code></td>
        <td>Conventional fractionation (<strong>1.8–2.0 Gy/fx</strong>) across 3D-CRT/IMRT</td>
        <td>Population-based DVH &amp; NTCP dose-volume-outcome estimates (e.g., Lung <em>V</em><sub>20Gy</sub> ≤ 30% &amp; MLD ≤ 20 Gy, Rectum <em>V</em><sub>50</sub>–<em>V</em><sub>75</sub>, Parotid Mean ≤ 20–25 Gy, Spinal Cord <em>D</em><sub>max</sub> 50 Gy → 0.2% risk).</td>
      </tr>
      <tr>
        <td><strong>AAPM TG-101 (2010 &amp; 2012 Erratum)</strong><br><code>10.1118/1.3438081</code> · <code>10.1118/1.3671956</code></td>
        <td>SBRT in <strong>1, 3, and 5 fractions</strong> (Table III)</td>
        <td>Defines maximum "point" dose as <strong><code>≤ 0.035 cc</code></strong>. Distinguishes <strong>Serial OARs</strong> (limit volume <em>above</em> threshold, e.g., Cord &lt; 0.35 cc) from <strong>Parallel OARs</strong> (spare minimum volume <em>below</em> threshold, e.g., Liver ≥ 700 cc, Lungs ≥ 1500 cc / 1000 cc, Renal Cortex ≥ 200 cc).</td>
      </tr>
      <tr>
        <td><strong>HyTEC (2021)</strong><br><code>10.1016/j.ijrobp.2020.10.039</code></td>
        <td>Modern evidence-based <strong>SRS &amp; SBRT (1–5+ fx)</strong></td>
        <td>Updates early TG-101 consensus with pooled clinical outcome modeling across CNS, spine, lung, liver, and thoracic organs. This matrix highlights CNS &amp; Spine benchmarks: <em>de novo</em> thecal sac / cord surrogate <em>D</em><sub>max</sub> <strong>12.4–14.0 Gy (1 fx) → 25.3 Gy (5 fx)</strong> for 1–5% myelopathy risk (Sahgal 2021); Brain+GTV SRS <strong><em>V</em><sub>12Gy</sub> 5 / 10 / &gt;15 cc</strong> → ~10% / 15% / 20% symptomatic RN (Milano 2021); Optic Pathway <strong>10–12 / 20 / 25 Gy</strong> (&lt; 1% RION).</td>
      </tr>
    </tbody>
  </table>
</div>

---

<h2 id="oar-explorer">2. Interactive OAR Dose Constraints Explorer ({{ site.data.oar_dose_constraints.size }} Verified Structures)</h2>

<p class="oar-lead">Search or filter all <strong>{{ site.data.oar_dose_constraints.size }} major organs at risk</strong> by anatomical region, serial vs. parallel tissue architecture, selected CNS/Spine HyTEC 2021 updates, or highlight a specific fractionation column. Every row is rendered in static HTML for full accessibility, offline reference, and print compatibility.</p>

<div class="oar-toolbar" role="region" aria-label="OAR dose constraint filters">
  <div class="oar-toolbar-row">
    <div class="oar-search-wrap">
      <label for="oar-search" class="sr-only">Search organs at risk, endpoints, or constraints</label>
      <input id="oar-search" type="search" placeholder="Search organ, metric, or endpoint (e.g., spinal 25.3, V12, duodenum, lung, bladder) — press /" autocomplete="off">
    </div>
    <button type="button" id="oar-hytec-toggle" class="oar-chip oar-chip-accent" aria-pressed="false">★ CNS/Spine HyTEC Updates</button>
    <button type="button" id="oar-copy-link" class="oar-chip" title="Copy shareable link to current filter">Copy Filter Link</button>
    <button type="button" id="oar-print-btn" class="oar-chip" title="Print current filtered view">Print View</button>
  </div>

  <div class="oar-toolbar-row oar-toolbar-controls">
    <div class="oar-pill-group" role="group" aria-label="Filter by anatomical region">
      <button type="button" class="oar-pill oar-pill-active" data-region="all" aria-pressed="true">All Regions</button>
      <button type="button" class="oar-pill" data-region="cns" aria-pressed="false">CNS &amp; Spine</button>
      <button type="button" class="oar-pill" data-region="hn" aria-pressed="false">Head &amp; Neck</button>
      <button type="button" class="oar-pill" data-region="thorax" aria-pressed="false">Thorax</button>
      <button type="button" class="oar-pill" data-region="abdomen" aria-pressed="false">Abdomen</button>
      <button type="button" class="oar-pill" data-region="pelvis" aria-pressed="false">Pelvis</button>
    </div>

    <div class="oar-selects">
      <label class="oar-select-label">
        <span>Tissue Architecture</span>
        <select id="oar-arch">
          <option value="all">All (Serial &amp; Parallel)</option>
          <option value="serial">Serial (Max / Small Vol)</option>
          <option value="parallel">Parallel (Spared Vol / Mean)</option>
        </select>
      </label>
      <label class="oar-select-label">
        <span>Highlight Column</span>
        <select id="oar-fx-hl">
          <option value="all">All Schedules</option>
          <option value="fx1">1 Fraction (SRS/SBRT)</option>
          <option value="fx3">3 Fractions (SBRT)</option>
          <option value="fx5">5 Fractions (SBRT)</option>
          <option value="conv">Conventional (QUANTEC)</option>
        </select>
      </label>
    </div>
  </div>

  <div class="oar-status-bar">
    <span id="oar-count" aria-live="polite">Showing {{ site.data.oar_dose_constraints.size }} of {{ site.data.oar_dose_constraints.size }} organs at risk</span>
    <button type="button" id="oar-reset" class="oar-link-btn" hidden>Reset all filters</button>
  </div>
</div>

<div class="oar-table-wrap">
  <table id="oar-matrix-table" class="oar-table">
    <caption class="sr-only">Verified OAR Dose Constraints across AAPM TG-101 (2010 &amp; 2012 Erratum), selected CNS/Spine HyTEC (2021) updates, and QUANTEC (2010)</caption>
    <thead>
      <tr>
        <th scope="col" class="oar-col-organ">Organ at Risk &amp; Endpoint</th>
        <th scope="col" class="oar-col-fx1">1 Fx (TG-101)</th>
        <th scope="col" class="oar-col-fx3">3 Fx (TG-101)</th>
        <th scope="col" class="oar-col-fx5">5 Fx (TG-101)</th>
        <th scope="col" class="oar-col-conv">HyTEC CNS/Spine &amp; QUANTEC (Conv.)</th>
      </tr>
    </thead>
    <tbody>
      {% for row in site.data.oar_dose_constraints %}
      <tr class="oar-row"
          data-id="{{ row.id }}"
          data-region="{{ row.region }}"
          data-arch="{{ row.architecture }}"
          data-hytec="{{ row.hytec_update }}"
          data-search="{{ row.organ | downcase | escape }} {{ row.region_label | downcase | escape }} {{ row.arch_label | downcase | escape }} {{ row.endpoint | downcase | escape }} {{ row.fx1_tg101 | downcase | escape }} {{ row.fx3_tg101 | downcase | escape }} {{ row.fx5_tg101 | downcase | escape }} {{ row.hytec_summary | downcase | escape }} {{ row.quantec_conv | downcase | escape }} {{ row.notes | downcase | escape }}">
        <td data-label="Organ &amp; Endpoint">
          <div class="oar-organ-name">{{ row.organ }}</div>
          <div class="oar-badges">
            <span class="oar-badge oar-badge-region">{{ row.region_label }}</span>
            <span class="oar-badge oar-badge-{{ row.architecture }}">{{ row.arch_label }}</span>
            {% if row.hytec_update %}<span class="oar-badge oar-badge-hytec">★ HyTEC 2021</span>{% endif %}
          </div>
          <div class="oar-endpoint"><strong>Endpoint:</strong> {{ row.endpoint }}</div>
          <div class="oar-note-inline">{{ row.notes }}</div>
        </td>
        <td class="oar-cell-fx1" data-label="1 Fx (TG-101)">{{ row.fx1_tg101 }}</td>
        <td class="oar-cell-fx3" data-label="3 Fx (TG-101)">{{ row.fx3_tg101 }}</td>
        <td class="oar-cell-fx5" data-label="5 Fx (TG-101)">{{ row.fx5_tg101 }}</td>
        <td class="oar-cell-conv" data-label="HyTEC &amp; QUANTEC">
          {% if row.hytec_update %}
          <div class="oar-hytec-box"><strong>HyTEC (2021):</strong> {{ row.hytec_summary }}</div>
          {% endif %}
          <div class="oar-quantec-line"><strong>{% if row.quantec_available %}QUANTEC (Conv.):{% else %}Conventional Note:{% endif %}</strong> {{ row.quantec_conv }}</div>
        </td>
      </tr>
      {% endfor %}
    </tbody>
  </table>
  <p id="oar-empty" class="oar-empty" hidden>No matching OAR entries for the current filter. Try clearing the search box or clicking <strong>Reset all filters</strong>.</p>
</div>

---

<h2 id="oar-checker">3. Educational Plan <em>D</em><sub>max</sub> vs. TG-101 / HyTEC Reference &amp; LQ Context Checker</h2>

<p class="oar-lead">Compare a hypothetical serial OAR maximum point dose (<em>D</em><sub>max</sub>, <code>≤ 0.035 cc</code>) against published <strong>AAPM TG-101</strong> and selected CNS/Spine <strong>HyTEC</strong> SBRT tolerances, and inspect its educational Linear-Quadratic (LQ) BED &amp; EQD2 context.</p>

<div class="oar-checker-card" role="region" aria-label="Educational OAR Dose vs. Constraint Checker">
  <div class="oar-checker-grid">
    <label class="oar-field">
      <span>Serial Organ (with TG-101 <em>D</em><sub>max</sub>)</span>
      <select id="chk-organ">
        <option value="spinal-cord" selected>Spinal Cord &amp; Medulla (HyTEC + TG-101)</option>
        <option value="brainstem">Brainstem (excl. medulla)</option>
        <option value="optic-pathway">Optic Nerves &amp; Chiasm (HyTEC + TG-101)</option>
        <option value="cochlea">Cochlea</option>
        <option value="cauda-equina">Cauda Equina</option>
        <option value="brachial-plexus">Brachial Plexus</option>
        <option value="esophagus">Esophagus</option>
        <option value="heart-pericardium">Heart / Pericardium</option>
        <option value="trachea-bronchus">Trachea &amp; Large Bronchi</option>
        <option value="great-vessels">Great Vessels</option>
        <option value="ribs-chest-wall">Rib (TG-101) / Chest Wall</option>
        <option value="stomach">Stomach</option>
        <option value="duodenum">Duodenum</option>
        <option value="small-bowel">Small Bowel</option>
        <option value="colon">Colon</option>
        <option value="rectum">Rectum</option>
        <option value="bladder">Bladder (Wall)</option>
      </select>
    </label>

    <label class="oar-field">
      <span>SBRT Regimen</span>
      <select id="chk-fx">
        <option value="1">1 Fraction</option>
        <option value="3">3 Fractions</option>
        <option value="5" selected>5 Fractions</option>
      </select>
    </label>

    <label class="oar-field">
      <span>Hypothetical Plan <em>D</em><sub>max</sub> (Gy)</span>
      <input id="chk-dose" type="number" min="0" max="120" step="0.1" value="26.5">
    </label>

    <label class="oar-field">
      <span>Reference α/β (Gy, LQ context)</span>
      <input id="chk-ab" type="number" min="0.5" max="20" step="0.5" value="2.0">
    </label>
  </div>

  <div id="chk-results" class="oar-checker-out" aria-live="polite">
    <div class="oar-kpi-grid">
      <div class="oar-kpi">
        <span class="oar-kpi-label">TG-101 <em>D</em><sub>max</sub> Limit</span>
        <strong class="oar-kpi-val" id="chk-tg101">30.0 Gy</strong>
      </div>
      <div class="oar-kpi">
        <span class="oar-kpi-label">HyTEC CNS/Spine (2021)</span>
        <strong class="oar-kpi-val" id="chk-hytec">25.3 Gy</strong>
      </div>
      <div class="oar-kpi">
        <span class="oar-kpi-label">LQ BED (Gy<sub>α/β</sub>) / EQD2 (α/β = <span id="chk-ab-lbl">2.0</span>)</span>
        <strong class="oar-kpi-val" id="chk-eqd2">96.7 Gy₂ / 48.4 Gy</strong>
      </div>
      <div class="oar-kpi">
        <span class="oar-kpi-label">Educational Reference Check</span>
        <strong class="oar-kpi-val oar-status-warn" id="chk-status">Exceeds HyTEC (Within TG-101)</strong>
      </div>
    </div>
    <p class="oar-checker-lq-flag" id="chk-lq-flag" hidden></p>
    <p class="oar-checker-detail" id="chk-detail">For Spinal Cord &amp; Medulla in 5 fractions (5.30 Gy/fx), a hypothetical Dmax of 26.5 Gy does not exceed (&le;) the legacy TG-101 limit (30.0 Gy) but exceeds the HyTEC threshold (25.3 Gy; Sahgal et al., 2021, thecal sac / cord surrogate, 1–5% de novo myelopathy risk). Always verify against institutional protocols, critical-volume thresholds, and QMP/physician review.</p>
    <p class="oar-checker-caveat"><strong>Radiobiology Limitation Note:</strong> Simple Linear-Quadratic BED (in Gy<sub>α/β</sub>) and EQD2 (in Gy) calculations are shown for educational orientation only. At high doses per fraction (&gt; 8–12 Gy/fx), the standard LQ model may deviate from observed clinical toxicity; never extrapolate conventional QUANTEC limits directly into SBRT without verified hypofractionated clinical outcome data (e.g., HyTEC). Note that the starred HyTEC entries in this workbench cover selected CNS &amp; Spine updates; consult the full HyTEC 2021 supplement for lung, liver, and thoracic organs. For multi-phase EBRT + HDR brachytherapy or gap compensation, use our dedicated <a href="/research/bed-eqd2-gap-compensation-radiobiology-calculator/">BED, EQD2 &amp; Gap Compensation Calculator →</a>.</p>
  </div>
</div>

<h3 id="oar-parallel-brain">3B. Parallel OAR Spared-Volume (TG-101) &amp; Brain SRS Radionecrosis Risk (HyTEC) Checker</h3>

<p class="oar-lead">Check <strong>parallel OAR spared volumes</strong> (minimum volume remaining <em>below</em> the AAPM TG-101 Table III / 2012 Erratum threshold) or estimate <strong>HyTEC Brain+GTV radionecrosis risk</strong> (Milano et al., 2021) for 1-, 3-, and 5-fraction brain SRS/fSRS:</p>

<div class="oar-checker-card" role="region" aria-label="Parallel OAR and Brain SRS Risk Checker">
  <div class="oar-checker-grid">
    <label class="oar-field">
      <span>Evaluation Mode</span>
      <select id="pb-mode">
        <option value="brain-1fx" selected>Brain SRS 1 Fx — V12Gy (Brain+GTV, HyTEC)</option>
        <option value="brain-3fx">Brain fSRS 3 Fx — V20Gy (Brain+GTV, HyTEC)</option>
        <option value="brain-5fx">Brain fSRS 5 Fx — V24Gy (Brain+GTV, HyTEC)</option>
        <option value="lung-basic">Lungs Combined — Basic Function (TG-101 ≥ 1500 cc)</option>
        <option value="lung-pneum">Lungs Combined — Pneumonitis (TG-101 ≥ 1000 cc)</option>
        <option value="liver">Liver (Normal minus GTV) — RILD (TG-101 ≥ 700 cc)</option>
        <option value="kidney">Renal Cortex (Bilateral) — Function (TG-101 ≥ 200 cc)</option>
      </select>
    </label>

    <label class="oar-field" id="pb-fx-wrap" hidden>
      <span>SBRT Regimen (Parallel OAR)</span>
      <select id="pb-fx">
        <option value="1">1 Fraction</option>
        <option value="3" selected>3 Fractions</option>
        <option value="5">5 Fractions</option>
      </select>
    </label>

    <label class="oar-field">
      <span id="pb-val-label">Brain+GTV Volume Receiving ≥ 12 Gy (cc)</span>
      <input id="pb-val" type="number" min="0" max="5000" step="0.5" value="8.5">
    </label>
  </div>

  <div id="pb-results" class="oar-checker-out" aria-live="polite">
    <div class="oar-kpi-grid">
      <div class="oar-kpi">
        <span class="oar-kpi-label">Reference Threshold</span>
        <strong class="oar-kpi-val" id="pb-ref">V12Gy: 5 / 10 / &gt;15 cc</strong>
      </div>
      <div class="oar-kpi">
        <span class="oar-kpi-label">Educational Risk / Status</span>
        <strong class="oar-kpi-val oar-status-warn" id="pb-status">~10%–15% Symptomatic RN Risk</strong>
      </div>
    </div>
    <p class="oar-checker-detail" id="pb-detail">For 1-fraction brain metastasis SRS (Milano et al., HyTEC 2021, brain plus target [GTV]), V12Gy = 8.5 cc falls in the 5–10 cc (~10%–15% risk) symptomatic radionecrosis tier. Always review prior WBRT history and institutional Brain-minus-GTV vs. Brain+GTV rules.</p>
    <p class="oar-checker-caveat"><strong>Clinical Modifiers Notice:</strong> All HyTEC brain SRS/fSRS risk tiers and AAPM TG-101 parallel spared-volume thresholds assume <em>de novo</em> treatment without prior overlapping irradiation (prior WBRT/RT significantly elevates risk), consistent contouring definitions (Brain+GTV vs. Brain−GTV), and adequate baseline organ reserve (e.g., Child-Pugh class, pulmonary/renal function). Always defer to the attending Radiation Oncologist and QMP.</p>
  </div>
</div>

---

<h2 id="clinical-pitfalls">4. Five High-Yield Clinical Physics Pitfalls in OAR Plan Evaluation</h2>

<ol class="oar-pitfalls">
  <li><strong>Confusing Serial Critical Volumes with Parallel Spared Volumes:</strong> In TG-101 Table III, serial organs (e.g., Spinal Cord <code>&lt; 0.35 cc</code>, Esophagus <code>&lt; 5 cc</code>) restrict the maximum volume allowed <em>above</em> a dose threshold, whereas parallel organs (Lungs <code>≥ 1500 cc</code> basic function / <code>≥ 1000 cc</code> pneumonitis, Liver <code>≥ 700 cc</code>, Renal Cortex <code>≥ 200 cc</code>) specify the minimum healthy volume that must remain <em>below</em> the threshold dose. Reversing the inequality invalidates plan evaluation.</li>
  <li><strong>Single-Voxel Max vs. TG-101 <code>≤ 0.035 cc</code> Point Dose:</strong> A single noisy Monte Carlo or fine-grid voxel (e.g., 1 mm³ = 0.001 cc) can spike well above the clinically meaningful volume dose. AAPM TG-101 explicitly defines "Max Point Dose" as <code>≤ 0.035 cc</code> (roughly a 3.3 mm cube). Always verify your TPS reporting metric (<code>D0.035cc</code> or <code>D0.03cc</code> vs. raw pixel <code>Dmax</code>) and dose calculation grid resolution (≤ 1–2 mm for SRS/SBRT).</li>
  <li><strong>Legacy TG-101 vs. HyTEC De Novo Spine SBRT (30.0 Gy vs. 25.3 Gy in 5 fx) &amp; Thecal Sac Contouring:</strong> TG-101 Table III listed 30.0 Gy as the 5-fraction spinal cord point max, whereas pooled HyTEC clinical outcome modeling (Sahgal et al., 2021) identified <strong>25.3 Gy</strong> as the <em>de novo</em> 5-fraction <strong>thecal sac (spinal cord surrogate)</strong> maximum associated with 1–5% radiation myelopathy risk. Distinguishing true MRI-delineated cord, thecal sac, and PRV expansion is vital during plan review.</li>
  <li><strong>Small Bowel &amp; Brain Contouring Mismatches (Loops vs. Bowel Bag; Brain+GTV vs. Brain−GTV):</strong> Per Kavanagh et al. (QUANTEC 2010), <code>V15Gy &lt; 120 cc</code> applies strictly to <em>individual contoured small bowel loops</em>, whereas <code>V45Gy &lt; 195 cc</code> applies strictly to the <em>entire peritoneal cavity ("bowel bag")</em>. Similarly, Milano et al. (HyTEC 2021) fSRS <code>V20Gy</code> / <code>V24Gy</code> brain thresholds were defined on <em>brain plus target (GTV)</em>. Applying a threshold to the wrong contour definition produces misleading pass/fail assessments.</li>
  <li><strong>Unaccounted Re-Irradiation, Baseline Organ Reserve, and Motion:</strong> All TG-101, HyTEC, and QUANTEC reference numbers above assume <em>de novo</em> treatment without prior overlapping radiation. Prior RT (e.g., previous WBRT before brain SRS, or prior spine RT), Child-Pugh B/C cirrhosis in liver SBRT, concurrent radiosensitizing systemic agents, and inter-fraction GI organ motion require strict multidisciplinary adjustment.</li>
</ol>

---

<h2 id="oar-faqs">5. Frequently Asked Questions (AAPM TG-101, HyTEC &amp; QUANTEC)</h2>

<div class="oar-faq-list">
  <div class="oar-faq-item">
    <h3>What does "Max Point Dose" mean in AAPM TG-101 Table III?</h3>
    <p>In the footnotes of AAPM TG-101 Table III (Benedict et al., 2010), a maximum "point" dose (<em>D</em><sub>max</sub>) is explicitly defined as a volume of <code>0.035 cc</code> or less (approximating a 3.3 mm cube). Reporting <code>D0.035cc</code> (or institutional <code>D0.03cc</code>) avoids over-reacting to single-voxel statistical noise while still protecting small serial structures such as the spinal cord, brainstem, and optic pathway.</p>
  </div>

  <div class="oar-faq-item">
    <h3>How do HyTEC (2021) spinal cord SBRT limits differ from AAPM TG-101 (2010)?</h3>
    <p>While TG-101 Table III listed spinal cord <em>D</em><sub>max</sub> limits of 14.0 Gy (1 fx), 21.9 Gy (3 fx), and 30.0 Gy (5 fx), the HyTEC pooled clinical myelopathy analysis (Sahgal et al., 2021) recommended stricter <em>de novo</em> thecal sac (spinal cord surrogate) point maximum doses associated with a 1–5% radiation myelopathy risk: 12.4–14.0 Gy (1 fx), 17.0 Gy (2 fx), 20.3 Gy (3 fx), 23.0 Gy (4 fx), and 25.3 Gy (5 fx). Notably, the 5-fraction HyTEC threshold is 4.7 Gy lower than the 2010 TG-101 table value.</p>
  </div>

  <div class="oar-faq-item">
    <h3>What are the HyTEC brain SRS and fractionated SRS (fSRS) radionecrosis thresholds?</h3>
    <p>Per Milano et al. (HyTEC, <em>IJROBP</em> 2021), for single-fraction brain metastasis SRS, brain plus target volume receiving ≥ 12 Gy (<em>V</em><sub>12Gy</sub>) of 5 cc, 10 cc, and &gt; 15 cc corresponds to approximately 10%, 15%, and 20% risk of symptomatic radionecrosis, respectively. For multi-fraction SRS (evaluated on brain plus target [GTV]), keeping <em>V</em><sub>20Gy</sub> &lt; 20 cc in 3 fractions or <em>V</em><sub>24Gy</sub> &lt; 20 cc in 5 fractions correlates with &lt; 10% risk of any edema or radionecrosis (&lt; 4% requiring resection; rising to ~20% at ~30 cc).</p>
  </div>

  <div class="oar-faq-item">
    <h3>What is the difference between serial and parallel OAR constraints in SBRT?</h3>
    <p>Serial organs (such as the spinal cord, optic nerves, esophagus, duodenum, and rectum) behave like links in a chain: damaging even a tiny subvolume can cause severe loss of organ function, so constraints cap maximum point dose (≤ 0.035 cc) and small critical volumes. Parallel organs (such as the lungs, liver, and bilateral renal cortex) have functional reserve across independent subunits, so TG-101 constrains the minimum volume spared below a threshold dose (e.g., ≥ 700 cc of liver below 19.2 Gy in 3 fx or 21.0 Gy in 5 fx per TG-101 Table III and the 2012 Erratum).</p>
  </div>

  <div class="oar-faq-item">
    <h3>Can conventional QUANTEC constraints be converted directly to SBRT using the Linear-Quadratic (LQ) model?</h3>
    <p>No—not as a standalone clinical substitute. Although the LQ model (BED / EQD2) is helpful for educational orientation and comparing modest hypofractionation schemes, high doses per fraction (&gt; 8–12 Gy/fx) can deviate from simple LQ predictions due to vascular, microenvironmental, and repair kinetics effects. Clinical SBRT planning should rely on dedicated hypofractionated outcome evidence (such as HyTEC, TG-101, and active NRG/RTOG protocols) reviewed by the radiation oncologist and QMP.</p>
  </div>
</div>

---

<h2 id="primary-sources">6. Verified Primary Literature, Calculators &amp; Open-Source Tools</h2>

<div class="oar-simple-wrap" tabindex="0" role="region" aria-label="Verified Primary Literature and DOIs">
  <table class="oar-simple-table">
    <thead>
      <tr>
        <th scope="col">Standard / Consensus</th>
        <th scope="col">Primary Peer-Reviewed Citation</th>
        <th scope="col">Verified DOI</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>AAPM TG-101 (2010)</strong></td>
        <td>Benedict SH, Yenice KM, Followill D, et al. Stereotactic body radiation therapy: The report of AAPM Task Group 101. <em>Med Phys.</em> 2010;37(8):4078–4101.</td>
        <td><a href="https://doi.org/10.1118/1.3438081" target="_blank" rel="noopener"><code>10.1118/1.3438081</code></a></td>
      </tr>
      <tr>
        <td><strong>AAPM TG-101 Erratum (2012)</strong></td>
        <td>Benedict SH, Yenice KM, Followill D, et al. Erratum: Correction to stereotactic body radiation therapy: The report from the Task Group 101. <em>Med Phys.</em> 2012;39(1):563.</td>
        <td><a href="https://doi.org/10.1118/1.3671956" target="_blank" rel="noopener"><code>10.1118/1.3671956</code></a></td>
      </tr>
      <tr>
        <td><strong>QUANTEC Overview (2010)</strong></td>
        <td>Marks LB, Yorke ED, Jackson A, et al. Use of normal tissue complication probability models in the clinic. <em>Int J Radiat Oncol Biol Phys.</em> 2010;76(3 Suppl):S10–S19.</td>
        <td><a href="https://doi.org/10.1016/j.ijrobp.2009.07.1754" target="_blank" rel="noopener"><code>10.1016/j.ijrobp.2009.07.1754</code></a></td>
      </tr>
      <tr>
        <td><strong>QUANTEC Small Bowel (2010)</strong></td>
        <td>Kavanagh BD, Pan CC, Dawson LA, et al. Radiation dose-volume effects in the stomach and small bowel. <em>Int J Radiat Oncol Biol Phys.</em> 2010;76(3 Suppl):S101–S107.</td>
        <td><a href="https://doi.org/10.1016/j.ijrobp.2009.05.071" target="_blank" rel="noopener"><code>10.1016/j.ijrobp.2009.05.071</code></a></td>
      </tr>
      <tr>
        <td><strong>HyTEC Overview (2021)</strong></td>
        <td>Grimm J, Marks LB, Jackson A, et al. High Dose per Fraction, Hypofractionated Treatment Effects in the Clinic (HyTEC): An Overview. <em>Int J Radiat Oncol Biol Phys.</em> 2021;110(1):1–10.</td>
        <td><a href="https://doi.org/10.1016/j.ijrobp.2020.10.039" target="_blank" rel="noopener"><code>10.1016/j.ijrobp.2020.10.039</code></a></td>
      </tr>
      <tr>
        <td><strong>HyTEC Brain SRS (2021)</strong></td>
        <td>Milano MT, Grimm J, Niemierko A, et al. Single- and Multifraction Stereotactic Radiosurgery Dose/Volume Tolerances of the Brain. <em>Int J Radiat Oncol Biol Phys.</em> 2021;110(1):68–86.</td>
        <td><a href="https://doi.org/10.1016/j.ijrobp.2020.08.013" target="_blank" rel="noopener"><code>10.1016/j.ijrobp.2020.08.013</code></a></td>
      </tr>
      <tr>
        <td><strong>HyTEC Optic Pathway (2021)</strong></td>
        <td>Milano MT, Grimm J, Soltys SG, et al. Single- and Multi-Fraction Stereotactic Radiosurgery Dose Tolerances of the Optic Pathways. <em>Int J Radiat Oncol Biol Phys.</em> 2021;110(1):87–99.</td>
        <td><a href="https://doi.org/10.1016/j.ijrobp.2018.01.053" target="_blank" rel="noopener"><code>10.1016/j.ijrobp.2018.01.053</code></a></td>
      </tr>
      <tr>
        <td><strong>HyTEC Spinal Cord (2021)</strong></td>
        <td>Sahgal A, Chang JH, Ma L, et al. Spinal Cord Dose Tolerance to Stereotactic Body Radiation Therapy. <em>Int J Radiat Oncol Biol Phys.</em> 2021;110(1):124–136.</td>
        <td><a href="https://doi.org/10.1016/j.ijrobp.2019.09.038" target="_blank" rel="noopener"><code>10.1016/j.ijrobp.2019.09.038</code></a></td>
      </tr>
      <tr>
        <td><strong>Timmerman Tables (2022)</strong></td>
        <td>Timmerman R. A story of hypofractionation and the table on the wall. <em>Int J Radiat Oncol Biol Phys.</em> 2022;112(1):4–21.</td>
        <td><a href="https://doi.org/10.1016/j.ijrobp.2021.09.027" target="_blank" rel="noopener"><code>10.1016/j.ijrobp.2021.09.027</code></a></td>
      </tr>
    </tbody>
  </table>
</div>

### Companion Educational Medical Physics Calculators &amp; Labs

- **SBRT Plan Quality &amp; Conformity (RTOG 0813 / 0915):** [SBRT Plan Quality Calculator (R<sub>50%</sub>, D<sub>2cm</sub> Linear Interpolation, Paddick CI &amp; Gradient Index)](/research/sbrt-plan-quality-rtog-0813-0915-paddick-calculator/)
- **Radiobiology (BED / EQD2 / Gap Compensation):** [BED, EQD2, EBRT-HDR Boost &amp; Gap Compensation Calculator](/research/bed-eqd2-gap-compensation-radiobiology-calculator/) · [Visual BED-EQD2 Lab](/bed-eqd2/) · `pip install radiobio-plan-eval` ([PyPI](https://pypi.org/project/radiobio-plan-eval/))
- **LINAC QA (TG-142 / TG-198 / MPPG 8.b):** [Interactive LINAC QA Tolerance &amp; Action Explorer](/research/aapm-tg142-tg198-mppg8b-linac-qa-tolerances/) · [3D LINAC Head Anatomy](/linac-anatomy/)
- **Reference Dosimetry (TG-51 ↔ TRS-398):** [AAPM TG-51 vs. IAEA TRS-398 Dosimetry Calculator](/research/aapm-tg51-iaea-trs398-dosimetry-workbench/) · [Interactive 3D Farmer Chamber Lab](/ion-chamber/)
- **Brachytherapy &amp; Theranostics Decay:** [Brachytherapy &amp; RPT Decay, *S*<sub>K</sub> &amp; MIRD Calculator](/research/brachytherapy-radiotheranostics-decay-calculator/) · [3D HDR Brachytherapy Studio](/3d-brachy/) · [3D ¹⁷⁷Lu-PSMA Studio](/3d-rpt/)
- **Explore All 15 Interactive Labs &amp; 5 PyPI Packages:** [Innovation Hub](/innovation/) · [Research Program](/research/) · [69 Publications](/publications/)

<div class="oar-cite-box">
  <div class="oar-cite-header">
    <strong>Cite This Educational Reference (APA &amp; BibTeX)</strong>
    <div class="oar-cite-btns">
      <button type="button" class="oar-chip" id="oar-copy-apa">Copy APA</button>
      <button type="button" class="oar-chip" id="oar-copy-bib">Copy BibTeX</button>
    </div>
  </div>
  <p class="oar-cite-apa" id="oar-apa-txt">Duong, T.-T. (2026). <em>OAR Dose Constraints: Interactive AAPM TG-101, HyTEC &amp; QUANTEC Reference Lookup</em> [Interactive web reference]. ThanhTaiDuong.com. https://thanhtaiduong.com/research/sbrt-conventional-oar-dose-constraints/</p>
  <pre class="oar-cite-bib" id="oar-bib-txt" tabindex="0">@misc{duong2026oarconstraints,
  author = {Duong, Thanh-Tai},
  title  = {OAR Dose Constraints: Interactive AAPM TG-101, HyTEC and QUANTEC Lookup},
  year   = {2026},
  url    = {https://thanhtaiduong.com/research/sbrt-conventional-oar-dose-constraints/},
  note   = {Educational medical physics reference hub}
}</pre>
</div>

<div class="oar-governance-footer">
  <strong>Independence, Scope &amp; Data-Privacy Statement:</strong> This page is an independent personal educational publication by Thanh-Tai Duong, Ph.D. It does <strong>not</strong> represent, and is not endorsed by, AAPM, ASTRO, <em>Medical Physics</em>, <em>IJROBP</em>, Jaeger Corporation, Spencer Hospital (Abben Cancer Center), June E. Nylen Cancer Center, Nguyen Tat Thanh University, or Western University. <strong>Zero-PHI Attestation:</strong> All calculations run 100% client-side in the user's browser; zero patient health information (PHI), zero hospital planning templates, and zero clinical records are stored or transmitted.
</div>

<style>
.oar-breadcrumb{font-size:0.82rem;color:var(--acad-muted,#475569);margin-bottom:0.65rem;}
.oar-breadcrumb a{color:var(--acad-navy,#1b365d);text-decoration:none;}
.oar-breadcrumb a:hover{text-decoration:underline;}
.oar-disclaimer-top{border-left:4px solid #b45309;background:var(--acad-surface-subtle,#fffbeb);border-top:1px solid var(--acad-border,#fde68a);border-right:1px solid var(--acad-border,#fde68a);border-bottom:1px solid var(--acad-border,#fde68a);padding:0.85rem 1rem;border-radius:6px;margin:0.85rem 0 1.2rem;font-size:0.88rem;line-height:1.55;color:var(--acad-text,#1e293b);}
.oar-lead{font-size:0.93rem;color:var(--acad-muted,#475569);margin-bottom:0.85rem;}
.oar-simple-wrap,.oar-table-wrap{overflow-x:auto;margin:0.85rem 0 1.35rem;border:1px solid var(--acad-border,#cbd5e1);border-radius:8px;background:var(--acad-surface,#ffffff);}
.oar-simple-table,.oar-table{width:100%;border-collapse:collapse;font-size:0.86rem;line-height:1.48;color:var(--acad-text,#1e293b);margin:0;}
.oar-simple-table th,.oar-table th{background:var(--acad-surface-subtle,#f1f5f9);color:var(--acad-heading,#0f172a);font-weight:700;text-align:left;padding:0.68rem 0.72rem;border-bottom:2px solid #64748b;vertical-align:bottom;}
.oar-simple-table td,.oar-table td{padding:0.68rem 0.72rem;border-bottom:1px solid var(--acad-border,#e2e8f0);vertical-align:top;}
.oar-table tbody tr:last-child td,.oar-simple-table tbody tr:last-child td{border-bottom:none;}
.oar-table tr[hidden]{display:none !important;}
.oar-toolbar{border:1px solid var(--acad-border,#cbd5e1);border-radius:10px;padding:0.9rem;background:var(--acad-surface-subtle,#f8fafc);margin:0.85rem 0 1rem;}
.oar-toolbar-row{display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;margin-bottom:0.65rem;}
.oar-search-wrap{flex:1 1 240px;min-width:0;}
#oar-search{width:100%;box-sizing:border-box;min-height:42px;padding:0.45rem 0.7rem;border:1px solid #64748b;border-radius:7px;font-size:0.9rem;background:var(--acad-surface,#ffffff);color:var(--acad-text,#0f172a);}
.oar-chip,.oar-pill{min-height:36px;padding:0.32rem 0.72rem;border:1px solid #64748b;border-radius:999px;background:var(--acad-surface,#ffffff);color:var(--acad-text,#1e293b);font-size:0.81rem;font-weight:600;cursor:pointer;line-height:1.25;}
.oar-chip:hover,.oar-pill:hover{border-color:#0f766e;color:#0f766e;}
.oar-pill-active,.oar-chip[aria-pressed="true"]{background:#0f766e !important;border-color:#0f766e !important;color:#ffffff !important;}
.oar-pill-group{display:flex;flex-wrap:wrap;gap:0.38rem;}
.oar-toolbar-controls{justify-content:space-between;gap:0.65rem;}
.oar-selects{display:flex;flex-wrap:wrap;gap:0.55rem;flex:1 1 260px;}
.oar-select-label{display:flex;flex-direction:column;gap:0.2rem;flex:1 1 130px;min-width:0;font-size:0.75rem;font-weight:600;color:var(--acad-muted,#475569);}
.oar-select-label select,.oar-field select,.oar-field input{min-height:38px;padding:0.35rem 0.55rem;border:1px solid #64748b;border-radius:6px;background:var(--acad-surface,#ffffff);color:var(--acad-text,#0f172a);font-size:0.86rem;box-sizing:border-box;width:100%;}
.oar-status-bar{display:flex;justify-content:space-between;align-items:center;gap:0.5rem;font-size:0.82rem;color:var(--acad-muted,#475569);margin-top:0.2rem;}
.oar-link-btn{background:none;border:none;color:#0f766e;font-weight:700;cursor:pointer;text-decoration:underline;padding:0.2rem 0.35rem;font-size:0.82rem;}
.oar-organ-name{font-weight:700;color:var(--acad-heading,#0f172a);font-size:0.92rem;margin-bottom:0.25rem;}
.oar-badges{display:flex;flex-wrap:wrap;gap:0.28rem;margin-bottom:0.35rem;}
.oar-badge{display:inline-block;padding:0.12rem 0.48rem;border-radius:999px;font-size:0.71rem;font-weight:700;letter-spacing:0.01em;}
.oar-badge-region{background:#e2e8f0;color:#1e293b;}
.oar-badge-serial{background:#dbeafe;color:#1e3a8a;}
.oar-badge-parallel{background:#dcfce7;color:#14532d;}
.oar-badge-hytec{background:#fef3c7;color:#92400e;}
.oar-endpoint{font-size:0.8rem;color:var(--acad-text,#334155);margin-bottom:0.22rem;}
.oar-note-inline{font-size:0.78rem;color:var(--acad-muted,#475569);}
.oar-hytec-box{background:rgba(245,158,11,0.12);border-left:3px solid #d97706;padding:0.42rem 0.55rem;border-radius:4px;margin-bottom:0.4rem;font-size:0.82rem;}
.oar-quantec-line{font-size:0.82rem;}
.oar-table.hl-fx1 .oar-col-fx1,.oar-table.hl-fx1 .oar-cell-fx1,
.oar-table.hl-fx3 .oar-col-fx3,.oar-table.hl-fx3 .oar-cell-fx3,
.oar-table.hl-fx5 .oar-col-fx5,.oar-table.hl-fx5 .oar-cell-fx5,
.oar-table.hl-conv .oar-col-conv,.oar-table.hl-conv .oar-cell-conv{background:rgba(15,118,110,0.11);font-weight:600;}
.oar-empty{text-align:center;padding:1.25rem;color:var(--acad-muted,#475569);margin:0;}
.oar-checker-card{border:1px solid var(--acad-border,#cbd5e1);border-radius:10px;padding:1rem 1.1rem;background:var(--acad-surface-subtle,#f8fafc);margin:0.85rem 0 1.4rem;}
.oar-checker-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:0.75rem;margin-bottom:1rem;}
.oar-field{display:flex;flex-direction:column;gap:0.28rem;font-size:0.8rem;font-weight:600;color:var(--acad-muted,#475569);}
.oar-kpi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:0.65rem;margin-bottom:0.85rem;}
.oar-kpi{background:var(--acad-surface,#ffffff);border:1px solid var(--acad-border,#cbd5e1);border-radius:8px;padding:0.68rem 0.78rem;display:flex;flex-direction:column;gap:0.2rem;}
.oar-kpi-label{font-size:0.74rem;font-weight:600;color:var(--acad-muted,#475569);}
.oar-kpi-val{font-size:0.98rem;color:var(--acad-heading,#0f172a);}
.oar-status-ok{color:#047857 !important;}
.oar-status-warn{color:#b45309 !important;}
.oar-status-alert{color:#b91c1c !important;}
.oar-status-neutral{color:var(--acad-muted,#475569) !important;}
.oar-checker-lq-flag{font-size:0.82rem;font-weight:600;padding:0.48rem 0.7rem;border-radius:6px;background:rgba(217,119,6,0.12);border-left:3px solid #b45309;color:#92400e;margin:0 0 0.65rem;}
.oar-checker-detail{font-size:0.88rem;line-height:1.55;margin:0 0 0.6rem;color:var(--acad-text,#1e293b);}
.oar-checker-caveat{font-size:0.8rem;line-height:1.5;margin:0;color:var(--acad-muted,#475569);border-top:1px solid var(--acad-border,#cbd5e1);padding-top:0.6rem;}
.oar-pitfalls{padding-left:1.25rem;line-height:1.6;font-size:0.9rem;}
.oar-pitfalls li{margin-bottom:0.65rem;}
.oar-faq-item{border:1px solid var(--acad-border,#cbd5e1);border-radius:8px;padding:0.85rem 1rem;margin-bottom:0.75rem;background:var(--acad-surface,#ffffff);}
.oar-faq-item h3{margin:0 0 0.4rem;font-size:0.98rem;color:var(--acad-heading,#0f172a);}
.oar-faq-item p{margin:0;font-size:0.88rem;line-height:1.55;}
.oar-cite-box{border:1px solid var(--acad-border,#cbd5e1);border-radius:8px;padding:0.9rem 1rem;background:var(--acad-surface-subtle,#f8fafc);margin:1.2rem 0;}
.oar-cite-header{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.5rem;}
.oar-cite-btns{display:flex;gap:0.4rem;}
.oar-cite-apa{font-size:0.85rem;margin:0 0 0.6rem;line-height:1.5;overflow-wrap:anywhere;}
.oar-cite-bib{margin:0;padding:0.65rem;font-size:0.78rem;max-width:100%;box-sizing:border-box;overflow-x:auto;border-radius:6px;background:var(--acad-surface,#ffffff);border:1px solid var(--acad-border,#cbd5e1);color:var(--acad-text,#0f172a);}
.oar-governance-footer{margin-top:1.25rem;padding:0.85rem 1rem;border-radius:8px;border:1px solid var(--acad-border,#cbd5e1);background:var(--acad-surface-subtle,#f8fafc);font-size:0.81rem;line-height:1.55;color:var(--acad-muted,#475569);}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);clip-path:inset(50%);white-space:nowrap;border:0;}
[data-theme="dark"] .oar-disclaimer-top{background:rgba(180,83,9,0.16);border-color:#d97706;color:#f8fafc;}
[data-theme="dark"] .oar-breadcrumb a,[data-theme="dark"] .oar-link-btn{color:#5eead4;}
[data-theme="dark"] .oar-chip:hover,[data-theme="dark"] .oar-pill:hover{border-color:#5eead4;color:#5eead4;}
[data-theme="dark"] .oar-badge-region{background:#334155;color:#f1f5f9;}
[data-theme="dark"] .oar-badge-serial{background:#1e3a8a;color:#dbeafe;}
[data-theme="dark"] .oar-badge-parallel{background:#14532d;color:#dcfce7;}
[data-theme="dark"] .oar-badge-hytec{background:#78350f;color:#fef3c7;}
[data-theme="dark"] .oar-status-ok{color:#34d399 !important;}
[data-theme="dark"] .oar-status-warn{color:#fbbf24 !important;}
[data-theme="dark"] .oar-status-alert{color:#f87171 !important;}
[data-theme="dark"] .oar-checker-lq-flag{background:rgba(217,119,6,0.2);border-left-color:#fbbf24;color:#fef3c7;}
[data-theme="dark"] .oar-table.hl-fx1 .oar-col-fx1,[data-theme="dark"] .oar-table.hl-fx1 .oar-cell-fx1,
[data-theme="dark"] .oar-table.hl-fx3 .oar-col-fx3,[data-theme="dark"] .oar-table.hl-fx3 .oar-cell-fx3,
[data-theme="dark"] .oar-table.hl-fx5 .oar-col-fx5,[data-theme="dark"] .oar-table.hl-fx5 .oar-cell-fx5,
[data-theme="dark"] .oar-table.hl-conv .oar-col-conv,[data-theme="dark"] .oar-table.hl-conv .oar-cell-conv{background:rgba(45,212,191,0.18);box-shadow:inset 3px 0 0 #2dd4bf;}
@media (max-width:760px){
  .oar-table thead{display:none;}
  .oar-table,.oar-table tbody,.oar-table tr,.oar-table td{display:block;width:100%;box-sizing:border-box;}
  .oar-table tr[hidden]{display:none !important;}
  .oar-table tr{border-bottom:2px solid #64748b;padding:0.5rem 0.65rem;}
  .oar-table td{border:none;padding:0.35rem 0;}
  .oar-table.hl-fx1 .oar-cell-fx1,.oar-table.hl-fx3 .oar-cell-fx3,.oar-table.hl-fx5 .oar-cell-fx5,.oar-table.hl-conv .oar-cell-conv{padding:0.38rem 0.55rem;border-radius:4px;}
  .oar-table td::before{content:attr(data-label);display:block;font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:var(--acad-muted,#475569);margin-bottom:0.15rem;}
}
@media print{
  .oar-toolbar,.lab-jump-nav,.oar-cite-btns{display:none !important;}
  .oar-cite-bib{white-space:pre-wrap;overflow-wrap:anywhere;}
}
</style>

<script>
(function () {
  var searchEl = document.getElementById("oar-search");
  var hytecBtn = document.getElementById("oar-hytec-toggle");
  var copyLinkBtn = document.getElementById("oar-copy-link");
  var printBtn = document.getElementById("oar-print-btn");
  var resetBtn = document.getElementById("oar-reset");
  var archSel = document.getElementById("oar-arch");
  var hlSel = document.getElementById("oar-fx-hl");
  var tableEl = document.getElementById("oar-matrix-table");
  var countEl = document.getElementById("oar-count");
  var emptyEl = document.getElementById("oar-empty");
  var pills = Array.prototype.slice.call(document.querySelectorAll(".oar-pill"));
  var rows = Array.prototype.slice.call(document.querySelectorAll("#oar-matrix-table tbody tr.oar-row"));

  var ALLOWED_REGIONS = { all: 1, cns: 1, hn: 1, thorax: 1, abdomen: 1, pelvis: 1 };
  var ALLOWED_ARCH = { all: 1, serial: 1, parallel: 1 };
  var ALLOWED_HL = { all: 1, fx1: 1, fx3: 1, fx5: 1, conv: 1 };
  var state = { region: "all", arch: "all", hytec: false, q: "", hl: "all" };

  function syncPills() {
    pills.forEach(function (p) {
      var active = p.getAttribute("data-region") === state.region;
      p.classList.toggle("oar-pill-active", active);
      p.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function applyFilters() {
    var shown = 0;
    var tokens = state.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    rows.forEach(function (tr) {
      var okRegion = state.region === "all" || tr.getAttribute("data-region") === state.region;
      var okArch = state.arch === "all" || tr.getAttribute("data-arch") === state.arch;
      var okHytec = !state.hytec || tr.getAttribute("data-hytec") === "true";
      var hay = tr.getAttribute("data-search") || "";
      var okQ = tokens.length === 0 || tokens.every(function (tok) { return hay.indexOf(tok) !== -1; });
      var vis = okRegion && okArch && okHytec && okQ;
      tr.hidden = !vis;
      if (vis) { shown += 1; }
    });
    countEl.textContent = "Showing " + shown + " of " + rows.length + " organs at risk";
    emptyEl.hidden = shown > 0;
    var dirty = state.region !== "all" || state.arch !== "all" || state.hytec || tokens.length > 0 || state.hl !== "all";
    resetBtn.hidden = !dirty;
    tableEl.classList.remove("hl-fx1", "hl-fx3", "hl-fx5", "hl-conv");
    if (state.hl !== "all" && ALLOWED_HL[state.hl]) { tableEl.classList.add("hl-" + state.hl); }
  }

  pills.forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.region = btn.getAttribute("data-region");
      syncPills();
      applyFilters();
    });
  });

  if (searchEl) {
    searchEl.addEventListener("input", function () {
      state.q = searchEl.value || "";
      applyFilters();
    });
  }
  if (hytecBtn) {
    hytecBtn.addEventListener("click", function () {
      state.hytec = !state.hytec;
      hytecBtn.setAttribute("aria-pressed", state.hytec ? "true" : "false");
      applyFilters();
    });
  }
  if (archSel) {
    archSel.addEventListener("change", function () {
      state.arch = ALLOWED_ARCH[archSel.value] ? archSel.value : "all";
      applyFilters();
    });
  }
  if (hlSel) {
    hlSel.addEventListener("change", function () {
      state.hl = ALLOWED_HL[hlSel.value] ? hlSel.value : "all";
      applyFilters();
    });
  }
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      state = { region: "all", arch: "all", hytec: false, q: "", hl: "all" };
      if (searchEl) { searchEl.value = ""; }
      if (archSel) { archSel.value = "all"; }
      if (hlSel) { hlSel.value = "all"; }
      if (hytecBtn) { hytecBtn.setAttribute("aria-pressed", "false"); }
      syncPills();
      applyFilters();
    });
  }
  if (printBtn) {
    printBtn.addEventListener("click", function () { window.print(); });
  }
  if (copyLinkBtn) {
    copyLinkBtn.addEventListener("click", function () {
      var params = new URLSearchParams();
      if (state.region !== "all") { params.set("region", state.region); }
      if (state.arch !== "all") { params.set("arch", state.arch); }
      if (state.hytec) { params.set("hytec", "1"); }
      if (state.q.trim()) { params.set("q", state.q.trim()); }
      if (state.hl !== "all") { params.set("hl", state.hl); }
      var url = window.location.origin + window.location.pathname + (params.toString() ? "?" + params.toString() : "") + "#oar-explorer";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          copyLinkBtn.textContent = "Copied!";
          setTimeout(function () { copyLinkBtn.textContent = "Copy Filter Link"; }, 1800);
        }).catch(function () {
          copyLinkBtn.textContent = "Copy Failed";
          setTimeout(function () { copyLinkBtn.textContent = "Copy Filter Link"; }, 1800);
        });
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) { return; }
    var act = document.activeElement;
    var tag = act ? act.tagName : "";
    var isEditable = act && (act.isContentEditable || tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT");
    if (e.key === "/" && act !== searchEl && !isEditable) {
      e.preventDefault();
      if (searchEl) { searchEl.focus(); }
    }
  });

  var urlP = new URLSearchParams(window.location.search);
  var pReg = urlP.get("region");
  if (pReg && ALLOWED_REGIONS[pReg]) { state.region = pReg; syncPills(); }
  var pArch = urlP.get("arch");
  if (pArch && ALLOWED_ARCH[pArch] && archSel) { state.arch = pArch; archSel.value = pArch; }
  if (urlP.get("hytec") === "1" && hytecBtn) { state.hytec = true; hytecBtn.setAttribute("aria-pressed", "true"); }
  if (urlP.get("q") && searchEl) { state.q = urlP.get("q"); searchEl.value = state.q; }
  var pHl = urlP.get("hl");
  if (pHl && ALLOWED_HL[pHl] && hlSel) { state.hl = pHl; hlSel.value = pHl; }
  applyFilters();

  var OAR_LIMITS = {
    "spinal-cord": { name: "Spinal Cord & Medulla", ab: 2.0, tg: { 1: 14.0, 3: 21.9, 5: 30.0 }, hy: { 1: 12.4, 3: 20.3, 5: 25.3 }, hyRange1: "12.4–14.0 Gy", hyNote: "Sahgal et al., 2021, thecal sac / cord surrogate, 1–5% de novo myelopathy risk" },
    "brainstem": { name: "Brainstem (excl. medulla)", ab: 2.0, tg: { 1: 15.0, 3: 23.1, 5: 31.0 }, hy: null },
    "optic-pathway": { name: "Optic Nerves & Chiasm", ab: 2.0, tg: { 1: 10.0, 3: 17.4, 5: 25.0 }, hy: { 1: 10.0, 3: 20.0, 5: 25.0 }, hyRange1: "10.0–12.0 Gy (goal ≤ 10 Gy)", hyNote: "Milano et al., 2021, < 1% de novo RION risk" },
    "cochlea": { name: "Cochlea", ab: 3.0, tg: { 1: 9.0, 3: 17.1, 5: 25.0 }, hy: null },
    "cauda-equina": { name: "Cauda Equina", ab: 2.0, tg: { 1: 16.0, 3: 24.0, 5: 32.0 }, hy: null },
    "brachial-plexus": { name: "Brachial Plexus", ab: 2.0, tg: { 1: 17.5, 3: 24.0, 5: 30.5 }, hy: null },
    "esophagus": { name: "Esophagus", ab: 3.0, tg: { 1: 15.4, 3: 25.2, 5: 35.0 }, hy: null },
    "heart-pericardium": { name: "Heart / Pericardium", ab: 3.0, tg: { 1: 22.0, 3: 30.0, 5: 38.0 }, hy: null },
    "trachea-bronchus": { name: "Trachea & Large Bronchi", ab: 3.0, tg: { 1: 20.2, 3: 30.0, 5: 40.0 }, hy: null },
    "great-vessels": { name: "Great Vessels", ab: 3.0, tg: { 1: 37.0, 3: 45.0, 5: 53.0 }, hy: null },
    "ribs-chest-wall": { name: "Rib (TG-101) / Chest Wall", ab: 3.0, tg: { 1: 30.0, 3: 36.9, 5: 43.0 }, hy: null },
    "stomach": { name: "Stomach", ab: 3.0, tg: { 1: 12.4, 3: 22.2, 5: 32.0 }, hy: null },
    "duodenum": { name: "Duodenum", ab: 3.0, tg: { 1: 12.4, 3: 22.2, 5: 32.0 }, hy: null },
    "small-bowel": { name: "Small Bowel", ab: 3.0, tg: { 1: 15.4, 3: 25.2, 5: 35.0 }, hy: null },
    "colon": { name: "Colon", ab: 3.0, tg: { 1: 18.4, 3: 28.2, 5: 38.0 }, hy: null },
    "rectum": { name: "Rectum", ab: 3.0, tg: { 1: 18.4, 3: 28.2, 5: 38.0 }, hy: null },
    "bladder": { name: "Bladder (Wall)", ab: 3.0, tg: { 1: 18.4, 3: 28.2, 5: 38.0 }, hy: null }
  };

  var chkOrgan = document.getElementById("chk-organ");
  var chkFx = document.getElementById("chk-fx");
  var chkDose = document.getElementById("chk-dose");
  var chkAb = document.getElementById("chk-ab");
  var outTg = document.getElementById("chk-tg101");
  var outHy = document.getElementById("chk-hytec");
  var outEqd2 = document.getElementById("chk-eqd2");
  var outAbLbl = document.getElementById("chk-ab-lbl");
  var outStatus = document.getElementById("chk-status");
  var outLqFlag = document.getElementById("chk-lq-flag");
  var outDetail = document.getElementById("chk-detail");

  function fmtAbSub(ab) {
    var s = ab.toFixed(1).replace(/\.0$/, "");
    var map = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉", ".": "." };
    return s.split("").map(function (c) { return map[c] || c; }).join("");
  }

  function updateChecker(syncAb) {
    var rec = OAR_LIMITS[chkOrgan.value] || OAR_LIMITS["spinal-cord"];
    if (syncAb) { chkAb.value = rec.ab.toFixed(1); }
    var fx = parseInt(chkFx.value, 10) || 5;
    var rawDose = (chkDose.value || "").trim();
    var dose = parseFloat(rawDose);
    var ab = parseFloat(chkAb.value);
    var tgLim = rec.tg[fx];
    var hyLim = rec.hy ? rec.hy[fx] : null;
    var hyDisp = hyLim !== null ? (fx === 1 && rec.hyRange1 ? rec.hyRange1 : hyLim.toFixed(1) + " Gy") : "— (TG-101)";

    outTg.textContent = tgLim.toFixed(1) + " Gy";
    outHy.textContent = hyDisp;
    outStatus.classList.remove("oar-status-ok", "oar-status-warn", "oar-status-alert", "oar-status-neutral");

    if (rawDose === "" || !isFinite(dose) || dose <= 0) {
      outAbLbl.textContent = (isFinite(ab) && ab > 0 ? ab : rec.ab).toFixed(1);
      outEqd2.textContent = "—";
      outStatus.textContent = "Enter Dmax > 0 Gy";
      outStatus.classList.add("oar-status-neutral");
      if (outLqFlag) { outLqFlag.hidden = true; }
      outDetail.textContent = "Enter a positive hypothetical Dmax (Gy) above 0 to compare against TG-101 and HyTEC reference limits for " + rec.name + " (" + fx + " fraction" + (fx > 1 ? "s" : "") + ").";
      return;
    }

    var abValid = isFinite(ab) && ab > 0;
    var abUsed = abValid ? ab : rec.ab;
    var dpf = dose / fx;
    var bed = dose * (1 + dpf / abUsed);
    var eqd2 = bed / (1 + 2.0 / abUsed);

    outAbLbl.textContent = abUsed.toFixed(1) + (abValid ? "" : " (default)");
    outEqd2.textContent = bed.toFixed(1) + " Gy" + fmtAbSub(abUsed) + " / " + eqd2.toFixed(1) + " Gy";

    if (outLqFlag) {
      if (dpf > 10.0) {
        outLqFlag.hidden = false;
        outLqFlag.textContent = "High Dose-per-Fraction Notice (" + dpf.toFixed(1) + " Gy/fx > 10 Gy/fx): Standard LQ BED/EQD2 can overestimate biological effect at ablative doses; rely on empirical HyTEC / TG-101 outcome data rather than LQ extrapolation.";
      } else {
        outLqFlag.hidden = true;
      }
    }

    var hyLabelTxt = fx === 1 && rec.hyRange1 ? rec.hyRange1 + "; conservative lower bound " + hyLim.toFixed(1) + " Gy" : (hyLim !== null ? hyLim.toFixed(1) + " Gy" : "");
    var msg = "For " + rec.name + " in " + fx + " fraction" + (fx > 1 ? "s" : "") + " (" + dpf.toFixed(2) + " Gy/fx), a hypothetical Dmax of " + dose.toFixed(1) + " Gy ";
    if (hyLim !== null) {
      if (dose > tgLim && dose > hyLim) {
        outStatus.textContent = "Exceeds TG-101 & HyTEC";
        outStatus.classList.add("oar-status-alert");
        msg += "exceeds both TG-101 (" + tgLim.toFixed(1) + " Gy) and HyTEC (" + hyLabelTxt + "; " + rec.hyNote + ").";
      } else if (dose > hyLim) {
        outStatus.textContent = "Exceeds HyTEC (Within TG-101)";
        outStatus.classList.add("oar-status-warn");
        msg += "does not exceed (\u2264) the legacy TG-101 limit (" + tgLim.toFixed(1) + " Gy) but exceeds the HyTEC threshold (" + hyLabelTxt + "; " + rec.hyNote + ").";
      } else if (dose > tgLim) {
        outStatus.textContent = "Exceeds TG-101 (Within HyTEC)";
        outStatus.classList.add("oar-status-warn");
        msg += "exceeds TG-101 (" + tgLim.toFixed(1) + " Gy) while not exceeding (\u2264) HyTEC (" + hyLabelTxt + "; " + rec.hyNote + ").";
      } else {
        outStatus.textContent = "Within TG-101 & HyTEC";
        outStatus.classList.add("oar-status-ok");
        msg += "does not exceed (\u2264) either TG-101 (" + tgLim.toFixed(1) + " Gy) or HyTEC (" + hyLabelTxt + "; " + rec.hyNote + ") de novo reference limits.";
      }
    } else {
      if (dose > tgLim) {
        outStatus.textContent = "Exceeds TG-101 Limit";
        outStatus.classList.add("oar-status-alert");
        msg += "exceeds the TG-101 Table III Dmax reference limit (" + tgLim.toFixed(1) + " Gy).";
      } else {
        outStatus.textContent = "Within TG-101 Reference";
        outStatus.classList.add("oar-status-ok");
        msg += "does not exceed (\u2264) the TG-101 Table III Dmax reference limit (" + tgLim.toFixed(1) + " Gy).";
      }
    }
    msg += " Always verify against institutional protocols, critical-volume thresholds, and QMP/physician review.";
    outDetail.textContent = msg;
  }

  if (chkOrgan) { chkOrgan.addEventListener("change", function () { updateChecker(true); }); }
  if (chkFx) { chkFx.addEventListener("change", function () { updateChecker(false); }); }
  if (chkDose) { chkDose.addEventListener("input", function () { updateChecker(false); }); }
  if (chkAb) { chkAb.addEventListener("input", function () { updateChecker(false); }); }
  updateChecker(false);

  var PARALLEL_REF = {
    "lung-basic": { name: "Lungs Combined (Basic Function)", minVol: 1500, d: { 1: 7.0, 3: 11.6, 5: 12.5 }, note: "AAPM TG-101 Table III & 2012 Erratum (3-fx 11.6 Gy = 3.87 Gy/fx)" },
    "lung-pneum": { name: "Lungs Combined (Pneumonitis)", minVol: 1000, d: { 1: 7.4, 3: 12.4, 5: 13.5 }, note: "AAPM TG-101 Table III & 2012 Erratum (3-fx 12.4 Gy = 4.13 Gy/fx)" },
    "liver": { name: "Liver (Normal minus GTV)", minVol: 700, d: { 1: 9.1, 3: 19.2, 5: 21.0 }, note: "AAPM TG-101 Table III & 2012 Erratum (3-fx 19.2 Gy = 6.4 Gy/fx)" },
    "kidney": { name: "Renal Cortex (Bilateral)", minVol: 200, d: { 1: 8.4, 3: 16.0, 5: 17.5 }, note: "AAPM TG-101 Table III (3-fx 16.0 Gy = 5.33 Gy/fx)" }
  };
  var pbMode = document.getElementById("pb-mode");
  var pbFxWrap = document.getElementById("pb-fx-wrap");
  var pbFx = document.getElementById("pb-fx");
  var pbValLbl = document.getElementById("pb-val-label");
  var pbVal = document.getElementById("pb-val");
  var pbRef = document.getElementById("pb-ref");
  var pbStatus = document.getElementById("pb-status");
  var pbDetail = document.getElementById("pb-detail");

  function updatePb(modeChanged) {
    if (!pbMode || !pbVal) { return; }
    var m = pbMode.value;
    var isBrain = m.indexOf("brain-") === 0;
    if (pbFxWrap) { pbFxWrap.hidden = isBrain; }
    var fx = parseInt(pbFx ? pbFx.value : "3", 10) || 3;
    if (modeChanged) {
      if (m === "brain-1fx") { pbVal.value = "8.5"; }
      else if (m === "brain-3fx" || m === "brain-5fx") { pbVal.value = "18.0"; }
      else if (m === "lung-basic") { pbVal.value = "1650"; }
      else if (m === "lung-pneum") { pbVal.value = "1200"; }
      else if (m === "liver") { pbVal.value = "850"; }
      else { pbVal.value = "240"; }
    }
    var raw = (pbVal.value || "").trim();
    var v = parseFloat(raw);
    pbStatus.classList.remove("oar-status-ok", "oar-status-warn", "oar-status-alert", "oar-status-neutral");

    if (isBrain) {
      var metric = m === "brain-1fx" ? "V12Gy" : (m === "brain-3fx" ? "V20Gy" : "V24Gy");
      var fxLbl = m === "brain-1fx" ? "1-fraction" : (m === "brain-3fx" ? "3-fraction" : "5-fraction");
      var doseLbl = m === "brain-1fx" ? "12 Gy" : (m === "brain-3fx" ? "20 Gy" : "24 Gy");
      pbValLbl.textContent = "Brain+GTV Volume Receiving \u2265 " + doseLbl + " (cc)";
      pbRef.textContent = m === "brain-1fx" ? "V12Gy: 5 / 10 / >15 cc" : metric + ": < 20 cc (<10%) \u00b7 ~30 cc (~20%)";
      if (raw === "" || !isFinite(v) || v < 0) {
        pbStatus.textContent = "Enter Volume >= 0 cc";
        pbStatus.classList.add("oar-status-neutral");
        pbDetail.textContent = "Enter a non-negative Brain+GTV volume (cc) to inspect HyTEC (Milano et al., 2021) radionecrosis risk tiers.";
        return;
      }
      if (m === "brain-1fx") {
        if (v < 5) {
          pbStatus.textContent = "< 10% Symptomatic RN Risk";
          pbStatus.classList.add("oar-status-ok");
          pbDetail.textContent = "For 1-fraction brain metastasis SRS (Milano et al., HyTEC 2021, brain plus target [GTV]), V12Gy = " + v.toFixed(1) + " cc is below the 5 cc (~10% symptomatic radionecrosis) reference tier. Always review prior WBRT history and institutional Brain-minus-GTV vs. Brain+GTV rules.";
        } else if (v <= 10) {
          pbStatus.textContent = "~10%\u201315% Symptomatic RN Risk";
          pbStatus.classList.add("oar-status-warn");
          pbDetail.textContent = "For 1-fraction brain metastasis SRS (Milano et al., HyTEC 2021, brain plus target [GTV]), V12Gy = " + v.toFixed(1) + " cc falls in the 5\u201310 cc (~10%\u201315% risk) symptomatic radionecrosis tier. Always review prior WBRT history and institutional Brain-minus-GTV vs. Brain+GTV rules.";
        } else if (v <= 15) {
          pbStatus.textContent = "~15%\u201320% Symptomatic RN Risk";
          pbStatus.classList.add("oar-status-warn");
          pbDetail.textContent = "For 1-fraction brain metastasis SRS (Milano et al., HyTEC 2021, brain plus target [GTV]), V12Gy = " + v.toFixed(1) + " cc falls in the 10\u201315 cc (~15%\u201320% risk) symptomatic radionecrosis tier; multifraction SRS is often considered in clinical practice.";
        } else {
          pbStatus.textContent = "~20%+ Symptomatic RN Risk Tier";
          pbStatus.classList.add("oar-status-alert");
          pbDetail.textContent = "For 1-fraction brain metastasis SRS (Milano et al., HyTEC 2021, brain plus target [GTV]), V12Gy = " + v.toFixed(1) + " cc exceeds 15 cc (~20%+ symptomatic radionecrosis risk tier). Review fractionated SRS options and institutional protocols.";
        }
      } else {
        if (v < 20) {
          pbStatus.textContent = "< 10% Any RN/Edema (< 4% Resection)";
          pbStatus.classList.add("oar-status-ok");
          pbDetail.textContent = "For " + fxLbl + " fSRS (Milano et al., HyTEC 2021, brain plus target [GTV]), " + metric + " = " + v.toFixed(1) + " cc is below 20 cc (< 10% risk of any necrosis/edema and < 4% resection-requiring necrosis).";
        } else if (v < 30) {
          pbStatus.textContent = "~10%\u201320% RN/Edema Risk";
          pbStatus.classList.add("oar-status-warn");
          pbDetail.textContent = "For " + fxLbl + " fSRS (Milano et al., HyTEC 2021, brain plus target [GTV]), " + metric + " = " + v.toFixed(1) + " cc falls in the 20\u201330 cc (~10%\u201320% risk) edema/radionecrosis tier.";
        } else {
          pbStatus.textContent = "~20%+ RN/Edema Risk Tier";
          pbStatus.classList.add("oar-status-alert");
          pbDetail.textContent = "For " + fxLbl + " fSRS (Milano et al., HyTEC 2021, brain plus target [GTV]), " + metric + " = " + v.toFixed(1) + " cc reaches or exceeds 30 cc (~20%+ risk tier). Defer to attending physician and QMP review.";
        }
      }
      return;
    }

    var pRec = PARALLEL_REF[m];
    var thresh = pRec.d[fx];
    pbValLbl.textContent = "Spared Volume Below " + thresh.toFixed(1) + " Gy (cc)";
    pbRef.textContent = "\u2265 " + pRec.minVol + " cc < " + thresh.toFixed(1) + " Gy (" + fx + " fx)";
    if (raw === "" || !isFinite(v) || v < 0) {
      pbStatus.textContent = "Enter Spared Volume (cc)";
      pbStatus.classList.add("oar-status-neutral");
      pbDetail.textContent = "Enter the healthy organ volume (cc) receiving less than " + thresh.toFixed(1) + " Gy in " + fx + " fraction" + (fx > 1 ? "s" : "") + ".";
      return;
    }
    if (v >= pRec.minVol) {
      pbStatus.textContent = "Meets Spared-Volume Goal (\u2265 " + pRec.minVol + " cc)";
      pbStatus.classList.add("oar-status-ok");
      pbDetail.textContent = "For " + pRec.name + " in " + fx + " fraction" + (fx > 1 ? "s" : "") + ", sparing " + v.toFixed(1) + " cc below " + thresh.toFixed(1) + " Gy meets the TG-101 minimum spared-volume reference (\u2265 " + pRec.minVol + " cc; " + pRec.note + "). Always verify baseline organ reserve (e.g., Child-Pugh / pulmonary function) and institutional protocols.";
    } else {
      pbStatus.textContent = "Below Spared-Volume Goal (< " + pRec.minVol + " cc)";
      pbStatus.classList.add("oar-status-alert");
      pbDetail.textContent = "For " + pRec.name + " in " + fx + " fraction" + (fx > 1 ? "s" : "") + ", sparing " + v.toFixed(1) + " cc below " + thresh.toFixed(1) + " Gy is below the TG-101 minimum spared-volume reference (\u2265 " + pRec.minVol + " cc; " + pRec.note + "). Always verify baseline organ reserve, dose fall-off, motion management, and institutional protocols with the radiation oncologist and QMP.";
    }
  }
  if (pbMode) { pbMode.addEventListener("change", function () { updatePb(true); }); }
  if (pbFx) { pbFx.addEventListener("change", function () { updatePb(false); }); }
  if (pbVal) { pbVal.addEventListener("input", function () { updatePb(false); }); }
  updatePb(false);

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
      }
    });
  }
  bindCopy("oar-copy-apa", "oar-apa-txt", "Copy APA");
  bindCopy("oar-copy-bib", "oar-bib-txt", "Copy BibTeX");
})();
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": "https://thanhtaiduong.com/research/sbrt-conventional-oar-dose-constraints/#article",
      "mainEntityOfPage": "https://thanhtaiduong.com/research/sbrt-conventional-oar-dose-constraints/",
      "headline": "OAR Dose Constraints: Interactive AAPM TG-101, HyTEC & QUANTEC Lookup",
      "name": "OAR Dose Constraints: AAPM TG-101, HyTEC & QUANTEC Lookup",
      "description": "Educational interactive 22-OAR dose constraints lookup comparing AAPM TG-101 SBRT (1, 3, 5 fractions; 2010 & 2012 Erratum), HyTEC CNS/Spine SRS/SBRT updates (Brain V12Gy, Thecal Sac / Spinal Cord, Optic Pathway), and QUANTEC conventional fractionation limits.",
      "url": "https://thanhtaiduong.com/research/sbrt-conventional-oar-dose-constraints/",
      "image": "https://thanhtaiduong.com/images/labs/3d-vmat-halcyon-adaptive-radiotherapy.jpg",
      "datePublished": "2026-12-20T17:15:00Z",
      "dateModified": "2026-12-20T17:30:00Z",
      "inLanguage": "en-US",
      "author": { "@id": "https://thanhtaiduong.com/#person" },
      "publisher": { "@id": "https://thanhtaiduong.com/#person" },
      "isPartOf": { "@id": "https://thanhtaiduong.com/#website" },
      "keywords": [
        "AAPM TG-101 dose constraints",
        "SBRT OAR constraints 1 3 5 fractions",
        "HyTEC spinal cord SBRT",
        "HyTEC brain SRS V12Gy",
        "QUANTEC normal tissue dose limits",
        "radiation oncology physics"
      ],
      "citation": [
        "https://doi.org/10.1118/1.3438081",
        "https://doi.org/10.1118/1.3671956",
        "https://doi.org/10.1016/j.ijrobp.2009.07.1754",
        "https://doi.org/10.1016/j.ijrobp.2009.05.071",
        "https://doi.org/10.1016/j.ijrobp.2020.10.039",
        "https://doi.org/10.1016/j.ijrobp.2020.08.013",
        "https://doi.org/10.1016/j.ijrobp.2018.01.053",
        "https://doi.org/10.1016/j.ijrobp.2019.09.038",
        "https://doi.org/10.1016/j.ijrobp.2021.09.027"
      ]
    },
    {
      "@type": "WebApplication",
      "@id": "https://thanhtaiduong.com/research/sbrt-conventional-oar-dose-constraints/#app",
      "name": "Interactive AAPM TG-101, HyTEC & QUANTEC OAR Dose Constraints Explorer",
      "url": "https://thanhtaiduong.com/research/sbrt-conventional-oar-dose-constraints/#oar-explorer",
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
        { "@type": "ListItem", "position": 3, "name": "OAR Dose Constraints (TG-101, HyTEC & QUANTEC)", "item": "https://thanhtaiduong.com/research/sbrt-conventional-oar-dose-constraints/" }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What does \"Max Point Dose\" mean in AAPM TG-101 Table III?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In the footnotes of AAPM TG-101 Table III (Benedict et al., 2010), a maximum \"point\" dose (Dmax) is explicitly defined as a volume of 0.035 cc or less (approximating a 3.3 mm cube). Reporting D0.035cc (or institutional D0.03cc) avoids over-reacting to single-voxel statistical noise while still protecting small serial structures such as the spinal cord, brainstem, and optic pathway."
          }
        },
        {
          "@type": "Question",
          "name": "How do HyTEC (2021) spinal cord SBRT limits differ from AAPM TG-101 (2010)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "While TG-101 Table III listed spinal cord Dmax limits of 14.0 Gy (1 fx), 21.9 Gy (3 fx), and 30.0 Gy (5 fx), the HyTEC pooled clinical myelopathy analysis (Sahgal et al., 2021) recommended stricter de novo thecal sac (spinal cord surrogate) point maximum doses associated with a 1–5% radiation myelopathy risk: 12.4–14.0 Gy (1 fx), 17.0 Gy (2 fx), 20.3 Gy (3 fx), 23.0 Gy (4 fx), and 25.3 Gy (5 fx). Notably, the 5-fraction HyTEC threshold is 4.7 Gy lower than the 2010 TG-101 table value."
          }
        },
        {
          "@type": "Question",
          "name": "What are the HyTEC brain SRS and fractionated SRS (fSRS) radionecrosis thresholds?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Per Milano et al. (HyTEC, IJROBP 2021), for single-fraction brain metastasis SRS, brain plus target volume receiving ≥ 12 Gy (V12Gy) of 5 cc, 10 cc, and > 15 cc corresponds to approximately 10%, 15%, and 20% risk of symptomatic radionecrosis, respectively. For multi-fraction SRS (evaluated on brain plus target [GTV]), keeping V20Gy < 20 cc in 3 fractions or V24Gy < 20 cc in 5 fractions correlates with < 10% risk of any edema or radionecrosis (< 4% requiring resection; rising to ~20% at ~30 cc)."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between serial and parallel OAR constraints in SBRT?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Serial organs (such as the spinal cord, optic nerves, esophagus, duodenum, and rectum) behave like links in a chain: damaging even a tiny subvolume can cause severe loss of organ function, so constraints cap maximum point dose (≤ 0.035 cc) and small critical volumes. Parallel organs (such as the lungs, liver, and bilateral renal cortex) have functional reserve across independent subunits, so TG-101 constrains the minimum volume spared below a threshold dose (e.g., ≥ 700 cc of liver below 19.2 Gy in 3 fx or 21.0 Gy in 5 fx per TG-101 Table III and the 2012 Erratum)."
          }
        },
        {
          "@type": "Question",
          "name": "Can conventional QUANTEC constraints be converted directly to SBRT using the Linear-Quadratic (LQ) model?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No—not as a standalone clinical substitute. Although the LQ model (BED / EQD2) is helpful for educational orientation and comparing modest hypofractionation schemes, high doses per fraction (> 8–12 Gy/fx) can deviate from simple LQ predictions due to vascular, microenvironmental, and repair kinetics effects. Clinical SBRT planning should rely on dedicated hypofractionated outcome evidence (such as HyTEC, TG-101, and active NRG/RTOG protocols) reviewed by the radiation oncologist and QMP."
          }
        }
      ]
    }
  ]
}
</script>
