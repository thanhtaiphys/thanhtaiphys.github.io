---
layout: single
title: "Varian Halcyon & Ethos Adaptive Radiotherapy: AI & Quantitative Physics"
seo_title: "Varian Halcyon & Ethos Adaptive Radiotherapy: QA & Physics"
permalink: /research/ai-adaptive-radiotherapy-physics/
author_profile: true
og_image: "labs/3d-vmat-halcyon-adaptive-radiotherapy.jpg"
description: "Varian Halcyon commissioning, daily MV-CBCT NTCP/EAR (e70414), MLC logfile QA, Halcyon-to-Ethos adaptive RT synthesis & 2027 AI Special Issue."
---

Online and offline **adaptive radiotherapy (ART)** promises tighter target margins and improved organ-at-risk (OAR) sparing by accounting for inter-fraction and intra-fraction anatomical changes. Translating rapid O-ring linear accelerators, daily cone-beam CT (CBCT), and machine-learning pipelines into safe routine clinical practice requires rigorous medical physics evidence—spanning beam commissioning, multi-leaf collimator (MLC) delivery fidelity, imaging-dose risk stratification, and leakage-free AI benchmarking.

<div class="cfp-callout" role="region" aria-label="2027 Special Issue Call for Papers">
  <p class="section-kicker">OPEN CALL FOR PAPERS · JANUARY 25 – JUNE 30, 2027 · RADIATION PHYSICS AND CHEMISTRY (ELSEVIER)</p>
  <h3>Special Issue: Artificial Intelligence for Adaptive Radiotherapy</h3>
  <p>As <strong>Executive Guest Editor</strong>—together with co-editors <strong>Prof. James C. L. Chow</strong> (University of Toronto) and <strong>Dr. Sébastien A. A. Gros</strong> (Loyola University Chicago)—I invite original research articles and comprehensive reviews on <em>Artificial Intelligence for Adaptive Radiotherapy: From Imaging and Dosimetry to Intelligent Radiation Physics</em>, spanning auto-segmentation, synthetic CT, online plan adaptation, independent dose verification, and clinical QA.</p>
  <p><a class="btn btn--primary" href="https://www.sciencedirect.com/special-issue/338344/artificial-intelligence-for-adaptive-radiotherapy-from-imaging-and-dosimetry-to-intelligent-radiation-physics" target="_blank" rel="noopener">View Special Issue on ScienceDirect ↗</a> &nbsp; <a class="doi-link" href="/editorial-service/">Full Editorial Service →</a></p>
</div>

<figure style="margin:0.9rem 0 1.25rem;">
  <a href="/3d-vmat/">
    <img src="/images/labs/3d-vmat-halcyon-adaptive-radiotherapy.webp" width="1200" height="675" loading="eager" alt="3D VMAT radiotherapy studio comparing Varian Halcyon O-ring and Elekta C-arm linear accelerators with dynamic MLC and 3D isodose shells">
  </a>
  <figcaption style="font-size:0.86rem;color:var(--acad-muted,#475569);margin-top:0.35rem;">Interactive <a href="/3d-vmat/">3D VMAT Radiotherapy Studio</a> comparing Varian Halcyon™ O-ring and C-arm delivery geometry with dynamic MLC modulation and volumetric isodose shells.</figcaption>
</figure>

## Verified Publication Reference Matrix (Exact DOIs & Study Identifiers)

To ensure unambiguous citation accuracy across clinical physics teams and scholarly databases, each peer-reviewed publication synthesized below is listed with its exact journal, article identifier, and DOI:

<div style="overflow-x:auto;-webkit-overflow-scrolling:touch;margin-bottom:1.25rem;" markdown="1">

| Pillar | Published Study | Journal & Year | Exact Identifier / DOI | Interactive Lab / Code |
| :--- | :--- | :--- | :--- | :--- |
| **O-Ring LINAC** | Clinical applications of the Halcyon O-ring linear accelerator in radiation therapy (systematic review) | *Physica Medica*, 150, 107206 (2026) | [`10.1016/j.ejmp.2026.107206`](https://doi.org/10.1016/j.ejmp.2026.107206) | [3D VMAT Studio](/3d-vmat/) · [LINAC Anatomy](/linac-anatomy/) |
| **Daily CBCT Setup** | Enhancing patient positioning accuracy: Evaluating daily cone beam CT in the Halcyon system | *Jpn. J. Clin. Oncol.*, 55(8), 925–932 (2025) | [`10.1093/jjco/hyaf067`](https://doi.org/10.1093/jjco/hyaf067) | [4D Respiratory VMAT](/vmat-4d/) |
| **Imaging Dose Risk** | From standard to stratified: Modeling NTCP and EAR to personalize daily MV-CBCT in radiotherapy *(n = 67 Halcyon patients)* | *JACMP*, 26, **e70414** (2025) | [`10.1002/acm2.70414`](https://doi.org/10.1002/acm2.70414) | [Lab 05](/research/#lab-cbct) · [`CBCT_Imaging_Analysis`](https://github.com/thanhtaiphys/CBCT_Imaging_Analysis) |
| **MLC Delivery QA** | Evaluation of multi-leaf collimator accuracy in Halcyon system using logfile analysis | *Radiat. Phys. Chem.*, 236, 112741 (2025) | [`10.1016/j.radphyschem.2025.112741`](https://doi.org/10.1016/j.radphyschem.2025.112741) | [3D VMAT Studio](/3d-vmat/) |
| **Commissioning** | Examining beam matching in the commissioning of a Halcyon accelerator | *Nucl. Sci. Eng.*, 199(2), 314–324 (2025) | [`10.1080/00295639.2024.2366733`](https://doi.org/10.1080/00295639.2024.2366733) | [Clinical Experience](/clinical-experience/) |
| **CT Calibration** | Scanning protocol influence on relative electron density–CT number calibrations for a Halcyon linac | *Radiat. Phys. Chem.*, 236, 112760 (2025) | [`10.1016/j.radphyschem.2025.112760`](https://doi.org/10.1016/j.radphyschem.2025.112760) | [Phantom Viewer](/phantom-viewer/) |
| **Leakage-Aware AI** | Does the Quantum Layer Help? A Leakage-Aware Benchmark of Hybrid Quantum–Classical Models for Brain Tumor MRI Classification | *Diagnostics*, 16(21), 3485 (2026) | [`10.3390/diagnostics16213485`](https://doi.org/10.3390/diagnostics16213485) | [Quantum AI Lab](/quantum-ai/) |

</div>

---

## 1. Varian Halcyon™ to Ethos™ O-Ring Integration & Daily CBCT Precision

Fast bore-based linear accelerators—beginning with the **Varian Halcyon™** O-ring system and evolving into **Varian Ethos™** AI-driven online adaptive radiotherapy—share the same 6 MV FFF dual-layer MLC O-ring hardware foundation while expanding from rapid IGRT into daily on-couch plan adaptation.

<div style="overflow-x:auto;-webkit-overflow-scrolling:touch;margin:0.75rem 0 1.25rem;" markdown="1">

| Platform Capability | Varian Halcyon™ (O-Ring IGRT) | Varian Ethos™ (O-Ring Online Adaptive RT) | Core Medical Physics QA Focus |
| :--- | :--- | :--- | :--- |
| **Beamline &amp; MLC** | 6 MV FFF single-energy, up to 4 RPM bore (2 RPM max VMAT; 6 RPM HyperSight CBCT), dual-layer staggered SX2 MLC (10 mm leaves staggered for 5 mm effective resolution, 28×28 cm²) | Shared 6 MV FFF O-ring beamline &amp; rotating dual-layer SX2 MLC (±90°) | Beam matching (*NSE* 2025), dual-layer MLC logfile QA (*RPC* 2025), MPC + independent ion-chamber verification |
| **Daily Imaging (IGRT)** | Mandatory pre-fraction MV-CBCT / kV-CBCT / iCBCT (HyperSight option) | High-speed kV-CBCT / HyperSight supporting auto-contouring, synthetic-CT (iCBCT), or direct CBCT dose calculation (HyperSight) | CT-to-RED stability (*RPC* 2025), stratified daily imaging dose ΔNTCP &amp; EAR (*JACMP* 2025 e70414) |
| **Clinical Workflow** | High-throughput standardized coplanar IMRT/VMAT delivery | AI-assisted online adaptive replanning (scheduled vs. adapted plan evaluation per fraction) | Independent secondary dose calculation, online QA checklists, leakage-aware AI validation (*Diagnostics* 2026) |

</div>

- **Global Clinical Synthesis &amp; Editorial Leadership:** Our EFOMP Featured systematic review in *Physica Medica* (2026; [`10.1016/j.ejmp.2026.107206`](https://doi.org/10.1016/j.ejmp.2026.107206)) evaluated clinical efficacy, workflow efficiency, and daily imaging integration across global Halcyon implementations, complemented by my service as **Executive Guest Editor** for both the *JRRAS* **Halcyon/Ethos™ Radiotherapy System** Special Issue (2025–2026) and the *RPC* 2027 **AI for Adaptive Radiotherapy** Special Issue.
- **Daily Setup Verification:** Retrospective analysis of daily CBCT positioning accuracy on Halcyon in the *Japanese Journal of Clinical Oncology* (2025; [`10.1093/jjco/hyaf067`](https://doi.org/10.1093/jjco/hyaf067)) quantified inter-fraction setup shifts across anatomical sites to guide clinical PTV margin evaluation.
- **Hands-On 3D Comparison:** Explore O-ring (Halcyon/Ethos) vs. C-arm (Versa HD) VMAT gantry dynamics, dynamic MLC modulation, and volumetric isodose sculpting in the [3D VMAT Radiotherapy Studio](/3d-vmat/) and compare [AAPM TG-142 vs. MPPG 8.b LINAC QA Tolerances](/research/aapm-tg142-tg198-mppg8b-linac-qa-tolerances/).

## 2. Stratified Daily MV-CBCT Imaging Dose: ΔNTCP & Schneider EAR

Daily imaging is indispensable for adaptive workflows, yet repeated megavoltage CBCT (MV-CBCT) exposure delivers cumulative concomitant dose to normal organs.

- **Patient-Stratified Risk Framework (`JACMP 2025, 26: e70414`):** Across **67 Varian Halcyon patients** (Breast *n* = 30, Pelvis *n* = 17, Head-and-Neck *n* = 20), we compared 5 MU low-dose vs. 10 MU high-quality daily MV-CBCT protocols using logistic/LKB Normal Tissue Complication Probability (ΔNTCP) and age-stratified Schneider Excess Absolute Risk (EAR) modeling ([DOI: `10.1002/acm2.70414`](https://doi.org/10.1002/acm2.70414)). *(Note: this imaging-dose study is article `e70414`, distinct from our `egs_brachy` HDR cervical brachytherapy validation paper in `JACMP 2025, 26(7): e70144`.)*
- **Open-Source Reproducibility:** All calculation scripts are publicly shared in [`thanhtaiphys/CBCT_Imaging_Analysis`](https://github.com/thanhtaiphys/CBCT_Imaging_Analysis) alongside our browser-based [Radiobiology TCP/NTCP Calculator](/radiobiology-tcp/) and [Interactive Lab 05](/research/#lab-cbct).

## 3. Commissioning, CT-to-RED Calibration & MLC Logfile Fidelity

Adaptive replanning is only as accurate as the underlying beam model, CT calibration curve, and mechanical delivery precision:

- **MLC Logfile Verification:** Delivery logfile telemetry analysis on the dual-layer Halcyon MLC (*Radiation Physics and Chemistry*, 2025; [`10.1016/j.radphyschem.2025.112741`](https://doi.org/10.1016/j.radphyschem.2025.112741)) complements commissioning beam-matching benchmarks (*Nuclear Science and Engineering*, 2025; [`10.1080/00295639.2024.2366733`](https://doi.org/10.1080/00295639.2024.2366733)) and CT-number-to-relative-electron-density sensitivity studies ([`10.1016/j.radphyschem.2025.112760`](https://doi.org/10.1016/j.radphyschem.2025.112760)).
- **Vietnamese Clinical QA Companion Guide:** For hospital medical physicists in Vietnam, see our companion guide [Tổng quan Commissioning & QA LINAC/Halcyon chuẩn AAPM](/tu-van/commissioning-qa-linac-halcyon-aapm/).

## 4. Leakage-Aware AI & Hybrid Quantum–Classical Benchmarking

As deep learning and hybrid quantum–classical models enter medical imaging, auto-segmentation, and synthetic CT workflows, strict prevention of train–test data leakage is essential to avoid inflated clinical performance claims.

- **Leakage-Aware Benchmarking:** In *Diagnostics* (2026; [`10.3390/diagnostics16213485`](https://doi.org/10.3390/diagnostics16213485)), we benchmarked whether quantum layers provide genuine gains over classical baselines for brain tumor MRI classification under leakage-controlled splits, extending earlier multi-class MRI ([`10.1016/j.radphyschem.2025.113545`](https://doi.org/10.1016/j.radphyschem.2025.113545)) and lung X-ray studies ([`10.1016/j.jrras.2026.102165`](https://doi.org/10.1016/j.jrras.2026.102165)).
- **Interactive Concept Lab:** Explore quantum–classical feature mapping in the [Quantum AI Medical Imaging Lab](/quantum-ai/).

## Frequently Asked Questions (Adaptive Radiotherapy, Halcyon & MV-CBCT)

<details open class="innov-faq">
  <summary >Key Clinical Physics &amp; Special Issue Questions</summary>
  <div style="margin-top:0.65rem;font-size:0.92rem;line-height:1.6;">
    <p><strong>How does the Varian Halcyon O-ring platform transition to Varian Ethos online adaptive radiotherapy?</strong><br>
    Varian Ethos builds directly on the closed-bore 6 MV FFF dual-layer MLC Halcyon hardware foundation, layering AI-assisted auto-segmentation, synthetic CT generation, and real-time online adaptive replanning on top of mandatory daily CBCT—making rigorous beam matching (<em>NSE</em> 2025), MLC logfile verification (<em>RPC</em> 2025), and CT-to-RED/imaging-dose QA (<em>JACMP</em> 2025 e70414) essential prerequisites for safe adaptive delivery.</p>
    <p><strong>Why stratify daily MV-CBCT protocols (5 MU vs. 10 MU) on a Varian Halcyon O-ring LINAC?</strong><br>
    Daily megavoltage CBCT adds cumulative concomitant dose to organs at risk. In our 67-patient clinical modeling study (<em>JACMP</em> 2025, <code>10.1002/acm2.70414</code>; open code Zenodo DOI <a href="https://doi.org/10.5281/zenodo.25294539" target="_blank" rel="noopener"><code>10.5281/zenodo.25294539</code></a>), combining logistic/LKB ΔNTCP with age-stratified Schneider Excess Absolute Risk (EAR) guides site- and age-appropriate imaging protocol selection.</p>
    <p><strong>What distinguishes the 2027 Elsevier Special Issue on Artificial Intelligence for Adaptive Radiotherapy?</strong><br>
    Curated in <em>Radiation Physics and Chemistry</em> by Executive Guest Editor Thanh-Tai Duong, Ph.D., Prof. James C. L. Chow, and Dr. Sébastien A. A. Gros (open January 25 – June 30, 2027), the issue bridges quantitative imaging, synthetic CT, auto-segmentation, independent dose verification, and leakage-aware AI validation.</p>
    <p><strong>Why is train–test leakage control critical when benchmarking quantum-classical medical imaging AI?</strong><br>
    Without strict patient- and split-level leakage prevention, benchmark accuracy can be artificially inflated. Our leakage-aware benchmark in <em>Diagnostics</em> (2026, <code>10.3390/diagnostics16213485</code>) and interactive <a href="/quantum-ai/">4-Qubit Quantum AI Lab</a> rigorously separate genuine model gains from split artifacts.</p>
  </div>
</details>

## Collaborate or Submit

- **Complete 69-Record Bibliography:** [Publications](/publications/)
- **All Research Programs & 3D Studios:** [Research](/research/) · [Innovation & Open-Source Hub](/innovation/) · [Zenodo DOI `10.5281/zenodo.25294539`](https://doi.org/10.5281/zenodo.25294539)
- **Research Collaboration & Special Issue Inquiries:** [Contact Dr. Thanh-Tai Duong](/contact/)

<p class="cv-note"><em>Educational &amp; Research Disclaimer: This synthesis and its linked interactive browser simulations are provided solely for academic, research, and educational demonstration purposes. They are not validated clinical treatment planning systems and must not be used for patient-specific clinical decision-making. Varian, Halcyon, Ethos, and HyperSight are trademarks of Varian Medical Systems / Siemens Healthineers.</em></p>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TechArticle",
      "@id": "https://thanhtaiduong.com/research/ai-adaptive-radiotherapy-physics/#article",
      "headline": "Varian Halcyon & Ethos Adaptive Radiotherapy: AI & Quantitative Physics",
      "description": "Varian Halcyon commissioning, daily MV-CBCT NTCP/EAR (JACMP 2025 e70414), MLC logfile QA, Halcyon-to-Ethos adaptive RT physics synthesis & 2027 AI Special Issue.",
      "url": "https://thanhtaiduong.com/research/ai-adaptive-radiotherapy-physics/",
      "image": "https://thanhtaiduong.com/images/labs/3d-vmat-halcyon-adaptive-radiotherapy.jpg",
      "inLanguage": "en-US",
      "datePublished": "2026-12-13T00:00:00Z",
      "dateModified": "2026-12-26T00:00:00Z",
      "author": { "@id": "https://thanhtaiduong.com/#person" },
      "publisher": { "@id": "https://thanhtaiduong.com/#person" },
      "isPartOf": { "@id": "https://thanhtaiduong.com/#website" },
      "about": [
        "Varian Ethos Online Adaptive Radiotherapy",
        "Adaptive Radiotherapy",
        "Varian Halcyon O-Ring Linear Accelerator",
        "Daily MV-CBCT NTCP and Excess Absolute Risk",
        "Medical Physics Quality Assurance",
        "Leakage-Aware Medical Imaging AI"
      ],
      "citation": [
        "https://doi.org/10.1016/j.ejmp.2026.107206",
        "https://doi.org/10.1093/jjco/hyaf067",
        "https://doi.org/10.1002/acm2.70414",
        "https://doi.org/10.1016/j.radphyschem.2025.112741",
        "https://doi.org/10.1080/00295639.2024.2366733",
        "https://doi.org/10.1016/j.radphyschem.2025.112760",
        "https://doi.org/10.3390/diagnostics16213485",
        "https://doi.org/10.5281/zenodo.25294539"
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://thanhtaiduong.com/" },
        { "@type": "ListItem", "position": 2, "name": "Research", "item": "https://thanhtaiduong.com/research/" },
        { "@type": "ListItem", "position": 3, "name": "AI & Adaptive Radiotherapy Physics", "item": "https://thanhtaiduong.com/research/ai-adaptive-radiotherapy-physics/" }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How does the Varian Halcyon O-ring platform transition to Varian Ethos online adaptive radiotherapy?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Varian Ethos builds directly on the closed-bore 6 MV FFF dual-layer MLC Halcyon hardware foundation, layering AI-assisted auto-segmentation, synthetic CT generation, and real-time online adaptive replanning on top of mandatory daily CBCT—making rigorous beam matching (NSE 2025), MLC logfile verification (RPC 2025), and CT-to-RED/imaging-dose QA (JACMP 2025 e70414) essential prerequisites for safe adaptive delivery."
          }
        },
        {
          "@type": "Question",
          "name": "Why stratify daily MV-CBCT protocols (5 MU vs. 10 MU) on a Varian Halcyon O-ring LINAC?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Daily megavoltage CBCT adds cumulative concomitant dose to organs at risk. In our 67-patient clinical modeling study (JACMP 2025, DOI 10.1002/acm2.70414; open code Zenodo DOI 10.5281/zenodo.25294539), combining logistic/LKB delta-NTCP with age-stratified Schneider Excess Absolute Risk (EAR) guides site- and age-appropriate imaging protocol selection."
          }
        },
        {
          "@type": "Question",
          "name": "What distinguishes the 2027 Elsevier Special Issue on Artificial Intelligence for Adaptive Radiotherapy?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Curated in Radiation Physics and Chemistry by Executive Guest Editor Thanh-Tai Duong, Ph.D., Prof. James C. L. Chow, and Dr. Sebastien A. A. Gros (open January 25 to June 30, 2027), the issue bridges quantitative imaging, synthetic CT, auto-segmentation, independent dose verification, and leakage-aware AI validation."
          }
        },
        {
          "@type": "Question",
          "name": "Why is train-test leakage control critical when benchmarking quantum-classical medical imaging AI?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Without strict patient- and split-level leakage prevention, benchmark accuracy can be artificially inflated. Our leakage-aware benchmark in Diagnostics (2026, DOI 10.3390/diagnostics16213485) and interactive 4-Qubit Quantum AI Lab rigorously separate genuine model gains from split artifacts."
          }
        }
      ]
    },
    {
      "@type": "Dataset",
      "@id": "https://thanhtaiduong.com/research/ai-adaptive-radiotherapy-physics/#dataset",
      "name": "Stratified Daily MV-CBCT NTCP & Secondary Cancer Risk (EAR) Modeling Code & Synthetic Cohort (JACMP 2025 Companion)",
      "description": "MIT-licensed Python package (cbct-imaging-analysis) and zero-PHI synthetic demonstration cohort implementing vectorized Logistic/LKB NTCP and Schneider mechanistic EAR modeling for 5 MU vs. 10 MU daily MV-CBCT protocols (JACMP 2025, e70414).",
      "url": "https://thanhtaiduong.com/research/ai-adaptive-radiotherapy-physics/",
      "sameAs": [
        "https://doi.org/10.5281/zenodo.25294539",
        "https://pypi.org/project/cbct-imaging-analysis/",
        "https://github.com/thanhtaiphys/CBCT_Imaging_Analysis"
      ],
      "identifier": "https://doi.org/10.5281/zenodo.25294539",
      "version": "2.0.0",
      "license": "https://opensource.org/licenses/MIT",
      "isAccessibleForFree": true,
      "creator": {
        "@type": "Person",
        "@id": "https://thanhtaiduong.com/#person",
        "name": "Thanh-Tai Duong"
      }
    }
  ]
}
</script>
