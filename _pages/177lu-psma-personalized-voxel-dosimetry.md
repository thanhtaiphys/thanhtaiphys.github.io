---
layout: single
title: "Pre-Treatment 177Lu-PSMA Personalized Voxel Dosimetry & Radiotheranostics"
permalink: /research/177lu-psma-personalized-voxel-dosimetry/
author_profile: true
description: "Peer-reviewed radiopharmaceutical therapy dosimetry framework by Thanh-Tai Duong, Ph.D. (Frontiers in Oncology 2025, 1600821; 2023 AAPM TACTIC #2 Phase 1 / Top 15): 22-minute dynamic 18F-DCFPyL PET/CT Logan graphical analysis, egs_mird Monte Carlo voxel dosimetry, and Extended LQ BED."
---

**Targeted radioligand therapy (RLT)** such as **<sup>177</sup>Lu-PSMA-617** for metastatic castration-resistant prostate cancer is traditionally delivered with fixed empirical activities (e.g., 7.4 GBq per cycle), while conventional patient-specific dosimetry requires burdensome multi-timepoint post-treatment SPECT/CT imaging over 3–7 days. Our translational radiotheranostics research investigates whether a **single pre-treatment diagnostic dynamic PET/CT scan** combined with graphical kinetic analysis and **Monte Carlo voxel dosimetry (`egs_mird`)** can predict therapeutic absorbed dose and biologically effective dose (BED) *before* therapy begins.

<div class="research-note" style="margin:0.85rem 0 1.25rem;">
  <strong>Interactive 3D &amp; Multiscale RPT Labs:</strong> Explore all 6 IGPC-2 patient cohorts in our <a href="/3d-rpt/"><strong>3D <sup>177</sup>Lu-PSMA Voxel Dosimetry Studio (WebGL) →</strong></a>, compare <sup>177</sup>Lu β⁻ vs. <sup>225</sup>Ac α-cascade microdosimetry in the <a href="/rpt-multiscale/"><strong>Multiscale RPT Explorer →</strong></a>, or view equations in <a href="/research/#lab-rpt"><strong>Interactive Lab 04 →</strong></a>.
</div>

## Verified Publication & Benchmark Reference Matrix

<div style="overflow-x:auto;-webkit-overflow-scrolling:touch;margin-bottom:1.25rem;" markdown="1">

| Focus | Published Work | Venue & Year | Exact Identifier / DOI | Interactive / Code Link |
| :--- | :--- | :--- | :--- | :--- |
| **Flagship Proof-of-Concept** | A proof-of-concept study of personalized dosimetry for targeted radioligand therapy using pre-treatment diagnostic dynamic PET/CT and Monte Carlo simulation *(n = 6, NCT04009174)* | *Frontiers in Oncology*, 15, **1600821** (2025) | [`10.3389/fonc.2025.1600821`](https://doi.org/10.3389/fonc.2025.1600821) | [3D RPT Studio](/3d-rpt/) · [Lab 04](/research/#lab-rpt) |
| **Dynamic PET Prediction** | Personalized dosimetry for targeted radionuclide therapy: Predicting absorbed dose from a single diagnostic dynamic PET study using graphical analysis and Monte Carlo simulation | *J. Nucl. Med.* (SNMMI Abstracts, 2024) | Abstract `242470` | [3D RPT Studio](/3d-rpt/) |
| **Micro vs. Clinical Scale** | Micro vs clinical scale dosimetry of alpha particle targeted radionuclide therapy — comparison of absorbed dose and DNA damage | *J. Nucl. Med.* (SNMMI Abstracts, 2024) | Abstract `242227` | [Multiscale RPT](/rpt-multiscale/) · [`DBSCAN_StepByStep_Analyzer`](https://github.com/thanhtaiphys/DBSCAN_StepByStep_Analyzer) |
| **Combined Modality** | Combining targeted radionuclide therapy with external beam radiotherapy for prostate cancer: A dosimetric and radiobiological simulation study | *J. Nucl. Med.* (SNMMI Abstracts, 2024) | Abstract `242528` | [Radiobiology TCP/NTCP](/radiobiology-tcp/) |
| **International Benchmark** | 2023 AAPM TACTIC Grand Challenge *(120+ international groups, 30+ countries)* | AAPM (2023) | **#2 Phase 1 · Top 15 Overall** | [Research Overview](/research/) |

</div>

---

## 1. Pre-Treatment Dynamic PET/CT + `egs_mird` Workflow (`Frontiers in Oncology 2025`)

In Duong et al. (*Frontiers in Oncology*, 15:1600821, 2025; [`10.3389/fonc.2025.1600821`](https://doi.org/10.3389/fonc.2025.1600821)), conducted in collaboration with colleagues at **Robarts Research Institute / Western University**, **Lawson Health Research Institute**, and **Carleton University** (Canada), we evaluated a pilot cohort of **6 prostate cancer patients** from the IGPC-2 trial (`NCT04009174`):

1. **22-Minute Dynamic <sup>18</sup>F-DCFPyL PET/CT:** Voxel-wise **Logan graphical analysis** yielded linear distribution volume (LDV) fits with mean $R^2 = 0.999973 \pm 0.000047$, coupling tissue binding kinetics with the iliac arterial input function (AIF) area under the curve.
2. **Patient-Specific `egs_mird` Monte Carlo Voxel Dosimetry:** Translating time-integrated activity maps into full 3D voxel-level absorbed dose distributions for a simulated **7.4 GBq <sup>177</sup>Lu-PSMA-617** administration produced modeled **Tumor absorbed doses of 50.6–146.3 Gy**, **Extended Lea–Catcheside LQ BED of 59.1–230.4 Gy**, and **Femur Marrow doses of 5.3–11.0 Gy**.
3. **Scope & Scientific Transparency:** As an explicit proof-of-concept investigation (*n* = 6), these findings demonstrate mathematical and computational feasibility for pre-treatment personalized dosimetry and uncertainty quantification rather than claiming established prospective clinical benefit.

## 2. Bridging Macroscopic Voxel Dosimetry with Microdosimetry (`TOPAS-nBio`)

For high-LET alpha emitters such as **<sup>225</sup>Ac** (where recoil daughter redistribution and sub-cellular energy deposition dominate biological response), macroscopic MIRD S-values alone are insufficient. Our open-source phase-space analyzer [`DBSCAN_StepByStep_Analyzer`](https://github.com/thanhtaiphys/DBSCAN_StepByStep_Analyzer) supports `TOPAS-nBio` microdosimetric DNA-damage clustering alongside our browser-based [Multiscale RPT Explorer (`/rpt-multiscale/`)](/rpt-multiscale/).

## 3. Related Guides & Collaboration

- **Companion Research Guides:** [Beyond TG-43: `egs_brachy` HDR Brachytherapy](/research/beyond-tg43-egs-brachy-hdr/) · [AI & Quantitative Physics for Adaptive Radiotherapy](/research/ai-adaptive-radiotherapy-physics/) · [Monte Carlo Shielding & 1D Gamma QA](/research/monte-carlo-proton-shielding-gamma-qa/)
- **Full Bibliography & Contact:** [All 69 Publications](/publications/) · [Contact Dr. Thanh-Tai Duong](/contact/)

<p class="cv-note"><em>Educational &amp; Research Disclaimer: This research summary and linked interactive simulations represent modeled proof-of-concept dosimetry and educational demonstrations only; they are not validated clinical nuclear medicine dosimetry software and must not be used for patient-specific clinical prescribing.</em></p>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "TechArticle",
  "@id": "https://thanhtaiduong.com/research/177lu-psma-personalized-voxel-dosimetry/#article",
  "headline": "Pre-Treatment 177Lu-PSMA Personalized Voxel Dosimetry & Radiotheranostics",
  "description": "Peer-reviewed radiopharmaceutical therapy dosimetry synthesis by Thanh-Tai Duong, Ph.D. (Frontiers in Oncology 2025, 1600821; 2023 AAPM TACTIC #2 Phase 1): 22-min dynamic 18F-DCFPyL PET/CT Logan graphical analysis, egs_mird Monte Carlo voxel dosimetry, and Extended LQ BED.",
  "url": "https://thanhtaiduong.com/research/177lu-psma-personalized-voxel-dosimetry/",
  "inLanguage": "en-US",
  "datePublished": "2026-12-14",
  "dateModified": "2026-12-14",
  "author": { "@id": "https://thanhtaiduong.com/#person" },
  "publisher": { "@id": "https://thanhtaiduong.com/#person" },
  "isPartOf": { "@id": "https://thanhtaiduong.com/#website" },
  "about": [
    "177Lu-PSMA-617 Personalized Voxel Dosimetry",
    "Dynamic 18F-DCFPyL PET/CT Logan Graphical Analysis",
    "egs_mird Monte Carlo Simulation",
    "Radiopharmaceutical Therapy and Radiotheranostics"
  ],
  "citation": [
    "https://doi.org/10.3389/fonc.2025.1600821"
  ]
}
</script>
