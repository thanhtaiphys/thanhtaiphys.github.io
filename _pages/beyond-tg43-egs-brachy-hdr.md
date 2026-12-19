---
layout: single
title: "Beyond TG-43: egs_brachy Monte Carlo & Model-Based Brachytherapy Dosimetry"
permalink: /research/beyond-tg43-egs-brachy-hdr/
author_profile: true
og_image: "labs/3d-egs-brachy-hdr-cervical-dosimetry.jpg"
description: "Peer-reviewed HDR brachytherapy dosimetry synthesis by Thanh-Tai Duong, Ph.D.: PRISMA systematic review of model-based dose-calculation algorithms (JACMP 2026 e70627, #9 Most-Downloaded) and egs_brachy Monte Carlo validation for cervical cancer (JACMP 2025 e70144)."
---

Conventional high-dose-rate (HDR) brachytherapy treatment planning relies on the **AAPM Task Group No. 43 (TG-43)** formalism, which models dose deposition in an infinite, homogeneous water medium. While fast and standardized, TG-43 neglects patient-specific tissue heterogeneities—including pelvic cortical bone, rectal air cavities, and high-atomic-number applicator attenuation—motivating **AAPM TG-186** model-based dose-calculation algorithms (MBDCAs) and patient-specific **Monte Carlo** verification.

<div class="research-note" style="margin:0.85rem 0 1.25rem;">
  <strong>Interactive 3D Studio, Decay Calculator &amp; Animated Explainer:</strong> Explore heterogeneous <sup>192</sup>Ir isodose contraction in real time inside our <a href="/3d-brachy/"><strong>3D HDR Brachytherapy Studio (WebGL) →</strong></a>, compute <sup>192</sup>Ir/<sup>125</sup>I/<sup>103</sup>Pd decay, Air-Kerma Strength (<em>S<sub>K</sub></em>) &amp; HDR source-exchange intervals in our <a href="/research/brachytherapy-radiotheranostics-decay-calculator/"><strong>Brachytherapy &amp; RPT Decay Calculator →</strong></a>, or inspect patient cohort tables in <a href="/research/#lab-brachy"><strong>Interactive Lab 01 →</strong></a>.
</div>

<figure style="margin:0.9rem 0 1.25rem;">
  <a href="/3d-brachy/">
    <img src="/images/labs/3d-egs-brachy-hdr-cervical-dosimetry.webp" width="1200" height="675" loading="eager" alt="3D HDR Brachytherapy egs_brachy Beyond TG-43 Monte Carlo simulation showing Utrecht applicator Ir-192 isodose contraction across pelvic bone and rectum">
  </a>
  <figcaption style="font-size:0.86rem;color:#475569;margin-top:0.35rem;">Interactive <a href="/3d-brachy/">3D HDR Brachytherapy Studio (egs_brachy Beyond TG-43)</a> illustrating heterogeneous <sup>192</sup>Ir dose contraction relative to AAPM TG-43 (JACMP 2025 <code>e70144</code> &amp; JACMP 2026 <code>e70627</code>).</figcaption>
</figure>

## Verified Publication Reference Matrix (Exact DOIs & Study Identifiers)

To ensure exact scholarly attribution (and distinguish our brachytherapy validation paper **`e70144`** from our separate MV-CBCT imaging-dose paper **`e70414`**), key peer-reviewed references are listed below:

<div style="overflow-x:auto;-webkit-overflow-scrolling:touch;margin-bottom:1.25rem;" markdown="1">

| Focus | Published Study | Journal & Year | Exact Identifier / DOI | Interactive Resource |
| :--- | :--- | :--- | :--- | :--- |
| **PRISMA Systematic Review** | Beyond TG-43: A PRISMA-based systematic review on model-based dose-calculation algorithms in brachytherapy *(JACMP 2026 #9 Most-Downloaded)* | *JACMP*, 27, **e70627** (2026) | [`10.1002/acm2.70627`](https://doi.org/10.1002/acm2.70627) | [3D Brachy Studio](/3d-brachy/) |
| **Clinical MC Validation** | Novel validation of HDR brachytherapy dosimetry for cervical cancer using `egs_brachy` Monte Carlo simulations: A comparative analysis with Oncentra TPS | *JACMP*, 26(7), **e70144** (2025) | [`10.1002/acm2.70144`](https://doi.org/10.1002/acm2.70144) | [Lab 01 & Manim Video](/research/#lab-brachy) |
| **Active Collaboration** | HYBIRT: Monte Carlo-Based Investigation of Hybrid HDR Brachytherapy and VMAT for Tongue Cancer *(Co-Investigator, Universiti Sains Malaysia)* | Active Funded Program | [Research Projects](/research/) | [3D VMAT Studio](/3d-vmat/) · [3D Brachy Studio](/3d-brachy/) |

</div>

---

## 1. Key Dosimetric Findings: `egs_brachy` / `eb_gui` vs. Oncentra TG-43 (`JACMP 2025, e70144`)

In Duong et al. (*Journal of Applied Clinical Medical Physics*, 26(7), **e70144**, 2025; [`10.1002/acm2.70144`](https://doi.org/10.1002/acm2.70144)), we validated **12 <sup>192</sup>Ir HDR cervical cancer treatment fractions** delivered with a Utrecht applicator, comparing clinical Oncentra Brachy v4.3 TG-43 plans against full patient-specific DICOM-RT heterogeneous Monte Carlo transport using **`egs_brachy`** (`EGSnrc`/`egs++`) via **`eb_gui`**:

- **Target Volume (HR-CTV <i>D</i><sub>90</sub>):** Homogeneous-water TG-43 systematically overestimated HR-CTV <i>D</i><sub>90</sub> relative to heterogeneous `egs_brachy` Monte Carlo by a cohort median of **+7.9%** (IQR: 6.4%–9.8%; range across fractions: 0.4%–10.4%).
- **Organs at Risk (OARs):** Cohort median overestimations were **+3.6%** for Rectum <i>D</i><sub>2cc</sub> and **+0.7%** for Bladder <i>D</i><sub>2cc</sub> when tissue composition, bone attenuation, and rectal gas cavities were modeled explicitly.
- **TG-186 Clinical Reporting Principle:** Consistent with **AAPM TG-186**, model-based and Monte Carlo dose metrics are reported *alongside* conventional TG-43 prescriptions to preserve historical clinical outcome correlation while exposing heterogeneity-driven dosimetric deviations.

## 2. Systematic Synthesis of MBDCAs Across Clinical Sites (`JACMP 2026, e70627`)

In Tran, Duong et al. (*JACMP*, 27, **e70627**, 2026; [`10.1002/acm2.70627`](https://doi.org/10.1002/acm2.70627)), our PRISMA-guided systematic review synthesized global clinical evidence comparing MBDCAs (including Acuros BV, ACE, and `egs_brachy` Monte Carlo) against TG-43 across gynecological, prostate, breast, skin, and head-and-neck brachytherapy:

- **Where Heterogeneity Matters Most:** Magnitude of TG-43 deviation increases strongly at lower photon energies (e.g., <sup>125</sup>I, <sup>103</sup>Pd, electronic brachytherapy) where photoelectric cross sections scale steeply with atomic number (<i>Z</i><sup>3</sup>–<i>Z</i><sup>4</sup>), and in high-energy <sup>192</sup>Ir cases containing shielded applicators, bone interfaces, or air cavities.
- **Clinical Commissioning Needs:** Safe clinical transition beyond TG-43 requires standardized CT-to-material assignment, independent Monte Carlo benchmarking, and transparent uncertainty reporting.

## 3. Frequently Asked Questions (Beyond TG-43 & `egs_brachy`)

<details open style="margin:0.75rem 0 1.15rem;padding:0.85rem 1.05rem;border:1px solid #d7e0ea;border-radius:8px;background:#f8fafc;">
  <summary style="cursor:pointer;font-weight:600;color:#1b365d;">Key Clinical Physics Questions (AAPM TG-43 vs. TG-186 / Monte Carlo)</summary>
  <div style="margin-top:0.65rem;font-size:0.92rem;line-height:1.6;">
    <p><strong>Why does AAPM TG-43 overestimate HR-CTV <i>D</i><sub>90</sub> in cervical HDR brachytherapy?</strong><br>
    TG-43 assumes an infinite homogeneous water medium and ignores attenuation by high-atomic-number applicator components, pelvic cortical bone, and tissue composition differences. In our 12-fraction Utrecht applicator validation (<em>JACMP</em> 2025, <code>10.1002/acm2.70144</code>), TG-43 overestimated HR-CTV <i>D</i><sub>90</sub> by a cohort median of +7.9% (IQR 6.4%–9.8%) compared with heterogeneous <code>egs_brachy</code> Monte Carlo.</p>
    <p><strong>Should clinics replace TG-43 prescription doses directly with MBDCA or Monte Carlo doses?</strong><br>
    No. Per AAPM TG-186 recommendations and our PRISMA systematic review (<em>JACMP</em> 2026, <code>10.1002/acm2.70627</code>), model-based dose-calculation algorithm (MBDCA) and Monte Carlo metrics should be reported alongside conventional TG-43 values during transition so historical clinical dose-response correlations remain intact.</p>
    <p><strong>Where can trainees explore heterogeneous <sup>192</sup>Ir isodose contraction interactively?</strong><br>
    Our open-access browser studio at <a href="/3d-brachy/"><code>thanhtaiduong.com/3d-brachy/</code></a> (archived under Zenodo DOI <a href="https://doi.org/10.5281/zenodo.25294923" target="_blank" rel="noopener"><code>10.5281/zenodo.25294923</code></a>) visualizes TG-43 vs. precomputed <code>egs_brachy</code> dose contraction in 3D with zero installation.</p>
  </div>
</details>

## 4. Explore Related Research & Interactive Labs

- **3D WebGL Brachytherapy Simulation:** [3D HDR Brachytherapy Studio (`/3d-brachy/`)](/3d-brachy/) · [Interactive BED & EQD2 Calculator (EBRT + HDR GEC-ESTRO)](/bed-eqd2/) · [Archival Zenodo DOI `10.5281/zenodo.25294923`](https://doi.org/10.5281/zenodo.25294923)
- **3D Monte Carlo Particle Transport:** [3D Monte Carlo Lab (`/mc-3d/`)](/mc-3d/)
- **Companion Research Guides:** [AI & Quantitative Physics for Adaptive Radiotherapy](/research/ai-adaptive-radiotherapy-physics/) · [Pre-Treatment ¹⁷⁷Lu-PSMA Voxel Dosimetry](/research/177lu-psma-personalized-voxel-dosimetry/) · [All 69 Publications](/publications/)

<p class="cv-note"><em>Educational &amp; Research Disclaimer: This research summary and linked interactive browser simulations are intended strictly for academic, research, and educational demonstration. They are not validated clinical brachytherapy treatment planning systems and must not be used for patient-specific clinical decisions.</em></p>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": "https://thanhtaiduong.com/research/beyond-tg43-egs-brachy-hdr/#article",
      "headline": "Beyond TG-43: egs_brachy Monte Carlo & Model-Based Brachytherapy Dosimetry",
      "description": "Peer-reviewed HDR brachytherapy dosimetry synthesis by Thanh-Tai Duong, Ph.D., synthesizing JACMP 2026 e70627 (PRISMA systematic review of MBDCAs) and JACMP 2025 e70144 (egs_brachy Monte Carlo validation in cervical cancer).",
      "url": "https://thanhtaiduong.com/research/beyond-tg43-egs-brachy-hdr/",
      "image": "https://thanhtaiduong.com/images/labs/3d-egs-brachy-hdr-cervical-dosimetry.jpg",
      "inLanguage": "en-US",
      "datePublished": "2026-12-14T00:00:00Z",
      "dateModified": "2026-12-16T00:00:00Z",
      "author": { "@id": "https://thanhtaiduong.com/#person" },
      "publisher": { "@id": "https://thanhtaiduong.com/#person" },
      "isPartOf": { "@id": "https://thanhtaiduong.com/#website" },
      "about": [
        "Beyond TG-43 Brachytherapy",
        "egs_brachy Monte Carlo Simulation",
        "AAPM TG-186 Model-Based Dose Calculation Algorithms",
        "HDR Cervical Cancer Brachytherapy Dosimetry"
      ],
      "citation": [
        "https://doi.org/10.1002/acm2.70627",
        "https://doi.org/10.1002/acm2.70144",
        "https://doi.org/10.5281/zenodo.25294923"
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://thanhtaiduong.com/" },
        { "@type": "ListItem", "position": 2, "name": "Research", "item": "https://thanhtaiduong.com/research/" },
        { "@type": "ListItem", "position": 3, "name": "Beyond TG-43 & egs_brachy HDR", "item": "https://thanhtaiduong.com/research/beyond-tg43-egs-brachy-hdr/" }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Why does AAPM TG-43 overestimate HR-CTV D90 in cervical HDR brachytherapy?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "TG-43 assumes an infinite homogeneous water medium and ignores attenuation by high-atomic-number applicator components, pelvic cortical bone, and tissue composition differences. In our 12-fraction Utrecht applicator validation (JACMP 2025, DOI 10.1002/acm2.70144), TG-43 overestimated HR-CTV D90 by a cohort median of +7.9% (IQR 6.4%-9.8%) compared with heterogeneous egs_brachy Monte Carlo."
          }
        },
        {
          "@type": "Question",
          "name": "Should clinics replace TG-43 prescription doses directly with MBDCA or Monte Carlo doses?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Per AAPM TG-186 recommendations and our PRISMA systematic review (JACMP 2026, DOI 10.1002/acm2.70627), model-based dose-calculation algorithm (MBDCA) and Monte Carlo metrics should be reported alongside conventional TG-43 values during transition so historical clinical dose-response correlations remain intact."
          }
        },
        {
          "@type": "Question",
          "name": "Where can trainees explore heterogeneous Ir-192 isodose contraction interactively?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our open-access browser studio at https://thanhtaiduong.com/3d-brachy/ (archived under Zenodo DOI 10.5281/zenodo.25294923) visualizes TG-43 vs. precomputed egs_brachy dose contraction in 3D with zero installation."
          }
        }
      ]
    }
  ]
}
</script>
