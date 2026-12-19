---
layout: single
title: "Monte Carlo Simulation in Medical Physics: EGSnrc, PHITS, TOPAS & Dosimetry Guide"
permalink: /research/monte-carlo-simulation-medical-physics-egsnrc-phits-topas/
author_profile: true
og_image: "labs/3d-monte-carlo-particle-transport-egsnrc.jpg"
description: "Comprehensive reference guide to Monte Carlo simulation and radiation dosimetry in medical physics by Thanh-Tai Duong, Ph.D. (ScholarGPS 2024 Top 1.31% worldwide in Monte Carlo methods, #148/14,983): EGSnrc, BEAMnrc, DOSXYZnrc, egs_brachy, egs_mird, PHITS, TOPAS-nBio, AAPM TG-105/TG-186, and open-source Python tools."
---

<div class="research-note" style="margin-bottom:1.25rem;">
  <strong>Executive Summary (Answer-First Reference):</strong> <strong>Monte Carlo (MC) radiation transport</strong> is the physical gold standard in radiation therapy dosimetry, simulating individual photon, electron, positron, proton, heavy-ion, and secondary neutron histories directly from fundamental cross sections. In clinical and translational medical physics, <strong><code>EGSnrc</code></strong> (<code>BEAMnrc</code>, <code>DOSXYZnrc</code>, <code>egs_brachy</code>, <code>egs_mird</code>) is the benchmark for coupled photon–electron radiotherapy and internal beta dosimetry; <strong><code>PHITS</code></strong> excels at proton, heavy-ion, and secondary neutron shielding (50–250 MeV); and <strong><code>TOPAS</code> / <code>TOPAS-nBio</code> (Geant4)</strong> enables proton therapy and sub-cellular DNA-damage microdosimetry.
</div>

Ranked in the **ScholarGPS® 2024 Top 1.31% worldwide in Monte Carlo method productivity** (#148 of 14,983 scholars) and **Top 9.81% worldwide in Radiation Therapy**, **Thanh-Tai Duong, Ph.D.** has applied `EGSnrc`, `PHITS`, `TOPAS`, and `GAMOS` across more than 15 years of clinical radiation oncology physics, HDR brachytherapy heterogeneity validation, radiopharmaceutical voxel dosimetry, and multilayer proton shielding.

<figure style="margin:1rem 0 1.25rem;">
  <a href="/mc-3d/">
    <img src="/images/labs/3d-monte-carlo-particle-transport-egsnrc.webp" width="1200" height="675" loading="eager" alt="Interactive 3D Monte Carlo particle transport sandbox showing photoelectric, Compton, pair production, and secondary electron showers in medical physics">
  </a>
  <figcaption style="font-size:0.86rem;color:#475569;margin-top:0.4rem;">Interactive browser-based <a href="/mc-3d/">3D Monte Carlo Particle Transport Sandbox</a> illustrating photon interactions, secondary electron tracks, and percentage depth dose (PDD) buildup — archived under Zenodo DOI <a href="https://doi.org/10.5281/zenodo.25294923" target="_blank" rel="noopener"><code>10.5281/zenodo.25294923</code></a>.</figcaption>
</figure>

## 1. EGSnrc vs. PHITS vs. TOPAS in Medical Physics (Code-Selection Matrix)

Selecting an appropriate Monte Carlo engine depends on particle species, energy range, tissue heterogeneity complexity, and scoring scale (macroscopic voxel dose vs. nanometer DNA track structure). The matrix below maps each toolkit to its governing standards, verified peer-reviewed studies, and open-source tools:

<div style="overflow-x:auto;-webkit-overflow-scrolling:touch;margin-bottom:1.25rem;" markdown="1">

| Monte Carlo Code / Module | Primary Radiation Physics Strengths | Clinical & Research Applications | Verified Peer-Reviewed Anchor (DOI) | Interactive Lab / Open Code |
| :--- | :--- | :--- | :--- | :--- |
| **`EGSnrc` (`BEAMnrc` / `DOSXYZnrc`)** | Gold-standard coupled electron–photon transport down to keV energies; exact lateral charged-particle equilibrium (LCPE) modeling | Small-field head-and-neck air cavities, jaws-only IMRT, AAPM TG-119 verification | *RPOR* (2019) [`10.1016/j.rpor.2018.11.004`](https://doi.org/10.1016/j.rpor.2018.11.004) · *NET* (2021) [`10.1016/j.net.2021.07.005`](https://doi.org/10.1016/j.net.2021.07.005) | [3D MC Sandbox](/mc-3d/) · [`egsnrc-3ddose`](https://github.com/thanhtaiphys/3ddoseReading) |
| **`egs_brachy` (`egs++` / `eb_gui`)** | Fast track-length scoring & exact DICOM-RT applicator/tissue heterogeneity modeling per **AAPM TG-186** | Cervical <sup>192</sup>Ir HDR brachytherapy Beyond TG-43 (HR-CTV <i>D</i><sub>90</sub> −7.9% vs. TG-43) | *JACMP* (2025) [`10.1002/acm2.70144`](https://doi.org/10.1002/acm2.70144) · *JACMP* (2026) [`10.1002/acm2.70627`](https://doi.org/10.1002/acm2.70627) | [3D Brachy Studio](/3d-brachy/) · [Beyond TG-43 Guide](/research/beyond-tg43-egs-brachy-hdr/) |
| **`egs_mird` (`EGSnrc`)** | Patient-specific 3D voxelized internal beta/photon dosimetry from PET/SPECT time-integrated activity maps | Pre-treatment <sup>177</sup>Lu-PSMA-617 personalized voxel dosimetry from 22-min dynamic <sup>18</sup>F-DCFPyL PET/CT | *Front. Oncol.* (2025) [`10.3389/fonc.2025.1600821`](https://doi.org/10.3389/fonc.2025.1600821) | [3D ¹⁷⁷Lu-PSMA Studio](/3d-rpt/) · [¹⁷⁷Lu-PSMA Guide](/research/177lu-psma-personalized-voxel-dosimetry/) |
| **`PHITS`** | Full hadron, heavy-ion, secondary neutron, and intranuclear cascade transport (50–250 MeV protons & space radiation) | Multilayer Concrete–Iron–PE barriers, rare-earth concrete, and LEO satellite shielding | *RPC* (2026) [`10.1016/j.radphyschem.2025.113422`](https://doi.org/10.1016/j.radphyschem.2025.113422) · [`10.1016/j.radphyschem.2026.114076`](https://doi.org/10.1016/j.radphyschem.2026.114076) · [`10.1016/j.radphyschem.2025.112908`](https://doi.org/10.1016/j.radphyschem.2025.112908) | [Proton Shielding Lab](/proton-shielding/) · [MC Shielding Guide](/research/monte-carlo-proton-shielding-gamma-qa/) |
| **`TOPAS` / `TOPAS-nBio` & `Geant4`** | Geant4-based radiotherapy & cellular track-structure DNA-damage microdosimetry | Alpha-emitter <sup>225</sup>Ac vs. beta <sup>177</sup>Lu cellular dosimetry, Gamma Knife-4C phantom validation | *J. Nucl. Med.* (2024, Abstr. `242227`) · *Atom Indonesia* (2023) | [Multiscale RPT Explorer](/rpt-multiscale/) · [`topas-nbio-analyzer`](https://github.com/thanhtaiphys/DBSCAN_StepByStep_Analyzer) |

</div>

---

## 2. Verified Clinical Dosimetry Benchmarks (2019–2026 Peer-Reviewed Studies)

Monte Carlo simulation is most impactful where analytic or water-equivalent treatment planning algorithms break down—specifically across steep tissue-density interfaces, high-<i>Z</i> metallic applicators, low-energy brachytherapy spectra, and patient-specific radiopharmaceutical pharmacokinetics:

<div style="overflow-x:auto;-webkit-overflow-scrolling:touch;margin-bottom:1.25rem;" markdown="1">

| Clinical Dosimetry Domain | Physical Mechanism Modeled | Key Published Benchmark | Primary Source |
| :--- | :--- | :--- | :--- |
| **HDR Cervical Brachytherapy (Beyond TG-43)** | <sup>192</sup>Ir photoelectric/Compton attenuation in Utrecht applicator, pelvic cortical bone, and rectal air | Model-based `egs_brachy` (AAPM TG-186) reduced HR-CTV <i>D</i><sub>90</sub> by **−7.9%** relative to homogeneous water TG-43 | *JACMP* 2025 [`10.1002/acm2.70144`](https://doi.org/10.1002/acm2.70144) · *JACMP* 2026 [`10.1002/acm2.70627`](https://doi.org/10.1002/acm2.70627) |
| **<sup>177</sup>Lu-PSMA-617 Radiotheranostics** | Pre-treatment 22-min dynamic <sup>18</sup>F-DCFPyL PET/CT Logan distribution volume + `egs_mird` voxelized transport | Logan LDV fit ($R^2 = 0.999973$) coupled with `egs_mird` enabled pre-treatment prediction of absorbed organ/tumor doses benchmarked against 3-day SPECT | *Front. Oncol.* 2025 [`10.3389/fonc.2025.1600821`](https://doi.org/10.3389/fonc.2025.1600821) |
| **CT-to-Material & Tissue Assignment** | Steep $Z^3\text{–}Z^4$ scaling of low-energy photoelectric cross sections in bone, metal, and air | Quantified dosimetric sensitivity of CT Hounsfield-to-material segmentation schemes in clinical Monte Carlo workflows | *RPC* 2025 [`10.1016/j.radphyschem.2025.112760`](https://doi.org/10.1016/j.radphyschem.2025.112760) |
| **Small-Field Photon Air-Cavity LCPE** | Electron disequilibrium across head-and-neck air–tissue interfaces in 6 MV jaws-only IMRT | Validated `BEAMnrc`/`DOSXYZnrc` 6 MV beam model against measured PDD, profiles, and heterogeneous phantom measurements | *RPOR* 2019 [`10.1016/j.rpor.2018.11.004`](https://doi.org/10.1016/j.rpor.2018.11.004) · *NET* 2021 [`10.1016/j.net.2021.07.005`](https://doi.org/10.1016/j.net.2021.07.005) |
| **Proton & Space Radiation Shielding** | Secondary neutron production and nuclear fragmentation across multilayer barriers (50–250 MeV) | Optimized Concrete–Iron–PE, 10% Nd-doped concrete, and Al–Pb–PE LEO shielding configurations in `PHITS` | *RPC* 2026 [`10.1016/j.radphyschem.2025.113422`](https://doi.org/10.1016/j.radphyschem.2025.113422) · [`10.1016/j.radphyschem.2026.114076`](https://doi.org/10.1016/j.radphyschem.2026.114076) |

</div>

---

## 3. Core Quality Assurance & Reproducibility Principles (AAPM TG-105 & TG-186)

1. **Statistical Uncertainty & Reporting Convention:** Explicitly declare dose-to-medium (<i>D</i><sub>m,m</sub>) vs. dose-to-water (<i>D</i><sub>w,m</sub>) per **AAPM TG-105** and **AAPM TG-186**. Maintain target voxel statistical uncertainty below 1–2% using physics-preserving variance reduction (directional bremsstrahlung splitting, Russian roulette, or track-length estimators where valid).
2. **Beam Model Commissioning & Independent 1D/3D Verification:** Benchmark `BEAMnrc` phase-space sources against measured water-tank PDD, off-axis profiles, and output factors using **AAPM TG-218** Gamma criteria before simulating patient DICOM-RT geometries (`DOSXYZnrc`).
3. **Dimensional & Unit Audit in Post-Processing:** Always verify voxel volume conversion ($1\text{ cm}^3 = 10^{-6}\text{ m}^3$), tissue mass density ($\rho$ in $\text{kg}\cdot\text{m}^{-3}$), and CODATA 2022 SI-to-keV energy constants ($1\text{ J} = 6.241509074\times 10^{15}\text{ keV}$) with quadrature uncertainty propagation—silent factor-of-1,000 cancellation errors are a common failure mode in custom `.3ddose` scripts.

---

## 4. Open-Source Python & WebGL Monte Carlo Dosimetry Ecosystem (MIT · CI-Verified)

To improve reproducibility across the global medical physics community, our companion Python toolkits are tested continuously on Python 3.10–3.13 (GitHub Actions CI), licensed under **MIT**, and archived with machine-readable `CITATION.cff` metadata:

<div style="overflow-x:auto;-webkit-overflow-scrolling:touch;margin-bottom:1.25rem;" markdown="1">

| Package / Repository | Scientific Capability | Verification & Archival Links |
| :--- | :--- | :--- |
| **`egsnrc-3ddose`** (`pip install egsnrc-3ddose`) | Multi-line `float64` `.3ddose` parser, CODATA 2022 SI energy deposition (J / keV / MeV) + quadrature $\sigma$, non-uniform & heterogeneous voxel support, 300 DPI orthogonal slices | [PyPI](https://pypi.org/project/egsnrc-3ddose/) · [GitHub](https://github.com/thanhtaiphys/3ddoseReading) · MIT · CI Verified |
| **`topas-nbio-analyzer`** (`pip install topas-nbio-analyzer`) | Headless CLI + Tkinter GUI for `TOPAS-nBio` DNA-damage `.phsp` scorers (DBSCAN cluster stats, dose-weighted & mean DSB/SSB yields) | [PyPI](https://pypi.org/project/topas-nbio-analyzer/) · [GitHub](https://github.com/thanhtaiphys/DBSCAN_StepByStep_Analyzer) · MIT · CI Verified |
| **`cbct-imaging-analysis`** (`pip install cbct-imaging-analysis`) | Vectorized Logistic/LKB NTCP and Schneider OED/EAR modeling for daily MV-CBCT dose (*JACMP* 2025 `10.1002/acm2.70414`) with HIPAA de-identification | [PyPI](https://pypi.org/project/cbct-imaging-analysis/) · [GitHub](https://github.com/thanhtaiphys/CBCT_Imaging_Analysis) · [Zenodo DOI](https://doi.org/10.5281/zenodo.25294539) |
| **`radiobio-plan-eval`** (`pip install radiobio-plan-eval`) | Self-contained EQD2, BED, overflow-safe gEUD, Empirical TCP, LKB NTCP, Paddick CI & ICRU-83 HI evaluator | [PyPI](https://pypi.org/project/radiobio-plan-eval/) · [GitHub](https://github.com/thanhtaiphys/Biological-model-for-breast-cancer) · MIT · CI Verified |
| **`gamma1d-rt`** (`pip install gamma1d-rt`) | Archival 2023 MATLAB GUI (*JKSUS* 2023 `10.1016/j.jksus.2023.102937`) + vectorized Python Low (1998) / AAPM TG-218 1D Gamma evaluator for `.3ddose` vs. measured profiles | [PyPI](https://pypi.org/project/gamma1d-rt/) · [GitHub](https://github.com/thanhtaiphys/An-open-Source-Software-for-Calculating-1D-Gamma-Index-in-Radiation-Therapy) · [Zenodo DOI](https://doi.org/10.5281/zenodo.25294541) |

</div>

**Example — Parsing an EGSnrc `.3ddose` File & Computing CODATA 2022 Energy Deposition in Python (`egsnrc-3ddose`):**

```python
from egsnrc_3ddose import read_3ddose, calculate_energy_deposited

# Load multi-line DOSXYZnrc / EGSnrc .3ddose array in float64
grid = read_3ddose("phantom_6MV.3ddose")

# Compute exact SI energy deposition (J, keV, MeV) with quadrature uncertainty
result = calculate_energy_deposited(grid, density_kg_m3=1000.0)
print(f"Total deposited energy: {result.total_energy_mev:.6e} +/- {result.total_energy_sigma_mev:.2e} MeV")
```

---

## 5. Frequently Asked Questions (Monte Carlo Simulation & Radiation Dosimetry)

<details open style="margin:0.75rem 0 1.15rem;padding:0.85rem 1.05rem;border:1px solid #d7e0ea;border-radius:8px;background:#f8fafc;">
  <summary style="cursor:pointer;font-weight:600;color:#1b365d;">Key Technical Questions on EGSnrc, PHITS, TOPAS &amp; Clinical Monte Carlo Dosimetry</summary>
  <div style="margin-top:0.65rem;font-size:0.92rem;line-height:1.6;">
    <p><strong>When should medical physicists use EGSnrc versus PHITS or TOPAS?</strong><br>
    Use <code>EGSnrc</code> (<code>BEAMnrc</code>, <code>DOSXYZnrc</code>, <code>egs_brachy</code>, <code>egs_mird</code>) for high-precision clinical photon and electron transport in LINAC beams, HDR brachytherapy, and beta radiopharmaceutical voxel dosimetry. Use <code>PHITS</code> or <code>Geant4</code>/<code>TOPAS</code> when proton beams, heavy ions, secondary neutron cascades, or sub-cellular DNA track-structure microdosimetry (<code>TOPAS-nBio</code>) are required.</p>
    <p><strong>What is the difference between dose-to-medium (D_m,m) and dose-to-water (D_w,m) in Monte Carlo radiotherapy?</strong><br>
    Monte Carlo naturally scores energy deposited per unit mass of local tissue medium (<i>D</i><sub>m,m</sub>), whereas historical analytic algorithms approximated heterogeneous tissues as water of varying electron density (<i>D</i><sub>w,m</sub>). Per AAPM TG-105 and TG-186, reporting methodology and material assignment must be documented explicitly when comparing Monte Carlo against clinical TPS plans.</p>
    <p><strong>How does egs_brachy (AAPM TG-186) differ from AAPM TG-43 in HDR cervical brachytherapy?</strong><br>
    AAPM TG-43 assumes an infinite homogeneous water medium and ignores applicator shielding, pelvic cortical bone, and rectal air cavities. Model-based Monte Carlo transport with <code>egs_brachy</code> incorporates patient CT tissue composition and metallic applicator geometry directly; in our published <em>JACMP</em> 2025/2026 cohort studies, HR-CTV <i>D</i><sub>90</sub> decreased by −7.9% relative to TG-43.</p>
    <p><strong>How can EGSnrc/DOSXYZnrc .3ddose files be parsed accurately in Python?</strong><br>
    DOSXYZnrc <code>.3ddose</code> files store voxel boundaries and flat Fortran-order dose and relative-error blocks that frequently wrap across multiple lines. Our open-source MIT package <a href="https://github.com/thanhtaiphys/3ddoseReading" target="_blank" rel="noopener"><code>egsnrc-3ddose</code></a> reads multi-line non-uniform grids in <code>float64</code>, supports heterogeneous voxel densities, and computes CODATA 2022 SI energy deposition with quadrature uncertainty propagation.</p>
    <p><strong>How is TOPAS-nBio used to quantify radiation-induced DNA damage?</strong><br>
    <code>TOPAS-nBio</code> simulates nanometer-scale track structures and radiolysis chemistry around DNA geometries, outputting phase-space (<code>.phsp</code>) tuples scored via DBSCAN clustering or Step-by-Step tracking. Our open-source <a href="https://github.com/thanhtaiphys/DBSCAN_StepByStep_Analyzer" target="_blank" rel="noopener"><code>topas-nbio-analyzer</code></a> computes dose-weighted and mean DSB/SSB yields per Gy per Gbp alongside cluster-size distributions.</p>
    <p><strong>Where can students and physicists practice Monte Carlo radiation transport interactively?</strong><br>
    Dr. Thanh-Tai Duong maintains an open-access browser suite of 15 interactive medical physics laboratories at <a href="/innovation/"><code>https://thanhtaiduong.com/innovation/</code></a> (archived under Zenodo DOI <a href="https://doi.org/10.5281/zenodo.25294923" target="_blank" rel="noopener"><code>10.5281/zenodo.25294923</code></a>), including the <a href="/mc-3d/">3D Monte Carlo Sandbox</a>, <a href="/3d-brachy/">3D egs_brachy Studio</a>, <a href="/3d-rpt/">3D 177Lu-PSMA Studio</a>, and <a href="/proton-shielding/">PHITS Proton Shielding Lab</a>.</p>
  </div>
</details>

## 6. Explore Related Pillars & Open Code

- [Beyond TG-43: `egs_brachy` HDR Brachytherapy](/research/beyond-tg43-egs-brachy-hdr/) · [Pre-Treatment ¹⁷⁷Lu-PSMA Voxel Dosimetry](/research/177lu-psma-personalized-voxel-dosimetry/) · [AI & Quantitative Physics for Adaptive Radiotherapy](/research/ai-adaptive-radiotherapy-physics/) · [Monte Carlo Shielding & 1D Gamma QA](/research/monte-carlo-proton-shielding-gamma-qa/) · [AAPM TG-51 & IAEA TRS-398 Farmer Chamber Guide](/research/aapm-tg51-iaea-trs398-farmer-chamber-dosimetry/)
- [All 69 Publications](/publications/) · [Innovation & 15 Interactive Labs](/innovation/) · [Curriculum Vitae](/cv/)

<p class="cv-note"><em>Educational &amp; Research Disclaimer: This Monte Carlo technical overview, open-source Python toolkits, and linked browser-based laboratories are intended solely for academic research and educational training. They are not clinically validated treatment planning engines and must not be used for patient-specific clinical decision-making.</em></p>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": "https://thanhtaiduong.com/research/monte-carlo-simulation-medical-physics-egsnrc-phits-topas/#article",
      "headline": "Monte Carlo Simulation in Medical Physics: EGSnrc, PHITS, TOPAS & Dosimetry Guide",
      "description": "Comprehensive reference guide to Monte Carlo simulation and radiation dosimetry in medical physics by Thanh-Tai Duong, Ph.D. (ScholarGPS 2024 Top 1.31% worldwide in Monte Carlo methods): EGSnrc, BEAMnrc, DOSXYZnrc, egs_brachy, egs_mird, PHITS, TOPAS-nBio, AAPM TG-105/TG-186, and open-source Python tools.",
      "url": "https://thanhtaiduong.com/research/monte-carlo-simulation-medical-physics-egsnrc-phits-topas/",
      "image": "https://thanhtaiduong.com/images/labs/3d-monte-carlo-particle-transport-egsnrc.jpg",
      "inLanguage": "en-US",
      "datePublished": "2026-12-17T00:00:00Z",
      "dateModified": "2026-12-18T00:00:00Z",
      "author": { "@id": "https://thanhtaiduong.com/#person" },
      "publisher": { "@id": "https://thanhtaiduong.com/#person" },
      "isPartOf": { "@id": "https://thanhtaiduong.com/#website" },
      "keywords": [
        "Monte Carlo simulation in medical physics",
        "radiation dosimetry",
        "EGSnrc",
        "DOSXYZnrc 3ddose Python",
        "egs_brachy AAPM TG-186",
        "egs_mird 177Lu-PSMA",
        "PHITS proton shielding",
        "TOPAS-nBio microdosimetry"
      ],
      "about": [
        "Monte Carlo Simulation in Medical Physics",
        "Radiation Therapy Dosimetry",
        "EGSnrc BEAMnrc DOSXYZnrc egs_brachy egs_mird",
        "PHITS and TOPAS-nBio Radiation Transport",
        "AAPM TG-105 and TG-186 Clinical Monte Carlo"
      ],
      "citation": [
        "https://doi.org/10.1002/acm2.70144",
        "https://doi.org/10.1002/acm2.70627",
        "https://doi.org/10.3389/fonc.2025.1600821",
        "https://doi.org/10.1016/j.radphyschem.2025.113422",
        "https://doi.org/10.1016/j.radphyschem.2026.114076",
        "https://doi.org/10.1016/j.radphyschem.2025.112908",
        "https://doi.org/10.1016/j.radphyschem.2025.112760",
        "https://doi.org/10.1016/j.rpor.2018.11.004",
        "https://doi.org/10.1016/j.net.2021.07.005",
        "https://doi.org/10.1002/acm2.70414",
        "https://doi.org/10.1016/j.jksus.2023.102937",
        "https://doi.org/10.5281/zenodo.25294923",
        "https://doi.org/10.5281/zenodo.25294539",
        "https://doi.org/10.5281/zenodo.25294541"
      ]
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://thanhtaiduong.com/research/monte-carlo-simulation-medical-physics-egsnrc-phits-topas/#egsnrc-3ddose",
      "name": "egsnrc-3ddose",
      "url": "https://pypi.org/project/egsnrc-3ddose/",
      "codeRepository": "https://github.com/thanhtaiphys/3ddoseReading",
      "programmingLanguage": "Python",
      "license": "https://opensource.org/licenses/MIT",
      "author": { "@id": "https://thanhtaiduong.com/#person" }
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://thanhtaiduong.com/research/monte-carlo-simulation-medical-physics-egsnrc-phits-topas/#topas-nbio-analyzer",
      "name": "topas-nbio-analyzer",
      "url": "https://pypi.org/project/topas-nbio-analyzer/",
      "codeRepository": "https://github.com/thanhtaiphys/DBSCAN_StepByStep_Analyzer",
      "programmingLanguage": "Python",
      "license": "https://opensource.org/licenses/MIT",
      "author": { "@id": "https://thanhtaiduong.com/#person" }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://thanhtaiduong.com/" },
        { "@type": "ListItem", "position": 2, "name": "Research", "item": "https://thanhtaiduong.com/research/" },
        { "@type": "ListItem", "position": 3, "name": "Monte Carlo Simulation in Medical Physics", "item": "https://thanhtaiduong.com/research/monte-carlo-simulation-medical-physics-egsnrc-phits-topas/" }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "When should medical physicists use EGSnrc versus PHITS or TOPAS?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Use EGSnrc (BEAMnrc, DOSXYZnrc, egs_brachy, egs_mird) for high-precision clinical photon and electron transport in LINAC beams, HDR brachytherapy, and beta radiopharmaceutical voxel dosimetry. Use PHITS or Geant4/TOPAS when proton beams, heavy ions, secondary neutron cascades, or sub-cellular DNA track-structure microdosimetry (TOPAS-nBio) are required."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between dose-to-medium (D_m,m) and dose-to-water (D_w,m) in Monte Carlo radiotherapy?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Monte Carlo naturally scores energy deposited per unit mass of local tissue medium (D_m,m), whereas historical analytic algorithms approximated heterogeneous tissues as water of varying electron density (D_w,m). Per AAPM TG-105 and TG-186, reporting methodology and material assignment must be documented explicitly when comparing Monte Carlo against clinical TPS plans."
          }
        },
        {
          "@type": "Question",
          "name": "How does egs_brachy (AAPM TG-186) differ from AAPM TG-43 in HDR cervical brachytherapy?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "AAPM TG-43 assumes an infinite homogeneous water medium and ignores applicator shielding, pelvic cortical bone, and rectal air cavities. Model-based Monte Carlo transport with egs_brachy incorporates patient CT tissue composition and metallic applicator geometry directly; in published JACMP 2025/2026 cohort studies, HR-CTV D90 decreased by -7.9% relative to TG-43."
          }
        },
        {
          "@type": "Question",
          "name": "How can EGSnrc/DOSXYZnrc .3ddose files be parsed accurately in Python?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "DOSXYZnrc .3ddose files store voxel boundaries and flat Fortran-order dose and relative-error blocks that frequently wrap across multiple lines. The open-source MIT package egsnrc-3ddose (github.com/thanhtaiphys/3ddoseReading) reads multi-line non-uniform grids in float64, supports heterogeneous voxel densities, and computes CODATA 2022 SI energy deposition with quadrature uncertainty propagation."
          }
        },
        {
          "@type": "Question",
          "name": "How is TOPAS-nBio used to quantify radiation-induced DNA damage?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "TOPAS-nBio simulates nanometer-scale track structures and radiolysis chemistry around DNA geometries, outputting phase-space (.phsp) tuples scored via DBSCAN clustering or Step-by-Step tracking. The open-source topas-nbio-analyzer package computes dose-weighted and mean DSB/SSB yields per Gy per Gbp alongside cluster-size distributions."
          }
        },
        {
          "@type": "Question",
          "name": "Where can students and physicists practice Monte Carlo radiation transport interactively?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Dr. Thanh-Tai Duong maintains an open-access browser suite of 15 interactive medical physics laboratories at https://thanhtaiduong.com/innovation/ (archived under Zenodo DOI 10.5281/zenodo.25294923), including the 3D Monte Carlo Sandbox, 3D egs_brachy Studio, 3D 177Lu-PSMA Studio, and PHITS Proton Shielding Lab."
          }
        }
      ]
    }
  ]
}
</script>
