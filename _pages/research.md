---
layout: single
title: "Research"
permalink: /research/
author_profile: true
description: "Research program of Thanh-Tai Duong, Ph.D., in radiation therapy physics, Monte Carlo dosimetry, quantitative imaging, and personalized radiotheranostics."
---

My research connects **clinical medical physics** with physics-based computational modeling and translational cancer science. I focus on methods that move from a clinical observation, commissioning test, or imaging study into a rigorously validated workflow with transparent uncertainty characterization.

<figure class="research-figure">
  <img src="/images/research-clinical-cycle.png" width="2010" height="525" loading="lazy" decoding="async" alt="Clinical-to-research translational workflow cycle: clinical observation, testable research question, method development, validation and uncertainty, evidence and limitations, and reviewed clinical translation.">
  <figcaption><strong>Figure 1. Clinical–research translation cycle.</strong> Research questions originate from clinical radiotherapy and imaging workflows, progress through quantitative method development and uncertainty validation, and return to practice only after peer-reviewed evidence assessment.</figcaption>
</figure>

## Core Research Directions

### 1. Personalized Radiotheranostics
Developing patient-specific voxel-wise dosimetry for targeted radioligand therapy (including ¹⁷⁷Lu-PSMA), combining pretreatment diagnostic dynamic PET/CT, graphical time-integrated activity estimation, and Monte Carlo dose calculation (`egs_mird`), alongside radiobiological modeling of combined-modality regimens with external-beam radiotherapy and brachytherapy. In the **2023 AAPM TACTIC Challenge** (120+ international groups from 30+ countries), this dosimetry methodology ranked **#2 in Phase 1** and **Top 15 overall**. These studies evaluate modeled dose and radiobiological hypotheses rather than claiming established clinical benefit.

<figure class="research-figure">
  <img src="/images/research-rpt-dosimetry.png" width="2010" height="525" loading="lazy" decoding="async" alt="Radiopharmaceutical therapy dosimetry validation workflow: pretreatment and post-treatment imaging feeding quantification, kinetics, registration, and Monte Carlo dosimetry, followed by prediction error, uncertainty, and independent checks.">
  <figcaption><strong>Figure 2. Patient-specific radiopharmaceutical therapy (RPT) dosimetry validation framework.</strong> Pretreatment and post-treatment quantitative imaging inform kinetic modeling, image registration, and Monte Carlo voxel dosimetry, verified against independent checks and uncertainty bounds.</figcaption>
</figure>

### 2. Advanced Radiotherapy Physics, Monte Carlo &amp; Brachytherapy
Evaluating Varian Halcyon O-ring workflows, Elekta Monaco/Agility beam modeling, IMRT/VMAT/SBRT plan quality, [TG-142 / TG-198 / MPPG 8.b routine LINAC QA](/research/aapm-tg142-tg198-mppg8b-linac-qa-tolerances/), TG-119/TG-218 IMRT/VMAT verification, and model-based dose-calculation algorithms (beyond TG-43) in HDR and LDR brachytherapy using `egs_brachy` Monte Carlo validation. In **ScholarGPS® 2024** prior-5-year global analytics, this body of work ranked in the **Top 1.31% worldwide in Monte Carlo method productivity** (#148 of 14,983 scholars; Top 7.95% overall) and **Top 9.81% in Radiation Therapy productivity** (99,398 scholars).

### 3. Quantitative Imaging, Adaptive Foundations &amp; AI
Investigating CT-number-to-relative-electron-density calibration, stratified daily MV-CBCT normal-tissue risk modeling, radiomics, and leakage-aware benchmarking of deep-learning and hybrid quantum–classical models for medical image classification.

### 4. Open, Reproducible Tools &amp; GitHub Repositories
Developing transparent software and analysis pipelines to support reproducible validation across clinical and academic teams ([browse all repositories on GitHub](https://github.com/thanhtaiphys)):
- **[`rt-workforce-planner`](https://github.com/thanhtaiphys/rt-workforce-planner)** — Interactive Global Radiotherapy Equipment &amp; Medical Physics Workforce Planner (2025–2045) &amp; IPEM 2017 Hospital Staffing Calculator.
- **[`CBCT_Imaging_Analysis`](https://github.com/thanhtaiphys/CBCT_Imaging_Analysis)** — Python toolkit for calculating Normal Tissue Complication Probability (NTCP) from daily CBCT imaging dose in radiotherapy.
- **[`TCP_Parameter_Study`](https://github.com/thanhtaiphys/TCP_Parameter_Study)** — Supplementary data and code for 4D TCP parameter-space analysis in rectal cancer radiotherapy.
- **[`DBSCAN_StepByStep_Analyzer`](https://github.com/thanhtaiphys/DBSCAN_StepByStep_Analyzer)** — Phase-space file analyzer for `TOPAS-nBio` microdosimetry simulations.
- **[`1D Gamma Index Software`](https://github.com/thanhtaiphys/An-open-Source-Software-for-Calculating-1D-Gamma-Index-in-Radiation-Therapy)** — Published open-source radiotherapy dose verification tool ([*J. King Saud Univ. – Science*, 2023](https://doi.org/10.1016/j.jksus.2023.102937)).
- **[`3ddoseReading`](https://github.com/thanhtaiphys/3ddoseReading)** (`EGSnrc` `.3ddose` parser &amp; CODATA 2022 energy calculator) &amp; **[`Biological-model-for-breast-cancer`](https://github.com/thanhtaiphys/Biological-model-for-breast-cancer)** (Python EQD2, BED, gEUD, TCP/NTCP &amp; Paddick CI toolkit).
- **Applied Clinical &amp; Hardware Prototypes:** Deep Learning Lung Cancer Diagnosis Application ([*J. X-Ray Sci. Technol.*, 2024](https://doi.org/10.3233/XST-230255)) and 12-Channel ECG Device on ADS1293 ([*Electronics*, 2023](https://doi.org/10.3390/electronics12112389)).

## Funded Collaborations &amp; Research Grants

- **Co-Investigator** — *Monte Carlo-Based Investigation of Hybrid HDR Brachytherapy and VMAT (HYBIRT) for Tongue Cancer*, Universiti Sains Malaysia *(listed project funding: RM 290,000)*.
- **International Collaborator** — *Deep Learning and Explainable AI-Based Classification of Mammographic Lesions for Early Breast Cancer Detection*, Institut Pertanian Bogor, Indonesia *(Riset Kemitraan Internasional, 2026)*.

## International Research Network &amp; Collaborators

My research is built on long-term, multi-institutional collaborations across North America, Asia, and Europe, including colleagues at **Western University / Robarts Research Institute** (Dr. Ting-Yim Lee), **University of Toronto** (Prof. James C. L. Chow), **Sunway University** (Prof. David A. Bradley), **OhioHealth** (Dr. Peter Sandwall), **Loyola University Chicago** (Dr. Sébastien A. A. Gros), **Universiti Sains Malaysia**, **Institut Pertanian Bogor**, **VNUHCM–University of Science**, **Phenikaa University**, and partner clinical radiation oncology centers in Vietnam.

## Guiding Research Questions

- How can limited diagnostic imaging time points support reliable patient-specific dosimetry for radiopharmaceutical therapy?
- How do linear accelerator, beam-model, and imaging uncertainties propagate into clinical dose distributions?
- Which computational and AI-assisted methods achieve clinical utility while remaining interpretable and leakage-free?
- How can advanced radiotherapy technologies be commissioned, verified, and taught safely across diverse clinical settings?

## Featured Research Synthesis Guides &amp; Educational Workbenches

<div class="guide-grid" aria-label="Featured research synthesis guides">
  <a class="guide-card" href="/research/medical-physics-in-vietnam/">
    <span class="guide-card-kicker">Global Medical Physics · EN / VI</span>
    <span class="guide-card-title">Medical Physics in Vietnam &amp; VMPC</span>
    <span class="guide-card-desc">Clinical radiotherapy landscape, Vietnam’s first Halcyon deployment, training pathways, and VMPC community hub.</span>
  </a>
  <a class="guide-card" href="/research/monte-carlo-simulation-medical-physics-egsnrc-phits-topas/">
    <span class="guide-card-kicker">Monte Carlo · Top 1.31% Worldwide</span>
    <span class="guide-card-title">Monte Carlo Simulation (EGSnrc / PHITS / TOPAS)</span>
    <span class="guide-card-desc">Code selection matrix, clinical benchmarks, and 5 MIT-licensed Python packages on PyPI.</span>
  </a>
  <a class="guide-card" href="/research/ai-adaptive-radiotherapy-physics/">
    <span class="guide-card-kicker">Adaptive RT · EFOMP Featured</span>
    <span class="guide-card-title">Adaptive RT, Halcyon, MV-CBCT &amp; Leakage-Aware AI</span>
    <span class="guide-card-desc">Halcyon systematic review, stratified daily MV-CBCT NTCP/EAR, and the 2027 RPC AI Special Issue.</span>
  </a>
  <a class="guide-card" href="/research/beyond-tg43-egs-brachy-hdr/">
    <span class="guide-card-kicker">Brachytherapy · JACMP Top 10 (#9)</span>
    <span class="guide-card-title">Beyond TG-43 &amp; egs_brachy HDR Dosimetry</span>
    <span class="guide-card-desc">PRISMA systematic review of model-based dose calculation and patient-specific DICOM-RT Monte Carlo.</span>
  </a>
  <a class="guide-card" href="/research/177lu-psma-personalized-voxel-dosimetry/">
    <span class="guide-card-kicker">Radiotheranostics · Frontiers 2025</span>
    <span class="guide-card-title">¹⁷⁷Lu-PSMA Personalized Voxel Dosimetry</span>
    <span class="guide-card-desc">Dynamic PET/CT Logan graphical analysis, egs_mird Monte Carlo, and ¹⁷⁷Lu/¹⁶¹Tb STP/MTP/BED workbench.</span>
  </a>
  <a class="guide-card" href="/research/aapm-tg142-tg198-mppg8b-linac-qa-tolerances/">
    <span class="guide-card-kicker">Clinical QA · 7 Protocol Calculators</span>
    <span class="guide-card-title">TG-142 ↔ MPPG 8.b, TG-51 ↔ TRS-398 &amp; SBRT Suite</span>
    <span class="guide-card-desc">Interactive LINAC QA, reference dosimetry, 22-OAR SBRT constraints, RTOG 0813/0915, Decay &amp; BED/EQD2 tools.</span>
  </a>
</div>

<p style="font-size:0.86rem;color:var(--acad-muted);margin:0 0 1.4rem;">Also browse: <a href="/research/aapm-tg51-iaea-trs398-farmer-chamber-dosimetry/">Farmer Chamber Dosimetry Guide</a> · <a href="/research/monte-carlo-proton-shielding-gamma-qa/">Proton Shielding &amp; 1D Gamma QA</a> · <a href="/research/vietnam-rectal-radiotherapy-global-workforce/">Vietnam Multi-Center RT &amp; Workforce</a> · <a href="/tu-van/commissioning-qa-linac-halcyon-aapm/">Commissioning &amp; QA Halcyon (Tiếng Việt)</a> · <a href="/publications/">All 69 Publications</a> · <a href="/innovation/">Innovation Hub</a>.</p>

## Research Projects Dashboard

<p>Verified portfolio of active funded collaborations and published open-source research programs. Use the filter below to browse by status.</p>

<div class="lab-controls" role="group" aria-label="Filter research projects by status" id="rp-filter-bar" style="margin-bottom:1rem;">
  <button type="button" class="lab-toggle is-active" data-rp-filter="all" aria-pressed="true">All Programs (6)</button>
  <button type="button" class="lab-toggle" data-rp-filter="active" aria-pressed="false">Funded / Active Collaborations (2)</button>
  <button type="button" class="lab-toggle" data-rp-filter="published" aria-pressed="false">Published &amp; Open-Source (4)</button>
</div>

<div id="rp-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(285px,1fr));gap:1rem;margin-bottom:1.75rem;">
  <article class="physics-lab-card" data-rp-status="active" style="margin:0;padding:1.05rem 1.15rem;">
    <p class="lab-kicker" style="margin-bottom:0.35rem;">FUNDED COLLABORATION · UNIVERSITI SAINS MALAYSIA</p>
    <h3 style="margin:0 0 0.45rem;font-size:1.05rem;">HYBIRT: Hybrid HDR Brachytherapy &amp; VMAT for Tongue Cancer</h3>
    <p style="font-size:0.88rem;margin:0 0 0.6rem;"><strong>Role:</strong> Co-Investigator (listed funding: RM 290,000). Monte Carlo-based combined-modality dosimetry evaluating hybrid HDR brachytherapy and VMAT optimization.</p>
    <div style="display:flex;flex-wrap:wrap;gap:0.45rem;font-size:0.82rem;">
      <a class="doi-link" href="/3d-brachy/">3D Brachy Studio →</a>
      <a class="doi-link" href="/contact/">Collaborate</a>
    </div>
  </article>

  <article class="physics-lab-card" data-rp-status="active" style="margin:0;padding:1.05rem 1.15rem;">
    <p class="lab-kicker" style="margin-bottom:0.35rem;">INTERNATIONAL COLLABORATION · IPB INDONESIA (2026)</p>
    <h3 style="margin:0 0 0.45rem;font-size:1.05rem;">Explainable AI &amp; Deep Learning for Mammographic Lesions</h3>
    <p style="font-size:0.88rem;margin:0 0 0.6rem;"><strong>Role:</strong> International Collaborator (Riset Kemitraan Internasional, 2026). Leakage-aware deep learning and explainable AI benchmarking for early breast cancer detection.</p>
    <div style="display:flex;flex-wrap:wrap;gap:0.45rem;font-size:0.82rem;">
      <a class="doi-link" href="/editorial-service/">AI Special Issue →</a>
      <a class="doi-link" href="/contact/">Collaborate</a>
    </div>
  </article>

  <article class="physics-lab-card" data-rp-status="published" style="margin:0;padding:1.05rem 1.15rem;">
    <p class="lab-kicker" style="margin-bottom:0.35rem;">PUBLISHED PROGRAM · FRONTIERS IN ONCOLOGY 2025</p>
    <h3 style="margin:0 0 0.45rem;font-size:1.05rem;">Pre-Treatment <sup>177</sup>Lu-PSMA-617 Voxel Dosimetry</h3>
    <p style="font-size:0.88rem;margin:0 0 0.6rem;">22-min dynamic <sup>18</sup>F-DCFPyL PET/CT Logan graphical analysis (R² = 0.999973) + <code>egs_mird</code> Monte Carlo + Extended LQ BED (pilot cohort, n = 6, NCT04009174).</p>
    <div style="display:flex;flex-wrap:wrap;gap:0.45rem;font-size:0.82rem;">
      <a class="doi-link" href="/3d-rpt/">★ 3D RPT Studio</a>
      <a class="doi-link" href="/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/">177Lu / 161Tb Workbench →</a>
      <a class="doi-link" href="#lab-rpt">Lab 04 &amp; 3b1b</a>
      <a class="doi-link" href="https://doi.org/10.3389/fonc.2025.1600821" target="_blank" rel="noopener">DOI ↗</a>
    </div>
  </article>

  <article class="physics-lab-card" data-rp-status="published" style="margin:0;padding:1.05rem 1.15rem;">
    <p class="lab-kicker" style="margin-bottom:0.35rem;">PUBLISHED PROGRAM · JACMP 2025 &amp; 2026</p>
    <h3 style="margin:0 0 0.45rem;font-size:1.05rem;">Beyond TG-43: <code>egs_brachy</code> HDR Brachytherapy</h3>
    <p style="font-size:0.88rem;margin:0 0 0.6rem;">Patient-specific heterogeneous DICOM-RT Monte Carlo validation vs. water-based TG-43 across Utrecht HDR cervical fractions and PRISMA systematic review (#9 Most-Downloaded).</p>
    <div style="display:flex;flex-wrap:wrap;gap:0.45rem;font-size:0.82rem;">
      <a class="doi-link" href="/3d-brachy/">★ 3D Brachy Studio</a>
      <a class="doi-link" href="#lab-brachy">Lab 01 &amp; 3b1b</a>
      <a class="doi-link" href="https://doi.org/10.1002/acm2.70144" target="_blank" rel="noopener">DOI ↗</a>
    </div>
  </article>

  <article class="physics-lab-card" data-rp-status="published" style="margin:0;padding:1.05rem 1.15rem;">
    <p class="lab-kicker" style="margin-bottom:0.35rem;">PUBLISHED &amp; OPEN-SOURCE · JACMP 2025</p>
    <h3 style="margin:0 0 0.45rem;font-size:1.05rem;">Stratified Daily MV-CBCT Dose, ΔNTCP &amp; Schneider EAR</h3>
    <p style="font-size:0.88rem;margin:0 0 0.6rem;">67 Varian Halcyon patients comparing 5 vs. 10 MU daily MV-CBCT across Breast, Pelvis &amp; Head-and-Neck with open-source Python NTCP/EAR toolkit.</p>
    <div style="display:flex;flex-wrap:wrap;gap:0.45rem;font-size:0.82rem;">
      <a class="doi-link" href="#lab-cbct">Lab 05 &amp; 3b1b</a>
      <a class="doi-link" href="https://github.com/thanhtaiphys/CBCT_Imaging_Analysis" target="_blank" rel="noopener">GitHub ↗</a>
      <a class="doi-link" href="https://doi.org/10.1002/acm2.70414" target="_blank" rel="noopener">DOI ↗</a>
    </div>
  </article>

  <article class="physics-lab-card" data-rp-status="published" style="margin:0;padding:1.05rem 1.15rem;">
    <p class="lab-kicker" style="margin-bottom:0.35rem;">PUBLISHED &amp; OPEN-SOURCE · RPOR 2019 &amp; JKSUS 2023</p>
    <h3 style="margin:0 0 0.45rem;font-size:1.05rem;">Small-Field MC Verification &amp; Open-Source QA Toolkits</h3>
    <p style="font-size:0.88rem;margin:0 0 0.6rem;">EGSnrc small-field air-cavity LCPE validation (6 MV JO-IMRT) alongside published 1D Gamma Index QA software, <code>3ddoseReading</code>, <code>radiobio-plan-eval</code>, and workforce planning tools.</p>
    <div style="display:flex;flex-wrap:wrap;gap:0.45rem;font-size:0.82rem;">
      <a class="doi-link" href="#lab-aircavity">Lab 02</a>
      <a class="doi-link" href="#lab-gamma">Lab 03</a>
      <a class="doi-link" href="/innovation/#software">All 7 Toolkits (5 PyPI) →</a>
    </div>
  </article>
</div>

<script>
document.addEventListener('DOMContentLoaded', function () {
  var bar = document.getElementById('rp-filter-bar');
  var grid = document.getElementById('rp-grid');
  if (!bar || !grid) return;
  var btns = bar.querySelectorAll('[data-rp-filter]');
  var cards = grid.querySelectorAll('[data-rp-status]');
  btns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-rp-filter');
      btns.forEach(function (b) {
        var act = b === btn;
        b.classList.toggle('is-active', act);
        b.setAttribute('aria-pressed', String(act));
      });
      cards.forEach(function (c) {
        c.style.display = (f === 'all' || c.getAttribute('data-rp-status') === f) ? '' : 'none';
      });
    });
  });
});
</script>

## Interactive Medical Physics Demonstrations

The three interactive 3D WebGL studios and five paper-backed demonstrations below translate core equations and published findings from my peer-reviewed papers into hands-on visual explorations. <strong>Disclaimer:</strong> <em>These interactive tools are intended for educational and research demonstration purposes only. They are not validated clinical dose calculation engines or treatment planning systems and must not be used for patient-specific clinical decisions.</em>

<nav class="lab-jump-nav" aria-label="Jump to interactive laboratory">
  <a class="lab-jump-pill" href="#lab-3d-vmat">★ 3D VMAT Studio</a>
  <a class="lab-jump-pill" href="#lab-3d-brachy">★ 3D HDR Brachytherapy Studio</a>
  <a class="lab-jump-pill" href="#lab-3d-rpt">★ 3D ¹⁷⁷Lu-PSMA Studio</a>
  <a class="lab-jump-pill" href="#lab-brachy">Lab 01: Beyond TG-43 (2D Tables)</a>
  <a class="lab-jump-pill" href="#lab-aircavity">Lab 02: JO-IMRT Air-Cavity MC</a>
  <a class="lab-jump-pill" href="#lab-gamma">Lab 03: 1D Gamma Index QA</a>
  <a class="lab-jump-pill" href="#lab-rpt">Lab 04: ¹⁷⁷Lu-PSMA Dosimetry &amp; BED</a>
  <a class="lab-jump-pill" href="#lab-cbct">Lab 05: Stratified MV-CBCT NTCP &amp; EAR</a>
</nav>

<section id="lab-3d-vmat" class="physics-lab-card" aria-label="Interactive 3D VMAT Linac and Volumetric Isodose Studio">
  <p class="lab-kicker">INTERACTIVE 3D WEBGL STUDIO 01 · VARIAN HALCYON™ O-RING &amp; ELEKTA VERSA HD</p>
  <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:0.5rem;">
    <h3>3D VMAT Linac, Volumetric Isodose Sculpting &amp; Compton Scatter</h3>
    <a class="lab-play-btn" href="/3d-vmat/" target="_blank" rel="noopener" style="text-decoration:none;">Launch Full-Screen 3D Studio ↗</a>
  </div>
  <p class="lab-question">“How does a 360° VMAT arc sculpt nested 95%/80%/50% 3D isodose shells tightly around a PTV while dynamic MLC modulation spares adjacent organs at risk?”</p>
  <div class="lab-poster-stage">
    <iframe data-lazy-src="/3d-vmat/?embed=1" src="about:blank" title="Interactive 3D VMAT Radiotherapy Studio" aria-hidden="true" tabindex="-1" style="width:100%;height:100%;border:0;display:block;"></iframe>
    <button type="button" class="lab-poster-btn" data-load-3d aria-label="Load interactive 3D VMAT Radiotherapy Studio">
      <img src="/images/labs/3d-vmat-halcyon-adaptive-radiotherapy.webp" width="1200" height="675" loading="lazy" decoding="async" alt="3D VMAT Halcyon and Versa HD studio preview">
      <span class="lab-poster-overlay">
        <span class="lab-poster-badge">3D WebGL Studio 01 · Halcyon™ &amp; Versa HD</span>
        <span class="lab-poster-heading">3D VMAT Linac &amp; Volumetric Isodose Sculpting</span>
        <span class="lab-poster-cta">▶ Click to Load Interactive 3D Studio</span>
      </span>
    </button>
  </div>
  <p class="lab-footnote"><strong>Interactive controls:</strong> Drag to rotate 360°, scroll to zoom, switch between <strong>Halcyon™ O-Ring</strong> and <strong>Versa HD C-Arm</strong> platforms, toggle 3D isodose shells (95%/80%/50%), stochastic 3D Compton scatter tracks, OAR anatomy, or camera presets (<em>3D Iso, Axial, Sagittal, Auto-Orbit</em>). Built in pure client-side WebGL (Three.js).</p>
</section>

<section id="lab-3d-brachy" class="physics-lab-card" aria-label="Interactive 3D HDR Brachytherapy egs_brachy Studio">
  <p class="lab-kicker">INTERACTIVE 3D WEBGL STUDIO 02 · JACMP 2025 (e70144) &amp; JACMP 2026 (e70627)</p>
  <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:0.5rem;">
    <h3>Beyond TG-43: 3D <code>egs_brachy</code> HDR Cervical Brachytherapy</h3>
    <a class="lab-play-btn" href="/3d-brachy/" target="_blank" rel="noopener" style="text-decoration:none;">Launch Full-Screen 3D Brachy ↗</a>
  </div>
  <p class="lab-question">“How do pelvic cortical bone and rectal air heterogeneities contract the 3D pear-shaped <sup>192</sup>Ir HDR isodose distribution compared to homogeneous water TG-43?”</p>
  <div class="lab-poster-stage">
    <iframe data-lazy-src="/3d-brachy/?embed=1" src="about:blank" title="Interactive 3D HDR Brachytherapy Studio" aria-hidden="true" tabindex="-1" style="width:100%;height:100%;border:0;display:block;"></iframe>
    <button type="button" class="lab-poster-btn" data-load-3d aria-label="Load interactive 3D HDR Brachytherapy Studio">
      <img src="/images/labs/3d-egs-brachy-hdr-cervical-dosimetry.webp" width="1200" height="675" loading="lazy" decoding="async" alt="3D Beyond TG-43 egs_brachy HDR cervical brachytherapy studio preview">
      <span class="lab-poster-overlay">
        <span class="lab-poster-badge">3D WebGL Studio 02 · JACMP 2025 &amp; 2026</span>
        <span class="lab-poster-heading">Beyond TG-43: 3D egs_brachy HDR Cervical Brachytherapy</span>
        <span class="lab-poster-cta">▶ Click to Load Interactive 3D Studio</span>
      </span>
    </button>
  </div>
  <p class="lab-footnote"><strong>Source data:</strong> Duong et al., <em>JACMP</em> 26(7), e70144 (2025), Tables 5–7 (12 <sup>192</sup>Ir Utrecht HDR cervical fractions, Oncentra TG-43 vs. <code>egs_brachy</code> MC cohort medians: HR-CTV D<sub>90</sub> Δ +7.9%, Rectum D<sub>2cc</sub> Δ +3.6%, Bladder D<sub>2cc</sub> Δ +0.7%) &amp; Tran, Duong et al., <em>JACMP</em> 27, e70627 (2026, #9 Most-Downloaded).</p>
</section>

<section id="lab-3d-rpt" class="physics-lab-card" aria-label="Interactive 3D 177Lu-PSMA-617 Personalized Radiotheranostics Studio">
  <p class="lab-kicker">INTERACTIVE 3D WEBGL STUDIO 03 · FRONTIERS IN ONCOLOGY 2025 (1600821)</p>
  <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:0.5rem;">
    <h3>3D Pre-Treatment <sup>177</sup>Lu-PSMA-617 Voxel Dosimetry &amp; Logan Graphical Analysis</h3>
    <a class="lab-play-btn" href="/3d-rpt/" target="_blank" rel="noopener" style="text-decoration:none;">Launch Full-Screen 3D RPT ↗</a>
  </div>
  <p class="lab-question">“How can a single 22-min pre-treatment dynamic <sup>18</sup>F-DCFPyL PET/CT scan (Logan LDV × Iliac AIF AUC) predict 3D <code>egs_mird</code> tumor &amp; bone marrow doses without 3-day post-treatment SPECT/CT?”</p>
  <div class="lab-poster-stage">
    <iframe data-lazy-src="/3d-rpt/?embed=1" src="about:blank" title="Interactive 3D 177Lu-PSMA-617 Radiotheranostics Studio" aria-hidden="true" tabindex="-1" style="width:100%;height:100%;border:0;display:block;"></iframe>
    <button type="button" class="lab-poster-btn" data-load-3d aria-label="Load interactive 3D 177Lu-PSMA-617 Radiotheranostics Studio">
      <img src="/images/labs/3d-177lu-psma-voxel-dosimetry.webp" width="1200" height="675" loading="lazy" decoding="async" alt="3D 177Lu-PSMA-617 personalized voxel dosimetry studio preview">
      <span class="lab-poster-overlay">
        <span class="lab-poster-badge">3D WebGL Studio 03 · Frontiers in Oncology 2025</span>
        <span class="lab-poster-heading">3D Pre-Treatment ¹⁷⁷Lu-PSMA-617 Voxel Dosimetry</span>
        <span class="lab-poster-cta">▶ Click to Load Interactive 3D Studio</span>
      </span>
    </button>
  </div>
  <script>
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-load-3d]').forEach(function (btn) {
      var loading = false;
      var done = false;
      var timer = null;
      btn.addEventListener('click', function () {
        if (loading || done) return;
        var stage = btn.closest('.lab-poster-stage');
        var frame = stage ? stage.querySelector('iframe[data-lazy-src]') : null;
        if (!frame) return;
        loading = true;
        var cta = btn.querySelector('.lab-poster-cta');
        if (cta) cta.textContent = 'Loading 3D WebGL Studio...';
        function onLoad() {
          if (!loading || done) return;
          try {
            if (frame.contentWindow && frame.contentWindow.location && frame.contentWindow.location.href === 'about:blank') return;
          } catch (e) {}
          done = true;
          if (timer) { clearTimeout(timer); timer = null; }
          var wasFocused = (document.activeElement === btn);
          frame.removeAttribute('aria-hidden');
          frame.removeAttribute('tabindex');
          btn.style.display = 'none';
          if (wasFocused && frame.focus) frame.focus();
          frame.removeEventListener('load', onLoad);
        }
        function onFail() {
          if (done) return;
          loading = false;
          if (cta) cta.textContent = 'Retry Loading 3D Studio';
        }
        frame.addEventListener('load', onLoad);
        frame.addEventListener('error', onFail, { once: true });
        timer = setTimeout(onFail, 12000);
        frame.src = frame.getAttribute('data-lazy-src');
      });
    });
  });
  </script>
  <p class="lab-footnote"><strong>Source data:</strong> Duong et al., <em>Frontiers in Oncology</em> 15:1600821 (2025), Tables 1–7 &amp; Figs. 1–4 — all 6 IGPC-2 prostate cancer patients (NCT04009174), voxel-wise Logan LDV (mean R² = 0.999973 ± 0.000047), <code>egs_mird</code> Monte Carlo (Tumor 50.6–146.3 Gy, BED 59.1–230.4 Gy, Femur Marrow 5.3–11.0 Gy at 7.4 GBq).</p>
</section>

<section id="lab-brachy" class="physics-lab-card" aria-label="Beyond TG-43 Brachytherapy Demo">
  <p class="lab-kicker">INTERACTIVE LAB 01 · JACMP 2025 (e70144) &amp; JACMP 2026 (e70627) · PUBLISHED RESEARCH DATA &amp; PRECOMPUTED MC</p>
  <h3>Beyond TG-43: <code>egs_brachy</code> Monte Carlo vs. Water-Based HDR Brachytherapy</h3>
  <p class="lab-question">“How much can homogeneous-water TG-43 overestimate pelvic HDR brachytherapy dose compared to patient-specific Monte Carlo across patients and fractions?”</p>
  <div class="lab-controls" role="group" aria-label="Brachytherapy calculation formalism">
    <button type="button" class="lab-toggle is-active" data-brachy-mode="mc">egs_brachy Monte Carlo (DICOM-RT)</button>
    <button type="button" class="lab-toggle" data-brachy-mode="tg43">AAPM TG-43 (Homogeneous Water)</button>
    <button type="button" id="brachy-play-btn" class="lab-play-btn">▶ Visualize <sup>192</sup>Ir Particle Tracks</button>
  </div>
  <div class="lab-controls" role="group" aria-label="Published patient cohort selector">
    <button type="button" class="lab-toggle is-active" data-brachy-cohort="median">Cohort Median (12 Fx)</button>
    <button type="button" class="lab-toggle" data-brachy-cohort="patientA">Patient A · Fx 1 (650 cGy)</button>
    <button type="button" class="lab-toggle" data-brachy-cohort="patientB">Patient B · Fx 1 (500 cGy)</button>
    <button type="button" class="lab-toggle" data-brachy-cohort="patientC">Patient C · Fx 4 (750 cGy)</button>
  </div>
  <canvas id="demo-brachy-canvas" class="lab-canvas" height="255"></canvas>
  <p id="demo-brachy-readout" class="lab-note"></p>
  <details class="manim-explainer" style="margin: 1rem 0 0.75rem; border: 1px solid rgba(56, 189, 248, 0.35); border-radius: 12px; padding: 0.7rem 0.95rem; background: rgba(14, 165, 233, 0.06);">
    <summary style="cursor: pointer; font-weight: 600; font-size: 0.92rem; color: var(--acad-accent, #0284c7); list-style: none; display: flex; align-items: center; gap: 0.5rem;">
      <span>▶ Watch Animated Math Explainer (Manim / 3b1b Style): Beyond TG-43 &amp; egs_brachy Monte Carlo</span>
    </summary>
    <div style="margin-top: 0.75rem;">
      <video controls playsinline preload="none" poster="/assets/media/brachy-tg43-explainer-poster.jpg" style="width: 100%; border-radius: 10px; display: block; background: #070d18; border: 1px solid rgba(148, 163, 184, 0.25);">
        <source src="/assets/media/brachy-tg43-explainer.mp4" type="video/mp4">
        Your browser does not support HTML5 video.
      </video>
      <p style="margin: 0.5rem 0 0; font-size: 0.8rem; opacity: 0.82;">Animated walkthrough of the AAPM TG-43U1 line-source formalism vs. heterogeneous <code>egs_brachy</code> Monte Carlo across 12 <sup>192</sup>Ir Utrecht HDR cervical fractions (<em>JACMP</em> 2025, e70144; reported alongside TG-43 per AAPM TG-186).</p>
    </div>
  </details>
  <p class="lab-footnote"><strong>Source data:</strong> Duong et al., <em>J. Appl. Clin. Med. Phys.</em> 26(7), e70144 (2025) — Tables 5–7 (12 <sup>192</sup>Ir HDR cervical cancer fractions, Utrecht applicator, Oncentra Brachy v4.3 vs. <code>egs_brachy</code> / <code>eb_gui</code>); Tran, Duong et al., <em>JACMP</em> 27, e70627 (2026).</p>
</section>

<section id="lab-aircavity" class="physics-lab-card" aria-label="JO-IMRT Air-Cavity Small-Field Monte Carlo Demo">
  <p class="lab-kicker">INTERACTIVE LAB 02 · RPOR 2019 (24:105–114) · PRECOMPUTED MONTE CARLO &amp; PUBLISHED RESEARCH DATA</p>
  <h3>Small-Field Air-Cavity Dose Re-Buildup in Jaws-Only IMRT (EGSnrc vs. CCC)</h3>
  <p class="lab-question">“How strongly does a 4 cm head-and-neck air cavity perturb depth-dose curves as JO-IMRT segment size shrinks from 5×5 cm² to 1×1 cm²?”</p>
  <div class="lab-controls" role="group" aria-label="Field size selector">
    <button type="button" class="lab-toggle is-active" data-air-fs="1x1">1×1 cm² (Small Segment)</button>
    <button type="button" class="lab-toggle" data-air-fs="3x3">3×3 cm²</button>
    <button type="button" class="lab-toggle" data-air-fs="5x5">5×5 cm²</button>
  </div>
  <canvas id="demo-aircavity-canvas" class="lab-canvas" height="250"></canvas>
  <div class="lab-readout-grid lab-readout-grid--two">
    <div class="lab-stat"><span class="lab-stat-label">Min Dose Inside 4 cm Air Cavity (MC)</span><span id="air-min-dose" class="lab-stat-val">—</span></div>
    <div class="lab-stat"><span class="lab-stat-label">Distal Interface Re-Buildup Peak</span><span id="air-rebuildup" class="lab-stat-val">—</span></div>
  </div>
  <p id="air-readout" class="lab-note"></p>
  <details class="manim-explainer" style="margin: 1rem 0 0.75rem; border: 1px solid rgba(56, 189, 248, 0.35); border-radius: 12px; padding: 0.7rem 0.95rem; background: rgba(14, 165, 233, 0.06);">
    <summary style="cursor: pointer; font-weight: 600; font-size: 0.92rem; color: var(--acad-accent, #0284c7); list-style: none; display: flex; align-items: center; gap: 0.5rem;">
      <span>▶ Watch Animated Math Explainer (Manim / 3b1b Style): Small-Field Air-Cavity LCPE &amp; Re-Buildup</span>
    </summary>
    <div style="margin-top: 0.75rem;">
      <video controls playsinline preload="none" poster="/assets/media/aircavity-lcpe-explainer-poster.jpg" style="width: 100%; border-radius: 10px; display: block; background: #070d18; border: 1px solid rgba(148, 163, 184, 0.25);">
        <source src="/assets/media/aircavity-lcpe-explainer.mp4" type="video/mp4">
        Your browser does not support HTML5 video.
      </video>
      <p style="margin: 0.5rem 0 0; font-size: 0.8rem; opacity: 0.82;">Animated walkthrough of Lateral Charged Particle Equilibrium (LCPE) loss across a 4 cm air cavity as JO-IMRT segment size shrinks from 5×5 to 1×1 cm² (<code>BEAMnrc/DOSXYZnrc</code> MC vs. Prowess Panther CCC, <em>RPOR</em> 2019).</p>
    </div>
  </details>
  <p class="lab-footnote"><strong>Source data:</strong> Duong et al., <em>Rep. Pract. Oncol. Radiother.</em> 24(1), 105–114 (2019), Figs. 7–8 — 6 MV Siemens Primus (6.04 MeV, 2×10<sup>9</sup> histories, <code>BEAMnrc/DOSXYZnrc</code>) vs. Prowess Panther CCC; 15 clinical nasopharyngeal JO-IMRT plans (49 segments/plan): gamma pass rates 93.3 ± 3.1% (3%/3 mm), 92.8 ± 3.2% (2%/2 mm), 92.4 ± 3.4% (1%/1 mm).</p>
</section>

<section id="lab-gamma" class="physics-lab-card" aria-label="Interactive 1D Gamma Index QA Explorer">
  <p class="lab-kicker">INTERACTIVE LAB 03 · J. KING SAUD UNIV. – SCIENCE 2023 (102937) · ANALYTICAL MODEL &amp; EDUCATIONAL SIMULATION</p>
  <h3>1D Gamma Index Radiotherapy QA Explorer</h3>
  <p class="lab-question">“How do Dose-Difference (DD) and Distance-to-Agreement (DTA) tolerances detect spatial shifts and output errors in a 6 MV beam profile?”</p>
  <div class="lab-controls" role="group" aria-label="Gamma criteria">
    <button type="button" class="lab-toggle" data-gamma-crit="3/3">3% / 3 mm</button>
    <button type="button" class="lab-toggle is-active" data-gamma-crit="3/2">3% / 2 mm (AAPM TG-218)</button>
    <button type="button" class="lab-toggle" data-gamma-crit="2/2">2% / 2 mm (Strict)</button>
  </div>
  <div class="lab-sliders">
    <div class="lab-slider-field">
      <label for="gamma-shift"><span>Spatial Shift (DTA perturbation)</span><span id="gamma-shift-val">+1.5 mm</span></label>
      <input id="gamma-shift" type="range" min="-4" max="4" step="0.1" value="1.5">
    </div>
    <div class="lab-slider-field">
      <label for="gamma-dose"><span>Dose Output Error (DD perturbation)</span><span id="gamma-dose-val">+1.5%</span></label>
      <input id="gamma-dose" type="range" min="-5" max="5" step="0.1" value="1.5">
    </div>
  </div>
  <canvas id="demo-gamma-canvas" class="lab-canvas" height="260"></canvas>
  <div class="lab-readout-grid lab-readout-grid--two">
    <div class="lab-stat"><span class="lab-stat-label">1D Gamma Pass Rate (<span style="text-transform:none">γ</span> ≤ 1, ≥10% dose)</span><span id="gamma-pass-rate" class="lab-stat-val">—</span></div>
    <div class="lab-stat"><span class="lab-stat-label">Maximum <span style="text-transform:none">γ</span> Value</span><span id="gamma-max-val" class="lab-stat-val">—</span></div>
  </div>
  <details class="manim-explainer" style="margin: 1rem 0 0.75rem; border: 1px solid rgba(56, 189, 248, 0.35); border-radius: 12px; padding: 0.7rem 0.95rem; background: rgba(14, 165, 233, 0.06);">
    <summary style="cursor: pointer; font-weight: 600; font-size: 0.92rem; color: var(--acad-accent, #0284c7); list-style: none; display: flex; align-items: center; gap: 0.5rem;">
      <span>▶ Watch 33-sec Animated Math Explainer (Manim / 3b1b Style): The Geometry of the Gamma Index (3% / 2 mm)</span>
    </summary>
    <div style="margin-top: 0.75rem;">
      <video controls playsinline preload="none" poster="/assets/media/gamma-index-explainer-poster.jpg" style="width: 100%; border-radius: 10px; display: block; background: #070d18; border: 1px solid rgba(148, 163, 184, 0.25);">
        <source src="/assets/media/gamma-index-explainer.mp4" type="video/mp4">
        Your browser does not support HTML5 video.
      </video>
      <p style="margin: 0.5rem 0 0; font-size: 0.8rem; opacity: 0.82;">Animated geometric walkthrough of Low et al. (<em>Med. Phys.</em> 1998) &amp; AAPM TG-218 (3%/2 mm, 10% threshold): visualizing the acceptance ellipse and live numerical γ(r<sub>r</sub>) across steep penumbra, plateau, and dosimetric hotspot regions.</p>
    </div>
  </details>
  <p class="lab-footnote"><strong>Source algorithm:</strong> Duong et al., <em>J. King Saud Univ. – Science</em> 35(10), 102937 (2023) &amp; <a href="https://github.com/thanhtaiphys/An-open-Source-Software-for-Calculating-1D-Gamma-Index-in-Radiation-Therapy" target="_blank" rel="noopener">open-source 1D Gamma Index repository</a>. <em>Model assumptions: Global normalization (AAPM TG-218), 10% low-dose threshold, 0.2 mm spatial sampling grid with bounded DTA search window.</em></p>
</section>

<section id="lab-rpt" class="physics-lab-card" aria-label="Personalized 177Lu-PSMA Radiotheranostics Dosimetry Demo">
  <p class="lab-kicker">INTERACTIVE LAB 04 · FRONTIERS IN ONCOLOGY 2025 (1600821) · PUBLISHED RESEARCH DATA &amp; ANALYTICAL MODEL</p>
  <h3>Personalized <sup>177</sup>Lu-PSMA-617 Predicted Dosimetry &amp; BED</h3>
  <p class="lab-question">“Why does a fixed 7.4 GBq radioligand cycle produce widely different predicted tumor absorbed doses and BEDs across prostate cancer patients?”</p>
  <div class="lab-controls" role="group" aria-label="Patient tumor avidity profile">
    <button type="button" class="lab-toggle" data-rpt-avidity="low">Low Avidity (Mean − 1 SD: 5.5 Gy/GBq)</button>
    <button type="button" class="lab-toggle is-active" data-rpt-avidity="mean">Cohort Mean (10.4 Gy/GBq, n = 6)</button>
    <button type="button" class="lab-toggle" data-rpt-avidity="high">High Avidity (Mean + 1 SD: 15.3 Gy/GBq)</button>
    <button type="button" id="rpt-play-btn" class="lab-play-btn">▶ Play 33.5-Day Kinetics</button>
  </div>
  <div class="lab-sliders">
    <div class="lab-slider-field" style="grid-column: 1 / -1;">
      <label for="rpt-activity"><span>Administered <sup>177</sup>Lu-PSMA-617 Activity</span><span id="rpt-activity-val">7.4 GBq</span></label>
      <input id="rpt-activity" type="range" min="3.7" max="10.0" step="0.1" value="7.4">
    </div>
  </div>
  <canvas id="demo-rpt-canvas" class="lab-canvas" height="240"></canvas>
  <div class="lab-readout-grid">
    <div class="lab-stat"><span class="lab-stat-label">Predicted Tumor Dose</span><span id="rpt-tumor-dose" class="lab-stat-val">—</span></div>
    <div class="lab-stat"><span class="lab-stat-label">Predicted Tumor BED (Eq. 10 &amp; 12)</span><span id="rpt-tumor-bed" class="lab-stat-val">—</span></div>
    <div class="lab-stat"><span class="lab-stat-label">Predicted Normal Prostate</span><span id="rpt-prostate-dose" class="lab-stat-val">—</span></div>
    <div class="lab-stat"><span class="lab-stat-label">Est. Femoral Bone Marrow (OAR)</span><span id="rpt-marrow-dose" class="lab-stat-val">—</span></div>
  </div>
  <details class="manim-explainer" style="margin: 1rem 0 0.75rem; border: 1px solid rgba(16, 185, 129, 0.35); border-radius: 12px; padding: 0.7rem 0.95rem; background: rgba(16, 185, 129, 0.06);">
    <summary style="cursor: pointer; font-weight: 600; font-size: 0.92rem; color: var(--acad-accent, #059669); list-style: none; display: flex; align-items: center; gap: 0.5rem;">
      <span>▶ Watch Animated Math Explainer (Manim / 3b1b Style): <sup>177</sup>Lu-PSMA Logan Plot &amp; BED Dosimetry</span>
    </summary>
    <div style="margin-top: 0.75rem;">
      <video controls playsinline preload="none" poster="/assets/media/rpt-logan-explainer-poster.jpg" style="width: 100%; border-radius: 10px; display: block; background: #070d18; border: 1px solid rgba(148, 163, 184, 0.25);">
        <source src="/assets/media/rpt-logan-explainer.mp4" type="video/mp4">
        Your browser does not support HTML5 video.
      </video>
      <p style="margin: 0.5rem 0 0; font-size: 0.8rem; opacity: 0.82;">Animated walkthrough of Logan Graphical Analysis (mean R² = 0.999973) and radionuclide BED (G ≈ 0.00928) showing why fixed 7.4 GBq yields widely varying predicted patient doses (<em>Frontiers in Oncology</em> 2025; pilot framework, n = 6).</p>
    </div>
  </details>
  <p class="lab-footnote"><strong>Source model &amp; published parameters (Tables 1–7, Eq. 10 &amp; 12):</strong> Duong et al., <em>Frontiers in Oncology</em> 15:1600821 (2025) (<a href="https://doi.org/10.3389/fonc.2025.1600821" target="_blank" rel="noopener">DOI: 10.3389/fonc.2025.1600821</a>) — 22-min pre-treatment dynamic <sup>18</sup>F-DCFPyL PET/CT Logan graphical analysis (mean R² = 0.999973) + <code>egs_mird</code> predicted dosimetry (Tumor 10.4 ± 4.9 Gy/GBq [observed 6-patient range 6.9–19.8 Gy/GBq; presets illustrate Mean ± 1 SD], Normal Prostate 5.1 ± 0.7 Gy/GBq, Estimated Femoral Bone Marrow 1.0 ± 0.3 Gy/GBq; Table 1 BED constants: T<sub>1/2</sub> = 6.67 d, T<sub>rep</sub> = 1.5 h, T<sub>t</sub> = 33.5 d, α/β = 3 Gy). <em>Educational &amp; research demonstration only — predicted pre-treatment model estimates, not verified clinical treatment doses.</em></p>
</section>

<section id="lab-cbct" class="physics-lab-card" aria-label="Stratified Daily MV-CBCT Imaging Dose, NTCP and EAR Explorer">
  <p class="lab-kicker">INTERACTIVE LAB 05 · JACMP 2025 (e70414) · PUBLISHED RESEARCH DATA &amp; ANALYTICAL MODEL</p>
  <h3>Stratified Daily MV-CBCT Imaging Dose, NTCP &amp; Secondary Cancer Risk (EAR)</h3>
  <p class="lab-question">“When does daily 10 MU High-Quality MV-CBCT on Varian Halcyon justify its cumulative imaging dose versus 5 MU Low-Dose across age and anatomical site?”</p>
  <div class="lab-controls" role="group" aria-label="Anatomical cohort selector">
    <button type="button" class="lab-toggle is-active" data-cbct-site="breast">Breast (n = 30 · 25 fx)</button>
    <button type="button" class="lab-toggle" data-cbct-site="pelvis">Pelvis (n = 17 · 28 fx)</button>
    <button type="button" class="lab-toggle" data-cbct-site="hn">Head &amp; Neck (n = 20 · 35 fx)</button>
  </div>
  <div class="lab-sliders">
    <div class="lab-slider-field" style="grid-column: 1 / -1;">
      <label for="cbct-age"><span>Patient Age at Exposure (Schneider OED / EAR Stratification)</span><span id="cbct-age-val">35 yrs (&lt; 40 yrs · High Sensitivity)</span></label>
      <input id="cbct-age" type="range" min="25" max="65" step="1" value="35">
    </div>
  </div>
  <canvas id="demo-cbct-canvas" class="lab-canvas" height="265"></canvas>
  <div class="lab-readout-grid">
    <div class="lab-stat"><span class="lab-stat-label">Lead OAR Dose (5 → 10 MU)</span><span id="cbct-dose-stat" class="lab-stat-val">—</span></div>
    <div class="lab-stat"><span class="lab-stat-label">Cohort EAR (5 → 10 MU)</span><span id="cbct-ear-stat" class="lab-stat-val">—</span></div>
    <div class="lab-stat"><span class="lab-stat-label">Published Peak NTCP</span><span id="cbct-ntcp-stat" class="lab-stat-val">—</span></div>
    <div class="lab-stat"><span class="lab-stat-label">Stratified Guidance</span><span id="cbct-rec-stat" class="lab-stat-val" style="font-size:0.96rem;">—</span></div>
  </div>
  <p id="cbct-readout" class="lab-note"></p>
  <details class="manim-explainer" style="margin: 1rem 0 0.75rem; border: 1px solid rgba(56, 189, 248, 0.35); border-radius: 12px; padding: 0.7rem 0.95rem; background: rgba(14, 165, 233, 0.06);">
    <summary style="cursor: pointer; font-weight: 600; font-size: 0.92rem; color: var(--acad-accent, #0284c7); list-style: none; display: flex; align-items: center; gap: 0.5rem;">
      <span>▶ Watch 30-sec Animated Math Explainer (Manim / 3b1b Style): MV-CBCT Dose, ΔNTCP &amp; Schneider EAR</span>
    </summary>
    <div style="margin-top: 0.75rem;">
      <video controls playsinline preload="none" poster="/assets/media/cbct-ear-explainer-poster.jpg" style="width: 100%; border-radius: 10px; display: block; background: #070d18; border: 1px solid rgba(148, 163, 184, 0.25);">
        <source src="/assets/media/cbct-ear-explainer.mp4" type="video/mp4">
        Your browser does not support HTML5 video.
      </video>
      <p style="margin: 0.5rem 0 0; font-size: 0.8rem; opacity: 0.82;">Animated walkthrough of Tai et al. (<em>JACMP</em> 2025, e70414): 5 vs. 10 MU daily MV-CBCT cumulative OAR dose, Schneider plateau OED &amp; EAR equations, and age-stratified clinical guidance across 67 Varian Halcyon patients.</p>
    </div>
  </details>
  <p class="lab-footnote"><strong>Source data &amp; code:</strong> Tai et al., <em>J. Appl. Clin. Med. Phys.</em> 26, e70414 (2025) (<a href="https://doi.org/10.1002/acm2.70414" target="_blank" rel="noopener">DOI: 10.1002/acm2.70414</a>) — 67 Varian Halcyon patients (Eclipse v15.5 AAA, 5 vs. 10 MU daily MV-CBCT, logistic/LKB NTCP &amp; Schneider OED/EAR model, α′ = 0.085 Gy⁻¹); open-source Python scripts at <a href="https://github.com/thanhtaiphys/CBCT_Imaging_Analysis" target="_blank" rel="noopener">CBCT_Imaging_Analysis</a>. <em>(Theoretical model estimates; UNSCEAR 2012 notes ≥3× uncertainty in radiation carcinogenesis modeling.)</em></p>
</section>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Interactive Medical Physics 3D Studios & Dosimetry Labs — Thanh-Tai Duong, Ph.D.",
  "url": "https://thanhtaiduong.com/research/",
  "itemListElement": [
    {
      "@type": "SoftwareApplication",
      "position": 1,
      "name": "3D VMAT Linac & Volumetric Isodose Studio",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Web Browser (WebGL)",
      "isAccessibleForFree": true,
      "url": "https://thanhtaiduong.com/3d-vmat/",
      "author": {
        "@id": "https://thanhtaiduong.com/#person"
      },
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      }
    },
    {
      "@type": "SoftwareApplication",
      "position": 2,
      "name": "Beyond TG-43: 3D egs_brachy HDR Brachytherapy Studio",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Web Browser (WebGL)",
      "isAccessibleForFree": true,
      "url": "https://thanhtaiduong.com/3d-brachy/",
      "author": {
        "@id": "https://thanhtaiduong.com/#person"
      },
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      }
    },
    {
      "@type": "SoftwareApplication",
      "position": 3,
      "name": "3D Pre-Treatment 177Lu-PSMA-617 Voxel Dosimetry Studio",
      "applicationCategory": "EducationalApplication",
      "operatingSystem": "Web Browser (WebGL)",
      "isAccessibleForFree": true,
      "url": "https://thanhtaiduong.com/3d-rpt/",
      "author": {
        "@id": "https://thanhtaiduong.com/#person"
      },
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      }
    }
  ]
}
</script>
<script defer src="/assets/js/physics-demos.js"></script>
