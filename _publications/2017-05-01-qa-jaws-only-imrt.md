---
title: "Quality assurance of the jaws-only intensity-modulated radiation therapy plans for head-and-neck cancer"
collection: publications
category: manuscripts
permalink: /publication/2017-qa-jaws-only-imrt
date: 2017-05-01
venue: 'Physica Medica'
paperurl: 'https://doi.org/10.1016/j.ejmp.2017.05.059'
citation: 'Duong, T. T., Nguyen, D. S., Truong, T. H. L., & Anson, H. P. W. (2017). Quality assurance of the jaws-only intensity-modulated radiation therapy plans for head-and-neck cancer. <i>Physica Medica</i>, 38, 148–152.'
excerpt: 'A practical QA study supporting clinical translation of jaws-only IMRT.'
---

## Overview & Clinical Significance

Before introducing **jaws-only intensity-modulated radiation therapy (JO-IMRT)** into routine clinical head-and-neck practice on linear accelerators without an MLC, rigorous **pre-treatment patient-specific quality assurance (PSQA)** is essential to verify jaw positioning accuracy, small-segment output stability, and planar dose agreement. Published in *Physica Medica* (Vol. 38, pp. 148–152, 2017), this clinical physics study establishes a practical measurement-based QA protocol supporting safe clinical translation of JO-IMRT.

## Key Methodological & Clinical Pillars

- **Pre-Treatment Patient-Specific QA Protocol:** Evaluates point-dose and planar-dose verification measurements for head-and-neck JO-IMRT plans prior to patient delivery.
- **Small-Segment & Jaw-Position Sensitivity:** Identifies dosimetric tolerances required when intensity modulation is executed through independent collimator jaws rather than multi-leaf collimators.
- **Foundation for Translational Research:** Forms the experimental QA cornerstone for our subsequent `EGSnrc` Monte Carlo validation ([*RPOR*, 2019](/publication/2019-jaws-only-imrt-verification)) and radiobiological outcome comparison ([*SJBS*, 2022](/publication/2022-jo-imrt-head-neck)).

## Companion Open-Source Software, Interactive Labs & Guides

- **Interactive Gamma QA Viewer:** [Phantom, DVH & Gamma Index TG-218 Viewer](/phantom-viewer/)
- **Open-Source 1D Gamma Software (PyPI):** `pip install gamma1d-rt` ([PyPI](https://pypi.org/project/gamma1d-rt/) · [GitHub](https://github.com/thanhtaiphys/An-open-Source-Software-for-Calculating-1D-Gamma-Index-in-Radiation-Therapy) · [Zenodo DOI `10.5281/zenodo.25294541`](https://doi.org/10.5281/zenodo.25294541))
- **Companion JO-IMRT Studies:** [EGSnrc Monte Carlo Verification (*RPOR*, 2019)](/publication/2019-jaws-only-imrt-verification) · [JO-IMRT vs. 3D-CRT Radiobiology (*SJBS*, 2022)](/publication/2022-jo-imrt-head-neck)

## BibTeX Citation

```bibtex
@article{Duong2017QAJawsOnlyIMRT,
  author  = {Duong, Thanh Tai and Nguyen, Dong Son and Truong, Thi Hong Loan and Anson, H. P. W.},
  title   = {Quality assurance of the jaws-only intensity-modulated radiation therapy plans for head-and-neck cancer},
  journal = {Physica Medica},
  year    = {2017},
  volume  = {38},
  pages   = {148--152},
  doi     = {10.1016/j.ejmp.2017.05.059}
}
```
