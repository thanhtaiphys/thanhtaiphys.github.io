---
title: "From standard to stratified: Modeling NTCP and EAR to personalize daily MV-CBCT in radiotherapy"
collection: publications
category: manuscripts
permalink: /publication/2025-personalized-daily-mv-cbct
date: 2025-12-01
venue: "Journal of Applied Clinical Medical Physics"
paperurl: "https://doi.org/10.1002/acm2.70414"
excerpt: "Modeling normal-tissue complication probability and excess absolute risk to personalize daily MV-CBCT."
citation: "Duong, T.T., Luong, T.P., Tran, T.K., Duong, T.L., Nguyen, N.A., Nguyen, Q.H., Sandwall, P., Alaei, P., Bradley, D., and Chow, J.C.L. (2025). From standard to stratified: Modeling NTCP and EAR to personalize daily MV-CBCT in radiotherapy. <i>Journal of Applied Clinical Medical Physics</i>, 26, e70414."
---

## Overview & Clinical Significance

Daily **megavoltage cone-beam computed tomography (MV-CBCT)** improves patient positioning accuracy on O-ring platforms such as the Varian Halcyon, but contributes cumulative concomitant dose to organs at risk across a full treatment course. Across **67 Varian Halcyon patients** (Breast *n* = 30, Pelvis *n* = 17, Head-and-Neck *n* = 20), this *JACMP* study quantifies **Normal Tissue Complication Probability (NTCP)** and **Schneider Excess Absolute Risk (EAR)** of secondary malignancy comparing **5 MU low-dose** versus **10 MU high-quality** daily MV-CBCT protocols—supporting a patient-stratified imaging policy rather than one-size-fits-all daily imaging.

## Key Methodological & Clinical Pillars

- **Three-Site Clinical Cohort (*n* = 67):** Evaluates cumulative concomitant MV-CBCT dose distributions across breast, pelvic, and head-and-neck Halcyon treatment plans.
- **NTCP & Secondary Cancer Risk (EAR) Modeling:** Implements vectorized logistic/LKB NTCP and organ-specific Schneider mechanistic EAR models to separate younger or longer-life-expectancy patients where 5 MU dose reduction provides measurable long-term risk reduction from cases requiring 10 MU soft-tissue contrast.
- **Open-Source Reproducibility:** All statistical modeling, risk stratification, and plotting routines are released as an MIT-licensed, CI-verified Python package archived on Zenodo and published on PyPI.

## Companion Open-Source Software, Interactive Labs & Guides

- **Official Companion Package (PyPI):** `pip install cbct-imaging-analysis` ([PyPI](https://pypi.org/project/cbct-imaging-analysis/) · [GitHub](https://github.com/thanhtaiphys/CBCT_Imaging_Analysis) · [Zenodo DOI `10.5281/zenodo.25294539`](https://doi.org/10.5281/zenodo.25294539))
- **Pillar Synthesis Guide:** [AI & Quantitative Physics for Adaptive Radiotherapy](/research/ai-adaptive-radiotherapy-physics/)
- **Interactive Web App:** [Research Interactive Labs — Daily MV-CBCT Risk Stratification](/research/)
- **Related Halcyon Study:** [Halcyon O-Ring Systematic Review (*Physica Medica*, 2026)](/publication/2026-halcyon-systematic-review)

## BibTeX Citation

```bibtex
@article{Duong2025DailyMVCBCT,
  author  = {Duong, Thanh Tai and Luong, Tien Phong and Tran, Trung Kien and Duong, Thanh Liem and Nguyen, Ngoc Anh and Nguyen, Quang Huy and Sandwall, Peter and Alaei, Parham and Bradley, David and Chow, James C. L.},
  title   = {From standard to stratified: Modeling NTCP and EAR to personalize daily MV-CBCT in radiotherapy},
  journal = {Journal of Applied Clinical Medical Physics},
  year    = {2025},
  volume  = {26},
  pages   = {e70414},
  doi     = {10.1002/acm2.70414}
}
```
