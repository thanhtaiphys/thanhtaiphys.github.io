---
layout: single
title: "Innovation & Scientific Tools"
permalink: /innovation/
author_profile: true
description: "Medical Physics Innovation Hub by Thanh-Tai Duong, Ph.D.: 15 interactive 3D/2D labs, 7 educational protocol calculators, and 7 open-source GitHub toolkits (5 on PyPI)."
---

This hub unites **15 standalone browser-based 3D/2D medical physics laboratories**, **7 educational protocol calculators**, **5 paper-backed ManimCE math explainers**, and **7 open-source software repositories (5 MIT packages on PyPI)**.

<div class="innov-disclaimer">
  <strong>Educational &amp; Research Scope:</strong> All interactive labs, calculators, and scripts run 100% client-side using synthetic phantoms or published summary equations (zero PHI). They are <em>not</em> clinical treatment planning or dose-calculation engines.
  <details>
    <summary>Archival Zenodo Software &amp; Dataset DOIs (4 Permanent Citable Records)</summary>
    <p style="margin:0.45rem 0 0;">
      3D Labs Suite: <a href="https://doi.org/10.5281/zenodo.25294923" target="_blank" rel="noopener"><code>10.5281/zenodo.25294923</code> ↗</a> ·
      <code>CBCT_Imaging_Analysis</code>: <a href="https://doi.org/10.5281/zenodo.25294539" target="_blank" rel="noopener"><code>10.5281/zenodo.25294539</code> ↗</a> ·
      <code>rt-workforce-planner</code>: <a href="https://doi.org/10.5281/zenodo.25363513" target="_blank" rel="noopener"><code>10.5281/zenodo.25363513</code> ↗</a> ·
      <code>1D Gamma</code>: <a href="https://doi.org/10.5281/zenodo.25294541" target="_blank" rel="noopener"><code>10.5281/zenodo.25294541</code> ↗</a>
    </p>
  </details>
</div>

<div class="innov-toolbar" aria-label="Search and filter innovation tools">
  <input id="innov-search" class="innov-search" type="search" placeholder="Search tools, standards (TG-51, TG-142, SBRT, Lu-177, EGSnrc, PyPI)…" autocomplete="off" aria-label="Search innovation hub tools">
  <div id="innov-filter-pills" class="innov-filter-pills" role="group" aria-label="Filter innovation hub by category">
    <button type="button" class="lab-toggle is-active" data-innov-cat="all" aria-pressed="true">All Tools</button>
    <button type="button" class="lab-toggle" data-innov-cat="studios" aria-pressed="false">3D Studios (3)</button>
    <button type="button" class="lab-toggle" data-innov-cat="calculators" aria-pressed="false">Protocol Calculators (7)</button>
    <button type="button" class="lab-toggle" data-innov-cat="research-labs" aria-pressed="false">Research Labs (6)</button>
    <button type="button" class="lab-toggle" data-innov-cat="equipment" aria-pressed="false">Equipment &amp; MC (6)</button>
    <button type="button" class="lab-toggle" data-innov-cat="labs-2d" aria-pressed="false">2D Labs &amp; 3b1b (5)</button>
    <button type="button" class="lab-toggle" data-innov-cat="software" aria-pressed="false">Open-Source &amp; PyPI (7)</button>
  </div>
  <p id="innov-count" class="innov-count" aria-live="polite"></p>
</div>

<section data-innov-section="studios">
  <h2 id="studios-3d">Interactive 3D WebGL Studios</h2>
  <p>Client-side Three.js 3D visualizations with 360° orbit, light/dark support, WebGL fallbacks, and direct links to peer-reviewed studies.</p>
  <div class="innov-grid">
    <article class="innov-card" data-innov-item data-cat="studios" data-q="3d vmat halcyon versa hd linac isodose mlc compton adaptive radiotherapy">
      <img class="innov-thumb" src="/images/labs/3d-vmat-halcyon-adaptive-radiotherapy.webp" width="1200" height="675" loading="eager" decoding="async" alt="3D VMAT Halcyon and Versa HD linear accelerator volumetric isodose studio">
      <div class="innov-card-body">
        <p class="lab-kicker">3D STUDIO 01 · EDUCATIONAL SIMULATION</p>
        <h3>3D VMAT Linac &amp; Volumetric Isodose Sculpting</h3>
        <p class="innov-desc">Switch between <strong>Varian Halcyon™ O-Ring</strong> and <strong>Elekta Versa HD C-Arm</strong> platforms to inspect dynamic MLC modulation, 95%/80%/50% isodose shells, and Compton scatter.</p>
        <div class="innov-actions">
          <a class="lab-play-btn" href="/3d-vmat/" target="_blank" rel="noopener">Launch 3D VMAT ↗</a>
          <a class="doi-link" href="/research/#lab-3d-vmat">Embedded View</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="studios" data-q="3d brachytherapy hdr tg-43 egs_brachy utrecht ir-192 cervical jacmp">
      <img class="innov-thumb" src="/images/labs/3d-egs-brachy-hdr-cervical-dosimetry.webp" width="1200" height="675" loading="eager" decoding="async" alt="3D Beyond TG-43 egs_brachy HDR cervical brachytherapy studio">
      <div class="innov-card-body">
        <p class="lab-kicker">3D STUDIO 02 · PRECOMPUTED MC · JACMP 2025/2026</p>
        <h3>Beyond TG-43: 3D <code>egs_brachy</code> HDR Brachytherapy</h3>
        <p class="innov-desc">Visualize Utrecht tandem-and-ovoids <sup>192</sup>Ir pear-shaped isodose contraction across pelvic cortical bone and rectal air (HR-CTV D<sub>90</sub> −7.9% vs. TG-43).</p>
        <div class="innov-actions">
          <a class="lab-play-btn" href="/3d-brachy/" target="_blank" rel="noopener">Launch 3D Brachy ↗</a>
          <a class="doi-link" href="https://doi.org/10.1002/acm2.70144" target="_blank" rel="noopener">JACMP 2025 ↗</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="studios" data-q="3d rpt lu-177 177lu psma voxel dosimetry pet spect logan egs_mird frontiers">
      <img class="innov-thumb" src="/images/labs/3d-177lu-psma-voxel-dosimetry.webp" width="1200" height="675" loading="eager" decoding="async" alt="3D 177Lu-PSMA-617 personalized voxel dosimetry studio">
      <div class="innov-card-body">
        <p class="lab-kicker">3D STUDIO 03 · PUBLISHED DATA · FRONTIERS 2025</p>
        <h3>3D Pre-Treatment <sup>177</sup>Lu-PSMA-617 Voxel Dosimetry</h3>
        <p class="innov-desc">Compare all <strong>6 IGPC-2 patients</strong> using 22-min dynamic <sup>18</sup>F-DCFPyL PET/CT Logan LDV (R² = 0.999973) + <code>egs_mird</code> predicted dosimetry vs. 3-day SPECT.</p>
        <div class="innov-actions">
          <a class="lab-play-btn" href="/3d-rpt/" target="_blank" rel="noopener">Launch 3D RPT ↗</a>
          <a class="doi-link" href="https://doi.org/10.3389/fonc.2025.1600821" target="_blank" rel="noopener">Frontiers 2025 ↗</a>
        </div>
      </div>
    </article>
  </div>
</section>

<section data-innov-section="calculators">
  <h2 id="calculators">Educational Clinical Protocol Calculators (7 Workbenches)</h2>
  <p>Zero-login, 100% client-side reference calculators aligned with AAPM, IAEA, RTOG, HyTEC, EANM, MIRD, and RCR standards.</p>
  <div class="innov-grid">
    <article class="innov-card" data-innov-item data-cat="calculators" data-q="lu-177 177lu tb-161 161tb theranostics stp mtp bed eanm mird hanscheid madsen spect">
      <div class="innov-card-body">
        <p class="lab-kicker">THERANOSTICS · EANM 2022 · MIRD 20/21 · ICRP 107</p>
        <h3><sup>177</sup>Lu &amp; <sup>161</sup>Tb Theranostics Workbench (STP, MTP &amp; BED)</h3>
        <p class="innov-desc">3-tab RPT dosimetry suite: MTP SPECT TAC &amp; MIRD dose (with physical-decay ceiling), STP Hänscheid vs. Madsen error map (±10% window t/T<sub>eff</sub> = 0.764–2.437), and Lea–Catcheside BED + EBRT.</p>
        <div class="innov-actions">
          <a class="lab-play-btn" href="/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/">Launch Workbench →</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="calculators" data-q="sbrt plan quality rtog 0813 0915 r50 d2cm paddick ci gradient index icru 91">
      <div class="innov-card-body">
        <p class="lab-kicker">SBRT PLAN QUALITY · RTOG 0813 / 0915 · ICRU 91</p>
        <h3>SBRT Plan Quality, <em>R</em><sub>50%</sub>, <em>D</em><sub>2cm</sub> &amp; Paddick CI</h3>
        <p class="innov-desc">Exact 11-bin RTOG 0813/0915 linear interpolation for <em>R</em><sub>50%</sub> and <em>D</em><sub>2cm</sub> (1.8–163 cc), Paddick CI (PCI), RTOG CI, and Gradient Index (GI) evaluator.</p>
        <div class="innov-actions">
          <a class="lab-play-btn" href="/research/sbrt-plan-quality-rtog-0813-0915-paddick-calculator/">Launch Calculator →</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="calculators" data-q="sbrt oar dose constraints tg-101 hytec quantec 22 organs brain v12 thecal sac optic">
      <div class="innov-card-body">
        <p class="lab-kicker">OAR CONSTRAINTS · TG-101 / HYTEC / QUANTEC</p>
        <h3>22-OAR Dose Constraints Lookup (SBRT &amp; Conventional)</h3>
        <p class="innov-desc">22-organ normal tissue lookup comparing AAPM TG-101 (1/3/5 fx; ≤ 0.035 cc point max), HyTEC CNS/Spine updates (Brain V<sub>12Gy</sub>, Thecal Sac 25.3 Gy, Optic), and QUANTEC limits.</p>
        <div class="innov-actions">
          <a class="lab-play-btn" href="/research/sbrt-conventional-oar-dose-constraints/">Launch OAR Lookup →</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="calculators" data-q="linac qa tg-142 tg-198 mppg 8.b tolerances daily monthly annual versa hd halcyon">
      <div class="innov-card-body">
        <p class="lab-kicker">LINAC QA · TG-142 / TG-198 / MPPG 8.b</p>
        <h3>Interactive LINAC QA Tolerance &amp; Action Explorer</h3>
        <p class="innov-desc">30-test side-by-side TG-142 vs. MPPG 8.b explorer with Changed-in-8.b filter, Elekta Versa HD vs. Varian Halcyon notes, and 6 physics troubleshooting cases.</p>
        <div class="innov-actions">
          <a class="lab-play-btn" href="/research/aapm-tg142-tg198-mppg8b-linac-qa-tolerances/">Launch QA Explorer →</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="calculators" data-q="tg-51 trs-398 reference dosimetry mv photon fff ptp ktp ppol pion ks kq calibration">
      <div class="innov-card-body">
        <p class="lab-kicker">REFERENCE DOSIMETRY · TG-51 (2014) ↔ TRS-398 (2024)</p>
        <h3>AAPM TG-51 vs. IAEA TRS-398 Dosimetry Calculator</h3>
        <p class="innov-desc">Side-by-side MV photon reference dosimetry (22 °C vs. 20 °C <em>P</em><sub>TP</sub>/<em>k</em><sub><em>T,P</em></sub>, sign-safe <em>P</em><sub>pol</sub>, <em>P</em><sub>ion</sub> vs. quadratic <em>k<sub>s</sub></em>, Table I <em>k<sub>Q</sub></em> polynomials, FFF &amp; ISL).</p>
        <div class="innov-actions">
          <a class="lab-play-btn" href="/research/aapm-tg51-iaea-trs398-dosimetry-workbench/">Launch Dosimetry Tool →</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="calculators" data-q="brachytherapy rpt decay air kerma sk mird nudat ir-192 lu-177 ac-225 i-125">
      <div class="innov-card-body">
        <p class="lab-kicker">BRACHYTHERAPY &amp; RPT · 14 NUDAT 3 ISOTOPES</p>
        <h3>Brachytherapy &amp; RPT Decay, <em>S<sub>K</sub></em> &amp; MIRD Calculator</h3>
        <p class="innov-desc">Forward/back-decay for 14 isotopes (<sup>192</sup>Ir, <sup>177</sup>Lu, <sup>225</sup>Ac, <sup>125</sup>I), TG-43U1 Air-Kerma Strength converter, HDR exchange estimator, and MIRD Pamphlet 21 <em>Ã</em> &amp; <em>T</em><sub>eff</sub>.</p>
        <div class="innov-actions">
          <a class="lab-play-btn" href="/research/brachytherapy-radiotheranostics-decay-calculator/">Launch Decay Tool →</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="calculators" data-q="bed eqd2 gap compensation radiobiology lq gec-estro rcr ebrt hdr re-irradiation">
      <div class="innov-card-body">
        <p class="lab-kicker">RADIOBIOLOGY · LQ / GEC-ESTRO / RCR 2019</p>
        <h3>BED, EQD2, EBRT-HDR Boost &amp; Gap Compensation</h3>
        <p class="innov-desc">Linear-Quadratic BED/EQD2 &amp; isoeffective converter, multi-phase EBRT + HDR brachytherapy &amp; re-irradiation recovery, and RCR/Dale treatment gap compensation.</p>
        <div class="innov-actions">
          <a class="lab-play-btn" href="/research/bed-eqd2-gap-compensation-radiobiology-calculator/">Launch Radiobiology Tool →</a>
        </div>
      </div>
    </article>
  </div>
</section>

<section data-innov-section="research-labs">
  <h2 id="paper-labs-2026">Interactive Published Research Labs (6 Standalone Apps)</h2>
  <p>Standalone visual explorers built directly from Dr. Thanh-Tai Duong's 2016–2026 peer-reviewed archive and GEC-ESTRO/LQ formalisms.</p>
  <div class="innov-grid">
    <article class="innov-card" data-innov-item data-cat="research-labs" data-q="bed eqd2 standalone visual calculator ebrt hdr gec-estro oar">
      <img class="innov-thumb" src="/images/labs/bed-eqd2-calculator-ebrt-hdr-brachytherapy.webp" width="1200" height="675" loading="lazy" decoding="async" alt="Visual BED and EQD2 standalone calculator for EBRT and HDR brachytherapy">
      <div class="innov-card-body">
        <p class="lab-kicker">STANDALONE LAB · GEC-ESTRO &amp; LQ MODEL</p>
        <h3>Visual BED &amp; EQD2 Calculator (EBRT + HDR)</h3>
        <p class="innov-desc">Dedicated single-screen BED/EQD2 visual workbench for combined EBRT + HDR brachytherapy summation, OAR EQD2<sub>3</sub> tracking, and isoeffective schedules.</p>
        <div class="innov-actions">
          <a class="lab-play-btn" href="/bed-eqd2/" target="_blank" rel="noopener">Launch BED/EQD2 Lab ↗</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="research-labs" data-q="proton shielding leo satellite cyclotron 18f phits isotopia concrete iron polyethylene">
      <img class="innov-thumb" src="/images/labs/phits-multilayer-proton-shielding-mc.webp" width="1200" height="675" loading="lazy" decoding="async" alt="PHITS multilayer proton and LEO satellite shielding Monte Carlo lab">
      <div class="innov-card-body">
        <p class="lab-kicker">PHITS &amp; ISOTOPIA · PAPERS [52, 65, 66, 67]</p>
        <h3>Multilayer Proton, LEO Satellite &amp; <sup>18</sup>F Lab</h3>
        <p class="innov-desc">Exploded-view Concrete–Iron–PE, 10% Nd-Concrete, and LEO Al–Pb–PE proton barriers (50–250 MeV) plus cyclotron <sup>18</sup>O(p,n)<sup>18</sup>F target optimization (3–30 MeV).</p>
        <div class="innov-actions">
          <a class="lab-play-btn" href="/proton-shielding/" target="_blank" rel="noopener">Launch Shielding &amp; ¹⁸F Lab ↗</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="research-labs" data-q="radiobiology poisson lq tcp ntcp ebrt trt ha-wbrt rectal cancer">
      <img class="innov-thumb" src="/images/labs/radiobiology-poisson-lq-tcp-ntcp-lab.webp" width="1200" height="675" loading="lazy" decoding="async" alt="Clinical radiobiology Poisson-LQ TCP, NTCP and EBRT+TRT lab">
      <div class="innov-card-body">
        <p class="lab-kicker">CLINICAL RADIOBIOLOGY · PAPERS [40, 51, 61]</p>
        <h3>Poisson-LQ TCP, EBRT+TRT &amp; HA-WBRT Lab</h3>
        <p class="innov-desc">Interactive rectal cancer Poisson-LQ TCP sensitivity (<em>RPC</em> 2025), combined EBRT + 1/4-dose TRT BED (<em>JNM</em> 2024), and HA-WBRT (<em>Cancers</em> 2025).</p>
        <div class="innov-actions">
          <a class="lab-play-btn" href="/radiobiology-tcp/" target="_blank" rel="noopener">Launch Radiobiology Lab ↗</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="research-labs" data-q="research atlas 69 papers 2016 2026 interactive publication clusters timeline">
      <div class="innov-card-body">
        <p class="lab-kicker">RESEARCH ATLAS · 2016–2026 (69 PEER-REVIEWED OUTPUTS)</p>
        <h3>Interactive 10-Year Research Atlas</h3>
        <p class="innov-desc">Explore all 69 peer-reviewed outputs across 8 thematic clusters with a live 2016–2026 timeline, keyword search, and direct links to matching interactive labs.</p>
        <div class="innov-actions">
          <a class="lab-play-btn" href="/research-atlas/" target="_blank" rel="noopener">Launch Research Atlas ↗</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="research-labs" data-q="quantum ai qcnn 4-qubit mri brain tumor leakage diagnostics 2026">
      <div class="innov-card-body">
        <p class="lab-kicker">QUANTUM MEDICAL AI · DIAGNOSTICS 2026 [57, 60, 69]</p>
        <h3>4-Qubit QCNN &amp; Data-Leakage Audit Lab</h3>
        <p class="innov-desc">Exact 4-qubit variational statevector simulator (RY/CNOT) paired with our 7,200-MRI brain tumor ablation &amp; data-leakage audit (DOI 10.3390/diagnostics16213485).</p>
        <div class="innov-actions">
          <a class="lab-play-btn" href="/quantum-ai/" target="_blank" rel="noopener">Launch Quantum AI Lab ↗</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="research-labs" data-q="aneutronic fusion p-11b proton boron lawson criterion bremsstrahlung frontiers 2026">
      <div class="innov-card-body">
        <p class="lab-kicker">ANEUTRONIC FUSION · FRONT. NUCL. ENG. 2026 [59]</p>
        <h3>p-<sup>11</sup>B Fusion Lawson Criterion Explorer</h3>
        <p class="innov-desc">Explore ion temperature (75–500 keV) and T<sub>e</sub>/T<sub>i</sub> hot-ion power balance comparing fusion gain vs. bremsstrahlung losses (DOI 10.3389/fnuen.2026.1714531).</p>
        <div class="innov-actions">
          <a class="lab-play-btn" href="/pb11-fusion/" target="_blank" rel="noopener">Launch p-¹¹B Fusion Lab ↗</a>
        </div>
      </div>
    </article>
  </div>
</section>

<section data-innov-section="equipment">
  <h2 id="equipment-labs">Equipment Anatomy, Imaging &amp; Particle Transport Labs (6 Apps)</h2>
  <p>Interactive technical cutaways, AAPM TG-51 detector physics, 4D respiratory VMAT kinematics, multiscale <sup>177</sup>Lu/<sup>225</sup>Ac microdosimetry, and 3D analog Monte Carlo transport.</p>
  <div class="innov-grid">
    <article class="innov-card" data-innov-item data-cat="equipment" data-q="linac anatomy exploded view treatment head waveguide flattening filter fff electron tg-142">
      <img class="innov-thumb" src="/images/labs/exploded-medical-linac-head-anatomy.webp" width="1200" height="675" loading="lazy" decoding="async" alt="Exploded-view medical LINAC treatment head cutaway">
      <div class="innov-card-body">
        <p class="lab-kicker">EQUIPMENT ANATOMY · AAPM TG-142</p>
        <h3>Exploded-View Medical LINAC Head</h3>
        <p class="innov-desc">Continuous explode slider across 7 C-arm sub-assemblies, 6 MV FF / 6 MV FFF / 9 MeV electron mode toggle (auto-retracts target), and TG-142 QA inspector.</p>
        <div class="innov-actions">
          <a class="lab-play-btn" href="/linac-anatomy/" target="_blank" rel="noopener">Launch LINAC Anatomy ↗</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="equipment" data-q="farmer ionization chamber tg-51 ktp pion detector physics 0.6 cc">
      <img class="innov-thumb" src="/images/labs/farmer-ionization-chamber-aapm-tg51.webp" width="1200" height="675" loading="lazy" decoding="async" alt="Farmer ionization chamber cutaway and AAPM TG-51 physics lab">
      <div class="innov-card-body">
        <p class="lab-kicker">DETECTOR PHYSICS · AAPM TG-51</p>
        <h3>Farmer Ionization Chamber (0.6 cm³)</h3>
        <p class="innov-desc">Exploded cutaway with live ion drift, polarizing voltage recombination index (P<sub>ion</sub>), and exact analytical TG-51 k<sub>TP</sub> calculator.</p>
        <div class="innov-actions">
          <a class="lab-play-btn" href="/ion-chamber/" target="_blank" rel="noopener">Launch Ion Chamber ↗</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="equipment" data-q="3d monte carlo particle transport egsnrc photoelectric compton pair production pdd buildup">
      <img class="innov-thumb" src="/images/labs/3d-monte-carlo-particle-transport-egsnrc.webp" width="1200" height="675" loading="lazy" decoding="async" alt="3D Monte Carlo photon and electron transport simulator">
      <div class="innov-card-body">
        <p class="lab-kicker">RADIATION TRANSPORT · ANALOG MC</p>
        <h3>3D Monte Carlo Particle Transport</h3>
        <p class="innov-desc">Drag-to-orbit 3D Water/Lung/Bone phantom demonstrating 100 keV / 1.25 MeV / 6 MeV Photoelectric, Compton, Pair Production tracks &amp; emerging PDD buildup.</p>
        <div class="innov-actions">
          <a class="lab-play-btn" href="/mc-3d/" target="_blank" rel="noopener">Launch 3D Monte Carlo ↗</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="equipment" data-q="dynamic mlc 120 leaf 4d vmat respiratory gating tg-76 bev">
      <div class="innov-card-body">
        <p class="lab-kicker">4D MOTION &amp; MLC · AAPM TG-76</p>
        <h3>Dynamic 120-Leaf MLC &amp; 4D VMAT Gating</h3>
        <p class="innov-desc">Synchronized 360° axial gantry, live 20-pair Beam's-Eye-View MLC aperture shaping, variable dose rate, and end-exhale respiratory gating hold-off.</p>
        <div class="innov-actions">
          <a class="lab-play-btn" href="/vmat-4d/" target="_blank" rel="noopener">Launch 4D VMAT/MLC ↗</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="equipment" data-q="multiscale rpt lu-177 ac-225 alpha beta cascade recoil mird icrp 107">
      <div class="innov-card-body">
        <p class="lab-kicker">MULTISCALE RPT · MIRD 21/22 &amp; ICRP 107</p>
        <h3>Multiscale <sup>177</sup>Lu vs. <sup>225</sup>Ac Dosimetry</h3>
        <p class="innov-desc">Compare 4-alpha cascade tracks (47–85 µm, ~80–100 keV/µm) vs. beta cross-fire (0.6–1.8 mm), recoil daughter redistribution, and analytical MIRD TAC.</p>
        <div class="innov-actions">
          <a class="lab-play-btn" href="/rpt-multiscale/" target="_blank" rel="noopener">Launch Multiscale RPT ↗</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="equipment" data-q="tri-planar ct phantom viewer synthetic zero-phi axial sagittal coronal isodose hu">
      <div class="innov-card-body">
        <p class="lab-kicker">MEDICAL IMAGING · ZERO-PHI SYNTHETIC PHANTOM</p>
        <h3>Tri-Planar CT &amp; Isodose Overlay Viewer</h3>
        <p class="innov-desc">Synchronized Axial, Sagittal &amp; Coronal views with Soft Tissue/Lung/Bone windowing, colorblind-safe Inferno dose wash, 95/80/50% contours &amp; live HU/Gy probe.</p>
        <div class="innov-actions">
          <a class="lab-play-btn" href="/phantom-viewer/" target="_blank" rel="noopener">Launch Phantom Viewer ↗</a>
        </div>
      </div>
    </article>
  </div>
</section>

<section data-innov-section="labs-2d">
  <h2 id="labs-2d">Paper-Backed 2D Labs &amp; 3b1b Animated Math Explainers (5 Modules)</h2>
  <p>Each interactive module on <a href="/research/">/research/</a> pairs real-time sliders with a lightweight (&lt; 0.8 MB) <strong>3Blue1Brown-style ManimCE explainer</strong> of the governing equations.</p>
  <div class="innov-grid">
    <article class="innov-card" data-innov-item data-cat="labs-2d" data-q="beyond tg-43 egs_brachy lab 01 manim 3b1b jacmp">
      <div class="innov-card-body">
        <p class="lab-kicker">LAB 01 · PRECOMPUTED MC · JACMP 2025/2026</p>
        <h3>Beyond TG-43: <code>egs_brachy</code> vs. Water</h3>
        <p class="innov-desc">AAPM TG-43U1 line-source formalism vs. heterogeneous pelvic MC across 12 HDR cervical fractions.</p>
        <div class="innov-actions"><a class="doi-link" href="/research/#lab-brachy">Open Lab 01 &amp; Video →</a></div>
      </div>
    </article>
    <article class="innov-card" data-innov-item data-cat="labs-2d" data-q="small field air cavity lcpe re-buildup rpor 2019 lab 02 manim">
      <div class="innov-card-body">
        <p class="lab-kicker">LAB 02 · PRECOMPUTED MC · RPOR 2019</p>
        <h3>Small-Field Air-Cavity LCPE &amp; Re-Buildup</h3>
        <p class="innov-desc">6 MV lateral charged-particle equilibrium loss across a 4 cm head-and-neck air cavity (EGSnrc vs. CCC).</p>
        <div class="innov-actions"><a class="doi-link" href="/research/#lab-aircavity">Open Lab 02 &amp; Video →</a></div>
      </div>
    </article>
    <article class="innov-card" data-innov-item data-cat="labs-2d" data-q="1d gamma index qa explorer tg-218 jksus 2023 lab 03 manim">
      <div class="innov-card-body">
        <p class="lab-kicker">LAB 03 · ANALYTICAL MODEL · JKSUS 2023</p>
        <h3>1D Gamma Index Radiotherapy QA Explorer</h3>
        <p class="innov-desc">Interactive DD/DTA tolerance explorer (3%/2 mm AAPM TG-218) + geometric acceptance-ellipse explainer.</p>
        <div class="innov-actions"><a class="doi-link" href="/research/#lab-gamma">Open Lab 03 &amp; Video →</a></div>
      </div>
    </article>
    <article class="innov-card" data-innov-item data-cat="labs-2d" data-q="177lu psma predicted dosimetry bed frontiers 2025 lab 04 manim">
      <div class="innov-card-body">
        <p class="lab-kicker">LAB 04 · PUBLISHED DATA · FRONTIERS 2025</p>
        <h3><sup>177</sup>Lu-PSMA Predicted Dosimetry &amp; BED</h3>
        <p class="innov-desc">Dynamic <sup>18</sup>F-DCFPyL PET Logan Plot &amp; Lea–Catcheside BED (G ≈ 0.00928) at 3.7–10.0 GBq.</p>
        <div class="innov-actions"><a class="doi-link" href="/research/#lab-rpt">Open Lab 04 &amp; Video →</a></div>
      </div>
    </article>
    <article class="innov-card" data-innov-item data-cat="labs-2d" data-q="mv-cbct ntcp ear stratified halcyon jacmp 2025 lab 05 manim">
      <div class="innov-card-body">
        <p class="lab-kicker">LAB 05 · PUBLISHED DATA · JACMP 2025</p>
        <h3>Stratified Daily MV-CBCT ΔNTCP &amp; EAR</h3>
        <p class="innov-desc">5 vs. 10 MU Halcyon MV-CBCT imaging dose, Schneider OED/EAR, and age-stratified guidance (67 patients).</p>
        <div class="innov-actions"><a class="doi-link" href="/research/#lab-cbct">Open Lab 05 &amp; Video →</a></div>
      </div>
    </article>
  </div>
</section>

<section data-innov-section="software">
  <h2 id="software">Open-Source Software &amp; Scientific Toolkits (7 GitHub · 5 PyPI)</h2>
  <p>Reproducible MIT-licensed Python, MATLAB, and clinical workflow tools maintained publicly at <a href="https://github.com/thanhtaiphys" target="_blank" rel="noopener">github.com/thanhtaiphys ↗</a>.</p>
  <div class="innov-grid">
    <article class="innov-card" data-innov-item data-cat="software" data-q="rt-workforce-planner ipem 2017 global radiotherapy staffing zenodo github">
      <div class="innov-card-body">
        <p class="lab-kicker">WORKFORCE &amp; STAFFING · IPEM 2017 · CI VERIFIED</p>
        <h3><code>rt-workforce-planner</code></h3>
        <p class="innov-desc">Interactive Global Radiotherapy Equipment &amp; Medical Physics Workforce Planner (2025–2045) and IPEM 2017 Hospital Staffing Calculator.</p>
        <div class="innov-actions">
          <a class="doi-link" href="https://thanhtaiduong.com/rt-workforce-planner/" target="_blank" rel="noopener">Live App ↗</a>
          <a class="doi-link" href="https://github.com/thanhtaiphys/rt-workforce-planner" target="_blank" rel="noopener">GitHub ↗</a>
          <a class="doi-link" href="https://doi.org/10.5281/zenodo.25363513" target="_blank" rel="noopener">Zenodo ↗</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="software" data-q="cbct_imaging_analysis pypi ntcp ear mv-cbct jacmp python zenodo">
      <div class="innov-card-body">
        <p class="lab-kicker">IMAGING DOSE &amp; RISK · PYPI · JACMP 2025</p>
        <h3><code>CBCT_Imaging_Analysis</code></h3>
        <p class="innov-desc">Vectorized Python toolkit for calculating NTCP (Logistic/LKB) and Schneider OED/EAR from daily MV-CBCT imaging dose.</p>
        <div class="innov-actions">
          <a class="doi-link" href="https://pypi.org/project/cbct-imaging-analysis/" target="_blank" rel="noopener">PyPI ↗</a>
          <a class="doi-link" href="https://github.com/thanhtaiphys/CBCT_Imaging_Analysis" target="_blank" rel="noopener">GitHub ↗</a>
          <a class="doi-link" href="https://doi.org/10.5281/zenodo.25294539" target="_blank" rel="noopener">Zenodo ↗</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="software" data-q="gamma1d-rt 1d gamma index software pypi tg-218 matlab python zenodo">
      <div class="innov-card-body">
        <p class="lab-kicker">DOSE VERIFICATION QA · PYPI · JKSUS 2023</p>
        <h3><code>1D Gamma Index Software</code></h3>
        <p class="innov-desc">Archival MATLAB GUI plus vectorized Python AAPM TG-218 / Low (1998) companion toolkit (<code>gamma1d-rt</code>) for 1D Gamma Index verification.</p>
        <div class="innov-actions">
          <a class="doi-link" href="https://pypi.org/project/gamma1d-rt/" target="_blank" rel="noopener">PyPI ↗</a>
          <a class="doi-link" href="https://github.com/thanhtaiphys/An-open-Source-Software-for-Calculating-1D-Gamma-Index-in-Radiation-Therapy" target="_blank" rel="noopener">GitHub ↗</a>
          <a class="doi-link" href="https://doi.org/10.5281/zenodo.25294541" target="_blank" rel="noopener">Zenodo ↗</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="software" data-q="radiobio-plan-eval biological-model-for-breast-cancer pypi eqd2 bed geud tcp ntcp">
      <div class="innov-card-body">
        <p class="lab-kicker">RADIOBIOLOGY · PYPI · EQD2 / TCP / NTCP</p>
        <h3><code>Biological-model-for-breast-cancer</code></h3>
        <p class="innov-desc">Self-contained Python radiobiological plan evaluation package (<code>radiobio-plan-eval</code>: EQD2, BED, gEUD, Empirical TCP, LKB NTCP, Paddick CI, ICRU-83 HI).</p>
        <div class="innov-actions">
          <a class="doi-link" href="https://pypi.org/project/radiobio-plan-eval/" target="_blank" rel="noopener">PyPI ↗</a>
          <a class="doi-link" href="https://github.com/thanhtaiphys/Biological-model-for-breast-cancer" target="_blank" rel="noopener">GitHub ↗</a>
          <a class="doi-link" href="/bed-eqd2/">BED/EQD2 Lab</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="software" data-q="tcp_parameter_study rectal cancer radiobiology rpc 2025 github">
      <div class="innov-card-body">
        <p class="lab-kicker">RADIOBIOLOGY · RECTAL CANCER · RPC 2025</p>
        <h3><code>TCP_Parameter_Study</code></h3>
        <p class="innov-desc">Supplementary data and analysis scripts for 4D Tumor Control Probability (TCP) parameter-space modeling in rectal cancer.</p>
        <div class="innov-actions">
          <a class="doi-link" href="https://github.com/thanhtaiphys/TCP_Parameter_Study" target="_blank" rel="noopener">GitHub Repo ↗</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="software" data-q="topas-nbio-analyzer dbscan_stepbystep_analyzer pypi microdosimetry dna damage">
      <div class="innov-card-body">
        <p class="lab-kicker">MICRODOSIMETRY · PYPI · TOPAS-nBio</p>
        <h3><code>DBSCAN_StepByStep_Analyzer</code></h3>
        <p class="innov-desc">Python CLI &amp; GUI phase-space clustering and step-by-step DNA damage analyzer (<code>topas-nbio-analyzer</code>) for <code>TOPAS-nBio</code> Monte Carlo simulations.</p>
        <div class="innov-actions">
          <a class="doi-link" href="https://pypi.org/project/topas-nbio-analyzer/" target="_blank" rel="noopener">PyPI ↗</a>
          <a class="doi-link" href="https://github.com/thanhtaiphys/DBSCAN_StepByStep_Analyzer" target="_blank" rel="noopener">GitHub ↗</a>
        </div>
      </div>
    </article>

    <article class="innov-card" data-innov-item data-cat="software" data-q="egsnrc-3ddose 3ddosereading pypi dosxyznrc codata 2022 monte carlo parser">
      <div class="innov-card-body">
        <p class="lab-kicker">MONTE CARLO PARSER · PYPI · EGSnrc</p>
        <h3><code>3ddoseReading</code></h3>
        <p class="innov-desc">CODATA 2022–verified Python parser (<code>egsnrc-3ddose</code>), energy deposition calculator, and 2D/1D orthogonal slice visualizer for <code>EGSnrc</code> / <code>DOSXYZnrc</code> <code>.3ddose</code> files.</p>
        <div class="innov-actions">
          <a class="doi-link" href="https://pypi.org/project/egsnrc-3ddose/" target="_blank" rel="noopener">PyPI ↗</a>
          <a class="doi-link" href="https://github.com/thanhtaiphys/3ddoseReading" target="_blank" rel="noopener">GitHub ↗</a>
        </div>
      </div>
    </article>
  </div>
</section>

<div class="research-note">
  <strong>Explore the full academic profile:</strong> <a href="/cv/">Curriculum Vitae</a> · <a href="/publications/">69 Publications</a> · <a href="/clinical-experience/">Clinical Practice</a> · <a href="/research/medical-physics-in-vietnam/">Medical Physics in Vietnam</a> · <a href="/contact/">Collaborate</a>.
</div>

<details class="innov-faq">
  <summary>Frequently Asked Questions — Open-Source Medical Physics Labs &amp; Archival Citation</summary>
  <div class="innov-faq-body">
    <p><strong>How can educators and researchers cite this interactive 3D medical physics laboratory suite?</strong><br>
    The complete browser-based laboratory suite is archived on Zenodo under permanent DOI <a href="https://doi.org/10.5281/zenodo.25294923" target="_blank" rel="noopener"><code>10.5281/zenodo.25294923</code></a> (v2026.12, linked to ORCID <code>0000-0001-7276-8105</code>). The companion MV-CBCT NTCP/EAR Python toolkit is archived under DOI <a href="https://doi.org/10.5281/zenodo.25294539" target="_blank" rel="noopener"><code>10.5281/zenodo.25294539</code></a>.</p>
    <p><strong>Do these browser-based simulations require installation, licenses, or patient data?</strong><br>
    No. All 15 interactive medical physics laboratories and 7 educational protocol calculators run 100% client-side in modern desktop and mobile browsers at zero cost, using exclusively analytical physics models, precomputed Monte Carlo datasets, or published anonymized cohort summary values (zero PHI).</p>
    <p><strong>Which international medical physics standards and peer-reviewed studies underpin these labs?</strong><br>
    Individual labs and calculators align with AAPM TG-43, TG-51, TG-101, TG-142, TG-186, TG-198, TG-218, MPPG 8.b, RTOG 0813/0915, ICRU 91, HyTEC, QUANTEC, IAEA TRS-398, EANM (2022), ICRP 107, and MIRD formalisms, directly linking to Dr. Thanh-Tai Duong's published studies in <em>JACMP</em> (2025/2026), <em>Frontiers in Oncology</em> (2025), <em>Physica Medica</em> (2026), <em>Radiation Physics and Chemistry</em> (2025/2026), and <em>Diagnostics</em> (2026).</p>
  </div>
</details>

<script>
document.addEventListener('DOMContentLoaded', function () {
  var searchEl = document.getElementById('innov-search');
  var pillsWrap = document.getElementById('innov-filter-pills');
  var countEl = document.getElementById('innov-count');
  var items = Array.from(document.querySelectorAll('[data-innov-item]'));
  var sections = Array.from(document.querySelectorAll('[data-innov-section]'));
  if (!searchEl || !pillsWrap || !items.length) return;
  var activeCat = 'all';

  function applyFilter() {
    var q = searchEl.value.trim().toLowerCase();
    var shown = 0;
    items.forEach(function (card) {
      var catOk = activeCat === 'all' || card.getAttribute('data-cat') === activeCat;
      var txt = (card.getAttribute('data-q') + ' ' + card.textContent).toLowerCase();
      var qOk = !q || txt.indexOf(q) !== -1;
      var vis = catOk && qOk;
      card.hidden = !vis;
      if (vis) shown += 1;
    });
    sections.forEach(function (sec) {
      sec.hidden = !sec.querySelector('[data-innov-item]:not([hidden])');
    });
    if (countEl) {
      countEl.textContent = 'Showing ' + shown + ' of ' + items.length + ' interactive labs, calculators, and open-source toolkits';
    }
  }

  pillsWrap.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-innov-cat]');
    if (!btn) return;
    activeCat = btn.getAttribute('data-innov-cat');
    pillsWrap.querySelectorAll('[data-innov-cat]').forEach(function (b) {
      var act = b === btn;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-pressed', String(act));
    });
    applyFilter();
  });

  searchEl.addEventListener('input', applyFilter);
  applyFilter();
});
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://thanhtaiduong.com/innovation/#collection",
      "url": "https://thanhtaiduong.com/innovation/",
      "name": "Innovation & Scientific Tools — Interactive 3D Medical Physics Labs",
      "description": "Open-access browser-based 3D WebGL studios, peer-reviewed medical physics laboratories, educational protocol calculators, and MIT-licensed PyPI software by Thanh-Tai Duong, Ph.D.",
      "inLanguage": "en-US",
      "author": { "@id": "https://thanhtaiduong.com/#person" },
      "isPartOf": { "@id": "https://thanhtaiduong.com/#website" },
      "mainEntity": { "@id": "https://thanhtaiduong.com/innovation/#software-suite" }
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://thanhtaiduong.com/innovation/#software-suite",
      "name": "Interactive 3D Medical Physics Educational Laboratories (ThanhTaiDuong.com)",
      "version": "2026.12",
      "identifier": "https://doi.org/10.5281/zenodo.25294923",
      "sameAs": "https://zenodo.org/records/25294923",
      "codeRepository": "https://github.com/thanhtaiphys/thanhtaiphys.github.io",
      "programmingLanguage": ["JavaScript", "HTML5", "WebGL", "Three.js", "Python"],
      "runtimePlatform": "Web Browser (Client-Side)",
      "isAccessibleForFree": true,
      "author": { "@id": "https://thanhtaiduong.com/#person" },
      "hasPart": [
        { "@type": "WebApplication", "name": "3D VMAT Radiotherapy Studio", "url": "https://thanhtaiduong.com/3d-vmat/", "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }, "applicationCategory": "EducationalApplication", "operatingSystem": "Web Browser" },
        { "@type": "WebApplication", "name": "3D HDR Brachytherapy & Pelvic Anatomy (egs_brachy)", "url": "https://thanhtaiduong.com/3d-brachy/", "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }, "applicationCategory": "EducationalApplication", "operatingSystem": "Web Browser" },
        { "@type": "WebApplication", "name": "3D 177Lu-PSMA-617 Personalized Radiotheranostics", "url": "https://thanhtaiduong.com/3d-rpt/", "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }, "applicationCategory": "EducationalApplication", "operatingSystem": "Web Browser" },
        { "@type": "WebApplication", "name": "Interactive Exploded-View Medical LINAC Anatomy", "url": "https://thanhtaiduong.com/linac-anatomy/", "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }, "applicationCategory": "EducationalApplication", "operatingSystem": "Web Browser" },
        { "@type": "WebApplication", "name": "Dynamic Farmer Ionization Chamber & AAPM TG-51", "url": "https://thanhtaiduong.com/ion-chamber/", "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }, "applicationCategory": "EducationalApplication", "operatingSystem": "Web Browser" },
        { "@type": "WebApplication", "name": "3D Monte Carlo Particle Transport Sandbox", "url": "https://thanhtaiduong.com/mc-3d/", "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }, "applicationCategory": "EducationalApplication", "operatingSystem": "Web Browser" },
        { "@type": "WebApplication", "name": "Aneutronic Proton-Boron-11 Fusion Lawson Criterion Lab", "url": "https://thanhtaiduong.com/pb11-fusion/", "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }, "applicationCategory": "EducationalApplication", "operatingSystem": "Web Browser" },
        { "@type": "WebApplication", "name": "Tri-Planar Synthetic Phantom CT & Isodose Overlay Viewer", "url": "https://thanhtaiduong.com/phantom-viewer/", "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }, "applicationCategory": "EducationalApplication", "operatingSystem": "Web Browser" },
        { "@type": "WebApplication", "name": "Multilayer Proton, LEO Satellite Shielding & Cyclotron 18F Lab", "url": "https://thanhtaiduong.com/proton-shielding/", "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }, "applicationCategory": "EducationalApplication", "operatingSystem": "Web Browser" },
        { "@type": "WebApplication", "name": "4-Qubit Quantum CNN Explorer & MRI Data-Leakage Audit Lab", "url": "https://thanhtaiduong.com/quantum-ai/", "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }, "applicationCategory": "EducationalApplication", "operatingSystem": "Web Browser" },
        { "@type": "WebApplication", "name": "Clinical Radiobiology Lab: Poisson-LQ TCP, EBRT+TRT & Hypofractionation", "url": "https://thanhtaiduong.com/radiobiology-tcp/", "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }, "applicationCategory": "EducationalApplication", "operatingSystem": "Web Browser" },
        { "@type": "WebApplication", "name": "Interactive 10-Year Research Atlas (2016-2026)", "url": "https://thanhtaiduong.com/research-atlas/", "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }, "applicationCategory": "EducationalApplication", "operatingSystem": "Web Browser" },
        { "@type": "WebApplication", "name": "Multiscale Lu-177 vs Ac-225 Dosimetry", "url": "https://thanhtaiduong.com/rpt-multiscale/", "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }, "applicationCategory": "EducationalApplication", "operatingSystem": "Web Browser" },
        { "@type": "WebApplication", "name": "Dynamic 120-Leaf MLC & VMAT 4D Delivery", "url": "https://thanhtaiduong.com/vmat-4d/", "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }, "applicationCategory": "EducationalApplication", "operatingSystem": "Web Browser" },
        { "@type": "WebApplication", "name": "Interactive BED & EQD2 Calculator (EBRT + HDR Brachytherapy)", "url": "https://thanhtaiduong.com/bed-eqd2/", "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }, "applicationCategory": "EducationalApplication", "operatingSystem": "Web Browser" },
        { "@type": "WebApplication", "name": "Global Radiotherapy Equipment & Medical Physics Workforce Planner (2025-2045)", "url": "https://thanhtaiduong.com/rt-workforce-planner/", "identifier": "https://doi.org/10.5281/zenodo.25363513", "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }, "applicationCategory": "EducationalApplication", "operatingSystem": "Web Browser" }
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
      "author": { "@id": "https://thanhtaiduong.com/#person" }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://thanhtaiduong.com/" },
        { "@type": "ListItem", "position": 2, "name": "Innovation & Scientific Tools", "item": "https://thanhtaiduong.com/innovation/" }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "How can educators and researchers cite this interactive 3D medical physics laboratory suite?", "acceptedAnswer": { "@type": "Answer", "text": "The complete browser-based laboratory suite is archived on Zenodo under permanent DOI 10.5281/zenodo.25294923 (v2026.12, linked to ORCID 0000-0001-7276-8105). The companion MV-CBCT NTCP/EAR Python toolkit is archived under DOI 10.5281/zenodo.25294539." } },
        { "@type": "Question", "name": "Do these browser-based simulations require installation, licenses, or patient data?", "acceptedAnswer": { "@type": "Answer", "text": "No. All 15 interactive medical physics laboratories and 7 educational protocol calculators run 100% client-side in modern desktop and mobile browsers at zero cost, using exclusively analytical physics models, precomputed Monte Carlo datasets, or published anonymized cohort summary values (zero PHI)." } },
        { "@type": "Question", "name": "Which international medical physics standards and peer-reviewed studies underpin these labs?", "acceptedAnswer": { "@type": "Answer", "text": "Individual labs and educational calculators align with AAPM TG-43, TG-51, TG-101, TG-142, TG-186, TG-198, TG-218, MPPG 8.b, RTOG 0813/0915, ICRU 91, HyTEC, QUANTEC, IAEA TRS-398, EANM (2022), ICRP 107, and MIRD formalisms, directly linking to Dr. Thanh-Tai Duong's published studies in JACMP (2025/2026), Frontiers in Oncology (2025), Physica Medica (2026), Radiation Physics and Chemistry (2025/2026), and Diagnostics (2026)." } }
      ]
    }
  ]
}
</script>
