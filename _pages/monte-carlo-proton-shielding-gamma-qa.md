---
layout: single
title: "Monte Carlo Transport, Proton Shielding & Open-Source Gamma Index QA"
permalink: /research/monte-carlo-proton-shielding-gamma-qa/
author_profile: true
description: "Peer-reviewed Monte Carlo physics & radiotherapy QA portfolio by Thanh-Tai Duong, Ph.D. (ScholarGPS 2024 Top 1.31% worldwide in Monte Carlo): PHITS multilayer proton shielding (RPC 2026), EGSnrc small-field air-cavity verification (RPOR 2019), AAPM TG-119, and open-source 1D Gamma Index QA software (JKSUS 2023)."
---

**Monte Carlo radiation transport** (`EGSnrc`, `BEAMnrc`, `DOSXYZnrc`, `PHITS`, `TOPAS`) serves as the physical gold standard whenever analytic dose engines encounter severe lateral charged-particle disequilibrium (LCPE), heterogeneous air–tissue interfaces, or secondary neutron/proton cascades in high-energy shielding. Ranked in the **ScholarGPS® 2024 Top 1.31% worldwide in Monte Carlo method productivity** (#148 of 14,983 scholars), this research cluster connects fundamental particle transport with transparent open-source QA tools.

<div class="research-note" style="margin:0.85rem 0 1.25rem;">
  <strong>Interactive Labs &amp; Open Code:</strong> Explore <a href="/mc-3d/"><strong>3D Monte Carlo Particle Transport →</strong></a>, <a href="/proton-shielding/"><strong>Multilayer Proton Shielding Lab →</strong></a>, <a href="/phantom-viewer/"><strong>Synthetic Phantom &amp; TG-218 Gamma Viewer →</strong></a>, and <a href="/research/#lab-gamma"><strong>1D Gamma Index Lab 03 →</strong></a>.
</div>

## Verified Publication & Open-Source Reference Matrix

<div style="overflow-x:auto;-webkit-overflow-scrolling:touch;margin-bottom:1.25rem;" markdown="1">

| Focus | Published Study | Journal & Year | Exact Identifier / DOI | Open Code / Interactive Lab |
| :--- | :--- | :--- | :--- | :--- |
| **Multilayer Proton Shielding** | Optimization of proton radiation shielding using multilayer concrete-iron-polyethylene barriers: A PHITS Monte Carlo study | *Radiat. Phys. Chem.*, 240, **113422** (2026) | [`10.1016/j.radphyschem.2025.113422`](https://doi.org/10.1016/j.radphyschem.2025.113422) | [Proton Shielding Lab](/proton-shielding/) |
| **Space / LEO Shielding** | Evaluation of multi-layer shielding effectiveness against high-energy protons and secondary radiation in LEO satellites using PHITS | *Radiat. Phys. Chem.*, 248, **114076** (2026) | [`10.1016/j.radphyschem.2026.114076`](https://doi.org/10.1016/j.radphyschem.2026.114076) | [Proton Shielding Lab](/proton-shielding/) |
| **Rare-Earth Concrete** | Assessment of proton shielding properties of rare earth metal-concrete using PHITS Monte Carlo code | *Radiat. Phys. Chem.*, 236, **112908** (2025) | [`10.1016/j.radphyschem.2025.112908`](https://doi.org/10.1016/j.radphyschem.2025.112908) | [Proton Shielding Lab](/proton-shielding/) |
| **Open-Source Gamma QA** | An open-source software for calculating 1D gamma index in radiation therapy | *J. King Saud Univ. - Science*, 35(10), **102937** (2023) | [`10.1016/j.jksus.2023.102937`](https://doi.org/10.1016/j.jksus.2023.102937) | [Lab 03](/research/#lab-gamma) · [`1D-Gamma` GitHub](https://github.com/thanhtaiphys/An-open-Source-Software-for-Calculating-1D-Gamma-Index-in-Radiation-Therapy) |
| **Small-Field Air Cavity** | Dosimetric and Monte Carlo verification of jaws-only IMRT plans calculated by the Collapsed Cone Convolution algorithm for head and neck cancers | *Rep. Pract. Oncol. Radiother.*, 24(1), 105–114 (2019) | [`10.1016/j.rpor.2018.11.004`](https://doi.org/10.1016/j.rpor.2018.11.004) | [Lab 02](/research/#lab-aircavity) · [`3ddoseReading`](https://github.com/thanhtaiphys/3ddoseReading) |
| **AAPM TG-119 Benchmark** | Calculation of jaws-only IMRT dose distributions based on the AAPM TG-119 test cases using Monte Carlo simulation and Prowess Panther TPS | *Nucl. Eng. Technol.*, 53(12), 4098–4105 (2021) | [`10.1016/j.net.2021.07.005`](https://doi.org/10.1016/j.net.2021.07.005) | [3D MC Lab](/mc-3d/) |

</div>

---

## 1. PHITS Multilayer Proton Shielding (`RPC 2025–2026`)

High-energy proton beams generate penetrating secondary neutrons whose attenuation depends critically on material ordering (high-Z inelastic slowing vs. hydrogen-rich thermalization and capture). Using **PHITS** Monte Carlo simulations across clinical concrete-iron-polyethylene barriers ([`10.1016/j.radphyschem.2025.113422`](https://doi.org/10.1016/j.radphyschem.2025.113422)), rare-earth metal-concrete composites ([`10.1016/j.radphyschem.2025.112908`](https://doi.org/10.1016/j.radphyschem.2025.112908)), and LEO satellite shielding ([`10.1016/j.radphyschem.2026.114076`](https://doi.org/10.1016/j.radphyschem.2026.114076)), our studies quantify optimal layer sequencing and secondary dose reduction—visualized interactively in our [Proton Shielding Explorer](/proton-shielding/).

## 2. Small-Field LCPE Air-Cavity Verification (`EGSnrc`) & Open-Source 1D Gamma Index

- **Head-and-Neck Small-Field Perturbations (`RPOR 2019`):** Comparing full `EGSnrc`/`DOSXYZnrc` Monte Carlo against Collapsed Cone Convolution (CCC) across 1×1 to 5×5 cm² segments quantified dose re-buildup errors near 4 cm head-and-neck air cavities ([`10.1016/j.rpor.2018.11.004`](https://doi.org/10.1016/j.rpor.2018.11.004)) and standardized **AAPM TG-119** commissioning tests ([`10.1016/j.net.2021.07.005`](https://doi.org/10.1016/j.net.2021.07.005)).
- **Reproducible Open-Source QA Software (`JKSUS 2023`):** To lower barriers for independent dose verification in resource-constrained clinics and teaching programs, we published open-source 1D Gamma Index software ([`10.1016/j.jksus.2023.102937`](https://doi.org/10.1016/j.jksus.2023.102937)) alongside our `EGSnrc` parser [`3ddoseReading`](https://github.com/thanhtaiphys/3ddoseReading) and browser-based [Interactive Gamma Lab 03](/research/#lab-gamma).

## 3. Companion Research Guides

- [Beyond TG-43: `egs_brachy` HDR Brachytherapy](/research/beyond-tg43-egs-brachy-hdr/)
- [Pre-Treatment ¹⁷⁷Lu-PSMA Voxel Dosimetry](/research/177lu-psma-personalized-voxel-dosimetry/)
- [Vietnam Multi-Center Radiotherapy & Global Workforce Education](/research/vietnam-rectal-radiotherapy-global-workforce/)
- [Complete 69-Record Bibliography](/publications/)

<p class="cv-note"><em>Educational &amp; Research Disclaimer: The Monte Carlo summaries, linked browser simulations, and open-source scripts are provided for academic research and educational training only; they are not clinically certified treatment planning or radiation protection licensing software.</em></p>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "TechArticle",
  "@id": "https://thanhtaiduong.com/research/monte-carlo-proton-shielding-gamma-qa/#article",
  "headline": "Monte Carlo Transport, Proton Shielding & Open-Source Gamma Index QA",
  "description": "Peer-reviewed Monte Carlo physics & radiotherapy QA synthesis by Thanh-Tai Duong, Ph.D.: PHITS multilayer proton shielding (RPC 2026), EGSnrc small-field air-cavity verification (RPOR 2019), AAPM TG-119, and open-source 1D Gamma Index software (JKSUS 2023).",
  "url": "https://thanhtaiduong.com/research/monte-carlo-proton-shielding-gamma-qa/",
  "inLanguage": "en-US",
  "datePublished": "2026-12-14",
  "dateModified": "2026-12-14",
  "author": { "@id": "https://thanhtaiduong.com/#person" },
  "publisher": { "@id": "https://thanhtaiduong.com/#person" },
  "isPartOf": { "@id": "https://thanhtaiduong.com/#website" },
  "about": [
    "PHITS Monte Carlo Proton Radiation Shielding",
    "EGSnrc Small-Field Air Cavity Dosimetry",
    "Open-Source 1D Gamma Index QA Software",
    "AAPM TG-119 and TG-218 Verification"
  ],
  "citation": [
    "https://doi.org/10.1016/j.radphyschem.2025.113422",
    "https://doi.org/10.1016/j.radphyschem.2026.114076",
    "https://doi.org/10.1016/j.radphyschem.2025.112908",
    "https://doi.org/10.1016/j.jksus.2023.102937",
    "https://doi.org/10.1016/j.rpor.2018.11.004",
    "https://doi.org/10.1016/j.net.2021.07.005"
  ]
}
</script>
