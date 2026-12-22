---
layout: single
title: "Innovation & Scientific Tools"
permalink: /innovation/
author_profile: true
description: "Medical Physics Innovation Hub by Thanh-Tai Duong, Ph.D.: 15 interactive 3D/2D labs, 7 educational protocol calculators, and 7 open-source GitHub toolkits."
---

This hub brings together the **interactive 3D WebGL studios**, **paper-backed medical physics laboratories**, **3Blue1Brown-style animated mathematical explainers**, and **open-source software repositories** developed across my clinical and translational research.

<div class="research-note" style="margin-bottom:1.25rem;">
  <strong>Educational &amp; Research Scope Disclaimer:</strong> <em>All interactive studios, labs, videos, and open-source research scripts listed on this page are intended for educational and research demonstration purposes only. They are not validated clinical dose calculation engines or treatment planning systems and must not be used for patient-specific clinical decisions.</em><br>
  <strong>Archival Zenodo Software &amp; Dataset DOIs (4 Permanent Citable Records):</strong> 3D Labs Suite: <a href="https://doi.org/10.5281/zenodo.25294923" target="_blank" rel="noopener"><code>10.5281/zenodo.25294923</code> ↗</a> · <code>CBCT_Imaging_Analysis</code>: <a href="https://doi.org/10.5281/zenodo.25294539" target="_blank" rel="noopener"><code>10.5281/zenodo.25294539</code> ↗</a> · <code>rt-workforce-planner</code>: <a href="https://doi.org/10.5281/zenodo.25363513" target="_blank" rel="noopener"><code>10.5281/zenodo.25363513</code> ↗</a> · <code>1D Gamma</code>: <a href="https://doi.org/10.5281/zenodo.25294541" target="_blank" rel="noopener"><code>10.5281/zenodo.25294541</code> ↗</a>
</div>

<nav class="lab-jump-nav" aria-label="Jump to innovation sections" style="margin-bottom:1.5rem;">
  <a class="lab-jump-pill" href="#studios-3d">★ 3D WebGL Studios (3)</a>
  <a class="lab-jump-pill" href="#paper-labs-2026">Published Research Labs 2024–2026 (5)</a>
  <a class="lab-jump-pill" href="#equipment-labs">Equipment, Imaging &amp; Transport Labs (6)</a>
  <a class="lab-jump-pill" href="#labs-2d">Paper-Backed Labs &amp; 3b1b Videos (5)</a>
  <a class="lab-jump-pill" href="#calculators">Educational Calculators (7)</a>
  <a class="lab-jump-pill" href="#software">Open-Source Software &amp; GitHub (7)</a>
</nav>

<h2 id="studios-3d">Interactive 3D WebGL Studios</h2>
<p>Client-side Three.js 3D visualizations with full 360° orbit, zoom, light/dark theme support, WebGL fallbacks, and direct links back to the underlying peer-reviewed literature.</p>

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:1rem;margin-bottom:2rem;">
  <article class="physics-lab-card" style="margin:0;padding:1.1rem 1.2rem;">
    <p class="lab-kicker" style="margin-bottom:0.35rem;">3D STUDIO 01 · EDUCATIONAL SIMULATION</p>
    <h3 style="margin:0 0 0.45rem;font-size:1.08rem;">3D VMAT Linac &amp; Volumetric Isodose Sculpting</h3>
    <p style="font-size:0.88rem;margin:0 0 0.75rem;">Switch between <strong>Varian Halcyon™ O-Ring</strong> and <strong>Elekta Versa HD C-Arm</strong> platforms to inspect dynamic MLC modulation, 95%/80%/50% isodose shells, and Compton scatter tracks.</p>
    <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
      <a class="lab-play-btn" href="/3d-vmat/" target="_blank" rel="noopener" style="text-decoration:none;">Launch 3D VMAT ↗</a>
      <a class="doi-link" href="/research/#lab-3d-vmat">Embedded View</a>
    </div>
  </article>

  <article class="physics-lab-card" style="margin:0;padding:1.1rem 1.2rem;">
    <p class="lab-kicker" style="margin-bottom:0.35rem;">3D STUDIO 02 · PRECOMPUTED MC &amp; JACMP 2025/2026</p>
    <h3 style="margin:0 0 0.45rem;font-size:1.08rem;">Beyond TG-43: 3D <code>egs_brachy</code> HDR Brachytherapy</h3>
    <p style="font-size:0.88rem;margin:0 0 0.75rem;">Visualize Utrecht tandem-and-ovoids <sup>192</sup>Ir pear-shaped isodose contraction across pelvic cortical bone and rectal air (HR-CTV D<sub>90</sub> −7.9% vs. TG-43).</p>
    <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
      <a class="lab-play-btn" href="/3d-brachy/" target="_blank" rel="noopener" style="text-decoration:none;">Launch 3D Brachy ↗</a>
      <a class="doi-link" href="https://doi.org/10.1002/acm2.70144" target="_blank" rel="noopener">JACMP 2025 ↗</a>
    </div>
  </article>

  <article class="physics-lab-card" style="margin:0;padding:1.1rem 1.2rem;">
    <p class="lab-kicker" style="margin-bottom:0.35rem;">3D STUDIO 03 · PUBLISHED DATA &amp; FRONTIERS 2025</p>
    <h3 style="margin:0 0 0.45rem;font-size:1.08rem;">3D Pre-Treatment <sup>177</sup>Lu-PSMA-617 Voxel Dosimetry</h3>
    <p style="font-size:0.88rem;margin:0 0 0.75rem;">Compare all <strong>6 IGPC-2 patients</strong> using 22-min dynamic <sup>18</sup>F-DCFPyL PET/CT Logan LDV (R² = 0.999973) + <code>egs_mird</code> predicted dosimetry vs. 3-day SPECT.</p>
    <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
      <a class="lab-play-btn" href="/3d-rpt/" target="_blank" rel="noopener" style="text-decoration:none;">Launch 3D RPT ↗</a>
      <a class="doi-link" href="https://doi.org/10.3389/fonc.2025.1600821" target="_blank" rel="noopener">Frontiers 2025 ↗</a>
    </div>
  </article>
</div>

<h2 id="paper-labs-2026">Interactive Published Research Showcase (2024–2026 Papers)</h2>
<p>Interactive explorers built directly from Dr. Thanh-Tai Duong's 2016–2026 peer-reviewed archive — spanning Quantum AI medical imaging, PHITS multilayer proton &amp; LEO satellite shielding, cyclotron <sup>18</sup>F optimization, Poisson-LQ clinical radiobiology, and aneutronic p-<sup>11</sup>B fusion.</p>

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:1rem;margin-bottom:2rem;">
  <article class="physics-lab-card" style="margin:0;padding:1.05rem 1.15rem;">
    <p class="lab-kicker" style="margin-bottom:0.3rem;">RESEARCH ATLAS · 2016–2026 (66 ARCHIVED PAPERS)</p>
    <h3 style="margin:0 0 0.4rem;font-size:1.04rem;">Interactive 10-Year Research Atlas</h3>
    <p style="font-size:0.86rem;margin:0 0 0.7rem;">Explore all 66 archived peer-reviewed manuscripts across 8 thematic clusters with a live 2016–2026 publication timeline, keyword search, and direct Lab links.</p>
    <a class="lab-play-btn" href="/research-atlas/" target="_blank" rel="noopener" style="text-decoration:none;">Launch Research Atlas ↗</a>
  </article>

  <article class="physics-lab-card" style="margin:0;padding:1.05rem 1.15rem;">
    <p class="lab-kicker" style="margin-bottom:0.3rem;">PHITS &amp; ISOTOPIA · PAPERS [52, 65, 66, 67]</p>
    <h3 style="margin:0 0 0.4rem;font-size:1.04rem;">Multilayer Proton, LEO Satellite &amp; <sup>18</sup>F Lab</h3>
    <p style="font-size:0.86rem;margin:0 0 0.7rem;">Exploded-view Concrete–Iron–PE, 10% Nd-Concrete, and LEO Al–Pb–PE proton barriers (50–250 MeV) plus cyclotron <sup>18</sup>O(p,n)<sup>18</sup>F target optimization (3–30 MeV).</p>
    <a class="lab-play-btn" href="/proton-shielding/" target="_blank" rel="noopener" style="text-decoration:none;">Launch Shielding &amp; 18F Lab ↗</a>
  </article>

  <article class="physics-lab-card" style="margin:0;padding:1.05rem 1.15rem;">
    <p class="lab-kicker" style="margin-bottom:0.3rem;">QUANTUM MEDICAL AI · DIAGNOSTICS 2026 [57, 60, 69]</p>
    <h3 style="margin:0 0 0.4rem;font-size:1.04rem;">4-Qubit QCNN &amp; Data-Leakage Audit Lab</h3>
    <p style="font-size:0.86rem;margin:0 0 0.7rem;">Exact 4-qubit variational statevector simulator (RY/CNOT) paired with our 7,200-MRI brain tumor ablation &amp; data-leakage audit (DOI 10.3390/diagnostics16213485).</p>
    <a class="lab-play-btn" href="/quantum-ai/" target="_blank" rel="noopener" style="text-decoration:none;">Launch Quantum AI Lab ↗</a>
  </article>

  <article class="physics-lab-card" style="margin:0;padding:1.05rem 1.15rem;">
    <p class="lab-kicker" style="margin-bottom:0.3rem;">CLINICAL RADIOBIOLOGY · PAPERS [40, 51, 61]</p>
    <h3 style="margin:0 0 0.4rem;font-size:1.04rem;">Poisson-LQ TCP, EBRT+TRT &amp; HA-WBRT Lab</h3>
    <p style="font-size:0.86rem;margin:0 0 0.7rem;">Interactive rectal cancer Poisson-LQ TCP sensitivity (<em>Rad. Phys. Chem.</em> 2025), combined EBRT + 1/4-dose TRT BED (<em>JNM</em> 2024), and HA-WBRT (<em>Cancers</em> 2025).</p>
    <a class="lab-play-btn" href="/radiobiology-tcp/" target="_blank" rel="noopener" style="text-decoration:none;">Launch Radiobiology Lab ↗</a>
  </article>

  <article class="physics-lab-card" style="margin:0;padding:1.05rem 1.15rem;">
    <p class="lab-kicker" style="margin-bottom:0.3rem;">ANEUTRONIC FUSION · FRONT. NUCL. ENG. 2026 [59]</p>
    <h3 style="margin:0 0 0.4rem;font-size:1.04rem;">p-<sup>11</sup>B Fusion Lawson Criterion Explorer</h3>
    <p style="font-size:0.86rem;margin:0 0 0.7rem;">Explore ion temperature (75–500 keV) and T<sub>e</sub>/T<sub>i</sub> hot-ion power balance comparing fusion gain vs. bremsstrahlung losses (DOI 10.3389/fnuen.2026.1714531).</p>
    <a class="lab-play-btn" href="/pb11-fusion/" target="_blank" rel="noopener" style="text-decoration:none;">Launch p-11B Fusion Lab ↗</a>
  </article>
</div>

<h2 id="equipment-labs">Interactive Medical Physics Equipment &amp; Transport Labs</h2>
<p>Standalone interactive technical cutaways, AAPM TG-51 detector physics, 4D respiratory VMAT kinematics, multiscale <sup>177</sup>Lu/<sup>225</sup>Ac microdosimetry, and 3D analog Monte Carlo transport — independently validated for physics accuracy and mobile responsiveness.</p>

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:1rem;margin-bottom:2rem;">
  <article class="physics-lab-card" style="margin:0;padding:1.05rem 1.15rem;">
    <p class="lab-kicker" style="margin-bottom:0.3rem;">EQUIPMENT ANATOMY · AAPM TG-142</p>
    <h3 style="margin:0 0 0.4rem;font-size:1.04rem;">Exploded-View Medical LINAC Head</h3>
    <p style="font-size:0.86rem;margin:0 0 0.7rem;">Continuous explode slider across 7 C-arm sub-assemblies, 6 MV FF / 6 MV FFF / 9 MeV electron mode toggle (auto-retracts target), and TG-142 QA inspector.</p>
    <a class="lab-play-btn" href="/linac-anatomy/" target="_blank" rel="noopener" style="text-decoration:none;">Launch LINAC Anatomy ↗</a>
  </article>

  <article class="physics-lab-card" style="margin:0;padding:1.05rem 1.15rem;">
    <p class="lab-kicker" style="margin-bottom:0.3rem;">DETECTOR PHYSICS · AAPM TG-51</p>
    <h3 style="margin:0 0 0.4rem;font-size:1.04rem;">Farmer Ionization Chamber (0.6 cm³)</h3>
    <p style="font-size:0.86rem;margin:0 0 0.7rem;">Exploded cutaway with live ion drift, polarizing voltage recombination index (P<sub>ion</sub>), and exact analytical TG-51 k<sub>TP</sub> calculator.</p>
    <a class="lab-play-btn" href="/ion-chamber/" target="_blank" rel="noopener" style="text-decoration:none;">Launch Ion Chamber ↗</a>
  </article>

  <article class="physics-lab-card" style="margin:0;padding:1.05rem 1.15rem;">
    <p class="lab-kicker" style="margin-bottom:0.3rem;">4D MOTION &amp; MLC · AAPM TG-76</p>
    <h3 style="margin:0 0 0.4rem;font-size:1.04rem;">Dynamic 120-Leaf MLC &amp; 4D VMAT Gating</h3>
    <p style="font-size:0.86rem;margin:0 0 0.7rem;">Synchronized 360° axial gantry, live 20-pair Beam's-Eye-View MLC aperture shaping, variable dose rate, and end-exhale respiratory gating hold-off.</p>
    <a class="lab-play-btn" href="/vmat-4d/" target="_blank" rel="noopener" style="text-decoration:none;">Launch 4D VMAT/MLC ↗</a>
  </article>

  <article class="physics-lab-card" style="margin:0;padding:1.05rem 1.15rem;">
    <p class="lab-kicker" style="margin-bottom:0.3rem;">MULTISCALE RPT · MIRD 21/22 &amp; ICRP 107</p>
    <h3 style="margin:0 0 0.4rem;font-size:1.04rem;">Multiscale <sup>177</sup>Lu vs. <sup>225</sup>Ac Dosimetry</h3>
    <p style="font-size:0.86rem;margin:0 0 0.7rem;">Compare 4-alpha cascade tracks (47–85 µm, ~80–100 keV/µm) vs. beta cross-fire (0.6–1.8 mm), recoil daughter redistribution, and analytical MIRD TAC.</p>
    <a class="lab-play-btn" href="/rpt-multiscale/" target="_blank" rel="noopener" style="text-decoration:none;">Launch Multiscale RPT ↗</a>
  </article>

  <article class="physics-lab-card" style="margin:0;padding:1.05rem 1.15rem;">
    <p class="lab-kicker" style="margin-bottom:0.3rem;">RADIATION TRANSPORT · ANALOG MC</p>
    <h3 style="margin:0 0 0.4rem;font-size:1.04rem;">3D Monte Carlo Particle Transport</h3>
    <p style="font-size:0.86rem;margin:0 0 0.7rem;">Drag-to-orbit 3D Water/Lung/Bone phantom demonstrating 100 keV / 1.25 MeV / 6 MeV Photoelectric, Compton, Pair Production tracks &amp; emerging PDD buildup.</p>
    <a class="lab-play-btn" href="/mc-3d/" target="_blank" rel="noopener" style="text-decoration:none;">Launch 3D Monte Carlo ↗</a>
  </article>

  <article class="physics-lab-card" style="margin:0;padding:1.05rem 1.15rem;">
    <p class="lab-kicker" style="margin-bottom:0.3rem;">MEDICAL IMAGING · ZERO-PHI SYNTHETIC PHANTOM</p>
    <h3 style="margin:0 0 0.4rem;font-size:1.04rem;">Tri-Planar CT &amp; Isodose Overlay Viewer</h3>
    <p style="font-size:0.86rem;margin:0 0 0.7rem;">Synchronized Axial, Sagittal &amp; Coronal views with Soft Tissue/Lung/Bone windowing, colorblind-safe Inferno dose wash, 95/80/50% contours &amp; live HU/Gy probe.</p>
    <a class="lab-play-btn" href="/phantom-viewer/" target="_blank" rel="noopener" style="text-decoration:none;">Launch Phantom Viewer ↗</a>
  </article>
</div>

<h2 id="labs-2d">Paper-Backed Interactive Labs &amp; 3b1b Animated Math Explainers</h2>
<p>Each interactive 2D laboratory on <a href="/research/">/research/</a> pairs real-time parameter sliders with a lightweight (&lt; 0.8 MB) <strong>3Blue1Brown-style ManimCE animated explainer</strong> breaking down the governing medical physics equations.</p>

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:1rem;margin-bottom:2rem;">
  <article class="physics-lab-card" style="margin:0;padding:1rem 1.15rem;">
    <p class="lab-kicker" style="margin-bottom:0.3rem;">LAB 01 · PUBLISHED DATA &amp; PRECOMPUTED MC</p>
    <h3 style="margin:0 0 0.35rem;font-size:1.02rem;">Beyond TG-43: <code>egs_brachy</code> vs. Water</h3>
    <p style="font-size:0.86rem;margin:0 0 0.6rem;">AAPM TG-43U1 line-source formalism vs. heterogeneous pelvic MC across 12 HDR cervical fractions (<em>JACMP</em> 2025 &amp; 2026).</p>
    <a class="doi-link" href="/research/#lab-brachy">Open Lab 01 &amp; 3b1b Video →</a>
  </article>

  <article class="physics-lab-card" style="margin:0;padding:1rem 1.15rem;">
    <p class="lab-kicker" style="margin-bottom:0.3rem;">LAB 02 · PRECOMPUTED MC · RPOR 2019</p>
    <h3 style="margin:0 0 0.35rem;font-size:1.02rem;">Small-Field Air-Cavity LCPE &amp; Re-Buildup</h3>
    <p style="font-size:0.86rem;margin:0 0 0.6rem;">6 MV lateral charged-particle equilibrium loss across a 4 cm head-and-neck air cavity (5×5 to 1×1 cm²; EGSnrc vs. CCC).</p>
    <a class="doi-link" href="/research/#lab-aircavity">Open Lab 02 &amp; 3b1b Video →</a>
  </article>

  <article class="physics-lab-card" style="margin:0;padding:1rem 1.15rem;">
    <p class="lab-kicker" style="margin-bottom:0.3rem;">LAB 03 · ANALYTICAL MODEL · JKSUS 2023</p>
    <h3 style="margin:0 0 0.35rem;font-size:1.02rem;">1D Gamma Index Radiotherapy QA Explorer</h3>
    <p style="font-size:0.86rem;margin:0 0 0.6rem;">Interactive DD/DTA tolerance explorer (3%/2 mm AAPM TG-218) + geometric acceptance-ellipse ManimCE explainer.</p>
    <a class="doi-link" href="/research/#lab-gamma">Open Lab 03 &amp; 3b1b Video →</a>
  </article>

  <article class="physics-lab-card" style="margin:0;padding:1rem 1.15rem;">
    <p class="lab-kicker" style="margin-bottom:0.3rem;">LAB 04 · PUBLISHED DATA · FRONTIERS 2025</p>
    <h3 style="margin:0 0 0.35rem;font-size:1.02rem;"><sup>177</sup>Lu-PSMA Predicted Dosimetry &amp; BED</h3>
    <p style="font-size:0.86rem;margin:0 0 0.6rem;">Dynamic <sup>18</sup>F-DCFPyL PET Logan Plot &amp; Lea–Catcheside BED (G ≈ 0.00928) across avidity scenarios at 3.7–10.0 GBq.</p>
    <a class="doi-link" href="/research/#lab-rpt">Open Lab 04 &amp; 3b1b Video →</a>
  </article>

  <article class="physics-lab-card" style="margin:0;padding:1rem 1.15rem;">
    <p class="lab-kicker" style="margin-bottom:0.3rem;">LAB 05 · PUBLISHED DATA · JACMP 2025</p>
    <h3 style="margin:0 0 0.35rem;font-size:1.02rem;">Stratified Daily MV-CBCT ΔNTCP &amp; EAR</h3>
    <p style="font-size:0.86rem;margin:0 0 0.6rem;">5 vs. 10 MU Halcyon MV-CBCT imaging dose, Schneider plateau OED/EAR, and age-stratified guidance across 67 patients.</p>
    <a class="doi-link" href="/research/#lab-cbct">Open Lab 05 &amp; 3b1b Video →</a>
  </article>
</div>

<h2 id="calculators">Educational Medical Physics Calculators &amp; Reference Workbenches</h2>
<p>Zero-login, 100% client-side interactive calculators and reference matrices built for medical physics education and protocol comparison (zero PHI; non-clinical educational use).</p>

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(265px,1fr));gap:0.95rem;margin-bottom:1.5rem;">
  <article class="physics-lab-card" style="margin:0;padding:0.95rem 1.1rem;">
    <p class="lab-kicker" style="margin-bottom:0.25rem;">THERANOSTICS · EANM 2022 · MIRD 20/21 · ICRP 107</p>
    <h3 style="margin:0 0 0.35rem;font-size:1rem;"><sup>177</sup>Lu &amp; <sup>161</sup>Tb Theranostics Workbench (STP, MTP &amp; BED)</h3>
    <p style="font-size:0.85rem;margin:0 0 0.55rem;">3-tab RPT dosimetry suite: MTP SPECT TAC &amp; MIRD dose (with physical-decay ceiling), STP Hänscheid vs. Madsen error map (exact &plusmn;10% window 0.764–2.437), and Lea–Catcheside BED + EBRT.</p>
    <a class="doi-link" href="/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/">Launch 177Lu / 161Tb Workbench →</a>
  </article>

  <article class="physics-lab-card" style="margin:0;padding:0.95rem 1.1rem;">
    <p class="lab-kicker" style="margin-bottom:0.25rem;">SBRT PLAN QUALITY · RTOG 0813 / 0915 · ICRU 91</p>
    <h3 style="margin:0 0 0.35rem;font-size:1rem;">SBRT Plan Quality, <em>R</em><sub>50%</sub>, <em>D</em><sub>2cm</sub> &amp; Paddick CI</h3>
    <p style="font-size:0.85rem;margin:0 0 0.55rem;">Exact 11-bin RTOG 0813/0915 linear interpolation for <em>R</em><sub>50%</sub> and <em>D</em><sub>2cm</sub> (1.8–163 cc), Paddick CI (PCI), RTOG CI, and Gradient Index (GI) evaluator.</p>
    <a class="doi-link" href="/research/sbrt-plan-quality-rtog-0813-0915-paddick-calculator/">Launch SBRT Quality Calculator →</a>
  </article>

  <article class="physics-lab-card" style="margin:0;padding:0.95rem 1.1rem;">
    <p class="lab-kicker" style="margin-bottom:0.25rem;">OAR CONSTRAINTS · TG-101 / HYTEC / QUANTEC</p>
    <h3 style="margin:0 0 0.35rem;font-size:1rem;">OAR Dose Constraints Lookup (SBRT &amp; Conventional)</h3>
    <p style="font-size:0.85rem;margin:0 0 0.55rem;">22-organ normal tissue lookup comparing AAPM TG-101 (1/3/5 fx; ≤ 0.035 cc point max), HyTEC CNS/Spine updates (Brain V<sub>12Gy</sub>, Thecal Sac 25.3 Gy, Optic), and QUANTEC limits.</p>
    <a class="doi-link" href="/research/sbrt-conventional-oar-dose-constraints/">Launch OAR Constraints Lookup →</a>
  </article>

  <article class="physics-lab-card" style="margin:0;padding:0.95rem 1.1rem;">
    <p class="lab-kicker" style="margin-bottom:0.25rem;">BRACHYTHERAPY &amp; RPT · 14 NUDAT 3 ISOTOPES</p>
    <h3 style="margin:0 0 0.35rem;font-size:1rem;">Brachytherapy &amp; RPT Decay, <em>S<sub>K</sub></em> &amp; MIRD Calculator</h3>
    <p style="font-size:0.85rem;margin:0 0 0.55rem;">Forward/back-decay for 14 isotopes (<sup>192</sup>Ir, <sup>177</sup>Lu, <sup>225</sup>Ac, <sup>125</sup>I), TG-43U1 Air-Kerma Strength converter, HDR exchange estimator, and MIRD Pamphlet 21 <em>Ã</em> &amp; <em>T</em><sub>eff</sub>.</p>
    <a class="doi-link" href="/research/brachytherapy-radiotheranostics-decay-calculator/">Launch Decay Calculator →</a>
  </article>

  <article class="physics-lab-card" style="margin:0;padding:0.95rem 1.1rem;">
    <p class="lab-kicker" style="margin-bottom:0.25rem;">REFERENCE DOSIMETRY · TG-51 (2014) ↔ TRS-398 (2024)</p>
    <h3 style="margin:0 0 0.35rem;font-size:1rem;">AAPM TG-51 vs. IAEA TRS-398 Dosimetry Calculator</h3>
    <p style="font-size:0.85rem;margin:0 0 0.55rem;">Side-by-side MV photon reference dosimetry (22 °C vs 20 °C <em>P</em><sub>TP</sub>/<em>k</em><sub><em>T,P</em></sub>, sign-safe <em>P</em><sub>pol</sub>, <em>P</em><sub>ion</sub> vs quadratic <em>k<sub>s</sub></em>, Table I <em>k<sub>Q</sub></em> polynomials, FFF &amp; ISL).</p>
    <a class="doi-link" href="/research/aapm-tg51-iaea-trs398-dosimetry-workbench/">Launch Dosimetry Calculator →</a>
  </article>

  <article class="physics-lab-card" style="margin:0;padding:0.95rem 1.1rem;">
    <p class="lab-kicker" style="margin-bottom:0.25rem;">LINAC QA · TG-142 / TG-198 / MPPG 8.b</p>
    <h3 style="margin:0 0 0.35rem;font-size:1rem;">Interactive LINAC QA Tolerance &amp; Action Explorer</h3>
    <p style="font-size:0.85rem;margin:0 0 0.55rem;">30-test side-by-side TG-142 vs. MPPG 8.b explorer with Changed-in-8.b filter, Elekta Versa HD vs. Varian Halcyon notes, and 6 physics troubleshooting cases.</p>
    <a class="doi-link" href="/research/aapm-tg142-tg198-mppg8b-linac-qa-tolerances/">Launch QA Explorer →</a>
  </article>

  <article class="physics-lab-card" style="margin:0;padding:0.95rem 1.1rem;">
    <p class="lab-kicker" style="margin-bottom:0.25rem;">RADIOBIOLOGY · LQ / GEC-ESTRO / RCR 2019</p>
    <h3 style="margin:0 0 0.35rem;font-size:1rem;">BED, EQD2, EBRT-HDR Boost &amp; Gap Compensation</h3>
    <p style="font-size:0.85rem;margin:0 0 0.55rem;">Linear-Quadratic BED/EQD2 &amp; isoeffective converter, multi-phase EBRT + HDR brachytherapy &amp; re-irradiation recovery, and RCR/Dale treatment gap compensation.</p>
    <a class="doi-link" href="/research/bed-eqd2-gap-compensation-radiobiology-calculator/">Launch Radiobiology Calculator →</a>
  </article>
</div>

<h2 id="software">Open-Source Software &amp; Scientific Toolkits (GitHub)</h2>
<p>Reproducible Python, MATLAB, and clinical workflow tools maintained publicly at <a href="https://github.com/thanhtaiphys" target="_blank" rel="noopener">github.com/thanhtaiphys ↗</a>.</p>

<div class="lab-controls" role="group" aria-label="Filter open-source software by domain" id="sw-filter-bar" style="margin-bottom:1rem;">
  <button type="button" class="lab-toggle is-active" data-sw-filter="all">All Toolkits (7)</button>
  <button type="button" class="lab-toggle" data-sw-filter="dosimetry">Dosimetry &amp; MC (5)</button>
  <button type="button" class="lab-toggle" data-sw-filter="clinical">Clinical QA &amp; Planning (2)</button>
</div>

<div id="sw-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:0.95rem;margin-bottom:1.5rem;">
  <article class="physics-lab-card" data-sw-cat="clinical" style="margin:0;padding:0.95rem 1.1rem;">
    <p class="lab-kicker" style="margin-bottom:0.25rem;">WORKFORCE &amp; STAFFING · IPEM 2017 · CI VERIFIED</p>
    <h3 style="margin:0 0 0.35rem;font-size:1rem;"><code>rt-workforce-planner</code></h3>
    <p style="font-size:0.85rem;margin:0 0 0.55rem;">Interactive Global Radiotherapy Equipment &amp; Medical Physics Workforce Planner (2025–2045) and IPEM 2017 Hospital Staffing Calculator.</p>
    <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
      <a class="doi-link" href="https://thanhtaiduong.com/rt-workforce-planner/" target="_blank" rel="noopener">Live App ↗</a>
      <a class="doi-link" href="https://github.com/thanhtaiphys/rt-workforce-planner" target="_blank" rel="noopener">GitHub Repo ↗</a>
      <a class="doi-link" href="https://doi.org/10.5281/zenodo.25363513" target="_blank" rel="noopener">Zenodo DOI ↗</a>
    </div>
  </article>

  <article class="physics-lab-card" data-sw-cat="dosimetry" style="margin:0;padding:0.95rem 1.1rem;">
    <p class="lab-kicker" style="margin-bottom:0.25rem;">IMAGING DOSE &amp; RISK · JACMP 2025 · CI VERIFIED</p>
    <h3 style="margin:0 0 0.35rem;font-size:1rem;"><code>CBCT_Imaging_Analysis</code></h3>
    <p style="font-size:0.85rem;margin:0 0 0.55rem;">Vectorized Python toolkit for calculating NTCP (Logistic/LKB) and Schneider OED/EAR from daily MV-CBCT imaging dose in radiotherapy.</p>
    <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
      <a class="doi-link" href="https://pypi.org/project/cbct-imaging-analysis/" target="_blank" rel="noopener">PyPI ↗</a>
      <a class="doi-link" href="https://github.com/thanhtaiphys/CBCT_Imaging_Analysis" target="_blank" rel="noopener">GitHub Repo ↗</a>
      <a class="doi-link" href="https://doi.org/10.5281/zenodo.25294539" target="_blank" rel="noopener">Zenodo DOI ↗</a>
      <a class="doi-link" href="/research/#lab-cbct">Lab 05</a>
    </div>
  </article>

  <article class="physics-lab-card" data-sw-cat="clinical" style="margin:0;padding:0.95rem 1.1rem;">
    <p class="lab-kicker" style="margin-bottom:0.25rem;">DOSE VERIFICATION QA · JKSUS 2023 · CI VERIFIED</p>
    <h3 style="margin:0 0 0.35rem;font-size:1rem;"><code>1D Gamma Index Software</code></h3>
    <p style="font-size:0.85rem;margin:0 0 0.55rem;">Archival MATLAB GUI plus vectorized Python AAPM TG-218 / Low (1998) companion toolkit for 1D Gamma Index dose verification.</p>
    <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
      <a class="doi-link" href="https://pypi.org/project/gamma1d-rt/" target="_blank" rel="noopener">PyPI ↗</a>
      <a class="doi-link" href="https://github.com/thanhtaiphys/An-open-Source-Software-for-Calculating-1D-Gamma-Index-in-Radiation-Therapy" target="_blank" rel="noopener">GitHub Repo ↗</a>
      <a class="doi-link" href="https://doi.org/10.5281/zenodo.25294541" target="_blank" rel="noopener">Zenodo DOI ↗</a>
      <a class="doi-link" href="/research/#lab-gamma">Lab 03</a>
    </div>
  </article>

  <article class="physics-lab-card" data-sw-cat="dosimetry" style="margin:0;padding:0.95rem 1.1rem;">
    <p class="lab-kicker" style="margin-bottom:0.25rem;">RADIOBIOLOGY · EQD2 / TCP / NTCP · CI VERIFIED</p>
    <h3 style="margin:0 0 0.35rem;font-size:1rem;"><code>Biological-model-for-breast-cancer</code></h3>
    <p style="font-size:0.85rem;margin:0 0 0.55rem;">Self-contained Python radiobiological plan evaluation package (<code>radiobio-plan-eval</code>: EQD2, BED, gEUD, Empirical TCP, LKB NTCP, Paddick CI, ICRU-83 HI).</p>
    <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
      <a class="doi-link" href="https://pypi.org/project/radiobio-plan-eval/" target="_blank" rel="noopener">PyPI ↗</a>
      <a class="doi-link" href="https://github.com/thanhtaiphys/Biological-model-for-breast-cancer" target="_blank" rel="noopener">GitHub Repo ↗</a>
      <a class="doi-link" href="/bed-eqd2/">BED/EQD2 Lab</a>
    </div>
  </article>

  <article class="physics-lab-card" data-sw-cat="dosimetry" style="margin:0;padding:0.95rem 1.1rem;">
    <p class="lab-kicker" style="margin-bottom:0.25rem;">RADIOBIOLOGY · RECTAL CANCER · RPC 2025</p>
    <h3 style="margin:0 0 0.35rem;font-size:1rem;"><code>TCP_Parameter_Study</code></h3>
    <p style="font-size:0.85rem;margin:0 0 0.55rem;">Supplementary data and analysis scripts for 4D Tumor Control Probability (TCP) parameter-space modeling.</p>
    <a class="doi-link" href="https://github.com/thanhtaiphys/TCP_Parameter_Study" target="_blank" rel="noopener">GitHub Repo ↗</a>
  </article>

  <article class="physics-lab-card" data-sw-cat="dosimetry" style="margin:0;padding:0.95rem 1.1rem;">
    <p class="lab-kicker" style="margin-bottom:0.25rem;">MICRODOSIMETRY · TOPAS-nBio · CI VERIFIED</p>
    <h3 style="margin:0 0 0.35rem;font-size:1rem;"><code>DBSCAN_StepByStep_Analyzer</code></h3>
    <p style="font-size:0.85rem;margin:0 0 0.55rem;">Python CLI &amp; GUI phase-space clustering and step-by-step DNA damage analyzer for <code>TOPAS-nBio</code> Monte Carlo microdosimetry simulations.</p>
    <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
      <a class="doi-link" href="https://pypi.org/project/topas-nbio-analyzer/" target="_blank" rel="noopener">PyPI ↗</a>
      <a class="doi-link" href="https://github.com/thanhtaiphys/DBSCAN_StepByStep_Analyzer" target="_blank" rel="noopener">GitHub Repo ↗</a>
    </div>
  </article>

  <article class="physics-lab-card" data-sw-cat="dosimetry" style="margin:0;padding:0.95rem 1.1rem;">
    <p class="lab-kicker" style="margin-bottom:0.25rem;">MONTE CARLO PARSER · EGSnrc · CI VERIFIED</p>
    <h3 style="margin:0 0 0.35rem;font-size:1rem;"><code>3ddoseReading</code></h3>
    <p style="font-size:0.85rem;margin:0 0 0.55rem;">CODATA 2022–verified Python parser, energy deposition calculator, and 2D/1D orthogonal slice visualizer for <code>EGSnrc</code> / <code>DOSXYZnrc</code> <code>.3ddose</code> dose matrices.</p>
    <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
      <a class="doi-link" href="https://pypi.org/project/egsnrc-3ddose/" target="_blank" rel="noopener">PyPI ↗</a>
      <a class="doi-link" href="https://github.com/thanhtaiphys/3ddoseReading" target="_blank" rel="noopener">GitHub Repo ↗</a>
    </div>
  </article>
</div>

<div class="research-note">
  <strong>Featured SBRT Physics Hub:</strong> Launch <a href="/research/sbrt-conventional-oar-dose-constraints/"><strong>22-OAR Dose Constraints (TG-101, HyTEC &amp; QUANTEC) →</strong></a> · <a href="/research/sbrt-plan-quality-rtog-0813-0915-paddick-calculator/"><strong>SBRT Plan Quality (RTOG 0813/0915, Paddick CI &amp; GI) →</strong></a> · <a href="/bed-eqd2/"><strong>Visual BED &amp; EQD2 Lab →</strong></a><br>
  <strong>Explore the full academic profile:</strong> View <a href="/cv/">Curriculum Vitae</a> · <a href="/publications/">69 Publications</a> · <a href="/clinical-experience/">Clinical Practice</a> · <a href="/contact/">Collaborate</a>.
</div>

<details style="margin:1.25rem 0;padding:0.9rem 1.1rem;border:1px solid var(--acad-border,#d7e0ea);border-radius:8px;background:var(--acad-surface-subtle,#f8fafc);color:var(--acad-text,#1e293b);">
  <summary style="cursor:pointer;font-weight:600;color:var(--acad-heading,#1b365d);">Frequently Asked Questions — Open-Source Medical Physics Labs &amp; Archival Citation</summary>
  <div style="margin-top:0.75rem;font-size:0.92rem;line-height:1.6;">
    <p><strong>How can educators and researchers cite this interactive 3D medical physics laboratory suite?</strong><br>
    The complete browser-based laboratory suite is archived on Zenodo under permanent DOI <a href="https://doi.org/10.5281/zenodo.25294923" target="_blank" rel="noopener"><code>10.5281/zenodo.25294923</code></a> (v2026.12, linked to ORCID <code>0000-0001-7276-8105</code>). The companion MV-CBCT NTCP/EAR Python toolkit is archived under DOI <a href="https://doi.org/10.5281/zenodo.25294539" target="_blank" rel="noopener"><code>10.5281/zenodo.25294539</code></a>.</p>
    <p><strong>Do these browser-based simulations require installation, licenses, or patient data?</strong><br>
    No. All 15 interactive medical physics laboratories and 7 standalone educational calculators and reference workbenches run 100% client-side in modern desktop and mobile browsers at zero cost, using exclusively analytical physics models, precomputed Monte Carlo datasets, or published anonymized cohort summary values (zero PHI).</p>
    <p><strong>Which international medical physics standards and peer-reviewed studies underpin these labs?</strong><br>
    Individual labs and educational calculators align with AAPM TG-43, TG-51, TG-101, TG-142, TG-186, TG-198, TG-218, MPPG 8.b, RTOG 0813/0915, ICRU 91, HyTEC, QUANTEC, IAEA TRS-398, EANM (2022), ICRP 107, and MIRD formalisms, directly linking to Dr. Thanh-Tai Duong's published studies in <em>JACMP</em> (2025/2026), <em>Frontiers in Oncology</em> (2025), <em>Physica Medica</em> (2026), <em>Radiation Physics and Chemistry</em> (2025/2026), and <em>Diagnostics</em> (2026).</p>
  </div>
</details>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://thanhtaiduong.com/innovation/#collection",
      "url": "https://thanhtaiduong.com/innovation/",
      "name": "Innovation & Scientific Tools — Interactive 3D Medical Physics Labs",
      "description": "Open-access browser-based 3D WebGL studios, peer-reviewed medical physics laboratories, and open-source software repositories by Thanh-Tai Duong, Ph.D.",
      "inLanguage": "en-US",
      "author": {
        "@id": "https://thanhtaiduong.com/#person"
      },
      "isPartOf": {
        "@id": "https://thanhtaiduong.com/#website"
      },
      "mainEntity": {
        "@id": "https://thanhtaiduong.com/innovation/#software-suite"
      }
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://thanhtaiduong.com/innovation/#software-suite",
      "name": "Interactive 3D Medical Physics Educational Laboratories (ThanhTaiDuong.com)",
      "version": "2026.12",
      "identifier": "https://doi.org/10.5281/zenodo.25294923",
      "sameAs": "https://zenodo.org/records/25294923",
      "codeRepository": "https://github.com/thanhtaiphys/thanhtaiphys.github.io",
      "programmingLanguage": [
        "JavaScript",
        "HTML5",
        "WebGL",
        "Three.js",
        "Python"
      ],
      "runtimePlatform": "Web Browser (Client-Side)",
      "isAccessibleForFree": true,
      "author": {
        "@id": "https://thanhtaiduong.com/#person"
      },
      "hasPart": [
        {
          "@type": "WebApplication",
          "name": "3D VMAT Radiotherapy Studio",
          "url": "https://thanhtaiduong.com/3d-vmat/",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          },
          "applicationCategory": "EducationalApplication",
          "operatingSystem": "Web Browser"
        },
        {
          "@type": "WebApplication",
          "name": "3D HDR Brachytherapy & Pelvic Anatomy (egs_brachy)",
          "url": "https://thanhtaiduong.com/3d-brachy/",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          },
          "applicationCategory": "EducationalApplication",
          "operatingSystem": "Web Browser"
        },
        {
          "@type": "WebApplication",
          "name": "3D 177Lu-PSMA-617 Personalized Radiotheranostics",
          "url": "https://thanhtaiduong.com/3d-rpt/",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          },
          "applicationCategory": "EducationalApplication",
          "operatingSystem": "Web Browser"
        },
        {
          "@type": "WebApplication",
          "name": "Interactive Exploded-View Medical LINAC Anatomy",
          "url": "https://thanhtaiduong.com/linac-anatomy/",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          },
          "applicationCategory": "EducationalApplication",
          "operatingSystem": "Web Browser"
        },
        {
          "@type": "WebApplication",
          "name": "Dynamic Farmer Ionization Chamber & AAPM TG-51",
          "url": "https://thanhtaiduong.com/ion-chamber/",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          },
          "applicationCategory": "EducationalApplication",
          "operatingSystem": "Web Browser"
        },
        {
          "@type": "WebApplication",
          "name": "3D Monte Carlo Particle Transport Sandbox",
          "url": "https://thanhtaiduong.com/mc-3d/",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          },
          "applicationCategory": "EducationalApplication",
          "operatingSystem": "Web Browser"
        },
        {
          "@type": "WebApplication",
          "name": "Aneutronic Proton-Boron-11 Fusion Lawson Criterion Lab",
          "url": "https://thanhtaiduong.com/pb11-fusion/",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          },
          "applicationCategory": "EducationalApplication",
          "operatingSystem": "Web Browser"
        },
        {
          "@type": "WebApplication",
          "name": "Tri-Planar Synthetic Phantom CT & Isodose Overlay Viewer",
          "url": "https://thanhtaiduong.com/phantom-viewer/",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          },
          "applicationCategory": "EducationalApplication",
          "operatingSystem": "Web Browser"
        },
        {
          "@type": "WebApplication",
          "name": "Multilayer Proton, LEO Satellite Shielding & Cyclotron 18F Lab",
          "url": "https://thanhtaiduong.com/proton-shielding/",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          },
          "applicationCategory": "EducationalApplication",
          "operatingSystem": "Web Browser"
        },
        {
          "@type": "WebApplication",
          "name": "4-Qubit Quantum CNN Explorer & MRI Data-Leakage Audit Lab",
          "url": "https://thanhtaiduong.com/quantum-ai/",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          },
          "applicationCategory": "EducationalApplication",
          "operatingSystem": "Web Browser"
        },
        {
          "@type": "WebApplication",
          "name": "Clinical Radiobiology Lab: Poisson-LQ TCP, EBRT+TRT & Hypofractionation",
          "url": "https://thanhtaiduong.com/radiobiology-tcp/",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          },
          "applicationCategory": "EducationalApplication",
          "operatingSystem": "Web Browser"
        },
        {
          "@type": "WebApplication",
          "name": "Interactive 10-Year Research Atlas (2016-2026)",
          "url": "https://thanhtaiduong.com/research-atlas/",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          },
          "applicationCategory": "EducationalApplication",
          "operatingSystem": "Web Browser"
        },
        {
          "@type": "WebApplication",
          "name": "Multiscale Lu-177 vs Ac-225 Dosimetry",
          "url": "https://thanhtaiduong.com/rpt-multiscale/",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          },
          "applicationCategory": "EducationalApplication",
          "operatingSystem": "Web Browser"
        },
        {
          "@type": "WebApplication",
          "name": "Dynamic 120-Leaf MLC & VMAT 4D Delivery",
          "url": "https://thanhtaiduong.com/vmat-4d/",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          },
          "applicationCategory": "EducationalApplication",
          "operatingSystem": "Web Browser"
        },
        {
          "@type": "WebApplication",
          "name": "Interactive BED & EQD2 Calculator (EBRT + HDR Brachytherapy)",
          "url": "https://thanhtaiduong.com/bed-eqd2/",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          },
          "applicationCategory": "EducationalApplication",
          "operatingSystem": "Web Browser"
        },
        {
          "@type": "WebApplication",
          "name": "Global Radiotherapy Equipment & Medical Physics Workforce Planner (2025-2045)",
          "url": "https://thanhtaiduong.com/rt-workforce-planner/",
          "identifier": "https://doi.org/10.5281/zenodo.25363513",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          },
          "applicationCategory": "EducationalApplication",
          "operatingSystem": "Web Browser"
        }
      ]
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://thanhtaiduong.com/innovation/#cbct-analysis",
      "name": "CBCT_Imaging_Analysis",
      "codeRepository": "https://github.com/thanhtaiphys/CBCT_Imaging_Analysis",
      "identifier": "https://doi.org/10.5281/zenodo.25294539",
      "programmingLanguage": "Python",
      "license": "https://opensource.org/licenses/MIT",
      "author": {
        "@id": "https://thanhtaiduong.com/#person"
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://thanhtaiduong.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Innovation & Scientific Tools",
          "item": "https://thanhtaiduong.com/innovation/"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How can educators and researchers cite this interactive 3D medical physics laboratory suite?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The complete browser-based laboratory suite is archived on Zenodo under permanent DOI 10.5281/zenodo.25294923 (v2026.12, linked to ORCID 0000-0001-7276-8105). The companion MV-CBCT NTCP/EAR Python toolkit is archived under DOI 10.5281/zenodo.25294539."
          }
        },
        {
          "@type": "Question",
          "name": "Do these browser-based simulations require installation, licenses, or patient data?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. All 15 interactive medical physics laboratories and 7 standalone educational calculators and reference workbenches run 100% client-side in modern desktop and mobile browsers at zero cost, using exclusively analytical physics models, precomputed Monte Carlo datasets, or published anonymized cohort summary values (zero PHI)."
          }
        },
        {
          "@type": "Question",
          "name": "Which international medical physics standards and peer-reviewed studies underpin these labs?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Individual labs and educational calculators align with AAPM TG-43, TG-51, TG-101, TG-142, TG-186, TG-198, TG-218, MPPG 8.b, RTOG 0813/0915, ICRU 91, HyTEC, QUANTEC, IAEA TRS-398, EANM (2022), ICRP 107, and MIRD formalisms, directly linking to Dr. Thanh-Tai Duong's published studies in JACMP (2025/2026), Frontiers in Oncology (2025), Physica Medica (2026), Radiation Physics and Chemistry (2025/2026), and Diagnostics (2026)."
          }
        }
      ]
    }
  ]
}
</script>

<script>
document.addEventListener('DOMContentLoaded', function () {
  var bar = document.getElementById('sw-filter-bar');
  var grid = document.getElementById('sw-grid');
  if (!bar || !grid) return;
  var btns = bar.querySelectorAll('[data-sw-filter]');
  var cards = grid.querySelectorAll('[data-sw-cat]');
  btns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-sw-filter');
      btns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      cards.forEach(function (c) {
        c.style.display = (f === 'all' || c.getAttribute('data-sw-cat') === f) ? '' : 'none';
      });
    });
  });
});
</script>
