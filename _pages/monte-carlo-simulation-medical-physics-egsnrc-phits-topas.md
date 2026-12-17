---
layout: single
title: "Monte Carlo Simulation in Medical Physics: EGSnrc, PHITS, TOPAS & GAMOS Guide"
permalink: /research/monte-carlo-simulation-medical-physics-egsnrc-phits-topas/
author_profile: true
og_image: "labs/3d-monte-carlo-particle-transport-egsnrc.jpg"
description: "Authoritative guide to Monte Carlo simulation in medical physics by Thanh-Tai Duong, Ph.D. (ScholarGPS 2024 Top 1.31% worldwide in Monte Carlo methods, #148/14,983): EGSnrc, BEAMnrc, DOSXYZnrc, egs_brachy, egs_mird, PHITS, TOPAS-nBio, and clinical radiotherapy verification."
---

**Monte Carlo (MC) radiation transport** is the physical gold standard in medical physics for modeling coupled photon, electron, positron, proton, heavy-ion, and secondary neutron interactions directly from fundamental differential cross sections. Ranked in the **ScholarGPS® 2024 Top 1.31% worldwide in Monte Carlo method productivity** (#148 of 14,983 scholars), **Thanh-Tai Duong, Ph.D.** has applied `EGSnrc`, `PHITS`, `TOPAS`, and `GAMOS` across more than 15 years of clinical radiotherapy physics, HDR brachytherapy validation, radiopharmaceutical voxel dosimetry, and multilayer proton shielding.

<figure style="margin:1rem 0 1.25rem;">
  <a href="/mc-3d/">
    <img src="/images/labs/3d-monte-carlo-particle-transport-egsnrc.webp" width="1200" height="675" loading="eager" alt="Interactive 3D Monte Carlo particle transport sandbox showing photoelectric, Compton, pair production, and secondary electron showers in medical physics">
  </a>
  <figcaption style="font-size:0.86rem;color:#475569;margin-top:0.4rem;">Interactive browser-based <a href="/mc-3d/">3D Monte Carlo Particle Transport Sandbox</a> illustrating photon interactions, secondary electron tracks, and percentage depth dose (PDD) buildup — archived under Zenodo DOI <a href="https://doi.org/10.5281/zenodo.25294923" target="_blank" rel="noopener"><code>10.5281/zenodo.25294923</code></a>.</figcaption>
</figure>

## 1. Selecting the Right Monte Carlo Code in Medical Physics

Different clinical and translational medical physics problems require different transport physics, geometry engines, and variance-reduction strategies. The verified comparison matrix below maps each Monte Carlo toolkit directly to our peer-reviewed studies and open interactive laboratories:

<div style="overflow-x:auto;-webkit-overflow-scrolling:touch;margin-bottom:1.25rem;" markdown="1">

| Monte Carlo Code / Module | Primary Radiation Physics Strengths | Clinical & Research Applications | Verified Peer-Reviewed Anchor (DOI) | Interactive Lab / Open Code |
| :--- | :--- | :--- | :--- | :--- |
| **`EGSnrc` (`BEAMnrc` / `DOSXYZnrc`)** | High-precision coupled electron–photon transport down to keV energies; gold standard for LINAC head modeling & LCPE | Small-field head-and-neck air cavities, jaws-only IMRT, AAPM TG-119 verification | *RPOR* (2019) [`10.1016/j.rpor.2018.11.004`](https://doi.org/10.1016/j.rpor.2018.11.004) · *NET* (2021) [`10.1016/j.net.2021.07.005`](https://doi.org/10.1016/j.net.2021.07.005) | [3D MC Sandbox](/mc-3d/) · [`3ddoseReading`](https://github.com/thanhtaiphys/3ddoseReading) |
| **`egs_brachy` (`egs++` / `eb_gui`)** | Fast track-length scoring & exact DICOM-RT applicator/tissue heterogeneity modeling per **AAPM TG-186** | Cervical <sup>192</sup>Ir HDR brachytherapy Beyond TG-43 (HR-CTV <i>D</i><sub>90</sub> −7.9% vs. TG-43) | *JACMP* (2025) [`10.1002/acm2.70144`](https://doi.org/10.1002/acm2.70144) · *JACMP* (2026) [`10.1002/acm2.70627`](https://doi.org/10.1002/acm2.70627) | [3D Brachy Studio](/3d-brachy/) · [Beyond TG-43 Guide](/research/beyond-tg43-egs-brachy-hdr/) |
| **`egs_mird` (`EGSnrc`)** | Patient-specific 3D voxelized internal beta/photon dosimetry from PET/SPECT time-integrated activity maps | Pre-treatment <sup>177</sup>Lu-PSMA-617 personalized voxel dosimetry from 22-min dynamic <sup>18</sup>F-DCFPyL PET/CT | *Front. Oncol.* (2025) [`10.3389/fonc.2025.1600821`](https://doi.org/10.3389/fonc.2025.1600821) | [3D ¹⁷⁷Lu-PSMA Studio](/3d-rpt/) · [¹⁷⁷Lu-PSMA Guide](/research/177lu-psma-personalized-voxel-dosimetry/) |
| **`PHITS`** | Full hadron, heavy-ion, secondary neutron, and intranuclear cascade transport (50–250 MeV protons & space radiation) | Multilayer Concrete–Iron–PE barriers, rare-earth concrete, and LEO satellite shielding | *RPC* (2026) [`10.1016/j.radphyschem.2025.113422`](https://doi.org/10.1016/j.radphyschem.2025.113422) · [`10.1016/j.radphyschem.2026.114076`](https://doi.org/10.1016/j.radphyschem.2026.114076) · [`10.1016/j.radphyschem.2025.112908`](https://doi.org/10.1016/j.radphyschem.2025.112908) | [Proton Shielding Lab](/proton-shielding/) · [MC Shielding Guide](/research/monte-carlo-proton-shielding-gamma-qa/) |
| **`TOPAS` / `TOPAS-nBio` & `Geant4`** | Geant4-based radiotherapy & cellular track-structure DNA-damage microdosimetry | Alpha-emitter <sup>225</sup>Ac vs. beta <sup>177</sup>Lu cellular dosimetry, Gamma Knife-4C phantom validation | *J. Nucl. Med.* (2024, Abstr. `242227`) · *Atom Indonesia* (2023) | [Multiscale RPT Explorer](/rpt-multiscale/) · [`DBSCAN_StepByStep_Analyzer`](https://github.com/thanhtaiphys/DBSCAN_StepByStep_Analyzer) |

</div>

---

## 2. Core Quality Assurance & Reproducibility Principles for Clinical Monte Carlo

1. **Statistical Uncertainty Control:** Dose-to-medium (<i>D</i><sub>m,m</sub>) vs. dose-to-water (<i>D</i><sub>w,m</sub>) reporting must be stated explicitly per **AAPM TG-105** and **AAPM TG-186**, with voxel statistical uncertainty kept below 1–2% in target volumes through directional bremsstrahlung splitting (DBS), Russian roulette, or track-length estimation where physically valid.
2. **Beam Model Commissioning & Independent Verification:** Phase-space sources (`BEAMnrc`) are benchmarked against measured water-tank PDD, lateral profiles, and output factors before simulating patient DICOM-RT geometries (`DOSXYZnrc`).
3. **CT-to-Material & Electron Density Calibration:** Because Monte Carlo photoelectric cross sections scale steeply with atomic number (<i>Z</i><sup>3</sup>–<i>Z</i><sup>4</sup>), accurate CT-number-to-material segmentation—especially in cortical bone, titanium/steel applicators, and air cavities—directly governs dose accuracy ([`10.1016/j.radphyschem.2025.112760`](https://doi.org/10.1016/j.radphyschem.2025.112760)).

---

## 3. Frequently Asked Questions (Monte Carlo Simulation in Medical Physics)

<details open style="margin:0.75rem 0 1.15rem;padding:0.85rem 1.05rem;border:1px solid #d7e0ea;border-radius:8px;background:#f8fafc;">
  <summary style="cursor:pointer;font-weight:600;color:#1b365d;">Key Questions on EGSnrc, PHITS, TOPAS &amp; Clinical Monte Carlo Verification</summary>
  <div style="margin-top:0.65rem;font-size:0.92rem;line-height:1.6;">
    <p><strong>When should medical physicists use EGSnrc versus PHITS or TOPAS?</strong><br>
    Use <code>EGSnrc</code> (<code>BEAMnrc</code>, <code>DOSXYZnrc</code>, <code>egs_brachy</code>, <code>egs_mird</code>) for high-precision clinical photon and electron transport in LINAC beams, HDR brachytherapy, and beta radiopharmaceutical voxel dosimetry. Use <code>PHITS</code> or <code>Geant4</code>/<code>TOPAS</code> when proton beams, heavy ions, secondary neutron cascades, or sub-cellular DNA track-structure microdosimetry (<code>TOPAS-nBio</code>) are required.</p>
    <p><strong>What is the difference between dose-to-medium (D_m,m) and dose-to-water (D_w,m) in Monte Carlo radiotherapy?</strong><br>
    Monte Carlo naturally scores energy deposited per unit mass of local tissue medium (<i>D</i><sub>m,m</sub>), whereas historical analytic algorithms approximated heterogeneous tissues as water of varying electron density (<i>D</i><sub>w,m</sub>). Per AAPM TG-105 and TG-186, reporting methodology and material assignment must be documented explicitly when comparing Monte Carlo against clinical TPS plans.</p>
    <p><strong>Where can students and physicists practice Monte Carlo radiation transport interactively?</strong><br>
    Dr. Thanh-Tai Duong maintains an open-access browser suite of 14 interactive medical physics laboratories at <a href="/innovation/"><code>https://thanhtaiduong.com/innovation/</code></a> (archived under Zenodo DOI <a href="https://doi.org/10.5281/zenodo.25294923" target="_blank" rel="noopener"><code>10.5281/zenodo.25294923</code></a>), including the <a href="/mc-3d/">3D Monte Carlo Sandbox</a>, <a href="/3d-brachy/">3D egs_brachy Studio</a>, <a href="/3d-rpt/">3D 177Lu-PSMA Studio</a>, and <a href="/proton-shielding/">PHITS Proton Shielding Lab</a>.</p>
  </div>
</details>

## 4. Explore Related Pillars & Open Code

- [Beyond TG-43: `egs_brachy` HDR Brachytherapy](/research/beyond-tg43-egs-brachy-hdr/) · [Pre-Treatment ¹⁷⁷Lu-PSMA Voxel Dosimetry](/research/177lu-psma-personalized-voxel-dosimetry/) · [Monte Carlo Shielding & 1D Gamma QA](/research/monte-carlo-proton-shielding-gamma-qa/) · [AAPM TG-51 & IAEA TRS-398 Farmer Chamber Guide](/research/aapm-tg51-iaea-trs398-farmer-chamber-dosimetry/)
- [All 69 Publications](/publications/) · [Innovation & 14 Interactive Labs](/innovation/) · [Curriculum Vitae](/cv/)

<p class="cv-note"><em>Educational &amp; Research Disclaimer: This Monte Carlo technical overview and linked browser-based laboratories are intended solely for academic research and educational training. They are not clinically validated treatment planning engines and must not be used for patient-specific clinical decision-making.</em></p>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": "https://thanhtaiduong.com/research/monte-carlo-simulation-medical-physics-egsnrc-phits-topas/#article",
      "headline": "Monte Carlo Simulation in Medical Physics: EGSnrc, PHITS, TOPAS & GAMOS Guide",
      "description": "Authoritative guide to Monte Carlo simulation in medical physics by Thanh-Tai Duong, Ph.D. (ScholarGPS 2024 Top 1.31% worldwide in Monte Carlo methods): EGSnrc, BEAMnrc, DOSXYZnrc, egs_brachy, egs_mird, PHITS, TOPAS-nBio, and clinical verification.",
      "url": "https://thanhtaiduong.com/research/monte-carlo-simulation-medical-physics-egsnrc-phits-topas/",
      "image": "https://thanhtaiduong.com/images/labs/3d-monte-carlo-particle-transport-egsnrc.jpg",
      "inLanguage": "en-US",
      "datePublished": "2026-12-17",
      "dateModified": "2026-12-17",
      "author": { "@id": "https://thanhtaiduong.com/#person" },
      "publisher": { "@id": "https://thanhtaiduong.com/#person" },
      "isPartOf": { "@id": "https://thanhtaiduong.com/#website" },
      "about": [
        "Monte Carlo Simulation in Medical Physics",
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
        "https://doi.org/10.1016/j.rpor.2018.11.004",
        "https://doi.org/10.1016/j.net.2021.07.005",
        "https://doi.org/10.5281/zenodo.25294923"
      ]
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
          "name": "Where can students and physicists practice Monte Carlo radiation transport interactively?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Dr. Thanh-Tai Duong maintains an open-access browser suite of 14 interactive medical physics laboratories at https://thanhtaiduong.com/innovation/ (archived under Zenodo DOI 10.5281/zenodo.25294923), including the 3D Monte Carlo Sandbox, 3D egs_brachy Studio, 3D 177Lu-PSMA Studio, and PHITS Proton Shielding Lab."
          }
        }
      ]
    }
  ]
}
</script>
