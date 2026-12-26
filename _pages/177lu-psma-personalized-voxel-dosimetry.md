---
layout: single
title: "Pre-Treatment Lu-177 (177Lu) PSMA Personalized Voxel Dosimetry & Radiotheranostics"
seo_title: "Lu-177 PSMA Dosimetry: Pre-Treatment Voxel & egs_mird Guide"
permalink: /research/177lu-psma-personalized-voxel-dosimetry/
author_profile: true
og_image: "labs/3d-177lu-psma-voxel-dosimetry.jpg"
description: "Lu-177 (177Lu) PSMA personalized voxel dosimetry guide (Frontiers in Oncology 2025): dynamic PET/CT Logan analysis, egs_mird MC & LQ BED."
---

**Targeted radioligand therapy (RLT)** such as **<sup>177</sup>Lu-PSMA-617** for metastatic castration-resistant prostate cancer is traditionally delivered with fixed empirical activities (e.g., 7.4 GBq per cycle), while conventional patient-specific dosimetry requires burdensome multi-timepoint post-treatment SPECT/CT imaging over 3–7 days. Our translational radiotheranostics research investigates whether a **single pre-treatment diagnostic dynamic PET/CT scan** combined with graphical kinetic analysis and **Monte Carlo voxel dosimetry (`egs_mird`)** can predict therapeutic absorbed dose and biologically effective dose (BED) *before* therapy begins.

<div class="research-note" style="margin:0.85rem 0 1.25rem;">
  <strong>Interactive 3D Labs &amp; Theranostics Dosimetry Workbenches:</strong> Launch our 3-tab <a href="/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/"><strong><sup>177</sup>Lu &amp; <sup>161</sup>Tb Theranostics Dosimetry Workbench (STP Hänscheid/Madsen, MTP TAC &amp; Lea–Catcheside BED) →</strong></a>, explore all 6 IGPC-2 patient cohorts in the <a href="/3d-rpt/"><strong>3D <sup>177</sup>Lu-PSMA Voxel Dosimetry Studio (WebGL) →</strong></a>, compare <sup>177</sup>Lu β⁻ vs. <sup>225</sup>Ac α-cascade microdosimetry in the <a href="/rpt-multiscale/"><strong>Multiscale RPT Explorer →</strong></a>, compute 14-isotope decay &amp; MIRD <em>Ã</em> in the <a href="/research/brachytherapy-radiotheranostics-decay-calculator/"><strong>Brachytherapy &amp; RPT Decay Calculator →</strong></a>, or view equations in <a href="/research/#lab-rpt"><strong>Interactive Lab 04 →</strong></a>.
</div>

<figure style="margin:0.9rem 0 1.25rem;">
  <a href="/3d-rpt/">
    <img src="/images/labs/3d-177lu-psma-voxel-dosimetry.webp" width="1200" height="675" loading="eager" alt="3D pre-treatment 177Lu-PSMA-617 personalized voxel dosimetry studio using 22-minute dynamic 18F-DCFPyL PET/CT Logan LDV and egs_mird Monte Carlo">
  </a>
  <figcaption style="font-size:0.86rem;color:var(--acad-muted,#475569);margin-top:0.35rem;">Interactive <a href="/3d-rpt/">3D <sup>177</sup>Lu-PSMA-617 Radiotheranostics Studio</a> showing the 3-stage Logan LDV → <code>egs_mird</code> → Extended LQ BED pipeline across the 6 IGPC-2 pilot profiles (<em>Frontiers in Oncology</em> 2025, <code>10.3389/fonc.2025.1600821</code>).</figcaption>
</figure>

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

1. **22-Minute Dynamic <sup>18</sup>F-DCFPyL PET/CT:** Voxel-wise **Logan graphical analysis** yielded linear distribution volume (LDV) fits with mean <i>R</i><sup>2</sup> = 0.999973 ± 0.000047, coupling tissue binding kinetics with the iliac arterial input function (AIF) area under the curve.
2. **Patient-Specific `egs_mird` Monte Carlo Voxel Dosimetry:** Translating time-integrated activity maps into full 3D voxel-level absorbed dose distributions for a simulated **7.4 GBq <sup>177</sup>Lu-PSMA-617** administration produced modeled **Tumor absorbed doses of 50.6–146.3 Gy**, **Extended Lea–Catcheside LQ BED of 59.1–230.4 Gy**, and **Femur Marrow doses of 5.3–11.0 Gy**.
3. **Scope & Scientific Transparency:** As an explicit proof-of-concept investigation (*n* = 6), these findings demonstrate mathematical and computational feasibility for pre-treatment personalized dosimetry and uncertainty quantification rather than claiming established prospective clinical benefit.

## 2. Lu-177 PSMA Dosimetry Software & Method Comparison

Clinical and research teams evaluating **Lu-177 (`177Lu`) PSMA dosimetry software** and kinetic workflows typically balance imaging burden against voxel-level precision:

<div style="overflow-x:auto;-webkit-overflow-scrolling:touch;margin:0.75rem 0 1.25rem;" markdown="1">

| Dosimetry Workflow / Tool | Input Imaging Required | Core Physics Model | Primary Scope &amp; Reference |
| :--- | :--- | :--- | :--- |
| **Multi-Time-Point (MTP) SPECT/CT** | 3–4 post-therapy SPECT/CT scans (e.g., 4 h, 24 h, 72 h, 168 h) | Mono-/bi-exponential TAC fit + MIRD Pamphlet 21 S-values | EANM (2022) reference standard; explore in our [Lu-177 / Tb-161 Workbench](/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/) |
| **Single-Time-Point (STP) Hänscheid / Madsen** | 1 post-therapy SPECT/CT scan (~48–96 h) | Analytical `Ã = (2/ln 2)·A(t)·t` (±10% window `0.764 ≤ t/T_eff ≤ 2.437`) | Reduced-burden clinical approximation; compare live in [Lu-177 Dosimetry Software Workbench](/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/) |
| **Pre-Treatment Dynamic PET + `egs_mird` MC** | Single 22-min pre-treatment dynamic <sup>18</sup>F-DCFPyL PET/CT | Voxel-wise Logan LDV + Iliac AIF + `egs_mird` Monte Carlo + LQ BED | Proof-of-concept predictive dosimetry (*Frontiers in Oncology* 2025, `10.3389/fonc.2025.1600821`) · [3D Lu-177 Studio](/3d-rpt/) |
| **Browser Educational Software (Zero-Install)** | Synthetic teaching presets only (zero PHI) | Client-side MIRD TAC, STP error map, Lea–Catcheside BED &amp; 3D WebGL | Free open education (non-clinical): [Lu-177/Tb-161 Workbench](/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/) · [14-Isotope Decay Tool](/research/brachytherapy-radiotheranostics-decay-calculator/) |

</div>

## 3. Bridging Macroscopic Voxel Dosimetry with Microdosimetry (`TOPAS-nBio`)

For high-LET alpha emitters such as **<sup>225</sup>Ac** (where recoil daughter redistribution and sub-cellular energy deposition dominate biological response), macroscopic MIRD S-values alone are insufficient. Our open-source phase-space analyzer [`DBSCAN_StepByStep_Analyzer`](https://github.com/thanhtaiphys/DBSCAN_StepByStep_Analyzer) supports `TOPAS-nBio` microdosimetric DNA-damage clustering alongside our browser-based [Multiscale RPT Explorer (`/rpt-multiscale/`)](/rpt-multiscale/).

## 4. Frequently Asked Questions (Pre-Treatment Lu-177 PSMA Voxel Dosimetry)

<details open class="innov-faq">
  <summary >Key Radiotheranostics Physics Questions (Dynamic PET + egs_mird)</summary>
  <div style="margin-top:0.65rem;font-size:0.92rem;line-height:1.6;">
    <p><strong>How can a single 22-minute pre-treatment dynamic PET/CT scan predict ¹⁷⁷Lu-PSMA-617 absorbed dose?</strong><br>
    Voxel-wise Logan graphical analysis of dynamic <sup>18</sup>F-DCFPyL PET/CT paired with an iliac arterial input function (AIF) yields linear distribution volume (LDV) maps (mean <i>R</i><sup>2</sup> = 0.999973 ± 0.000047 in <em>Frontiers in Oncology</em> 2025, <code>10.3389/fonc.2025.1600821</code>) that scale into time-integrated activity inputs for <code>egs_mird</code> Monte Carlo voxel transport prior to therapy administration.</p>
    <p><strong>How wide was the predicted tumor absorbed-dose spread at a fixed 7.4 GBq cycle?</strong><br>
    Across the 6-patient IGPC-2 pilot cohort (<code>NCT04009174</code>), modeled tumor absorbed doses spanned 50.6–146.3 Gy (Extended LQ BED 59.1–230.4 Gy) and modeled femur ROI surrogate doses spanned 5.3–11.0 Gy for the exact same 7.4 GBq administered activity, illustrating why patient-specific dosimetry matters.</p>
    <p><strong>Is there an open interactive tool to inspect this workflow?</strong><br>
    Yes. The browser-based <a href="/3d-rpt/">3D ¹⁷⁷Lu-PSMA Voxel Dosimetry Studio</a> (Zenodo DOI <a href="https://doi.org/10.5281/zenodo.25294923" target="_blank" rel="noopener"><code>10.5281/zenodo.25294923</code></a>) lets learners compare all 6 published cohort summary profiles and inspect the 3-stage Logan → <code>egs_mird</code> → LQ BED pipeline interactively.</p>
  </div>
</details>

## 5. Related Guides & Collaboration

- **Companion Research Guides &amp; Workbenches:** [¹⁷⁷Lu &amp; ¹⁶¹Tb STP/MTP/BED Dosimetry Workbench](/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/) · [Beyond TG-43: `egs_brachy` HDR Brachytherapy](/research/beyond-tg43-egs-brachy-hdr/) · [AI & Quantitative Physics for Adaptive Radiotherapy](/research/ai-adaptive-radiotherapy-physics/) · [Monte Carlo Shielding & 1D Gamma QA](/research/monte-carlo-proton-shielding-gamma-qa/)
- **Full Bibliography & Contact:** [All 69 Publications](/publications/) · [Zenodo Software DOI `10.5281/zenodo.25294923`](https://doi.org/10.5281/zenodo.25294923) · [Contact Dr. Thanh-Tai Duong](/contact/)

<p class="cv-note"><em>Educational &amp; Research Disclaimer: This research summary and linked interactive simulations represent modeled proof-of-concept dosimetry and educational demonstrations only; they are not validated clinical nuclear medicine dosimetry software and must not be used for patient-specific clinical prescribing.</em></p>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": "https://thanhtaiduong.com/research/177lu-psma-personalized-voxel-dosimetry/#article",
      "headline": "Pre-Treatment Lu-177 (177Lu) PSMA Personalized Voxel Dosimetry & Radiotheranostics",
      "description": "Lu-177 (177Lu) PSMA personalized voxel dosimetry guide (Frontiers in Oncology 2025, 1600821): 22-min dynamic 18F-DCFPyL PET/CT Logan analysis, egs_mird Monte Carlo & STP/MTP comparison.",
      "url": "https://thanhtaiduong.com/research/177lu-psma-personalized-voxel-dosimetry/",
      "image": "https://thanhtaiduong.com/images/labs/3d-177lu-psma-voxel-dosimetry.jpg",
      "inLanguage": "en-US",
      "datePublished": "2026-12-14T00:00:00Z",
      "dateModified": "2026-12-26T00:00:00Z",
      "author": { "@id": "https://thanhtaiduong.com/#person" },
      "publisher": { "@id": "https://thanhtaiduong.com/#person" },
      "isPartOf": { "@id": "https://thanhtaiduong.com/#website" },
      "about": [
        "Lu-177 (177Lu) PSMA-617 Personalized Voxel Dosimetry",
        "Dynamic 18F-DCFPyL PET/CT Logan Graphical Analysis",
        "egs_mird Monte Carlo Simulation",
        "Radiopharmaceutical Therapy and Radiotheranostics"
      ],
      "citation": [
        "https://doi.org/10.3389/fonc.2025.1600821",
        "https://doi.org/10.5281/zenodo.25294923"
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://thanhtaiduong.com/" },
        { "@type": "ListItem", "position": 2, "name": "Research", "item": "https://thanhtaiduong.com/research/" },
        { "@type": "ListItem", "position": 3, "name": "177Lu-PSMA Personalized Voxel Dosimetry", "item": "https://thanhtaiduong.com/research/177lu-psma-personalized-voxel-dosimetry/" }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How can a single 22-minute pre-treatment dynamic PET/CT scan predict 177Lu-PSMA-617 absorbed dose?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Voxel-wise Logan graphical analysis of dynamic 18F-DCFPyL PET/CT paired with an iliac arterial input function (AIF) yields linear distribution volume (LDV) maps (mean R2 = 0.999973 +/- 0.000047 in Frontiers in Oncology 2025, DOI 10.3389/fonc.2025.1600821) that scale into time-integrated activity inputs for egs_mird Monte Carlo voxel transport prior to therapy administration."
          }
        },
        {
          "@type": "Question",
          "name": "How wide was the predicted tumor absorbed-dose spread at a fixed 7.4 GBq cycle?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Across the 6-patient IGPC-2 pilot cohort (NCT04009174), modeled tumor absorbed doses spanned 50.6-146.3 Gy (Extended LQ BED 59.1-230.4 Gy) and modeled femur ROI surrogate doses spanned 5.3-11.0 Gy for the exact same 7.4 GBq administered activity, illustrating why patient-specific dosimetry matters."
          }
        },
        {
          "@type": "Question",
          "name": "Is there an open interactive tool to inspect this workflow?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The browser-based 3D 177Lu-PSMA Voxel Dosimetry Studio at https://thanhtaiduong.com/3d-rpt/ (Zenodo DOI 10.5281/zenodo.25294923) lets learners compare all 6 published cohort summary profiles and inspect the 3-stage Logan to egs_mird to LQ BED pipeline interactively."
          }
        }
      ]
    }
  ]
}
</script>
