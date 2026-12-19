---
title: "Novel validation of HDR brachytherapy dosimetry for cervical cancer using egs_brachy Monte Carlo simulations"
collection: publications
category: manuscripts
permalink: /publication/2025-hdr-brachytherapy-validation
date: 2025-10-01
venue: "Journal of Applied Clinical Medical Physics"
paperurl: "https://doi.org/10.1002/acm2.70144"
excerpt: "A comparative validation of HDR brachytherapy dosimetry using egs_brachy and the Oncentra treatment planning system."
citation: "Duong, T.T., Nguyen, T.A.T., Tran, T.T., Pham, A.T., Chamberland, M.J.P., Sandwall, P., Bradley, D.A., and Chow, J.C.L. (2025). Novel validation of HDR brachytherapy dosimetry for cervical cancer using egs_brachy Monte Carlo simulations. <i>Journal of Applied Clinical Medical Physics</i>, 26(7), e70144."
---

## Overview & Clinical Significance

This clinical Monte Carlo validation study benchmarks **`egs_brachy` (EGSnrc / AAPM TG-186)** against the clinical **Oncentra** treatment planning system (TG-43 formalism) across **12 ¹⁹²Ir high-dose-rate (HDR) cervical cancer brachytherapy fractions** delivered with a **Utrecht tandem-and-ovoid applicator**. By modeling true applicator material attenuation, pelvic cortical bone, and tissue heterogeneities in patient CT voxel geometry, the study quantifies systematic TG-43 overestimation—finding a **−7.9% reduction in HR-CTV *D*₉₀** under model-based Monte Carlo transport relative to water-only TG-43 calculations.

## Key Methodological & Clinical Pillars

- **Full Patient-Specific `egs_brachy` Geometry:** Converts clinical DICOM-RT plans, CT density/material maps, and Utrecht applicator dwell positions into `egs_brachy` track-length-estimated Monte Carlo simulations.
- **Quantitative TG-43 vs. TG-186 Comparison:** Evaluates target (`HR-CTV D90`) and organ-at-risk (`D2cc` for bladder, rectum, and sigmoid) discrepancies driven by applicator shielding and heterogeneous tissue cross-sections.
- **Clinical Commissioning Relevance:** Demonstrates an accessible, reproducible open-source `EGSnrc`/`egs_brachy` workflow for independent HDR brachytherapy verification and TG-186 research.

## Companion Open-Source Software, Interactive Labs & Guides

- **Pillar Synthesis Guide:** [Beyond TG-43: `egs_brachy` Monte Carlo & Model-Based HDR Brachytherapy](/research/beyond-tg43-egs-brachy-hdr/)
- **Monte Carlo Reference Pillar:** [Monte Carlo Simulation in Medical Physics (`EGSnrc`, `PHITS`, `TOPAS`)](/research/monte-carlo-simulation-medical-physics-egsnrc-phits-topas/)
- **Interactive 3D Studio:** [3D HDR Brachytherapy Studio — TG-43 vs. `egs_brachy`](/3d-brachy/)
- **Open-Source `.3ddose` Parser (PyPI):** `pip install egsnrc-3ddose` ([PyPI](https://pypi.org/project/egsnrc-3ddose/) · [GitHub](https://github.com/thanhtaiphys/3ddoseReading))
- **Companion Systematic Review:** [Beyond TG-43 PRISMA Review (*JACMP*, 2026 `e70627`)](/publication/2026-brachytherapy-model-based-dose-calculation)

## BibTeX Citation

```bibtex
@article{Duong2025HDRBrachyValidation,
  author  = {Duong, Thanh Tai and Nguyen, Thi Anh Thu and Tran, Thanh Tung and Pham, Anh Tuan and Chamberland, Marc J. P. and Sandwall, Peter and Bradley, David A. and Chow, James C. L.},
  title   = {Novel validation of HDR brachytherapy dosimetry for cervical cancer using egs\_brachy Monte Carlo simulations},
  journal = {Journal of Applied Clinical Medical Physics},
  year    = {2025},
  volume  = {26},
  number  = {7},
  pages   = {e70144},
  doi     = {10.1002/acm2.70144}
}
```
