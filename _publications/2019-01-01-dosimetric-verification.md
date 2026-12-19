---
title: "Dosimetric and Monte Carlo verification of jaws-only IMRT plans calculated by the Collapsed Cone Convolution algorithm for head-and-neck cancers"
collection: publications
category: manuscripts
permalink: /publication/2019-jaws-only-imrt-verification
date: 2019-01-01
venue: 'Reports of Practical Oncology and Radiotherapy'
paperurl: 'https://doi.org/10.1016/j.rpor.2018.11.004'
citation: 'Duong, T. T., Nguyen, D. S., Luong, T. O., Truong, T. H. L., & Chow, J. C. L. (2019). Dosimetric and Monte Carlo verification of jaws-only IMRT plans calculated by the Collapsed Cone Convolution algorithm for head-and-neck cancers. <i>Reports of Practical Oncology and Radiotherapy</i>, 24(1), 105–114.'
excerpt: 'Monte Carlo verification of jaws-only IMRT plans for head-and-neck cancer.'
---

## Overview & Clinical Significance

Small-field photon segments (1×1 to 5×5 cm²) traversing low-density **head-and-neck air cavities** experience pronounced **lateral charged-particle disequilibrium (LCPE)**, causing analytic treatment-planning algorithms such as Collapsed Cone Convolution (CCC) to misestimate dose re-buildup at air–tissue interfaces. Published in *Reports of Practical Oncology and Radiotherapy* (Vol. 24, No. 1, pp. 105–114, 2019), this study performs full coupled electron–photon **`EGSnrc` (`BEAMnrc` / `DOSXYZnrc`) Monte Carlo verification** and experimental dosimetry of 6 MV jaws-only IMRT head-and-neck treatment plans.

## Key Methodological & Clinical Pillars

- **Validated 6 MV `BEAMnrc` Linac Head Model:** Benchmarked against measured percent depth doses (PDD) and off-axis profiles in water before generating phase-space inputs for heterogeneous phantom simulations.
- **Air-Cavity LCPE Quantification:** Contrasts `DOSXYZnrc` Monte Carlo dose distributions against Collapsed Cone Convolution (CCC) calculations across small-field segments traversing low-density head-and-neck air cavities.
- **Independent Experimental Verification:** Combines ionization chamber / film measurements with Monte Carlo transport to validate clinical deliverability of jaws-only IMRT plans.

## Companion Open-Source Software, Interactive Labs & Guides

- **Monte Carlo Reference Pillar:** [Monte Carlo Simulation in Medical Physics (`EGSnrc`, `PHITS`, `TOPAS`)](/research/monte-carlo-simulation-medical-physics-egsnrc-phits-topas/)
- **Pillar Synthesis Guide:** [Monte Carlo Transport, Proton Shielding & Open-Source Gamma QA](/research/monte-carlo-proton-shielding-gamma-qa/)
- **Open-Source `.3ddose` Parser (PyPI):** `pip install egsnrc-3ddose` ([PyPI](https://pypi.org/project/egsnrc-3ddose/) · [GitHub](https://github.com/thanhtaiphys/3ddoseReading))
- **Interactive 3D Monte Carlo Lab:** [3D Monte Carlo Particle Transport Studio](/mc-3d/)

## BibTeX Citation

```bibtex
@article{Duong2019JOIMRTMonteCarlo,
  author  = {Duong, Thanh Tai and Nguyen, Dong Son and Luong, Tien Oanh and Truong, Thi Hong Loan and Chow, James C. L.},
  title   = {Dosimetric and Monte Carlo verification of jaws-only IMRT plans calculated by the Collapsed Cone Convolution algorithm for head-and-neck cancers},
  journal = {Reports of Practical Oncology and Radiotherapy},
  year    = {2019},
  volume  = {24},
  number  = {1},
  pages   = {105--114},
  doi     = {10.1016/j.rpor.2018.11.004}
}
```
