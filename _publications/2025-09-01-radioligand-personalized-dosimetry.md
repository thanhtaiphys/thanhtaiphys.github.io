---
title: "A proof-of-concept study of personalized dosimetry for targeted radioligand therapy using pre-treatment diagnostic dynamic PET/CT and Monte Carlo simulation"
collection: publications
category: manuscripts
permalink: /publication/2025-personalized-radioligand-dosimetry
date: 2025-09-01
venue: "Frontiers in Oncology"
paperurl: "https://doi.org/10.3389/fonc.2025.1600821"
excerpt: "A proof-of-concept workflow for pretreatment personalized dosimetry in targeted radioligand therapy."
citation: "Duong, T.T., De Sarno, D., Fakir, H., Bauman, G., Martinov, M., Thomson, R., and Lee, T.-Y. (2025). A proof-of-concept study of personalized dosimetry for targeted radioligand therapy using pre-treatment diagnostic dynamic PET/CT and Monte Carlo simulation. <i>Frontiers in Oncology</i>, 15, 1600821."
---

## Overview & Clinical Significance

Fixed-activity prescribing in **¹⁷⁷Lu-PSMA-617 targeted radioligand therapy (RLT)** overlooks wide inter-patient variability in lesion uptake and renal clearance. Conducted with the Robarts Research Institute / Western University team (*n* = 6 patients from clinical trial `NCT04009174`), this proof-of-concept study demonstrates an end-to-end **pre-treatment personalized dosimetry pipeline** combining **diagnostic dynamic ¹⁸F-PSMA-1007 PET/CT**, **Logan graphical distribution-volume (LDV) kinetic modeling**, **voxel-level `egs_mird` Monte Carlo transport**, and **Extended Linear-Quadratic Biologically Effective Dose (BED)** estimation prior to therapeutic administration.

## Key Methodological & Clinical Pillars

- **Pre-Treatment Dynamic PET Kinetic Modeling:** Derives patient-specific time-integrated activity distributions from pre-therapy diagnostic dynamic PET/CT using Logan graphical analysis without requiring post-therapy multi-timepoint SPECT scans.
- **Voxel-Level `egs_mird` Monte Carlo Transport:** Computes heterogeneous 3D absorbed dose distributions across prostate lesions and dose-limiting organs at risk (kidneys, salivary glands).
- **Radiobiological Translation (Extended LQ BED):** Converts voxel-level physical absorbed dose rate curves into biologically effective dose to support individualized activity prescription and normal-organ sparing.

## Companion Open-Source Software, Interactive Labs & Guides

- **Pillar Synthesis Guide:** [Personalized Voxel Dosimetry in ¹⁷⁷Lu-PSMA-617 Radioligand Therapy](/research/177lu-psma-personalized-voxel-dosimetry/)
- **Monte Carlo Reference Pillar:** [Monte Carlo Simulation in Medical Physics (`EGSnrc`, `PHITS`, `TOPAS`)](/research/monte-carlo-simulation-medical-physics-egsnrc-phits-topas/)
- **Interactive 3D Studio:** [3D ¹⁷⁷Lu-PSMA-617 Radiotheranostics Studio](/3d-rpt/) · [Multiscale Lu-177 vs. Ac-225 Dosimetry Studio](/rpt-multiscale/)
- **Open-Source Python Packages (PyPI):** `pip install egsnrc-3ddose` ([PyPI](https://pypi.org/project/egsnrc-3ddose/)) · `pip install topas-nbio-analyzer` ([PyPI](https://pypi.org/project/topas-nbio-analyzer/))

## BibTeX Citation

```bibtex
@article{Duong2025PersonalizedRLT,
  author  = {Duong, Thanh Tai and De Sarno, Daniel and Fakir, Hatim and Bauman, Glenn and Martinov, Martin and Thomson, Rowan and Lee, Ting-Yim},
  title   = {A proof-of-concept study of personalized dosimetry for targeted radioligand therapy using pre-treatment diagnostic dynamic PET/CT and Monte Carlo simulation},
  journal = {Frontiers in Oncology},
  year    = {2025},
  volume  = {15},
  pages   = {1600821},
  doi     = {10.3389/fonc.2025.1600821}
}
```
