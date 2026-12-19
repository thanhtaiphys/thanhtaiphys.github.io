---
layout: single
title: "Monte Carlo Transport, Proton Shielding & Open-Source Gamma Index QA"
permalink: /research/monte-carlo-proton-shielding-gamma-qa/
author_profile: true
og_image: "labs/phits-multilayer-proton-shielding-mc.jpg"
description: "Monte Carlo simulation & medical physics research portfolio by Thanh-Tai Duong, Ph.D. (ScholarGPS 2024 Top 1.31% worldwide in Monte Carlo methods, #148/14,983): EGSnrc, BEAMnrc, DOSXYZnrc, egs_brachy, egs_mird, PHITS multilayer proton shielding (RPC 2026), TOPAS, AAPM TG-119, and open-source 1D Gamma Index QA software."
---

**Monte Carlo radiation transport** (`EGSnrc`, `BEAMnrc`, `DOSXYZnrc`, `egs_brachy`, `egs_mird`, `PHITS`, `TOPAS`, `GAMOS`) serves as the physical gold standard in medical physics whenever analytic dose engines encounter severe lateral charged-particle disequilibrium (LCPE), heterogeneous air–tissue or bone interfaces, brachytherapy applicator attenuation, or secondary neutron/proton cascades in high-energy shielding. Ranked in the **ScholarGPS® 2024 Top 1.31% worldwide in Monte Carlo method productivity** (#148 of 14,983 scholars) and **Top 9.81% in Radiation Therapy**, Dr. Thanh-Tai Duong's Monte Carlo simulation and clinical medical physics portfolio connects fundamental particle transport with transparent open-source QA tools and browser-based 3D teaching laboratories.

<div class="research-note" style="margin:0.85rem 0 1.25rem;">
  <strong>Interactive Labs &amp; Open Code:</strong> Explore <a href="/mc-3d/"><strong>3D Monte Carlo Particle Transport →</strong></a>, <a href="/proton-shielding/"><strong>Multilayer Proton Shielding Lab →</strong></a>, <a href="/phantom-viewer/"><strong>Synthetic Phantom &amp; TG-218 Gamma Viewer →</strong></a>, and <a href="/research/#lab-gamma"><strong>1D Gamma Index Lab 03 →</strong></a>.
</div>

<figure style="margin:0.9rem 0 1.25rem;">
  <a href="/proton-shielding/">
    <img src="/images/labs/phits-multilayer-proton-shielding-mc.webp" width="1200" height="675" loading="eager" alt="PHITS Monte Carlo multilayer concrete-iron-polyethylene and LEO satellite proton radiation shielding simulator">
  </a>
  <figcaption style="font-size:0.86rem;color:#475569;margin-top:0.35rem;">Interactive <a href="/proton-shielding/">Multilayer Proton, LEO Satellite Shielding &amp; Cyclotron <sup>18</sup>F Lab</a> linked to our PHITS Monte Carlo studies in <em>Radiation Physics and Chemistry</em> (2025–2026).</figcaption>
</figure>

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

## 3. Frequently Asked Questions (PHITS Proton Shielding & EGSnrc Dosimetry)

<details open style="margin:0.75rem 0 1.15rem;padding:0.85rem 1.05rem;border:1px solid #d7e0ea;border-radius:8px;background:#f8fafc;">
  <summary style="cursor:pointer;font-weight:600;color:#1b365d;">Key Monte Carlo Transport &amp; Shielding Physics Questions</summary>
  <div style="margin-top:0.65rem;font-size:0.92rem;line-height:1.6;">
    <p><strong>Why does layer order matter in multilayer proton radiation shielding?</strong><br>
    High-energy protons produce penetrating secondary fast neutrons. As quantified in our PHITS Monte Carlo studies (<em>Radiation Physics and Chemistry</em> 2025–2026, <code>10.1016/j.radphyschem.2025.113422</code> and <code>10.1016/j.radphyschem.2026.114076</code>), combining high-Z iron/lead for inelastic neutron slowing with hydrogen-rich polyethylene and rare-earth concrete substantially improves secondary-radiation attenuation over single-material slabs.</p>
    <p><strong>When is EGSnrc Monte Carlo preferred over analytic Collapsed Cone Convolution (CCC)?</strong><br>
    In small-field beams (1×1 to 5×5 cm²) traversing low-density head-and-neck air cavities, lateral charged-particle disequilibrium (LCPE) causes analytic algorithms to misestimate dose re-buildup, which full <code>EGSnrc</code>/<code>DOSXYZnrc</code> transport resolves accurately (<em>RPOR</em> 2019, <code>10.1016/j.rpor.2018.11.004</code>; <em>NET</em> 2021, <code>10.1016/j.net.2021.07.005</code>).</p>
    <p><strong>Where can researchers explore these Monte Carlo transport and shielding models online?</strong><br>
    All browser-based tools—including <a href="/proton-shielding/">Multilayer Proton Shielding Lab</a>, <a href="/mc-3d/">3D Monte Carlo Particle Transport</a>, and <a href="/phantom-viewer/">Synthetic Phantom &amp; TG-218 Viewer</a>—are freely accessible at <a href="/innovation/"><code>https://thanhtaiduong.com/innovation/</code></a> and archived under Zenodo DOI <a href="https://doi.org/10.5281/zenodo.25294923" target="_blank" rel="noopener"><code>10.5281/zenodo.25294923</code></a>.</p>
  </div>
</details>

## 4. Companion Research Guides

- [Beyond TG-43: `egs_brachy` HDR Brachytherapy](/research/beyond-tg43-egs-brachy-hdr/)
- [Pre-Treatment ¹⁷⁷Lu-PSMA Voxel Dosimetry](/research/177lu-psma-personalized-voxel-dosimetry/)
- [Vietnam Multi-Center Radiotherapy & Global Workforce Education](/research/vietnam-rectal-radiotherapy-global-workforce/)
- [Complete 69-Record Bibliography](/publications/) · [Zenodo Software DOI `10.5281/zenodo.25294923`](https://doi.org/10.5281/zenodo.25294923)

<p class="cv-note"><em>Educational &amp; Research Disclaimer: The Monte Carlo summaries, linked browser simulations, and open-source scripts are provided for academic research and educational training only; they are not clinically certified treatment planning or radiation protection licensing software.</em></p>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": "https://thanhtaiduong.com/research/monte-carlo-proton-shielding-gamma-qa/#article",
      "headline": "Monte Carlo Transport, Proton Shielding & Open-Source Gamma Index QA",
      "description": "Peer-reviewed Monte Carlo physics & radiotherapy QA synthesis by Thanh-Tai Duong, Ph.D.: PHITS multilayer proton shielding (RPC 2026), EGSnrc small-field air-cavity verification (RPOR 2019), AAPM TG-119, and open-source 1D Gamma Index software (JKSUS 2023).",
      "url": "https://thanhtaiduong.com/research/monte-carlo-proton-shielding-gamma-qa/",
      "image": "https://thanhtaiduong.com/images/labs/phits-multilayer-proton-shielding-mc.jpg",
      "inLanguage": "en-US",
      "datePublished": "2026-12-14T00:00:00Z",
      "dateModified": "2026-12-16T00:00:00Z",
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
        "https://doi.org/10.1016/j.net.2021.07.005",
        "https://doi.org/10.5281/zenodo.25294923"
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://thanhtaiduong.com/" },
        { "@type": "ListItem", "position": 2, "name": "Research", "item": "https://thanhtaiduong.com/research/" },
        { "@type": "ListItem", "position": 3, "name": "Monte Carlo Shielding & QA", "item": "https://thanhtaiduong.com/research/monte-carlo-proton-shielding-gamma-qa/" }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Why does layer order matter in multilayer proton radiation shielding?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "High-energy protons produce penetrating secondary fast neutrons. As quantified in our PHITS Monte Carlo studies (Radiation Physics and Chemistry 2025-2026, DOIs 10.1016/j.radphyschem.2025.113422 and 10.1016/j.radphyschem.2026.114076), combining high-Z iron or lead for inelastic neutron slowing with hydrogen-rich polyethylene and rare-earth concrete substantially improves secondary-radiation attenuation over single-material slabs."
          }
        },
        {
          "@type": "Question",
          "name": "When is EGSnrc Monte Carlo preferred over analytic Collapsed Cone Convolution (CCC)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In small-field beams (1x1 to 5x5 cm2) traversing low-density head-and-neck air cavities, lateral charged-particle disequilibrium (LCPE) causes analytic algorithms to misestimate dose re-buildup, which full EGSnrc/DOSXYZnrc transport resolves accurately (RPOR 2019, DOI 10.1016/j.rpor.2018.11.004; NET 2021, DOI 10.1016/j.net.2021.07.005)."
          }
        },
        {
          "@type": "Question",
          "name": "Where can researchers explore these Monte Carlo transport and shielding models online?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "All browser-based tools including the Multilayer Proton Shielding Lab, 3D Monte Carlo Particle Transport, and Synthetic Phantom Viewer are freely accessible at https://thanhtaiduong.com/innovation/ and archived under Zenodo DOI 10.5281/zenodo.25294923."
          }
        }
      ]
    }
  ]
}
</script>
