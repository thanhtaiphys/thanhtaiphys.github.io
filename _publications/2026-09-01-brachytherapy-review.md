---
title: "Beyond TG-43: A PRISMA-based systematic review on model-based dose-calculation algorithms in brachytherapy"
collection: publications
category: manuscripts
permalink: /publication/2026-brachytherapy-model-based-dose-calculation
date: 2026-09-01
venue: "Journal of Applied Clinical Medical Physics"
paperurl: "https://doi.org/10.1002/acm2.70627"
excerpt: "A PRISMA-based review of model-based dose-calculation algorithms in brachytherapy."
citation: "Tran, D., Duong, T.T., Wadi-Ramahi, S., Bradley, D., and Chow, J.C.L. (2026). Beyond TG-43: A PRISMA-based systematic review on model-based dose-calculation algorithms in brachytherapy. <i>Journal of Applied Clinical Medical Physics</i>, 27, e70627."
---

## Overview & Clinical Significance

Conventional **AAPM TG-43** brachytherapy dose calculation assumes an infinite homogeneous water phantom, neglecting photon attenuation from high-atomic-number applicators, internal shields, air cavities, and tissue heterogeneities. This PRISMA-guided systematic review—recognized among the **JACMP 2026 Top 10 Most-Downloaded Articles (#9)**—synthesizes global clinical and dosimetric evidence on **Model-Based Dose-Calculation Algorithms (MBDCAs)**, including collapsed-cone superposition/convolution (ACE), grid-based Boltzmann transport equation solvers (Acuros BV), and full Monte Carlo transport (`egs_brachy`), aligned with **AAPM TG-186** transition guidance.

## Key Methodological & Clinical Pillars

- **PRISMA Systematic Synthesis:** Evaluates clinical dosimetric discrepancies between TG-43 and MBDCAs across gynecological (cervical HDR), breast, prostate, esophageal, and superficial brachytherapy sites.
- **AAPM TG-186 Dual-Reporting Guidance:** Reinforces the clinical best practice of reporting MBDCA/Monte Carlo dose-to-medium (`D_{m,m}`) metrics alongside established TG-43 (`D_{w,w}`) prescriptions during clinical transition so historical outcome benchmarks remain preserved.
- **Monte Carlo Commissioning Benchmarks:** Connects directly to our 12-fraction `egs_brachy` Utrecht applicator validation study ([*JACMP* 2025, `e70144`](/publication/2025-hdr-brachytherapy-validation)).

## Companion Open-Source Software, Interactive Labs & Guides

- **Pillar Synthesis Guide:** [Beyond TG-43: `egs_brachy` Monte Carlo & Model-Based HDR Brachytherapy](/research/beyond-tg43-egs-brachy-hdr/)
- **Monte Carlo Reference Pillar:** [Monte Carlo Simulation in Medical Physics (`EGSnrc`, `PHITS`, `TOPAS`)](/research/monte-carlo-simulation-medical-physics-egsnrc-phits-topas/)
- **Interactive 3D Studio:** [3D HDR Brachytherapy Studio — TG-43 vs. `egs_brachy`](/3d-brachy/)
- **Open-Source Python Package (PyPI):** `pip install egsnrc-3ddose` ([PyPI](https://pypi.org/project/egsnrc-3ddose/) · [GitHub](https://github.com/thanhtaiphys/3ddoseReading))

## BibTeX Citation

```bibtex
@article{Tran2026BeyondTG43,
  author  = {Tran, Dat and Duong, Thanh Tai and Wadi-Ramahi, Shada and Bradley, David and Chow, James C. L.},
  title   = {Beyond TG-43: A PRISMA-based systematic review on model-based dose-calculation algorithms in brachytherapy},
  journal = {Journal of Applied Clinical Medical Physics},
  year    = {2026},
  volume  = {27},
  pages   = {e70627},
  doi     = {10.1002/acm2.70627}
}
```
