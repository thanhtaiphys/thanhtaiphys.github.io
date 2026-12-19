---
title: "Dosimetric and radiobiological comparison between conventional and hypofractionated breast treatment plans using the Halcyon system"
collection: publications
category: manuscripts
permalink: /publication/2023-halcyon-breast
date: 2023-09-01
venue: 'Frontiers in Oncology'
paperurl: 'https://doi.org/10.3389/fonc.2023.1259416'
citation: 'Duong, T. T., Luong, T. P., Nguyen, N. A., Huynh, V. T. S., Tran, M. L., Nguyen, X. H., Sandwall, P. A., Bradley, D. A., & Chow, J. C. L. (2023). Dosimetric and radiobiological comparison between conventional and hypofractionated breast treatment plans using the Halcyon system. <i>Frontiers in Oncology</i>.'
excerpt: 'Comparing treatment strategies on Halcyon through both dosimetric and radiobiological lenses.'
---

## Overview & Clinical Significance

Hypofractionated whole-breast radiotherapy shortens overall treatment duration and increases patient access, but requires careful evaluation of both physical dose homogeneity and radiobiological trade-offs on high-dose-rate 6X-FFF platforms. Published in *Frontiers in Oncology* (Vol. 13, Article `1259416`, 2023), this study compares **conventional** versus **hypofractionated breast radiotherapy plans** delivered on the **Varian Halcyon™** system through dual **dosimetric (DVH, CI, HI)** and **radiobiological (EQD2, TCP, NTCP)** lenses.

## Key Methodological & Clinical Pillars

- **Conventional vs. Hypofractionated Regimens on 6X-FFF Halcyon:** Evaluates target coverage, plan conformity/homogeneity, and ipsilateral lung, heart, and contralateral breast sparing across both fractionation schedules.
- **Dual Physical + Biological Plan Evaluation:** Incorporates fractionation-sensitive radiobiological metrics (EQD2, gEUD, TCP, and LKB NTCP) to contextualize heart and lung complication probabilities beyond physical DVH thresholds.
- **Open-Source Radiobiology Companion:** Directly motivated our modernized MIT-licensed Python package `radiobio-plan-eval` for standardized EQD2, BED, gEUD, TCP, and LKB NTCP plan evaluation.

## Companion Open-Source Software, Interactive Labs & Guides

- **Open-Source Python Package (PyPI):** `pip install radiobio-plan-eval` ([PyPI](https://pypi.org/project/radiobio-plan-eval/) · [GitHub](https://github.com/thanhtaiphys/Biological-model-for-breast-cancer))
- **Interactive Calculators:** [Interactive BED & EQD2 Calculator](/bed-eqd2/) · [TCP / NTCP Radiobiology Lab](/radiobiology-tcp/)
- **Related Halcyon Studies:** [Halcyon O-Ring Systematic Review (*Physica Medica*, 2026)](/publication/2026-halcyon-systematic-review) · [Stratified Daily MV-CBCT NTCP/EAR (*JACMP*, 2025)](/publication/2025-personalized-daily-mv-cbct)

## BibTeX Citation

```bibtex
@article{Duong2023HalcyonBreast,
  author  = {Duong, Thanh Tai and Luong, Tien Phong and Nguyen, Ngoc Anh and Huynh, Van Thanh Son and Tran, Minh Luan and Nguyen, Xuan Hai and Sandwall, Peter A. and Bradley, David A. and Chow, James C. L.},
  title   = {Dosimetric and radiobiological comparison between conventional and hypofractionated breast treatment plans using the Halcyon system},
  journal = {Frontiers in Oncology},
  year    = {2023},
  volume  = {13},
  pages   = {1259416},
  doi     = {10.3389/fonc.2023.1259416}
}
```
