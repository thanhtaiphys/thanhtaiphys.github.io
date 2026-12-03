---
layout: single
title: "Teaching & Presentations"
permalink: /teaching-presentations/
author_profile: true
description: "University teaching, mentorship outcomes of over 25 students, and scientific conference presentations by Thanh-Tai Duong, Ph.D."
---

## Teaching &amp; Academic Curriculum

University teaching and academic collaboration have encompassed **Biomedical Imaging Technology** (including full syllabus and curriculum design under AUN-QA programme assessment), **Biomedical Image Processing Lab**, **Biomedical Information Systems Lab**, **Biophysics**, **General Physics Experiments for Pharmacy**, and **Capstone Design Projects**.

{% for post in site.teaching reversed %}
### {{ post.title }}

{{ post.content }}
{% endfor %}

## Selected Mentorship Outcomes

I have supervised and mentored **more than 25 undergraduate thesis and research projects** across Viet Nam National University–University of Science (VNUHCM), HCMC University of Technology and Education (HCMUTE), and Nguyen Tat Thanh University. Many former mentees now practice as clinical medical physicists or biomedical technology specialists:

<div class="mentee-grid">
  <article class="mentee-card">
    <h4>Nguyen Thi Hong Trang</h4>
    <p class="mentee-meta">VNUHCM–University of Science · 2012–2016</p>
    <p><em>Project:</em> Dosimetric and radiobiological comparison between 3D-CRT and JO-IMRT</p>
    <p><strong>Outcome:</strong> Medical Physicist, HCMC Oncology Hospital</p>
  </article>
  <article class="mentee-card">
    <h4>Luong Thi Oanh</h4>
    <p class="mentee-meta">VNUHCM–University of Science · 2013–2017</p>
    <p><em>Project:</em> Dosimetric and Monte Carlo simulation for AAPM TG-119</p>
    <p><strong>Outcome:</strong> Medical Physicist, HCMC Oncology Hospital</p>
  </article>
  <article class="mentee-card">
    <h4>Nguyen Thi Hoa</h4>
    <p class="mentee-meta">VNUHCM–University of Science · 2014–2018</p>
    <p><em>Project:</em> IMRT plan evaluation using radiobiological modeling</p>
    <p><strong>Outcome:</strong> Medical Physicist, HCMC Oncology Hospital</p>
  </article>
  <article class="mentee-card">
    <h4>Hoang Duc Tuan</h4>
    <p class="mentee-meta">VNUHCM–University of Science · 2012–2016</p>
    <p><em>Project:</em> Monte Carlo simulation for linear accelerators</p>
    <p><strong>Outcome:</strong> Medical Physicist, University Medical ShingMark Hospital</p>
  </article>
  <article class="mentee-card">
    <h4>Tran Phat</h4>
    <p class="mentee-meta">VNUHCM–University of Science · 2012–2016</p>
    <p><em>Project:</em> Patient-specific QA for IMRT using MatriXX and Octavius 4D</p>
    <p><strong>Outcome:</strong> Medical Physicist, Children’s Hospital</p>
  </article>
  <article class="mentee-card">
    <h4>Nguyen Truong Sang</h4>
    <p class="mentee-meta">Nguyen Tat Thanh University · 2018–2022</p>
    <p><em>Project:</em> Deep learning and radiomics for head-and-neck cancer prediction</p>
    <p><strong>Outcome:</strong> Medical Physicist, Cho Ray Hospital</p>
  </article>
  <article class="mentee-card">
    <h4>Vo Kieu Phuong</h4>
    <p class="mentee-meta">HCMC Univ. of Technology &amp; Education · 2017–2021</p>
    <p><em>Project:</em> Deep learning and radiomics for lung cancer prediction</p>
    <p><strong>Outcome:</strong> Product Specialist, SAGOMED JSC</p>
  </article>
  <article class="mentee-card">
    <h4>Nguyen Huynh Tai</h4>
    <p class="mentee-meta">HCMC Univ. of Technology &amp; Education · 2017–2021</p>
    <p><em>Project:</em> 12-channel ECG hardware design on ADS1293 platform</p>
    <p><strong>Outcome:</strong> Technical Staff, Hoang Le Medical Equipment Co., Ltd.</p>
  </article>
</div>

## Selected Scientific Presentations

<div class="photo-gallery">
  <figure class="photo-card">
    <img src="/images/aapm-2026-poster.jpg" alt="Dr. Thanh-Tai Duong presenting poster PO-BPC-FOYER-13 at the 2026 AAPM Spring Clinical Meeting in Orlando, FL">
    <figcaption><strong>AAPM Spring Clinical Meeting (Mar 2026)</strong>Presenting Monte Carlo LDR prostate brachytherapy dosimetry (<code>PO-BPC-FOYER-13</code>) in Orlando, FL.</figcaption>
  </figure>
  <figure class="photo-card">
    <img src="/images/talk-nghean-presentation.jpg" alt="Dr. Thanh-Tai Duong presenting on stage at the 10th Scientific Conference of Nghe An Oncology Hospital">
    <figcaption><strong>Invited Oral Presentation (Aug 2026)</strong>Opening presentation in the Nuclear Medicine &amp; Radiation Physics session, Nghe An Oncology Hospital.</figcaption>
  </figure>
  <figure class="photo-card">
    <img src="/images/talk-nghean-certificate.jpg" alt="Dr. Thanh-Tai Duong receiving speaker certificate at the 10th Scientific Conference of Nghe An Oncology Hospital">
    <figcaption><strong>Speaker Recognition — Session 9</strong>Receiving the speaker certificate alongside colleagues in Nuclear Medicine &amp; Radiation Physics.</figcaption>
  </figure>
</div>

{% for post in site.talks reversed %}
### {{ post.title }}

**{{ post.type }}** · *{{ post.venue }}* · {{ post.date | date: "%Y" }} · {{ post.location }}

{{ post.content }}
{% endfor %}

<p>
  <a class="btn btn--primary" href="/publications/">Browse Full Publication List (69)</a>
  <a class="btn btn--inverse" href="/files/01_Duong_CV.pdf">Download Current CV (PDF)</a>
</p>
