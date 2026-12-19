---
title: "An open-source software for calculating 1D gamma index in radiation therapy"
collection: publications
category: manuscripts
permalink: /publication/2023-open-source-gamma-index
date: 2023-08-01
venue: 'Journal of King Saud University - Science'
paperurl: 'https://doi.org/10.1016/j.jksus.2023.102937'
citation: 'Duong, T. T., Omer, H., Le, C. Q., Nguyen, X. H., Truong, V. M., Sulieman, A., Mattar, E., Toufig, H., Tamam, N., & Bradley, D. A. (2023). An open-source software for calculating 1D gamma index in radiation therapy. <i>Journal of King Saud University - Science</i>.'
excerpt: 'A reproducible open-source tool for practical radiation-therapy QA analysis.'
---

## Overview & Clinical Significance

The **Gamma Index** (Low et al., 1998; **AAPM TG-218**) is the standard quantitative metric in radiotherapy quality assurance for comparing calculated and measured dose distributions using combined **dose-difference (DD)** and **distance-to-agreement (DTA)** criteria. Published in *Journal of King Saud University - Science* (Vol. 35, No. 10, Article `102937`, 2023), this paper introduces a transparent, open-source **1D Gamma Index calculation tool** designed to make quantitative PDD, lateral profile, and Monte Carlo-vs-measurement dose verification accessible to clinical teams, trainees, and resource-constrained centers worldwide.

## Key Methodological & Clinical Pillars

- **Low (1998) & AAPM TG-218 Mathematical Formulation:** Supports configurable global/local dose-difference (`%`), distance-to-agreement (`mm`), and low-dose threshold filtering for 1D beam profiles and depth-dose curves.
- **Archival Reproducibility + Modernized Python Companion:** Preserves the original 2023 published MATLAB GUI and reference datasets byte-for-byte while adding a CI-verified, vectorized Python implementation (`gamma1d-rt`) archived with a permanent Zenodo DOI.
- **Clinical & Monte Carlo QA Workflow:** Bridges independent Monte Carlo (`EGSnrc`/`DOSXYZnrc`) verification curves with water-tank commissioning and patient-specific QA measurements.

## Companion Open-Source Software, Interactive Labs & Guides

- **Official Companion Repository & Archive:** [GitHub (`An-open-Source-Software-for-Calculating-1D-Gamma-Index-in-Radiation-Therapy`)](https://github.com/thanhtaiphys/An-open-Source-Software-for-Calculating-1D-Gamma-Index-in-Radiation-Therapy) · [Zenodo DOI `10.5281/zenodo.25294541`](https://doi.org/10.5281/zenodo.25294541)
- **Pillar Synthesis Guide:** [Monte Carlo Transport, Proton Shielding & Open-Source Gamma QA](/research/monte-carlo-proton-shielding-gamma-qa/)
- **Interactive Web App:** [Phantom, DVH & Gamma Index TG-218 Viewer](/phantom-viewer/)
- **Related Monte Carlo Verification Study:** [EGSnrc Verification of Jaws-Only IMRT (*RPOR*, 2019)](/publication/2019-jaws-only-imrt-verification)

## BibTeX Citation

```bibtex
@article{Duong2023OpenSourceGamma,
  author  = {Duong, Thanh Tai and Omer, Hiba and Le, Cong Quoc and Nguyen, Xuan Hai and Truong, Van Minh and Sulieman, Abdelmoneim and Mattar, E. and Toufig, H. and Tamam, N. and Bradley, David A.},
  title   = {An open-source software for calculating 1D gamma index in radiation therapy},
  journal = {Journal of King Saud University - Science},
  year    = {2023},
  volume  = {35},
  number  = {10},
  pages   = {102937},
  doi     = {10.1016/j.jksus.2023.102937}
}
```
