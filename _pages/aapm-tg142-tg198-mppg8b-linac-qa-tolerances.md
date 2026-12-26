---
layout: single
title: "AAPM TG-142 vs. MPPG 8.b & TG-198: LINAC QA Tolerances Calculator"
seo_title: "AAPM TG-142 vs. MPPG 8.b LINAC QA Tolerances Calculator"
permalink: /research/aapm-tg142-tg198-mppg8b-linac-qa-tolerances/
author_profile: true
og_image: "labs/exploded-medical-linac-head-anatomy.jpg"
description: "Free AAPM TG-142, TG-198 & MPPG 8.b LINAC QA tolerances calculator & interactive lookup (Daily, Weekly, Monthly, Annual) for Elekta Versa HD & Varian Halcyon/Ethos."
hreflang_en: "https://thanhtaiduong.com/research/aapm-tg142-tg198-mppg8b-linac-qa-tolerances/"
hreflang_vi: "https://thanhtaiduong.com/tu-van/commissioning-qa-linac-halcyon-aapm/"
---

<nav aria-label="Breadcrumb" class="qa-breadcrumb">
  <a href="/">Home</a> <span aria-hidden="true">/</span>
  <a href="/research/">Research</a> <span aria-hidden="true">/</span>
  <span>AAPM TG-142, TG-198 &amp; MPPG 8.b LINAC QA</span>
</nav>

<p class="section-kicker">CLINICAL RADIOTHERAPY PHYSICS REFERENCE · THANH-TAI DUONG, PH.D. · THERAPEUTIC MEDICAL PHYSICIST</p>

<div class="qa-disclaimer-top" role="note" aria-label="Educational and non-clinical reference notice">
  <strong>Educational &amp; Non-Clinical Reference Notice:</strong> This interactive reference hub is provided solely for medical physics education, literature comparison, and academic study. It is <strong>not</strong> a clinical standard operating procedure (SOP), medical advice, or regulatory directive. Clinical LINAC QA programs, tolerance/action limits, machine hold decisions, and return-to-service authorizations must always be governed by an institution's Qualified Medical Physicist (QMP), official primary AAPM publications, applicable NRC/Agreement State or national radiation regulations, and manufacturer safety/service documentation.
</div>

<div class="research-note">
  <strong>Answer-First Executive Summary:</strong> Modern linear accelerator quality assurance in the United States integrates three complementary AAPM publications: <strong>TG-142 (2009)</strong> (tiered clinical tolerances for Non-IMRT, IMRT/VMAT, and SRS/SBRT), <strong>TG-198 (2021)</strong> (practical measurement workflows, detector selection, and FFF beam metrics), and <strong>MPPG 8.b (2023)</strong> (risk-informed C-arm action limits, formal Tolerance vs. Action separation, weekly <code>0.5 mm</code> quantitative MLC checks, daily 6DOF robotic couch verification, and annual comparison directly against the Treatment Planning System beam model). This independent, vendor-neutral reference synthesizes all three standards alongside practical C-arm (<strong>Elekta Versa HD</strong>) and closed-bore O-ring (<strong>Varian Halcyon</strong>) physics adaptations authored by <strong>Thanh-Tai Duong, Ph.D.</strong> (Iowa-Licensed Therapeutic Medical Physicist; Authorized Medical Physicist — Brachytherapy; 15+ years of clinical and research medical physics experience across Vietnam, Iowa/USA, and Canada).
</div>

<div class="lab-jump-nav" aria-label="Section navigation">
  <a class="lab-jump-pill" href="#changes-8b">Top 7 Changes (8.b)</a>
  <a class="lab-jump-pill" href="#qa-explorer">Interactive Matrix (30 Tests)</a>
  <a class="lab-jump-pill" href="#platform-notes">Versa HD vs. Halcyon</a>
  <a class="lab-jump-pill" href="#case-scenarios">6 QA Case Scenarios</a>
  <a class="lab-jump-pill" href="#qa-faqs">FAQs</a>
  <a class="lab-jump-pill" href="#primary-sources">Primary DOIs &amp; 3D Labs</a>
</div>

<figure style="margin:0.85rem 0 1.25rem;">
  <a href="/linac-anatomy/">
    <img src="/images/labs/exploded-medical-linac-head-anatomy.webp" width="1200" height="675" loading="eager" alt="Interactive 3D exploded view of a medical linear accelerator (LINAC) treatment head showing waveguide, target, flattening filter, monitor chamber, and multi-leaf collimator">
  </a>
  <figcaption style="font-size:0.86rem;color:var(--acad-muted, #475569);margin-top:0.35rem;">Explore our companion free interactive 3D labs: <a href="/linac-anatomy/">3D LINAC Head Anatomy</a>, <a href="/ion-chamber/">Farmer Ion Chamber (TG-51 / TRS-398)</a>, <a href="/3d-vmat/">3D VMAT Halcyon vs. Versa HD</a>, and <a href="/phantom-viewer/">Phantom &amp; Gamma Index TG-218 Viewer</a>.</figcaption>
</figure>

---

<h2 id="changes-8b">1. What Changed from AAPM TG-142 (2009) to MPPG 8.b (2023)?</h2>

### Tolerance Limits vs. Action Limits &amp; TG-198 Implementation Guidance

A foundational advancement across **TG-142 (2009)**, **TG-198 (2021)**, and **MPPG 8.b (2023)** is the formal transition from single-number pass/fail thresholds to risk-informed quality management (aligned with AAPM TG-100 and TG-218):

<div class="qa-simple-wrap">
  <table class="qa-simple-table">
    <thead>
      <tr>
        <th>AAPM Publication</th>
        <th>Primary Role in a Clinical QA Program</th>
        <th>Decision &amp; Escalation Concept</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>TG-142 (2009)</strong><br><code>10.1118/1.3190392</code></td>
        <td>Foundational tiered tolerance tables for <strong>Non-IMRT</strong>, <strong>IMRT/VMAT</strong>, and <strong>SRS/SBRT</strong> machines plus on-board imaging (Table VI).</td>
        <td>3-tier escalation: <em>Level 1</em> (Inspection / trend monitoring), <em>Level 2</em> (Scheduled maintenance), and <em>Level 3</em> (Immediate corrective action — stop clinical treatment).</td>
      </tr>
      <tr>
        <td><strong>TG-198 (2021)</strong><br><code>10.1002/mp.14992</code></td>
        <td>Practical implementation companion: instrumentation selection, measurement protocols, FFF beam profile metrics, and staffing context.</td>
        <td>Introduces statistical process control (SPC / control charts), standardized FFF unflatness &amp; point-difference symmetry metrics, and practical daily/monthly array workflows.</td>
      </tr>
      <tr>
        <td><strong>MPPG 8.b (2023)</strong><br><code>10.1002/acm2.14160</code></td>
        <td>Risk-informed minimum practice standard for <strong>C-arm LINACs only</strong> (excludes on-board imaging &amp; dedicated SRS/SBRT, deferred to MPPG 2.b/TG-179 &amp; MPPG 9).</td>
        <td>Separates soft <strong>Tolerance Limits</strong> (normal operating window set locally by the QMP via SPC) from hard <strong>Action Limits</strong> (Tables 3–8: exceeding degrades patient care and triggers immediate intervention).</td>
      </tr>
    </tbody>
  </table>
</div>

### Top 7 High-Impact Changes Every Clinical Physicist Should Audit

1. **Annual Dosimetry Benchmarked Directly Against the TPS Beam Model (`D2`, `D11`, `MLC1`, `W3`, `W4`):** Rather than checking only drift from historical commissioning water scans, MPPG 8.b compares annual profiles (`2%` of TPS OAFs, or `1%` of commissioning if the model neared `2%`), small-field output factors (`2%` for `2×2 cm²`; `5%` for `≤ 1×1 cm²`), and wedges directly against the clinical TPS calculation.
2. **Weekly Quantitative MLC Leaf Accuracy at `0.5 mm` (`MLC2`):** TG-142 recommended a *weekly qualitative* visual Picket Fence and a *monthly quantitative* `±1 mm` check. MPPG 8.b upgrades `MLC2` to a **weekly quantitative `0.5 mm`** leaf-position test performed across multiple gantry angles or in arc mode to detect gravity sag (with a documented written QMP/vendor exception path for legacy LINACs unable to meet `0.5 mm`).
3. **Monthly Holistic Sliding-Window / VMAT Ion-Chamber Test (`MLC3`, `2%`):** Strongly encouraged monthly per MPPG 5 Table 8 to verify end-to-end dynamic MLC + dose-rate + gantry-speed accuracy.
4. **Daily 6DOF Robotic Couch Shift Accuracy (`M14`: `1 mm` &amp; `0.5°`):** Newly codified in MPPG 8.b for high-risk hypofractionation / close-OAR clinics, paired with an **annual verification under clinical load** and a dedicated monthly relative couch shift test (`M10`: `1 mm / 10 cm`, `0.5° / 3°`).
5. **Tightened Monthly Gantry &amp; Collimator Indicators (`M6`: `0.5°`) &amp; Localization (`M1`: `1 mm`):** Tightened from `1.0°` in TG-142 to `0.5°` monthly in MPPG 8.b to safeguard multi-arc VMAT and non-coplanar geometry.
6. **Light-to-Radiation Field Coincidence (`M5`) Moved from Monthly to Annual (`2 mm/jaw`):** Reflects modern IGRT-driven clinical workflows where CBCT/EPID replaces light-field patient alignment, while adding **daily beam profile constancy (`D2`: `2%`)** and **monthly photon energy constancy (`D4`: `1%` relative PDD/TPR)**.
7. **Explicit Formal Scope Boundaries (`C-Arm Only`):** MPPG 8.b strictly covers standard C-arm LINACs and explicitly excludes on-board imaging/CBCT (see **TG-142 Table VI**, **MPPG 2.b**, **TG-179**), surface-guided RT (**TG-302**), and dedicated SRS/SBRT (**MPPG 9**, where SRS end-to-end/Winston–Lutz is `≤ 1 mm` radial/3D vector and SBRT is `≤ 1.5 mm`, versus `2 mm diameter = 1 mm radius` for general-purpose C-arm `M11`/`MLC4`). Closed-bore O-ring platforms (e.g., Halcyon) adapt MPPG 8.b via its **Appendix II clinical applicability framework**.

---

<h2 id="qa-explorer">2. Interactive AAPM TG-142, TG-198 &amp; MPPG 8.b LINAC QA Explorer</h2>

<p class="qa-lead">Filter the <strong>30 core routine clinical tests</strong> below by frequency, subsystem, modality tier highlight, platform applicability, or view only tests that <strong>changed or were newly added in MPPG 8.b</strong>. All rows are rendered in static HTML for full accessibility and offline/print viewing.</p>

<div class="qa-toolbar" role="region" aria-label="LINAC QA table filters">
  <div class="qa-toolbar-row">
    <div class="qa-search-wrap">
      <label for="qa-search" class="sr-only">Search LINAC QA tests</label>
      <input id="qa-search" type="search" placeholder="Search code, test, or keyword (e.g., MLC2, M14, 0.5 mm, CBCT, TPS, FFF) — press /" autocomplete="off">
    </div>
    <button type="button" id="qa-delta-toggle" class="qa-chip qa-chip-accent" aria-pressed="false">★ Changed / New in MPPG 8.b Only</button>
    <button type="button" id="qa-copy-link" class="qa-chip" title="Copy shareable link to current filter">Copy Filter Link</button>
    <button type="button" id="qa-print-btn" class="qa-chip" title="Print current filtered view">Print View</button>
  </div>

  <div class="qa-toolbar-row qa-toolbar-controls">
    <div class="qa-pill-group" role="group" aria-label="Filter by frequency">
      <button type="button" class="qa-pill qa-pill-active" data-freq="all">All</button>
      <button type="button" class="qa-pill" data-freq="daily">Daily</button>
      <button type="button" class="qa-pill" data-freq="weekly">Weekly</button>
      <button type="button" class="qa-pill" data-freq="monthly">Monthly</button>
      <button type="button" class="qa-pill" data-freq="annual">Annual</button>
    </div>

    <div class="qa-selects">
      <label class="qa-select-label">
        <span>Subsystem</span>
        <select id="qa-sub">
          <option value="all">All Subsystems</option>
          <option value="dosimetry">Dosimetry</option>
          <option value="mechanical">Mechanical</option>
          <option value="mlc">MLC</option>
          <option value="wedge">Wedge</option>
          <option value="safety">Safety</option>
          <option value="imaging">Imaging / IGRT (Scope Note)</option>
        </select>
      </label>
      <label class="qa-select-label">
        <span>TG-142 Modality Highlight</span>
        <select id="qa-modality">
          <option value="all">Show All 3 Tiers</option>
          <option value="non-imrt">Non-IMRT</option>
          <option value="imrt">IMRT / VMAT</option>
          <option value="srs">SRS / SBRT</option>
        </select>
      </label>
      <label class="qa-select-label">
        <span>Platform Filter</span>
        <select id="qa-platform">
          <option value="all">All Platforms</option>
          <option value="c-arm">C-Arm (Elekta Versa HD)</option>
          <option value="halcyon">O-Ring (Halcyon Applicable)</option>
        </select>
      </label>
    </div>
  </div>

  <div class="qa-status-bar">
    <span id="qa-count" aria-live="polite">Showing {{ site.data.linac_qa_matrix.size }} of {{ site.data.linac_qa_matrix.size }} core routine LINAC QA tests</span>
    <button type="button" id="qa-reset" class="qa-link-btn" hidden>Reset all filters</button>
  </div>
</div>

<div class="qa-table-wrap">
  <table id="qa-matrix-table" class="qa-table">
    <thead>
      <tr>
        <th scope="col" class="qa-col-test">Test &amp; Classification</th>
        <th scope="col" class="qa-col-tg142">TG-142 (2009) Delta Summary</th>
        <th scope="col" class="qa-col-8b">MPPG 8.b (2023) Action Limit</th>
        <th scope="col" class="qa-col-note">TG-198 &amp; Clinical Execution Note</th>
      </tr>
    </thead>
    <tbody>
      {% for row in site.data.linac_qa_matrix %}
      <tr id="qa-{{ row.code }}"
          data-freq="{{ row.freq }}"
          data-sub="{{ row.subsystem }}"
          data-delta="{{ row.delta }}"
          data-halcyon="{{ row.halcyon }}">
        <td data-label="Test &amp; Classification" class="qa-cell-test">
          <div class="qa-test-title">{{ row.name }}</div>
          <div class="qa-badges">
            <code class="qa-code">{{ row.code }}</code>
            <span class="qa-badge qa-freq-{{ row.freq }}">{{ row.freq_label }}</span>
            <span class="qa-badge qa-sub">{{ row.sub_label }}</span>
            <span class="qa-badge qa-delta-{{ row.delta }}">{{ row.delta_label }}</span>
            {% if row.halcyon == "na" %}
            <span class="qa-badge qa-na-halcyon">N/A Halcyon</span>
            {% endif %}
          </div>
        </td>
        <td data-label="TG-142 (2009) Delta Summary" class="qa-cell-tg142">
          <div class="qa-tier" data-tier="non-imrt"><span class="qa-tier-lbl">Non-IMRT:</span> {{ row.tg142_non_imrt }}</div>
          <div class="qa-tier" data-tier="imrt"><span class="qa-tier-lbl">IMRT/VMAT:</span> {{ row.tg142_imrt }}</div>
          <div class="qa-tier" data-tier="srs"><span class="qa-tier-lbl">SRS/SBRT:</span> {{ row.tg142_srs }}</div>
        </td>
        <td data-label="MPPG 8.b (2023) Action Limit" class="qa-cell-8b">
          <strong>{{ row.mppg8b }}</strong>
          {% if row.halcyon_note %}
          <div class="qa-halcyon-sub"><em>Halcyon note:</em> {{ row.halcyon_note }}</div>
          {% endif %}
        </td>
        <td data-label="TG-198 &amp; Clinical Execution Note" class="qa-cell-note">{{ row.note }}</td>
      </tr>
      {% endfor %}
    </tbody>
  </table>
</div>
<p id="qa-empty-msg" class="qa-empty" hidden>No QA tests match your current filter combination. Click <strong>Reset all filters</strong> above to view all {{ site.data.linac_qa_matrix.size }} tests.</p>

<div class="qa-license-box">
  <strong>CC BY 4.0 Attribution &amp; Copyright Boundary:</strong> MPPG 8.b test codes and action-limit structure are adapted from Krauss RF, Balik S, Cirino ET, et al., <em>"AAPM Medical Physics Practice Guideline 8.b: Linear accelerator performance tests,"</em> <em>J Appl Clin Med Phys.</em> 2023;24(11):e14160 (DOI: <a href="https://doi.org/10.1002/acm2.14160" target="_blank" rel="noopener"><code>10.1002/acm2.14160</code></a>; PMCID: <code>PMC10647991</code>), licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. <em>Changes made:</em> selected a 30-row core routine clinical subset (omitting special procedures such as D12/D13 and M7 physical graticule; see full Appendix II/III in the primary publication) and reformatted it into an interactive educational comparison explorer with independent physics commentary. Reuse does not imply endorsement by AAPM, JACMP, or the authors. AAPM TG-142 (Klein et al., <em>Med Phys</em> 2009;36(9):4197–4212; DOI: <a href="https://doi.org/10.1118/1.3190392" target="_blank" rel="noopener"><code>10.1118/1.3190392</code></a>) and AAPM TG-198 (Hanley et al., <em>Med Phys</em> 2021;48(10):e830–e885; DOI: <a href="https://doi.org/10.1002/mp.14992" target="_blank" rel="noopener"><code>10.1002/mp.14992</code></a>) are <strong>© AAPM (All Rights Reserved)</strong>; no verbatim tables, figures, or procedural checklists from TG-142 or TG-198 are reproduced here—consult the official AAPM publications for complete clinical test matrices and protocols.
</div>

---

<h2 id="platform-notes">3. Platform-Specific Clinical QA Notes: Elekta Versa HD vs. Varian Halcyon / Ethos O-Ring</h2>

<p class="qa-lead">Because <strong>MPPG 8.b strictly targets standard C-arm LINACs</strong>, real-world clinical physics QA programs must tailor applicability carefully between multi-energy C-arm machines and closed-bore O-ring accelerators (<strong>Varian Halcyon™</strong> and <strong>Varian Ethos™</strong>, which shares the Halcyon 6X-FFF dual-layer MLC beamline while adding AI-driven online adaptive replanning QA requirements).</p>

<div class="qa-simple-wrap">
  <table class="qa-simple-table">
    <thead>
      <tr>
        <th>Hardware / QA Feature</th>
        <th>Elekta Versa HD (C-Arm)</th>
        <th>Varian Halcyon / Ethos O-Ring (Closed-Bore)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Photon / Electron Energies</strong></td>
        <td>Multi-energy flattened + high-dose-rate 6X-FFF / 10X-FFF + electron beams (<code>D3</code>, <code>D7</code>, <code>M12</code> applicable)</td>
        <td>Single <strong>6X-FFF</strong> photon beam only (no flattened beams, no electrons; <code>D3</code>, <code>D7</code>, <code>M12</code> N/A)</td>
      </tr>
      <tr>
        <td><strong>Collimation &amp; MLC Architecture</strong></td>
        <td><strong>Agility 160-leaf MLC</strong> (80 pairs, 5 mm width, X-axis travel, no backup X-diaphragms) + sculpted orthogonal Y-diaphragms + optional internal 60° motorized universal wedge</td>
        <td>Fixed primary collimator + <strong>Dual-Layer MLC</strong> (<strong>SX1</strong> Halcyon 1.0: distal modulation only, 10 mm effective; <strong>SX2</strong> Halcyon 2.0+: staggered 29 proximal + 28 distal pairs = 114 leaves, 5 mm effective, max 28×28 cm²; <strong>no secondary jaws</strong>, <code>M3</code>/<code>M4</code>/<code>D11</code>/<code>W1–W4</code> N/A)</td>
      </tr>
      <tr>
        <td><strong>Light Field, ODI &amp; Lasers</strong></td>
        <td>Conventional optical light field (<code>M5</code>), ODI (<code>M2</code>), crosshair (<code>M8</code>), room lasers (<code>M1</code>)</td>
        <td><strong>No light field, no ODI, no optical crosshair</strong> (<code>M2</code>/<code>M5</code>/<code>M8</code> N/A); external bore lasers aligned to virtual isocenter with fixed <strong>~58 cm (57.8 cm nominal)</strong> longitudinal couch shift into the 100 cm bore</td>
      </tr>
      <tr>
        <td><strong>Couch Degrees of Freedom</strong></td>
        <td>Conventional 4DOF or <strong>HexaPOD 6DOF robotic couch</strong> (<code>M14</code> 1 mm / 0.5° applicable)</td>
        <td><strong>Standard 3DOF translational couch</strong> (vertical, longitudinal, lateral; <code>M14</code> N/A unless equipped with optional 6DOF dynamic couch)</td>
      </tr>
      <tr>
        <td><strong>On-Board IGRT &amp; Daily Self-Check</strong></td>
        <td>XVI kV-CBCT with gantry-angle flexmap calibration + independent BB / Winston–Lutz kV–MV coincidence checks</td>
        <td>Mandatory daily <strong>MPC</strong> before clinical mode (must be cross-checked with independent ion-chamber measurements) + mandatory pre-fraction patient IGRT (MV-CBCT on Halcyon 1.0; kV-CBCT/iCBCT added on Halcyon 2.0+)</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="qa-platform-controls" role="group" aria-label="Platform view switcher">
  <button type="button" class="qa-pill qa-pill-active" data-platview="both">Compare Both (Default)</button>
  <button type="button" class="qa-pill" data-platview="versa">Focus: Elekta Versa HD</button>
  <button type="button" class="qa-pill" data-platview="halcyon">Focus: Varian Halcyon O-Ring</button>
</div>

<div class="qa-platform-grid">
  <section id="plat-versa" class="qa-platform-card">
    <h3>Elekta Versa HD (C-Arm · Agility 160-Leaf MLC · XVI · Monaco/MOSAIQ)</h3>
    <ul>
      <li><strong>Agility MLC Geometry &amp; Optical Tracking (IEC 61217):</strong> The 160 Agility leaves (80 pairs, 5 mm projected width, up to 6.5 cm/s combined leaf + Dynamic Leaf Guide speed) move along the X-axis with no backup X-diaphragms, while sculpted orthogonal Y-diaphragms define Y1/Y2 field edges. Weekly quantitative multi-gantry Picket Fence checks (<code>MLC2</code>, <code>0.5 mm</code>) and annual small-field <code>MLC1</code> verification against Monaco TPS are essential because optical leaf-tracking calibration drift directly affects leaf-gap accuracy.</li>
      <li><strong>FFF Beam Profile Verification (<code>D2</code>):</strong> For high-dose-rate 6X-FFF and 10X-FFF beams, traditional flatness does not apply. Per <strong>TG-198 (2021)</strong>, track point-difference symmetry, unflatness/slope (inflection-point or renormalization formalism), and off-axis ratios—paired with <strong>MPPG 8.b</strong> annual comparison of measured OAFs directly against the TPS beam model (<code>2%</code>).</li>
      <li><strong>Motorized 60° Universal Wedge (<code>W1</code>/<code>W3</code>/<code>W4</code>):</strong> Where the internal motorized wedge remains clinically active, MPPG 8.b requires functional daily checks (<code>W1</code>) and annual <code>2%</code> agreement against TPS OAFs (central 80%) and dose.</li>
      <li><strong>XVI Flexmap &amp; SBRT Readiness:</strong> XVI flexmap calibration compensates gravity-induced kV source/panel sag across 360° gantry rotation; kV–MV isocenter coincidence and HexaPOD 6DOF shifts (<code>M14</code>) should be verified independently via ball-bearing / Winston–Lutz geometry for SBRT.</li>
    </ul>
  </section>

  <section id="plat-halcyon" class="qa-platform-card">
    <h3>Varian Halcyon O-Ring (Closed-Bore · 6X-FFF · Dual-Layer MLC · Daily IGRT)</h3>
    <ul>
      <li><strong>Applying MPPG 8.b Appendix II to an O-Ring Platform:</strong> Because Halcyon lacks secondary jaws, optical light field, ODI, physical/motorized wedges, electron beams, and 6DOF couch rotations, tests <code>M2</code>, <code>M3</code>, <code>M4</code>, <code>M5</code>, <code>D3</code>, <code>D7</code>, <code>D11</code>, <code>M12</code>, <code>M14</code>, and <code>W1–W4</code> are formally documented as <code>N/A</code>, while QA emphasis shifts to 6X-FFF output/OAF constancy, staggered <strong>SX1/SX2</strong> dual-layer MLC accuracy, virtual-to-treatment <code>~58 cm</code> couch-shift fidelity, and daily IGRT verification.</li>
      <li><strong>Independent Verification Beyond Daily MPC:</strong> While Machine Performance Check (MPC) provides rapid daily telemetry before clinical mode, institutional QA programs per AAPM guidance must maintain independent calibrated ion-chamber output checks (<code>D1</code>) and radiation-based MLC/isocenter verification rather than treating vendor self-checks as a sole QA substitute.</li>
      <li><strong>Peer-Reviewed Halcyon Evidence Authored &amp; Co-Authored by Dr. Duong:</strong>
        <ul>
          <li><em>Commissioning &amp; Beam Matching:</em> 6X-FFF PDD, profile, and output-factor benchmarking against factory golden beam data (<a href="/publication/2024-halcyon-beam-matching"><em>Nucl. Sci. Eng.</em> 2025</a>, DOI <a href="https://doi.org/10.1080/00295639.2024.2366733" target="_blank" rel="noopener"><code>10.1080/00295639.2024.2366733</code></a>).</li>
          <li><em>Dual-Layer MLC Logfile Telemetry:</em> Delivery logfile analysis on Halcyon VMAT plans (co-authored, <em>Radiat. Phys. Chem.</em> 2025, DOI <a href="https://doi.org/10.1016/j.radphyschem.2025.112741" target="_blank" rel="noopener"><code>10.1016/j.radphyschem.2025.112741</code></a>).</li>
          <li><em>Daily MV-CBCT Concomitant Dose Research:</em> Stratified NTCP and Schneider EAR modeling comparing 5 MU vs. 10 MU daily MV-CBCT across 67 Halcyon patients (<a href="/publication/2025-personalized-daily-mv-cbct"><em>JACMP</em> 2025, <code>e70414</code></a>, DOI <a href="https://doi.org/10.1002/acm2.70414" target="_blank" rel="noopener"><code>10.1002/acm2.70414</code></a> · Open-source Python package <code>pip install cbct-imaging-analysis</code>).</li>
          <li><em>Global Clinical Synthesis:</em> Systematic review of Halcyon treatment efficacy, workflow throughput, and imaging integration (<a href="/publication/2026-halcyon-systematic-review"><em>Physica Medica</em> 2026, <code>107206</code></a>, DOI <a href="https://doi.org/10.1016/j.ejmp.2026.107206" target="_blank" rel="noopener"><code>10.1016/j.ejmp.2026.107206</code></a>).</li>
        </ul>
      </li>
    </ul>
  </section>
</div>

---

<h2 id="case-scenarios">4. Educational Physics Case Scenarios: Conceptual Root-Cause &amp; Escalation Reasoning (Non-SOP)</h2>

<div class="qa-disclaimer-inline" role="note">
  <strong>Non-SOP Educational Boundary:</strong> The six illustrative case scenarios below demonstrate physics differential-diagnostic reasoning based on published AAPM escalation frameworks. They are <strong>not</strong> hospital troubleshooting checklists and must <strong>never</strong> be used to authorize unauthorized adjustments to vendor-locked LINAC hardware. Any hardware adjustment (steering servos, bending magnet, MLC motors/optics, or hexapod calibration) must be performed exclusively by vendor-authorized Field Service Engineers (FSE), followed by independent physicist verification and return-to-service authorization under the institution's QMP-approved QA policy.
</div>

<div style="margin-bottom:0.75rem;">
  <button type="button" id="qa-expand-cases" class="qa-chip">Expand All 6 Scenarios</button>
</div>

<details class="qa-case" open>
  <summary><strong>Case 1 — Morning Daily Output Constancy Reads +3.4% Before First Patient (<code>D1</code>)</strong></summary>
  <div class="qa-case-body">
    <p><strong>Standard Threshold:</strong> Exceeds both TG-142 (<code>±3%</code>) and MPPG 8.b <code>D1</code> (<code>3%</code>) daily action limits → conceptual <em>Immediate Action / Hold Clinical Delivery</em> until cause is isolated.</p>
    <p><strong>Physics Diagnostic Reasoning:</strong> First compare <strong>all energies</strong>: if every photon and electron energy shifted identically by ~+3.4%, suspect QA device setup (SSD error, wrong buildup/template, electrometer bias) or an ambient temperature/pressure (<code>k<sub>TP</sub></code>) sensor error (~0.34%/°C and ~0.1%/hPa for vented ion chambers; note diodes are temperature-sensitive only, not pressure-sensitive). If <strong>only a single energy</strong> shifted, suspect true monitor-chamber drift, steering change, or <strong>beam energy drift</strong> (explicitly cautioned in MPPG 8.b). Never adjust machine output gain from a daily array alone—confirm independently with a calibrated Farmer ion chamber (see <a href="/research/aapm-tg51-iaea-trs398-farmer-chamber-dosimetry/">TG-51 / TRS-398 Reference Guide</a> and <a href="/ion-chamber/">3D Farmer Chamber Lab</a>) before engaging vendor FSE service.</p>
  </div>
</details>

<details class="qa-case">
  <summary><strong>Case 2 — Monthly FFF Beam Profile Symmetry Drifts &gt; 2% Without Output Change (<code>D2</code>)</strong></summary>
  <div class="qa-case-body">
    <p><strong>Standard Threshold:</strong> Exceeds MPPG 8.b <code>D2</code> (<code>2%</code> of device baseline) and TG-142 monthly profile constancy.</p>
    <p><strong>Physics Diagnostic Reasoning:</strong> Because flattening-filter-free (FFF) beams have steep peaked central profiles, even a <strong>1–2 mm lateral phantom/array centering offset</strong> can manufacture an apparent &gt;2% symmetry error. First re-verify laser/isocenter centering, then execute the classic <strong>180° detector array rotation test</strong>: if the asymmetry flips sign in gantry coordinates, the fault lies in detector array gain calibration; if the asymmetry stays fixed relative to the gantry, it indicates genuine beam-steering or energy-slit drift requiring vendor-authorized FSE inspection. After any FSE steering adjustment, independently re-verify <strong><code>D1</code> output constancy</strong> and <strong><code>D4</code> photon energy (PDD/TPR)</strong> prior to clinical release under local QMP policy.</p>
  </div>
</details>

<details class="qa-case">
  <summary><strong>Case 3 — Weekly Quantitative Picket Fence Shows One Leaf Pair Off by 0.7 mm (<code>MLC2</code>)</strong></summary>
  <div class="qa-case-body">
    <p><strong>Standard Threshold:</strong> Exceeds MPPG 8.b weekly <code>MLC2</code> action limit (<code>0.5 mm</code> across multiple gantry angles / arc mode).</p>
    <p><strong>Physics Diagnostic Reasoning:</strong> Repeat the quantitative radiation Picket Fence across cardinal gantry angles (0°, 90°, 180°, 270°) or arc mode to distinguish gravity-dependent mechanical wear from a static leaf-offset shift. <strong>Critical Logfile Blind-Spot Warning:</strong> Delivery trajectory logfiles read the LINAC's own internal optical/encoder sensors (e.g., Elekta Rubicon optical feedback or Varian motor encoders). If the internal calibration itself drifted, logfiles may falsely report <code>0.0 mm</code> error while the true radiation field edge is <code>0.7 mm</code> off—therefore logfiles complement, but never replace, independent radiation-based Picket Fence / EPID verification. Escalate persistent mechanical/optical leaf drift to vendor-authorized FSE recalibration, followed by independent EPID Picket Fence and <code>MLC3</code> VMAT ion-chamber verification.</p>
  </div>
</details>

<details class="qa-case">
  <summary><strong>Case 4 — Daily 6DOF Robotic Couch Shift Error Exceeds 1.0 mm or 0.5° (<code>M14</code>)</strong></summary>
  <div class="qa-case-body">
    <p><strong>Standard Threshold:</strong> Exceeds MPPG 8.b <code>M14</code> (<code>1 mm</code> and <code>0.5°</code> daily for high-risk hypofractionation / close-OAR cases; plus annual under-load test).</p>
    <p><strong>Physics Diagnostic Reasoning:</strong> Remember off-axis rotational lever-arm amplification: a <code>0.5°</code> pitch/roll/yaw error translates into <code>~0.9 mm</code> spatial displacement 10 cm from isocenter—clinically consequential in multi-lesion SRS/SBRT. Separate CBCT-to-MV registration/flexmap error from true hexapod mechanical drift using an independent mechanical cube/dial/inclinometer check. In clinical governance under local QMP policy, departments may evaluate partial-release triage (holding 6DOF SBRT/hypofractionation pending FSE hexapod calibration while verifying independently whether standard 3DOF-only treatments remain within tolerance).</p>
  </div>
</details>

<details class="qa-case">
  <summary><strong>Case 5 — Annual Small-Field 2×2 cm² MLC Output Factor Diverges &gt; 2% From TPS (<code>MLC1</code>)</strong></summary>
  <div class="qa-case-body">
    <p><strong>Standard Threshold:</strong> Exceeds MPPG 8.b <code>MLC1</code> (<code>2%</code> of TPS for <code>2×2 cm²</code>; note Table 8 Footnote <em>a</em> specifies <code>5%</code> for <code>≤ 1×1 cm²</code>).</p>
    <p><strong>Physics Diagnostic Reasoning:</strong> Before suspecting TPS beam-model drift, rule out small-field measurement artifacts per <strong>IAEA TRS-483 / AAPM TG-155</strong>: (1) confirm use of a validated small-field detector (micro-chamber, unshielded diode, microDiamond, or plastic scintillator—never a 0.6 cc Farmer chamber due to volume averaging) with published output correction factors (<em>k</em><sub>Qclin,Qmsr</sub>), (2) recenter on the true radiation peak profile at depth, and (3) measure the <strong>actual radiation FWHM</strong> (a 0.5 mm offset on both opposing MLC banks alters a 2×2 cm² aperture width by 5%, directly shifting output). If physical aperture and detector corrections are verified, evaluate TPS leaf-tip parameters—explicitly distinguishing <strong>Dosimetric Leaf Gap (DLG)</strong> in Varian Eclipse from <strong>leaf-tip / transmission modeling</strong> in Elekta Monaco (where "DLG" refers to the mechanical <em>Dynamic Leaf Guide</em> carriage). Pair with our <a href="/research/monte-carlo-simulation-medical-physics-egsnrc-phits-topas/">Monte Carlo LCPE Guide</a> and <code>pip install gamma1d-rt</code>.</p>
  </div>
</details>

<details class="qa-case">
  <summary><strong>Case 6 — Adapting TG-142 &amp; MPPG 8.b to a Closed-Bore Halcyon Without Light Field or ODI</strong></summary>
  <div class="qa-case-body">
    <p><strong>Scope Framework:</strong> MPPG 8.b explicitly covers C-arm LINACs only; closed-bore O-ring QA programs adapt it via MPPG 8.b Appendix II clinical applicability documentation alongside vendor-specific and independent physics tests.</p>
    <p><strong>Physics Diagnostic Reasoning:</strong> Document <code>M2</code> (ODI), <code>M3/M4/D11</code> (jaws), <code>M5</code> (light field), <code>M14</code> (6DOF couch), and <code>W1–W4</code> (wedges) as <code>N/A</code>. Focus routine physics QA on (1) independent verification of the fixed <strong>~58 cm longitudinal virtual-to-treatment isocenter shift</strong>, (2) independent calibrated ion-chamber output/OAF checks validating daily MPC trends, and (3) mandatory daily IGRT imaging geometry &amp; dose awareness. On Halcyon 1.0 (SX1, MV-CBCT only) vs. Halcyon 2.0+ (SX2, kV-CBCT/iCBCT), published radiobiological modeling research (<a href="/publication/2025-personalized-daily-mv-cbct">Duong et al., <em>JACMP</em> 2025;26(12):e70414</a>; open-source <code>pip install cbct-imaging-analysis</code>) illustrates how comparing 5 MU vs. 10 MU MV-CBCT protocols informs concomitant OAR NTCP and secondary cancer risk (EAR) awareness—presented strictly as published research context, not a clinical imaging prescription.</p>
  </div>
</details>

---

<h2 id="qa-faqs">5. Frequently Asked Questions (AAPM TG-142, TG-198 &amp; MPPG 8.b)</h2>

<div class="qa-faq-list">
  <div class="qa-faq-item">
    <h3>What is the main difference between AAPM TG-142 (2009) and MPPG 8.b (2023)?</h3>
    <p>TG-142 established tiered pass/fail tolerances across Non-IMRT, IMRT/VMAT, and SRS/SBRT machines (including on-board imaging). MPPG 8.b updates standard C-arm LINAC QA into a risk-informed practice standard that separates soft Tolerance Limits from hard Action Limits, tightens weekly MLC accuracy to 0.5 mm (quantitative) and monthly gantry/collimator indicators to 0.5°, adds daily 6DOF robotic couch checks (1 mm / 0.5°), moves light-to-radiation field coincidence to annual, and benchmarks annual profiles, small-field output factors, and wedges directly against the clinical TPS beam model.</p>
  </div>

  <div class="qa-faq-item">
    <h3>Does AAPM MPPG 8.b cover on-board CBCT/IGRT or SRS/SBRT QA?</h3>
    <p>No. MPPG 8.b formally limits its scope to standard C-arm linear accelerator dosimetry, mechanical, and safety tests. It explicitly excludes on-board imaging equipment (deferring kV/MV/CBCT checks to TG-142 Table VI, MPPG 2.b, and TG-179), surface-guided radiotherapy (TG-302), and dedicated stereotactic SRS/SBRT tolerances (deferring to MPPG 9, where SRS end-to-end/Winston–Lutz accuracy is ≤ 1 mm radial/3D vector and SBRT is ≤ 1.5 mm).</p>
  </div>

  <div class="qa-faq-item">
    <h3>What is the difference between a Tolerance Limit and an Action Limit in MPPG 8.b?</h3>
    <p>Per MPPG 8.b and TG-218, a Tolerance Limit defines the normal statistical operating range of a well-performing LINAC (typically established locally by the QMP via control charts to catch early drift before clinical impact), whereas an Action Limit (published in MPPG 8.b Tables 3–8) is the hard boundary beyond which patient care could be negatively impacted and immediate corrective intervention is required.</p>
  </div>

  <div class="qa-faq-item">
    <h3>Why does MPPG 8.b specify 1% relative change for photon beam energy (D4) rather than 1 percentage point?</h3>
    <p>A 1% relative change scales proportionally with the nominal depth-dose value. For example, on a 6 MV beam with nominal PDD(10) = 66.0%, a 1% relative action limit corresponds to ±0.66 percentage points (65.34%–66.66%), not ±1.0 percentage point (65.0%–67.0%). Confusing relative percent with absolute percentage points nearly doubles the intended energy-drift window.</p>
  </div>

  <div class="qa-faq-item">
    <h3>How do Elekta Versa HD and Varian Halcyon differ under AAPM LINAC QA frameworks?</h3>
    <p>Elekta Versa HD is a multi-energy C-arm LINAC with an Agility 160-leaf MLC (X-axis, no backup X-diaphragms), sculpted Y-diaphragms, optional 60° motorized universal wedge, XVI kV-CBCT, and optional 6DOF HexaPOD couch—making nearly all MPPG 8.b C-arm tests directly applicable. Varian Halcyon is a closed-bore 6X-FFF O-ring LINAC with dual-layer MLC (SX1/SX2), no secondary jaws, no optical light field or ODI, no wedges, and a 3DOF couch, so clinical QA adapts MPPG 8.b via Appendix II clinical applicability alongside independent verification of daily MPC, the ~58 cm virtual-to-treatment isocenter shift, and daily CBCT geometry.</p>
  </div>
</div>

---

<h2 id="primary-sources">6. Primary Standards, Open-Source QA Tools &amp; Companion 3D Laboratories</h2>

### Verified Primary AAPM &amp; Peer-Reviewed References

<div class="qa-simple-wrap">
  <table class="qa-simple-table">
    <thead>
      <tr>
        <th>Standard / Study</th>
        <th>Citation</th>
        <th>Verified DOI</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>AAPM TG-142 (2009)</strong></td>
        <td>Klein EE, Hanley J, Bayouth J, et al. Task Group 142 report: Quality assurance of medical accelerators. <em>Med Phys.</em> 2009;36(9):4197–4212. (© AAPM)</td>
        <td><a href="https://doi.org/10.1118/1.3190392" target="_blank" rel="noopener"><code>10.1118/1.3190392</code></a></td>
      </tr>
      <tr>
        <td><strong>AAPM TG-198 (2021)</strong></td>
        <td>Hanley J, Dresser S, Simon W, et al. AAPM Task Group 198 Report: An implementation guide for TG-142 QA of medical accelerators. <em>Med Phys.</em> 2021;48(10):e830–e885. (© AAPM)</td>
        <td><a href="https://doi.org/10.1002/mp.14992" target="_blank" rel="noopener"><code>10.1002/mp.14992</code></a></td>
      </tr>
      <tr>
        <td><strong>AAPM MPPG 8.b (2023)</strong></td>
        <td>Krauss RF, Balik S, Cirino ET, et al. AAPM Medical Physics Practice Guideline 8.b: Linear accelerator performance tests. <em>JACMP.</em> 2023;24(11):e14160. (Open Access, CC BY 4.0)</td>
        <td><a href="https://doi.org/10.1002/acm2.14160" target="_blank" rel="noopener"><code>10.1002/acm2.14160</code></a></td>
      </tr>
      <tr>
        <td><strong>Halcyon Beam Matching</strong></td>
        <td>Duong TT, Hoang DT, Nguyen XH, et al. Examining beam matching in the commissioning of a Halcyon accelerator. <em>Nucl Sci Eng.</em> 2025;199(2):314–324.</td>
        <td><a href="https://doi.org/10.1080/00295639.2024.2366733" target="_blank" rel="noopener"><code>10.1080/00295639.2024.2366733</code></a></td>
      </tr>
      <tr>
        <td><strong>Halcyon MLC Logfiles</strong></td>
        <td>Nguyen KS, et al. (incl. Duong TT). Delivery logfile telemetry verification on Halcyon dual-layer MLC. <em>Radiat Phys Chem.</em> 2025;236:112741.</td>
        <td><a href="https://doi.org/10.1016/j.radphyschem.2025.112741" target="_blank" rel="noopener"><code>10.1016/j.radphyschem.2025.112741</code></a></td>
      </tr>
      <tr>
        <td><strong>Daily MV-CBCT NTCP/EAR</strong></td>
        <td>Duong TT, Luong TP, Tran TK, et al. From standard to stratified: Modeling NTCP and EAR to personalize daily MV-CBCT in radiotherapy. <em>JACMP.</em> 2025;26(12):e70414.</td>
        <td><a href="https://doi.org/10.1002/acm2.70414" target="_blank" rel="noopener"><code>10.1002/acm2.70414</code></a></td>
      </tr>
      <tr>
        <td><strong>Halcyon Systematic Review</strong></td>
        <td>Duong TT, Tran D, Bradley DA, Chow JCL. Clinical applications of the Halcyon O-ring linear accelerator in radiation therapy. <em>Physica Medica.</em> 2026;150:107206.</td>
        <td><a href="https://doi.org/10.1016/j.ejmp.2026.107206" target="_blank" rel="noopener"><code>10.1016/j.ejmp.2026.107206</code></a></td>
      </tr>
    </tbody>
  </table>
</div>

### Complete AAPM Clinical Physics Quartet, Bilingual Guide &amp; Open-Source Ecosystem

- **OAR Dose Constraints (TG-101 / HyTEC / QUANTEC):** [Interactive OAR Dose Constraints Lookup (SBRT 1/3/5 fx &amp; Conventional)](/research/sbrt-conventional-oar-dose-constraints/)
- **Reference Dosimetry (TG-51 / IAEA TRS-398):** [AAPM TG-51 vs. IAEA TRS-398 Dosimetry Calculator](/research/aapm-tg51-iaea-trs398-dosimetry-workbench/) · [Farmer Ionization Chamber Guide](/research/aapm-tg51-iaea-trs398-farmer-chamber-dosimetry/) · [Interactive 3D Farmer Chamber Lab](/ion-chamber/)
- **Brachytherapy Beyond TG-43 (TG-186):** [Beyond TG-43: `egs_brachy` HDR Brachytherapy](/research/beyond-tg43-egs-brachy-hdr/) · [Brachytherapy &amp; RPT Decay &amp; *S*<sub>K</sub> Calculator](/research/brachytherapy-radiotheranostics-decay-calculator/) · [3D HDR Brachytherapy Studio](/3d-brachy/)
- **Monte Carlo &amp; 1D Gamma QA (TG-218):** [Monte Carlo Simulation (`EGSnrc`, `PHITS`, `TOPAS`)](/research/monte-carlo-simulation-medical-physics-egsnrc-phits-topas/) · [Phantom &amp; Gamma Index Viewer](/phantom-viewer/) · `pip install gamma1d-rt` ([PyPI](https://pypi.org/project/gamma1d-rt/))
- **Adaptive Radiotherapy &amp; MV-CBCT Risk Modeling:** [AI &amp; Quantitative Physics for Adaptive Radiotherapy](/research/ai-adaptive-radiotherapy-physics/) · [3D VMAT Halcyon vs. Versa HD Studio](/3d-vmat/) · `pip install cbct-imaging-analysis` ([PyPI](https://pypi.org/project/cbct-imaging-analysis/))
- **Radiobiology (BED / EQD2 / Gap Compensation):** [BED, EQD2, EBRT-HDR Boost &amp; Gap Compensation Calculator](/research/bed-eqd2-gap-compensation-radiobiology-calculator/) · [Visual BED-EQD2 Lab](/bed-eqd2/) · `pip install radiobio-plan-eval` ([PyPI](https://pypi.org/project/radiobio-plan-eval/))
- **Vietnamese Companion Guide (Tiếng Việt):** [Tổng quan Commissioning &amp; QA LINAC/Halcyon chuẩn AAPM (`/tu-van/commissioning-qa-linac-halcyon-aapm/`)](/tu-van/commissioning-qa-linac-halcyon-aapm/)

<div class="qa-cite-box">
  <div class="qa-cite-header">
    <strong>Cite This Reference Hub (APA &amp; BibTeX)</strong>
    <div class="qa-cite-btns">
      <button type="button" class="qa-chip" id="qa-copy-apa">Copy APA</button>
      <button type="button" class="qa-chip" id="qa-copy-bib">Copy BibTeX</button>
    </div>
  </div>
  <p class="qa-cite-apa" id="qa-apa-txt">Duong, T.-T. (2026). <em>AAPM MPPG 8.b vs. TG-142 &amp; TG-198: Interactive LINAC QA Lookup</em> [Interactive web reference]. ThanhTaiDuong.com. https://thanhtaiduong.com/research/aapm-tg142-tg198-mppg8b-linac-qa-tolerances/</p>
  <pre class="qa-cite-bib" id="qa-bib-txt">@misc{duong2026linacqaexplorer,
  author = {Duong, Thanh-Tai},
  title  = {AAPM MPPG 8.b vs. TG-142 and TG-198: Interactive LINAC QA Lookup},
  year   = {2026},
  url    = {https://thanhtaiduong.com/research/aapm-tg142-tg198-mppg8b-linac-qa-tolerances/},
  note   = {Educational medical physics reference hub}
}</pre>
</div>

<div class="qa-governance-footer">
  <strong>Independence, Trademark &amp; Data-Privacy Governance Statement:</strong> This page is an independent personal academic and educational publication by Thanh-Tai Duong, Ph.D. It does <strong>not</strong> represent, and is not endorsed by, AAPM, <em>Medical Physics</em>, <em>JACMP</em>, Wiley, Jaeger Corporation, Spencer Hospital (Abben Cancer Center), June E. Nylen Cancer Center, University Medical ShingMark Hospital, Nguyen Tat Thanh University, Western University, Elekta AB, or Varian Medical Systems / Siemens Healthineers. <em>Elekta</em>, <em>Versa HD</em>, <em>Agility</em>, <em>XVI</em>, <em>HexaPOD</em>, <em>Monaco</em>, and <em>MOSAIQ</em> are trademarks of Elekta AB; <em>Varian</em>, <em>Halcyon</em>, <em>Ethos</em>, <em>Eclipse</em>, and <em>MPC</em> are trademarks of Varian Medical Systems / Siemens Healthineers. <strong>Zero-PHI &amp; Zero-Vendor-Manual Attestation:</strong> Zero patient health information (PHI), zero confidential hospital QA records, and zero proprietary vendor service-manual specifications or internal interlock tables are included on this page.
</div>

<style>
.qa-breadcrumb{font-size:0.82rem;color:var(--acad-muted,#475569);margin-bottom:0.65rem;}
.qa-breadcrumb a{color:var(--acad-navy,#1b365d);text-decoration:none;}
.qa-breadcrumb a:hover{text-decoration:underline;}
.qa-disclaimer-top,.qa-disclaimer-inline{border-left:4px solid #b45309;background:var(--acad-surface-subtle,#fffbeb);border-top:1px solid var(--acad-border,#fde68a);border-right:1px solid var(--acad-border,#fde68a);border-bottom:1px solid var(--acad-border,#fde68a);padding:0.85rem 1rem;border-radius:6px;margin:0.85rem 0 1.2rem;font-size:0.88rem;line-height:1.55;color:var(--acad-text,#1e293b);}
.qa-lead{font-size:0.93rem;color:var(--acad-muted,#475569);margin-bottom:0.85rem;}
.qa-toolbar{border:1px solid var(--acad-border,#cbd5e1);border-radius:10px;padding:0.9rem;background:var(--acad-surface-subtle,#f8fafc);margin:0.85rem 0 1rem;}
.qa-toolbar-row{display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;margin-bottom:0.65rem;}
.qa-search-wrap{flex:1 1 240px;min-width:0;}
#qa-search{width:100%;box-sizing:border-box;min-height:42px;padding:0.45rem 0.7rem;border:1px solid var(--acad-border-strong,#94a3b8);border-radius:7px;font-size:0.9rem;background:var(--acad-surface,#ffffff);color:var(--acad-text,#0f172a);}
.qa-chip,.qa-pill{min-height:36px;padding:0.32rem 0.72rem;border:1px solid var(--acad-border-strong,#94a3b8);border-radius:999px;background:var(--acad-surface,#ffffff);color:var(--acad-text,#1e293b);font-size:0.81rem;font-weight:600;cursor:pointer;line-height:1.25;}
.qa-chip:hover,.qa-pill:hover{border-color:#0f766e;color:#0f766e;}
.qa-pill-active,.qa-chip[aria-pressed="true"]{background:#0f766e !important;border-color:#0f766e !important;color:#ffffff !important;}
.qa-pill-group{display:flex;flex-wrap:wrap;gap:0.38rem;}
.qa-toolbar-controls{justify-content:space-between;gap:0.65rem;}
.qa-selects{display:flex;flex-wrap:wrap;gap:0.55rem;flex:1 1 320px;}
.qa-select-label{display:flex;flex-direction:column;gap:0.2rem;flex:1 1 135px;min-width:0;font-size:0.75rem;font-weight:600;color:var(--acad-muted,#475569);}
.qa-select-label select{min-height:36px;padding:0.28rem 0.5rem;border:1px solid var(--acad-border-strong,#94a3b8);border-radius:6px;font-size:0.83rem;background:var(--acad-surface,#ffffff);color:var(--acad-text,#0f172a);width:100%;box-sizing:border-box;}
.qa-status-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.4rem;font-size:0.83rem;color:var(--acad-muted,#475569);padding-top:0.2rem;}
.qa-link-btn{background:none;border:none;color:#0f766e;font-weight:600;cursor:pointer;text-decoration:underline;padding:0;font-size:0.83rem;}
.qa-table-wrap,.qa-simple-wrap{width:100%;max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch;margin:0.75rem 0 1.15rem;}
.qa-table,.qa-simple-table{width:100%;border-collapse:collapse;font-size:0.85rem;background:var(--acad-surface,#ffffff);color:var(--acad-text,#0f172a);border:1px solid var(--acad-border,#cbd5e1);}
.qa-table th,.qa-simple-table th{background:#1b365d;color:#ffffff;text-align:left;padding:0.58rem 0.65rem;font-weight:600;vertical-align:bottom;}
.qa-table td,.qa-simple-table td{padding:0.58rem 0.65rem;border-top:1px solid var(--acad-border,#e2e8f0);vertical-align:top;overflow-wrap:anywhere;}
.qa-table tbody tr:nth-child(even),.qa-simple-table tbody tr:nth-child(even){background:var(--acad-surface-subtle,#f8fafc);}
.qa-col-test{width:25%;}.qa-col-tg142{width:24%;}.qa-col-8b{width:22%;}.qa-col-note{width:29%;}
.qa-test-title{font-weight:700;margin-bottom:0.35rem;line-height:1.35;color:var(--acad-heading,#0f172a);}
.qa-badges{display:flex;flex-wrap:wrap;gap:0.28rem;align-items:center;}
.qa-code{font-size:0.74rem;padding:0.12rem 0.38rem;border-radius:4px;background:var(--acad-surface-subtle,#e2e8f0);color:var(--acad-heading,#0f172a);font-weight:700;border:1px solid var(--acad-border,#cbd5e1);}
.qa-badge{display:inline-block;font-size:0.72rem;font-weight:600;padding:0.12rem 0.44rem;border-radius:999px;line-height:1.35;}
.qa-freq-daily{background:#dbeafe;color:#1e3a8a;}
.qa-freq-weekly{background:#fef3c7;color:#92400e;}
.qa-freq-monthly{background:#e0e7ff;color:#3730a3;}
.qa-freq-annual{background:#dcfce7;color:#166534;}
.qa-sub{background:var(--acad-surface,#f1f5f9);color:var(--acad-muted,#334155);border:1px solid var(--acad-border,#cbd5e1);}
.qa-delta-tightened,.qa-delta-new{background:#ccfbf1;color:#115e59;}
.qa-delta-changed{background:#ede9fe;color:#5b21b6;}
.qa-delta-scope{background:#ffedd5;color:#9a3412;}
.qa-delta-aligned{background:var(--acad-surface,#f1f5f9);color:var(--acad-muted,#475569);}
.qa-na-halcyon{background:#fee2e2;color:#991b1b;}
.qa-tier{font-size:0.82rem;margin-bottom:0.22rem;line-height:1.35;}
.qa-tier-lbl{font-weight:600;color:var(--acad-muted,#475569);}
.qa-tier-dim{opacity:0.42;}
.qa-tier-hi{background:rgba(15,118,110,0.12);border-radius:4px;padding:0.1rem 0.3rem;font-weight:600;}
.qa-halcyon-sub{font-size:0.78rem;color:var(--acad-muted,#475569);margin-top:0.32rem;}
.qa-empty{padding:1rem;border:1px dashed var(--acad-border,#94a3b8);border-radius:8px;text-align:center;color:var(--acad-muted,#475569);}
.qa-license-box,.qa-governance-footer{font-size:0.82rem;line-height:1.55;color:var(--acad-muted,#475569);background:var(--acad-surface-subtle,#f8fafc);border:1px solid var(--acad-border,#cbd5e1);border-radius:8px;padding:0.85rem 1rem;margin:1rem 0 1.4rem;overflow-wrap:anywhere;}
.qa-platform-controls{display:flex;flex-wrap:wrap;gap:0.45rem;margin:0.8rem 0 0.85rem;}
.qa-platform-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1rem;margin-bottom:1.25rem;}
.qa-platform-card{border:1px solid var(--acad-border,#cbd5e1);border-radius:10px;padding:1rem 1.1rem;background:var(--acad-surface-subtle,#f8fafc);overflow-wrap:anywhere;}
.qa-platform-card h3{margin-top:0;font-size:1.02rem;color:var(--acad-heading,#1b365d);}
.qa-platform-card ul{margin:0.4rem 0 0;padding-left:1.15rem;font-size:0.88rem;line-height:1.55;}
.qa-platform-card li{margin-bottom:0.45rem;}
.qa-case{border:1px solid var(--acad-border,#cbd5e1);border-radius:8px;padding:0.7rem 0.95rem;margin-bottom:0.65rem;background:var(--acad-surface-subtle,#f8fafc);}
.qa-case summary{cursor:pointer;font-size:0.93rem;line-height:1.45;color:var(--acad-heading,#0f172a);}
.qa-case-body{margin-top:0.6rem;font-size:0.88rem;line-height:1.6;color:var(--acad-text,#1e293b);overflow-wrap:anywhere;}
.qa-faq-item{border-bottom:1px solid var(--acad-border,#e2e8f0);padding:0.65rem 0;}
.qa-faq-item h3{font-size:0.98rem;margin:0 0 0.35rem;color:var(--acad-heading,#1b365d);}
.qa-faq-item p{margin:0;font-size:0.89rem;line-height:1.6;}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}

/* Mobile Pure-CSS Table-to-Card Transformation (0px horizontal overflow on 390x844) */
@media (max-width: 720px){
  .qa-table{border:none;background:transparent;}
  .qa-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);}
  .qa-table tbody{display:block;}
  .qa-table tr{display:block;border:1px solid var(--acad-border,#cbd5e1);border-radius:9px;margin-bottom:0.8rem;background:var(--acad-surface,#ffffff) !important;padding:0.65rem 0.75rem;}
  .qa-table td{display:block;border:none;padding:0.32rem 0;width:100% !important;box-sizing:border-box;}
  .qa-table td::before{content:attr(data-label);display:block;font-size:0.71rem;font-weight:700;text-transform:uppercase;letter-spacing:0.03em;color:var(--acad-muted,#64748b);margin-bottom:0.15rem;}
  .qa-table td.qa-cell-test::before{display:none;}
  .qa-platform-grid{grid-template-columns:1fr;}
}
.qa-cite-box{border:1px solid var(--acad-border,#cbd5e1);border-radius:8px;padding:0.85rem 1rem;background:var(--acad-surface-subtle,#f8fafc);margin:0.85rem 0 1.15rem;color:var(--acad-text,#0f172a);}
.qa-cite-header{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.45rem;}
.qa-cite-btns{display:flex;gap:0.4rem;}
.qa-cite-apa{font-size:0.84rem;line-height:1.5;margin:0 0 0.55rem;overflow-wrap:anywhere;}
.qa-cite-bib{font-size:0.76rem;line-height:1.45;padding:0.6rem 0.75rem;border-radius:6px;background:var(--acad-surface,#ffffff);border:1px solid var(--acad-border,#cbd5e1);color:var(--acad-text,#0f172a);overflow-x:auto;max-width:100%;box-sizing:border-box;margin:0;}
html[data-theme="dark"] .qa-chip:hover,html[data-theme="dark"] .qa-pill:hover{border-color:#5eead4;color:#5eead4;}
html[data-theme="dark"] .qa-link-btn{color:#5eead4;}
@media print{
  .masthead,.sidebar,.page__footer,.qa-toolbar,.qa-platform-controls,.lab-jump-nav,#qa-expand-cases,.qa-cite-btns{display:none !important;}
  .page__content{width:100% !important;margin:0 !important;padding:0 !important;}
  .qa-cite-bib{white-space:pre-wrap;overflow-wrap:anywhere;overflow:visible;}
}
</style>

<script>
(function(){
  const table = document.getElementById("qa-matrix-table");
  if(!table) return;
  const rows = Array.from(table.querySelectorAll("tbody tr"));
  const searchIn = document.getElementById("qa-search");
  const deltaBtn = document.getElementById("qa-delta-toggle");
  const subSel = document.getElementById("qa-sub");
  const modSel = document.getElementById("qa-modality");
  const platSel = document.getElementById("qa-platform");
  const countEl = document.getElementById("qa-count");
  const emptyEl = document.getElementById("qa-empty-msg");
  const resetBtn = document.getElementById("qa-reset");
  const copyBtn = document.getElementById("qa-copy-link");
  const printBtn = document.getElementById("qa-print-btn");
  const freqBtns = Array.from(document.querySelectorAll(".qa-pill[data-freq]"));

  let state = { freq:"all", sub:"all", mod:"all", plat:"all", deltaOnly:false, q:"" };

  function loadFromURL(){
    const p = new URLSearchParams(window.location.search);
    if(p.get("freq")) state.freq = p.get("freq");
    if(p.get("sub")) state.sub = p.get("sub");
    if(p.get("mod")) state.mod = p.get("mod");
    if(p.get("plat")) state.plat = p.get("plat");
    if(p.get("delta") === "changed") state.deltaOnly = true;
    if(p.get("q")) state.q = p.get("q");
    syncControls();
  }

  function syncControls(){
    freqBtns.forEach(b => b.classList.toggle("qa-pill-active", b.dataset.freq === state.freq));
    subSel.value = state.sub;
    modSel.value = state.mod;
    platSel.value = state.plat;
    searchIn.value = state.q;
    deltaBtn.setAttribute("aria-pressed", state.deltaOnly ? "true" : "false");
  }

  function syncURL(){
    const p = new URLSearchParams();
    if(state.freq !== "all") p.set("freq", state.freq);
    if(state.sub !== "all") p.set("sub", state.sub);
    if(state.mod !== "all") p.set("mod", state.mod);
    if(state.plat !== "all") p.set("plat", state.plat);
    if(state.deltaOnly) p.set("delta", "changed");
    if(state.q.trim()) p.set("q", state.q.trim());
    const qs = p.toString();
    const next = window.location.pathname + (qs ? "?" + qs : "") + window.location.hash;
    window.history.replaceState(null, "", next);
  }

  function apply(){
    const toks = state.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let visible = 0;
    rows.forEach(tr => {
      let show = true;
      if(state.freq !== "all" && tr.dataset.freq !== state.freq) show = false;
      if(state.sub !== "all" && tr.dataset.sub !== state.sub) show = false;
      if(state.deltaOnly && tr.dataset.delta === "aligned") show = false;
      if(state.plat === "halcyon" && tr.dataset.halcyon === "na") show = false;
      if(show && toks.length){
        const hay = tr.innerText.toLowerCase();
        for(const t of toks){ if(!hay.includes(t)){ show = false; break; } }
      }
      tr.hidden = !show;
      if(show) visible++;

      tr.querySelectorAll(".qa-tier").forEach(el => {
        const tier = el.dataset.tier;
        el.classList.toggle("qa-tier-hi", state.mod !== "all" && tier === state.mod);
        el.classList.toggle("qa-tier-dim", state.mod !== "all" && tier !== state.mod);
      });
    });

    const isFiltered = state.freq !== "all" || state.sub !== "all" || state.mod !== "all" || state.plat !== "all" || state.deltaOnly || state.q.trim() !== "";
    countEl.textContent = `Showing ${visible} of ${rows.length} core routine LINAC QA tests`;
    emptyEl.hidden = visible > 0;
    resetBtn.hidden = !isFiltered;
    syncURL();
  }

  freqBtns.forEach(b => b.addEventListener("click", () => { state.freq = b.dataset.freq; syncControls(); apply(); }));
  subSel.addEventListener("change", () => { state.sub = subSel.value; apply(); });
  modSel.addEventListener("change", () => { state.mod = modSel.value; apply(); });
  platSel.addEventListener("change", () => { state.plat = platSel.value; apply(); });
  searchIn.addEventListener("input", () => { state.q = searchIn.value; apply(); });
  deltaBtn.addEventListener("click", () => { state.deltaOnly = !state.deltaOnly; syncControls(); apply(); });
  resetBtn.addEventListener("click", () => { state = { freq:"all", sub:"all", mod:"all", plat:"all", deltaOnly:false, q:"" }; syncControls(); apply(); });

  copyBtn.addEventListener("click", () => {
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(window.location.href).then(() => {
        copyBtn.textContent = "Copied!";
        setTimeout(() => { copyBtn.textContent = "Copy Filter Link"; }, 1800);
      });
    }
  });
  printBtn.addEventListener("click", () => window.print());

  /* Platform view switcher (progressive enhancement; default "both" keeps both panels visible) */
  const platBtns = Array.from(document.querySelectorAll(".qa-pill[data-platview]"));
  const pVersa = document.getElementById("plat-versa");
  const pHalcyon = document.getElementById("plat-halcyon");
  platBtns.forEach(b => b.addEventListener("click", () => {
    const v = b.dataset.platview;
    platBtns.forEach(x => x.classList.toggle("qa-pill-active", x === b));
    pVersa.hidden = (v === "halcyon");
    pHalcyon.hidden = (v === "versa");
  }));

  /* Expand/collapse all 6 case scenarios */
  const expBtn = document.getElementById("qa-expand-cases");
  const cases = Array.from(document.querySelectorAll("details.qa-case"));
  let expanded = false;
  expBtn.addEventListener("click", () => {
    expanded = !expanded;
    cases.forEach(c => { c.open = expanded; });
    expBtn.textContent = expanded ? "Collapse All Scenarios" : "Expand All 6 Scenarios";
  });

  /* Keyboard shortcuts: "/" focuses search, "Escape" clears search */
  document.addEventListener("keydown", e => {
    if(e.key === "/" && document.activeElement !== searchIn && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){
      e.preventDefault(); searchIn.focus();
    } else if(e.key === "Escape" && document.activeElement === searchIn){
      state.q = ""; syncControls(); apply(); searchIn.blur();
    }
  });

  function wireCiteBtn(btnId, srcId, label){
    const b = document.getElementById(btnId);
    if(!b) return;
    b.addEventListener("click", () => {
      const txt = document.getElementById(srcId).innerText;
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(txt).then(() => { b.textContent = "Copied!"; setTimeout(() => { b.textContent = label; }, 1800); });
      }
    });
  }
  wireCiteBtn("qa-copy-apa", "qa-apa-txt", "Copy APA");
  wireCiteBtn("qa-copy-bib", "qa-bib-txt", "Copy BibTeX");

  loadFromURL();
  apply();
})();
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": "https://thanhtaiduong.com/research/aapm-tg142-tg198-mppg8b-linac-qa-tolerances/#article",
      "headline": "AAPM TG-142 vs. MPPG 8.b & TG-198: LINAC QA Tolerances Calculator",
      "description": "Free AAPM TG-142, TG-198 & MPPG 8.b LINAC QA tolerances calculator & interactive lookup (Daily, Weekly, Monthly, Annual) for Elekta Versa HD & Varian Halcyon/Ethos.",
      "proficiencyLevel": "Expert",
      "inLanguage": "en-US",
      "datePublished": "2026-12-18T00:00:00Z",
      "dateModified": "2026-12-26T00:00:00Z",
      "image": "https://thanhtaiduong.com/images/labs/exploded-medical-linac-head-anatomy.jpg",
      "mainEntityOfPage": "https://thanhtaiduong.com/research/aapm-tg142-tg198-mppg8b-linac-qa-tolerances/",
      "author": { "@id": "https://thanhtaiduong.com/#person" },
      "publisher": { "@id": "https://thanhtaiduong.com/#person" },
      "isPartOf": { "@id": "https://thanhtaiduong.com/#website" },
      "keywords": [
        "LINAC QA tolerances calculator",
        "Varian Halcyon/Ethos QA",
        "AAPM TG-142 tolerances",
        "AAPM MPPG 8.b action limits",
        "AAPM TG-198 implementation",
        "LINAC quality assurance",
        "Elekta Versa HD Agility MLC QA",
        "Varian Halcyon O-ring QA",
        "Tolerance limit vs action limit"
      ],
      "about": [
        "Linear Accelerator Quality Assurance",
        "Medical Physics",
        "Radiation Oncology",
        "AAPM TG-142",
        "AAPM MPPG 8.b"
      ],
      "citation": [
        "https://doi.org/10.1118/1.3190392",
        "https://doi.org/10.1002/mp.14992",
        "https://doi.org/10.1002/acm2.14160",
        "https://doi.org/10.1080/00295639.2024.2366733",
        "https://doi.org/10.1016/j.radphyschem.2025.112741",
        "https://doi.org/10.1002/acm2.70414",
        "https://doi.org/10.1016/j.ejmp.2026.107206"
      ]
    },
    {
      "@type": "WebApplication",
      "@id": "https://thanhtaiduong.com/research/aapm-tg142-tg198-mppg8b-linac-qa-tolerances/#app",
      "name": "AAPM TG-142 vs. MPPG 8.b & TG-198 LINAC QA Tolerances Calculator",
      "url": "https://thanhtaiduong.com/research/aapm-tg142-tg198-mppg8b-linac-qa-tolerances/#qa-explorer",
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
      "@type": "SoftwareSourceCode",
      "name": "gamma1d-rt",
      "codeRepository": "https://github.com/thanhtaiphys/An-open-Source-Software-for-Calculating-1D-Gamma-Index-in-Radiation-Therapy",
      "url": "https://pypi.org/project/gamma1d-rt/",
      "programmingLanguage": "Python",
      "license": "https://opensource.org/licenses/MIT",
      "author": { "@id": "https://thanhtaiduong.com/#person" }
    },
    {
      "@type": "SoftwareSourceCode",
      "name": "cbct-imaging-analysis",
      "codeRepository": "https://github.com/thanhtaiphys/CBCT_Imaging_Analysis",
      "url": "https://pypi.org/project/cbct-imaging-analysis/",
      "programmingLanguage": "Python",
      "license": "https://opensource.org/licenses/MIT",
      "author": { "@id": "https://thanhtaiduong.com/#person" }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://thanhtaiduong.com/" },
        { "@type": "ListItem", "position": 2, "name": "Research", "item": "https://thanhtaiduong.com/research/" },
        { "@type": "ListItem", "position": 3, "name": "AAPM TG-142, TG-198 & MPPG 8.b LINAC QA", "item": "https://thanhtaiduong.com/research/aapm-tg142-tg198-mppg8b-linac-qa-tolerances/" }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the main difference between AAPM TG-142 (2009) and MPPG 8.b (2023)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "TG-142 established tiered pass/fail tolerances across Non-IMRT, IMRT/VMAT, and SRS/SBRT machines (including on-board imaging). MPPG 8.b updates standard C-arm LINAC QA into a risk-informed practice standard that separates soft Tolerance Limits from hard Action Limits, tightens weekly MLC accuracy to 0.5 mm (quantitative) and monthly gantry/collimator indicators to 0.5 degrees, adds daily 6DOF robotic couch checks (1 mm / 0.5 degrees), moves light-to-radiation field coincidence to annual, and benchmarks annual profiles, small-field output factors, and wedges directly against the clinical TPS beam model."
          }
        },
        {
          "@type": "Question",
          "name": "Does AAPM MPPG 8.b cover on-board CBCT/IGRT or SRS/SBRT QA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. MPPG 8.b formally limits its scope to standard C-arm linear accelerator dosimetry, mechanical, and safety tests. It explicitly excludes on-board imaging equipment (deferring kV/MV/CBCT checks to TG-142 Table VI, MPPG 2.b, and TG-179), surface-guided radiotherapy (TG-302), and dedicated stereotactic SRS/SBRT tolerances (deferring to MPPG 9, where SRS end-to-end/Winston-Lutz accuracy is <= 1 mm radial/3D vector and SBRT is <= 1.5 mm)."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between a Tolerance Limit and an Action Limit in MPPG 8.b?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Per MPPG 8.b and TG-218, a Tolerance Limit defines the normal statistical operating range of a well-performing LINAC (typically established locally by the QMP via control charts to catch early drift before clinical impact), whereas an Action Limit (published in MPPG 8.b Tables 3-8) is the hard boundary beyond which patient care could be negatively impacted and immediate corrective intervention is required."
          }
        },
        {
          "@type": "Question",
          "name": "Why does MPPG 8.b specify 1% relative change for photon beam energy (D4) rather than 1 percentage point?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A 1% relative change scales proportionally with the nominal depth-dose value. For example, on a 6 MV beam with nominal PDD(10) = 66.0%, a 1% relative action limit corresponds to +/-0.66 percentage points (65.34%-66.66%), not +/-1.0 percentage point (65.0%-67.0%). Confusing relative percent with absolute percentage points nearly doubles the intended energy-drift window."
          }
        },
        {
          "@type": "Question",
          "name": "How do Elekta Versa HD and Varian Halcyon differ under AAPM LINAC QA frameworks?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Elekta Versa HD is a multi-energy C-arm LINAC with an Agility 160-leaf MLC (X-axis, no backup X-diaphragms), sculpted Y-diaphragms, optional 60-degree motorized universal wedge, XVI kV-CBCT, and optional 6DOF HexaPOD couch, making nearly all MPPG 8.b C-arm tests directly applicable. Varian Halcyon is a closed-bore 6X-FFF O-ring LINAC with dual-layer MLC (SX1/SX2), no secondary jaws, no optical light field or ODI, no wedges, and a 3DOF couch, so clinical QA adapts MPPG 8.b via Appendix II clinical applicability alongside independent verification of daily MPC, the ~58 cm virtual-to-treatment isocenter shift, and daily CBCT geometry."
          }
        }
      ]
    }
  ]
}
</script>
