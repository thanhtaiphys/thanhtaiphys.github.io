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
Developing patient-specific voxel-wise dosimetry for targeted radioligand therapy (including ¹⁷⁷Lu-PSMA), combining pretreatment diagnostic dynamic PET/CT, graphical time-integrated activity estimation, and Monte Carlo dose calculation (`egs_mird`), alongside radiobiological modeling of combined-modality regimens with external-beam radiotherapy and brachytherapy. These studies evaluate modeled dose and radiobiological hypotheses rather than claiming established clinical benefit.

<figure class="research-figure">
  <img src="/images/research-rpt-dosimetry.png" alt="Radiopharmaceutical therapy dosimetry validation workflow: pretreatment and post-treatment imaging feeding quantification, kinetics, registration, and Monte Carlo dosimetry, followed by prediction error, uncertainty, and independent checks.">
  <figcaption><strong>Figure 2. Patient-specific radiopharmaceutical therapy (RPT) dosimetry validation framework.</strong> Pretreatment and post-treatment quantitative imaging inform kinetic modeling, image registration, and Monte Carlo voxel dosimetry, verified against independent checks and uncertainty bounds.</figcaption>
</figure>

### 2. Advanced Radiotherapy Physics &amp; Brachytherapy
Evaluating Varian Halcyon O-ring workflows, Elekta Monaco/Agility beam modeling, IMRT/VMAT/SBRT plan quality, TG-142/TG-119 commissioning, and model-based dose-calculation algorithms (beyond TG-43) in HDR and LDR brachytherapy using `egs_brachy` Monte Carlo validation.

### 3. Quantitative Imaging, Adaptive Foundations &amp; AI
Investigating CT-number-to-relative-electron-density calibration, stratified daily MV-CBCT normal-tissue risk modeling, radiomics, and leakage-aware benchmarking of deep-learning and hybrid quantum–classical models for medical image classification.

### 4. Open, Reproducible Tools
Developing transparent software and analysis pipelines—such as open-source 1D gamma-index verification software and Monte Carlo workflows (`EGSnrc`, `BEAMnrc`, `TOPAS`, `egs_brachy`, `egs_mird`)—to support reproducible validation across clinical and academic teams.

## Funded Collaborations &amp; Research Grants

- **Co-Investigator** — *Monte Carlo-Based Investigation of Hybrid HDR Brachytherapy and VMAT (HYBIRT) for Tongue Cancer*, Universiti Sains Malaysia *(listed project funding: RM 290,000)*.
- **International Collaborator** — *Deep Learning and Explainable AI-Based Classification of Mammographic Lesions for Early Breast Cancer Detection*, Institut Pertanian Bogor, Indonesia *(Riset Kemitraan Internasional, 2026)*.

## Guiding Research Questions

- How can limited diagnostic imaging time points support reliable patient-specific dosimetry for radiopharmaceutical therapy?
- How do linear accelerator, beam-model, and imaging uncertainties propagate into clinical dose distributions?
- Which computational and AI-assisted methods achieve clinical utility while remaining interpretable and leakage-free?
- How can advanced radiotherapy technologies be commissioned, verified, and taught safely across diverse clinical settings?

<div class="research-note"><strong>Open to collaboration.</strong> I welcome collaborative projects spanning radiation oncology physics, adaptive radiotherapy, Monte Carlo dosimetry, quantitative imaging, and multi-center validation. See the <a href="/publications/">complete 69-record bibliography</a> or <a href="/contact/">get in touch</a>.</div>
