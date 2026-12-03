---
layout: single
title: "Research"
permalink: /research/
author_profile: true
description: "Research program of Thanh-Tai Duong, Ph.D., in radiation therapy physics, Monte Carlo dosimetry, quantitative imaging, and personalized radiotheranostics."
---

My research connects **clinical medical physics** with physics-based computational modeling and translational cancer science. I focus on methods that move from a clinical observation, commissioning test, or imaging study into a rigorously validated workflow with transparent uncertainty characterization.

<figure class="research-figure">
  <img src="/images/research-clinical-cycle.png" alt="Clinical-to-research translational workflow cycle: clinical observation, testable research question, method development, validation and uncertainty, evidence and limitations, and reviewed clinical translation.">
  <figcaption><strong>Figure 1. Clinical–research translation cycle.</strong> Research questions originate from clinical radiotherapy and imaging workflows, progress through quantitative method development and uncertainty validation, and return to practice only after peer-reviewed evidence assessment.</figcaption>
</figure>

## Core Research Directions

### 1. Personalized Radiotheranostics
Developing patient-specific voxel-wise dosimetry for targeted radioligand therapy (including ¹⁷⁷Lu-PSMA), combining pretreatment diagnostic dynamic PET/CT, graphical time-integrated activity estimation, and Monte Carlo dose calculation (`egs_mird`), alongside radiobiological modeling of combined-modality regimens with external-beam radiotherapy and brachytherapy. In the **2023 AAPM TACTIC Challenge** (120+ international groups from 30+ countries), this dosimetry methodology ranked **#2 in Phase 1** and **Top 15 overall**. These studies evaluate modeled dose and radiobiological hypotheses rather than claiming established clinical benefit.

<figure class="research-figure">
  <img src="/images/research-rpt-dosimetry.png" alt="Radiopharmaceutical therapy dosimetry validation workflow: pretreatment and post-treatment imaging feeding quantification, kinetics, registration, and Monte Carlo dosimetry, followed by prediction error, uncertainty, and independent checks.">
  <figcaption><strong>Figure 2. Patient-specific radiopharmaceutical therapy (RPT) dosimetry validation framework.</strong> Pretreatment and post-treatment quantitative imaging inform kinetic modeling, image registration, and Monte Carlo voxel dosimetry, verified against independent checks and uncertainty bounds.</figcaption>
</figure>

### 2. Advanced Radiotherapy Physics, Monte Carlo &amp; Brachytherapy
Evaluating Varian Halcyon O-ring workflows, Elekta Monaco/Agility beam modeling, IMRT/VMAT/SBRT plan quality, TG-142/TG-119 commissioning, and model-based dose-calculation algorithms (beyond TG-43) in HDR and LDR brachytherapy using `egs_brachy` Monte Carlo validation. In **ScholarGPS® 2024** prior-5-year global analytics, this body of work ranked in the **Top 1.31% worldwide in Monte Carlo method productivity** (#148 of 14,983 scholars; Top 7.95% overall) and **Top 9.81% in Radiation Therapy productivity** (99,398 scholars).

### 3. Quantitative Imaging, Adaptive Foundations &amp; AI
Investigating CT-number-to-relative-electron-density calibration, stratified daily MV-CBCT normal-tissue risk modeling, radiomics, and leakage-aware benchmarking of deep-learning and hybrid quantum–classical models for medical image classification.

### 4. Open, Reproducible Tools &amp; GitHub Repositories
Developing transparent software and analysis pipelines to support reproducible validation across clinical and academic teams ([browse all repositories on GitHub](https://github.com/thanhtaiphys)):
- **[`astro-2026-mim-dose-constraints`](https://github.com/thanhtaiphys/astro-2026-mim-dose-constraints)** — Scenario-specific ASTRO 2026 Appendix E3 dose constraints for MIM 7.4.5.
- **[`rt-workforce-planner`](https://github.com/thanhtaiphys/rt-workforce-planner)** — Interactive Global Radiotherapy Equipment &amp; Medical Physics Workforce Planner (2025–2045) &amp; IPEM 2017 Hospital Staffing Calculator.
- **[`CBCT_Imaging_Analysis`](https://github.com/thanhtaiphys/CBCT_Imaging_Analysis)** — Python toolkit for calculating Normal Tissue Complication Probability (NTCP) from daily CBCT imaging dose in radiotherapy.
- **[`TCP_Parameter_Study`](https://github.com/thanhtaiphys/TCP_Parameter_Study)** — Supplementary data and code for 4D TCP parameter-space analysis in rectal cancer radiotherapy.
- **[`DBSCAN_StepByStep_Analyzer`](https://github.com/thanhtaiphys/DBSCAN_StepByStep_Analyzer)** — Phase-space file analyzer for `TOPAS-nBio` microdosimetry simulations.
- **[`1D Gamma Index Software`](https://github.com/thanhtaiphys/An-open-Source-Software-for-Calculating-1D-Gamma-Index-in-Radiation-Therapy)** — Published open-source radiotherapy dose verification tool ([*J. King Saud Univ. – Science*, 2023](https://doi.org/10.1016/j.jksus.2023.102937)).
- **[`3ddoseReading`](https://github.com/thanhtaiphys/3ddoseReading)** (`EGSnrc` `.3ddose` parser) &amp; **[`PyiCOM`](https://github.com/thanhtaiphys/PyiCOM)** (Python implementation of the Elekta iCOM library).
- **Applied Clinical &amp; Hardware Prototypes:** Deep Learning Lung Cancer Diagnosis Application ([*J. X-Ray Sci. Technol.*, 2024](https://doi.org/10.3233/XST-230255)) and 12-Channel ECG Device on ADS1293 ([*Electronics*, 2023](https://doi.org/10.3390/electronics12112389)).

## Funded Collaborations &amp; Research Grants

- **Co-Investigator** — *Monte Carlo-Based Investigation of Hybrid HDR Brachytherapy and VMAT (HYBIRT) for Tongue Cancer*, Universiti Sains Malaysia *(listed project funding: RM 290,000)*.
- **International Collaborator** — *Deep Learning and Explainable AI-Based Classification of Mammographic Lesions for Early Breast Cancer Detection*, Institut Pertanian Bogor, Indonesia *(Riset Kemitraan Internasional, 2026)*.

## International Research Network &amp; Collaborators

My research is built on long-term, multi-institutional collaborations across North America, Asia, and Europe, including colleagues at **Western University / Robarts Research Institute** (Dr. Ting-Yim Lee), **University of Toronto** (Prof. James C. L. Chow), **Sunway University** (Prof. David A. Bradley), **OhioHealth** (Dr. Peter Sandwall), **Loyola University Chicago** (Dr. Sébastien A. A. Gros), **Universiti Sains Malaysia**, **Institut Pertanian Bogor**, **VNUHCM–University of Science**, **Phenikaa University**, and partner clinical radiation oncology centers in Vietnam.

## Guiding Research Questions

- How can limited diagnostic imaging time points support reliable patient-specific dosimetry for radiopharmaceutical therapy?
- How do linear accelerator, beam-model, and imaging uncertainties propagate into clinical dose distributions?
- Which computational and AI-assisted methods achieve clinical utility while remaining interpretable and leakage-free?
- How can advanced radiotherapy technologies be commissioned, verified, and taught safely across diverse clinical settings?

<div class="research-note"><strong>Open to collaboration.</strong> I welcome collaborative projects spanning radiation oncology physics, adaptive radiotherapy, Monte Carlo dosimetry, quantitative imaging, and multi-center validation. See the <a href="/publications/">complete 69-record bibliography</a> or <a href="/contact/">get in touch</a>.</div>
