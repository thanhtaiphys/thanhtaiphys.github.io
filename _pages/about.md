---
permalink: /
title: ""
seo_title: "Thanh-Tai Duong, Ph.D. — Medical Physicist & Monte Carlo Labs"
author_profile: true
description: "Thanh-Tai Duong, Ph.D.: Iowa-licensed medical physicist, U.S. Permanent Resident (EB-1A), Monte Carlo dosimetry & Associate Editor of Medical Physics."
excerpt: "Thanh-Tai Duong, Ph.D.: Iowa-licensed medical physicist, U.S. Permanent Resident (EB-1A), Monte Carlo dosimetry & Associate Editor of Medical Physics."
---

<section class="profile-hero">
  <div class="profile-hero-grid">
    <div class="profile-hero-main">
      <p class="eyebrow">THERAPEUTIC MEDICAL PHYSICIST &amp; RESEARCHER</p>
      <h1>Clinical radiotherapy physics, Monte Carlo dosimetry, and translational medical physics.</h1>
      <p class="hero-role">Thanh-Tai Duong, Ph.D.</p>
      <p class="hero-affiliations">Jaeger Corporation at Spencer Hospital (Iowa, USA) · Research Associate, Western University (Canada) · Lecturer, Nguyen Tat Thanh University (Vietnam)</p>
      <div class="credential-pills" aria-label="Key credentials">
        <span class="credential-pill">Iowa License RTH10115</span>
        <span class="credential-pill">AMP — Brachytherapy</span>
        <span class="credential-pill">Associate Editor, Medical Physics</span>
        <span class="credential-pill">AAPM Mentor</span>
        <span class="credential-pill">U.S. Permanent Resident (EB-1A)</span>
      </div>
    </div>
    <figure class="hero-viz-wrap" aria-label="Interactive 3D Halcyon VMAT radiotherapy model">
      <div id="hero-3d-stage" class="hero-3d-stage">
        <iframe id="hero-3d-iframe" class="hero-3d-iframe" data-src="/3d-vmat/?hero=1" src="about:blank" loading="lazy" aria-hidden="true" tabindex="-1" title="Interactive 3D Halcyon VMAT Radiotherapy Model"></iframe>
        <button id="hero-3d-poster" class="hero-3d-poster" type="button" aria-label="Load interactive 3D Halcyon VMAT Studio">
          <img src="/images/labs/3d-vmat-halcyon-adaptive-radiotherapy.webp" width="1200" height="675" fetchpriority="high" decoding="async" alt="3D Varian Halcyon VMAT linear accelerator and volumetric isodose preview">
          <span class="hero-3d-poster-overlay">
            <span class="hero-3d-poster-title">3D Halcyon™ VMAT Studio</span>
            <span id="hero-3d-poster-cta" class="hero-3d-poster-cta" aria-live="polite">Launch Interactive 3D</span>
          </span>
        </button>
      </div>
      <figcaption class="hero-viz-caption">3D Halcyon™ VMAT · Drag to Rotate</figcaption>
      <a class="hero-viz-link" href="/3d-vmat/" target="_blank" rel="noopener">Open Full 3D Studio ↗</a>
      <script>
        (function(){
          var loaded = false;
          var done = false;
          var timer = null;
          var iframe = document.getElementById('hero-3d-iframe');
          var poster = document.getElementById('hero-3d-poster');
          var cta = document.getElementById('hero-3d-poster-cta');
          function onFrameLoad(){
            if (!loaded || done) return;
            try {
              if (iframe.contentWindow && iframe.contentWindow.location && iframe.contentWindow.location.href === 'about:blank') return;
            } catch (e) {}
            done = true;
            if (timer) { clearTimeout(timer); timer = null; }
            iframe.removeAttribute('aria-hidden');
            iframe.removeAttribute('tabindex');
            if (poster) {
              var wasFocused = (document.activeElement === poster);
              poster.style.display = 'none';
              if (wasFocused && iframe.focus) iframe.focus();
            }
            iframe.removeEventListener('load', onFrameLoad);
          }
          function onFrameFail(){
            if (done) return;
            loaded = false;
            if (cta) cta.textContent = 'Retry 3D Model';
          }
          function loadHero3D(){
            if (loaded || done || !iframe || !iframe.dataset || !iframe.dataset.src) return;
            loaded = true;
            if (cta) cta.textContent = 'Loading 3D Studio...';
            iframe.removeAttribute('loading');
            iframe.addEventListener('load', onFrameLoad);
            iframe.addEventListener('error', onFrameFail, { once: true });
            timer = setTimeout(onFrameFail, 12000);
            iframe.src = iframe.dataset.src;
          }
          if (poster) poster.addEventListener('click', loadHero3D);
        })();
      </script>
    </figure>
  </div>
  <p class="hero-lede">Vietnamese medical physicist practicing in the United States, licensed in radiation therapy physics in Iowa, with clinical, postdoctoral, and university teaching experience across Vietnam, Canada, and the U.S. since 2009—connecting routine clinical LINAC/brachytherapy practice with Monte Carlo dosimetry, quantitative imaging, and personalized radiotheranostics.</p>
  <div class="hero-actions">
    <a class="btn btn--primary" href="/cv/">Curriculum Vitae</a>
    <a class="btn btn--inverse" href="/publications/">Publications (69)</a>
    <a class="btn btn--inverse" href="/innovation/">3D Labs &amp; Calculators</a>
    <a class="btn btn--inverse" href="/contact/">Collaborate &amp; Contact</a>
  </div>
</section>

<section class="metrics-strip" aria-label="Academic and clinical overview">
  <div class="metric-box">
    <span class="metric-value">Top 1.31%</span>
    <span class="metric-label">Worldwide in Monte Carlo productivity (ScholarGPS® 2024 · #148/14,983)</span>
  </div>
  <div class="metric-box">
    <span class="metric-value" data-count="69">69</span>
    <span class="metric-label">Peer-reviewed articles, proceedings &amp; abstracts (33 first / 59 corr.)</span>
  </div>
  <div class="metric-box">
    <span class="metric-value" data-count="6">6</span>
    <span class="metric-label">Current editorial appointments (incl. AE, <em>Medical Physics</em> &amp; <em>RPC</em>)</span>
  </div>
  <div class="metric-box">
    <span class="metric-value" data-count="127">127</span>
    <span class="metric-label">Verified peer reviews across ~28 journals (ORCID / WoS)</span>
  </div>
</section>

<section class="academic-section" aria-label="Recent news and academic highlights">
  <p class="section-kicker">RECENT NEWS &amp; HIGHLIGHTS</p>
  <h2>Academic &amp; Editorial Updates</h2>
  <ul class="news-list">
    <li class="news-item">
      <span class="news-date">Nov 2026</span>
      <span class="news-text">Appointed <strong>Editor</strong> for <em>Journal of Radiation Research and Applied Sciences</em> (Elsevier) and <strong>Academic Editor</strong> for <em>PLOS ONE</em>.</span>
    </li>
    <li class="news-item">
      <span class="news-date">Oct 2026</span>
      <span class="news-text"><em>Physica Medica</em> Vol. 150 systematic review on Halcyon O-ring linacs selected as an <strong>EFOMP Featured Article</strong>; <em>JACMP</em> brachytherapy review ranked <strong>#9 among JACMP Top 10 Most-Downloaded 2026 Articles</strong>.</span>
    </li>
    <li class="news-item">
      <span class="news-date">2026</span>
      <span class="news-text">Serving as <strong>Executive Guest Editor</strong> (with Prof. James C. L. Chow &amp; Dr. Sébastien A. A. Gros) for the <em>Radiation Physics and Chemistry</em> Special Issue on <a href="https://www.sciencedirect.com/special-issue/338344/artificial-intelligence-for-adaptive-radiotherapy-from-imaging-and-dosimetry-to-intelligent-radiation-physics" target="_blank" rel="noopener">AI for Adaptive Radiotherapy</a> (submissions Jan 25 – Jun 30, 2027).</span>
    </li>
    <li class="news-item">
      <span class="news-date">Mar 2026</span>
      <span class="news-text">Presented two Monte Carlo brachytherapy dosimetry posters (LDR prostate and HDR tongue cancer) at the <strong>AAPM Spring Clinical Meeting</strong> in Orlando, FL.</span>
    </li>
    <li class="news-item">
      <span class="news-date">Dec 2025</span>
      <span class="news-text">Appointed <strong>Associate Editor</strong> of <em>Medical Physics</em> (AAPM/Wiley, 2025–2028) and joined the Editorial Board of <em>Biomedical Physics &amp; Engineering Express</em> (IOP Publishing, Mar 2026).</span>
    </li>
  </ul>
</section>

<section class="academic-section" aria-label="Flagship 3D studios and clinical physics calculators">
  <p class="section-kicker">INTERACTIVE MEDICAL PHYSICS PLATFORM</p>
  <h2>Flagship 3D Studios &amp; Educational Medical Physics Calculators</h2>
  <p style="margin:0 0 0.45rem;color:var(--acad-muted);font-size:0.9rem;">Zero-install browser simulations and evidence-grounded reference workbenches built for education and research (non-clinical; zero PHI):</p>

  <div class="studio-spotlight-grid">
    <a class="studio-card" href="/3d-vmat/">
      <div class="studio-card-media">
        <img src="/images/labs/3d-vmat-halcyon-adaptive-radiotherapy.webp" width="1200" height="675" loading="lazy" decoding="async" alt="3D Halcyon O-ring and Versa HD VMAT linear accelerator simulation">
      </div>
      <div class="studio-card-body">
        <span class="studio-card-kicker">3D Studio 01 · Varian Halcyon™ / Ethos™ &amp; Versa HD</span>
        <span class="studio-card-title">Varian Halcyon &amp; Ethos 3D VMAT Studio</span>
        <span class="studio-card-desc">Rotate 360° and inspect dynamic 6 MV MLC modulation, 95%/80%/50% isodose shells, and OAR sparing.</span>
        <span class="studio-card-go">Launch 3D VMAT →</span>
      </div>
    </a>
    <a class="studio-card" href="/3d-brachy/">
      <div class="studio-card-media">
        <img src="/images/labs/3d-egs-brachy-hdr-cervical-dosimetry.webp" width="1200" height="675" loading="lazy" decoding="async" alt="3D Beyond TG-43 egs_brachy HDR cervical brachytherapy studio">
      </div>
      <div class="studio-card-body">
        <span class="studio-card-kicker">3D Studio 02 · JACMP 2025 &amp; 2026</span>
        <span class="studio-card-title">3D Beyond TG-43 HDR Brachytherapy</span>
        <span class="studio-card-desc">Utrecht ¹⁹²Ir stepping source &amp; 3D pear isodose contraction across pelvic bone and rectal air (egs_brachy MC).</span>
        <span class="studio-card-go">Launch 3D Brachy →</span>
      </div>
    </a>
    <a class="studio-card" href="/3d-rpt/">
      <div class="studio-card-media">
        <img src="/images/labs/3d-177lu-psma-voxel-dosimetry.webp" width="1200" height="675" loading="lazy" decoding="async" alt="3D 177Lu-PSMA-617 personalized voxel dosimetry studio">
      </div>
      <div class="studio-card-body">
        <span class="studio-card-kicker">3D Studio 03 · Frontiers in Oncology 2025</span>
        <span class="studio-card-title">3D ¹⁷⁷Lu-PSMA-617 Voxel Dosimetry</span>
        <span class="studio-card-desc">Compare 6 IGPC-2 patients (50.6–146.3 Gy tumor dose) with live Logan Plot (R² = 0.99997) &amp; β⁻/γ MC tracks.</span>
        <span class="studio-card-go">Launch 3D RPT →</span>
      </div>
    </a>
  </div>

  <div class="calc-compact-grid" aria-label="Educational clinical physics calculators">
    <a class="calc-compact-card" href="/research/aapm-tg142-tg198-mppg8b-linac-qa-tolerances/">
      <span class="calc-compact-kicker">LINAC QA · TG-142 ↔ MPPG 8.b</span>
      <span class="calc-compact-title">AAPM TG-142 vs. MPPG 8.b Calculator</span>
      <span class="calc-compact-sub">30 tests side-by-side (Daily/Monthly/Annual · Versa HD &amp; Halcyon/Ethos).</span>
    </a>
    <a class="calc-compact-card" href="/research/aapm-tg51-iaea-trs398-dosimetry-workbench/">
      <span class="calc-compact-kicker">Reference Dosimetry · MV &amp; FFF</span>
      <span class="calc-compact-title">TG-51 (2014) vs. TRS-398 (2024)</span>
      <span class="calc-compact-sub">P_TP/k_TP, sign-safe P_pol, P_ion/k_s, Table I k_Q &amp; ISL.</span>
    </a>
    <a class="calc-compact-card" href="/research/sbrt-conventional-oar-dose-constraints/">
      <span class="calc-compact-kicker">SBRT · TG-101 / HyTEC / QUANTEC</span>
      <span class="calc-compact-title">22-OAR Dose Constraints Lookup</span>
      <span class="calc-compact-sub">1/3/5-fx SBRT &amp; conventional limits with HyTEC CNS updates.</span>
    </a>
    <a class="calc-compact-card" href="/research/sbrt-plan-quality-rtog-0813-0915-paddick-calculator/">
      <span class="calc-compact-kicker">SBRT Plan Quality · RTOG 0813/0915</span>
      <span class="calc-compact-title">R50%, D2cm, Paddick CI &amp; GI</span>
      <span class="calc-compact-sub">Exact 11-bin RTOG interpolation (1.8–163 cc) &amp; ICRU 91 metrics.</span>
    </a>
    <a class="calc-compact-card" href="/research/lu177-tb161-stp-mtp-bed-dosimetry-workbench/">
      <span class="calc-compact-kicker">Theranostics · EANM / MIRD</span>
      <span class="calc-compact-title">Lu-177 &amp; Tb-161 Dosimetry Software</span>
      <span class="calc-compact-sub">Free browser STP/MTP TAC, Hänscheid error maps &amp; EBRT+RPT BED.</span>
    </a>
    <a class="calc-compact-card" href="/research/bed-eqd2-gap-compensation-radiobiology-calculator/">
      <span class="calc-compact-kicker">Radiobiology · LQ / GEC-ESTRO / RCR</span>
      <span class="calc-compact-title">Gap Compensation &amp; EBRT+HDR BED</span>
      <span class="calc-compact-sub">EBRT + HDR summation, re-irradiation recovery &amp; RCR gap math.</span>
    </a>
    <a class="calc-compact-card" href="/research/brachytherapy-radiotheranostics-decay-calculator/">
      <span class="calc-compact-kicker">Brachy &amp; RPT · 14 NuDat 3 Isotopes</span>
      <span class="calc-compact-title">Decay, Air-Kerma (S_K) &amp; MIRD</span>
      <span class="calc-compact-sub">Ir-192, Lu-177, Ac-225, I-125 decay, HDR exchange &amp; Ã.</span>
    </a>
    <a class="calc-compact-card" href="/research/medical-physics-in-vietnam/">
      <span class="calc-compact-kicker">Featured Synthesis · Global Medical Physics</span>
      <span class="calc-compact-title">Medical Physics in Vietnam &amp; VMPC</span>
      <span class="calc-compact-sub">Clinical landscape, 1st Halcyon deployment, training &amp; VMPC hub.</span>
    </a>
  </div>

  <p style="margin-top:0.85rem;">
    <a class="btn btn--inverse" href="/innovation/">Explore Full Innovation Hub (15 Labs, 7 Calculators &amp; 7 Open-Source Toolkits / 5 PyPI) →</a>
  </p>
  <script defer src="/assets/js/site-motion.js"></script>
</section>

<section class="academic-section" aria-label="Current and ongoing appointments">
  <p class="section-kicker">APPOINTMENTS &amp; AFFILIATIONS</p>
  <h2>Clinical Practice &amp; Academic Engagement</h2>
  <div class="role-strip">
    <div class="role-card">
      <p class="section-kicker">PRIMARY CLINICAL ROLE · 2025–PRESENT</p>
      <h3>Therapeutic Medical Physicist, Spencer Hospital</h3>
      <p>Employed by Jaeger Corporation providing full-scope external-beam radiotherapy physics in Iowa: Monaco/MOSAIQ/XVI workflows, IMRT/VMAT/SBRT plan review, ArcCHECK patient-specific QA, monthly TG-142 machine QA, and independent dose verification.</p>
      <a href="/clinical-experience/">View clinical experience →</a>
    </div>
    <div class="role-card">
      <p class="section-kicker">RESEARCH &amp; ACADEMIC AFFILIATIONS</p>
      <h3>Western University &amp; Nguyen Tat Thanh University</h3>
      <p>Ongoing collaborative Research Associate at Robarts Research Institute (Western University, following 2022–2024 postdoctoral fellowship) and academic affiliation with Nguyen Tat Thanh University for research collaboration and student mentorship.</p>
      <a href="/cv/">View full appointment history →</a>
    </div>
  </div>
</section>

<section class="academic-section">
  <p class="section-kicker">RESEARCH PROGRAM</p>
  <h2>Four Connected Areas of Inquiry</h2>
  <div class="focus-grid">
    <article>
      <span class="focus-index">01</span>
      <h3>Radiation Therapy Physics</h3>
      <p>Commissioning, beam modeling, TG-142/MPPG 8.b quality assurance, IMRT/VMAT/SBRT planning, Halcyon O-ring workflows, and HDR/LDR brachytherapy.</p>
    </article>
    <article>
      <span class="focus-index">02</span>
      <h3>Monte Carlo Dosimetry</h3>
      <p>Physics-based independent dose verification and transport modeling using EGSnrc, BEAMnrc, PHITS, TOPAS, egs_brachy, and egs_mird for external beam and brachytherapy.</p>
    </article>
    <article>
      <span class="focus-index">03</span>
      <h3>Quantitative Imaging &amp; Adaptive Foundations</h3>
      <p>CT/CBCT calibration, image-to-dose workflows, stratified daily imaging risk modeling, and leakage-aware deep-learning / radiomics classification.</p>
    </article>
    <article>
      <span class="focus-index">04</span>
      <h3>Personalized Radiotheranostics</h3>
      <p>Voxel-wise patient-specific dosimetry for ¹⁷⁷Lu-PSMA radioligand therapy from dynamic PET/CT and radiobiological modeling of combined-modality regimens.</p>
    </article>
  </div>
</section>

<section class="academic-section" aria-label="Global career trajectory">
  <p class="section-kicker">GLOBAL TRAJECTORY · 2009–PRESENT</p>
  <h2>Across Three Continents in Medical Physics</h2>
  <div class="career-timeline">
    <div class="timeline-track" role="tablist" aria-label="Career milestones">
      <button type="button" class="timeline-node" data-tl="2009" role="tab" aria-selected="false" aria-controls="timeline-detail">
        <span class="timeline-year">2009–2020</span>
        <span class="timeline-place">Dong Nai, Vietnam</span>
      </button>
      <button type="button" class="timeline-node" data-tl="2015" role="tab" aria-selected="false" aria-controls="timeline-detail">
        <span class="timeline-year">2015–2019</span>
        <span class="timeline-place">Ph.D. · ICTP (Italy) · Japan</span>
      </button>
      <button type="button" class="timeline-node" data-tl="2020" role="tab" aria-selected="false" aria-controls="timeline-detail">
        <span class="timeline-year">2019–2022</span>
        <span class="timeline-place">1st Halcyon &amp; Faculty</span>
      </button>
      <button type="button" class="timeline-node" data-tl="2022" role="tab" aria-selected="false" aria-controls="timeline-detail">
        <span class="timeline-year">2022–2024</span>
        <span class="timeline-place">Western Univ., Canada</span>
      </button>
      <button type="button" class="timeline-node is-active" data-tl="2025" role="tab" aria-selected="true" aria-controls="timeline-detail">
        <span class="timeline-year">2025–Present</span>
        <span class="timeline-place">Iowa, United States</span>
      </button>
    </div>
    <div id="timeline-detail" class="timeline-detail" role="tabpanel" aria-live="polite">
      <h3>U.S. Clinical Practice, Editorial Leadership &amp; AAPM Mentorship (2025–Present)</h3>
      <p>Iowa-licensed Therapeutic Medical Physicist (<code>RTH10115</code>, AMP Brachytherapy) with Jaeger Corporation at Spencer Hospital (Elekta Versa HD, Monaco/MOSAIQ/XVI) with multi-vendor regional clinical exposure including Varian TrueBeam. Associate Editor of <em>Medical Physics</em> &amp; <em>Radiation Physics and Chemistry</em>, Editor of <em>JRRAS</em>, Executive Guest Editor for <em>AI for Adaptive Radiotherapy</em>, and AAPM Mentorship Program Mentor.</p>
    </div>
  </div>
</section>

<script>
  document.addEventListener('DOMContentLoaded', function () {
    const data = {
      '2009': {
        title: 'Clinical Foundation at Dong Nai General Hospital (2009–2020)',
        body: '11 years of hands-on clinical radiotherapy physics in Vietnam: CT simulation, 3D-CRT, pioneering jaws-only IMRT (JO-IMRT) on Prowess Panther, HDR brachytherapy QA and source calibration, Siemens Primus TG-142 QA, and Radiation Safety Committee service.'
      },
      '2015': {
        title: 'Ph.D. Research & International Fellowships (2015–2019)',
        body: 'Completed Ph.D. in Nuclear Physics (GPA 9.25/10, VNUHCM–University of Science) validating JO-IMRT via EGSnrc Monte Carlo (RPOR 2019). Awarded competitive fellowships to ICTP Trieste (Italy, 2015 & 2017), SEAFOMP (Thailand, 2016), IAEA (Malaysia, 2019), and Hokkaido–Stanford GI-CoRE Summer School (Japan, 2019).'
      },
      '2020': {
        title: 'Vietnam’s First Varian Halcyon™ & University Teaching (2019–2022)',
        body: 'Served as primary on-site physicist leading commissioning, QA, and staff training for Vietnam’s first clinical Varian Halcyon™ linear accelerator at ShingMark Hospital (confirmed by Varian Medical Systems). Taught Biomedical Imaging Technology at HCMUTE (AUN-QA Criterion 5) and mentored 25+ undergraduate theses.'
      },
      '2022': {
        title: 'Postdoctoral Fellowship at Robarts Research Institute, Canada (2022–2024)',
        body: 'Conducted personalized ¹⁷⁷Lu-PSMA radiotheranostics research at Western University under Dr. Ting-Yim Lee using dynamic ¹⁸F-PSMA PET/CT, Logan graphical analysis, and egs_mird Monte Carlo. Placed #2 in Phase 1 and Top 15 overall in the 2023 AAPM TACTIC Grand Challenge (120+ international teams).'
      },
      '2025': {
        title: 'U.S. Clinical Practice, Editorial Leadership & AAPM Mentorship (2025–Present)',
        body: 'Iowa-licensed Therapeutic Medical Physicist (RTH10115, AMP Brachytherapy) with Jaeger Corporation at Spencer Hospital (Elekta Versa HD, Monaco/MOSAIQ/XVI) with multi-vendor regional clinical exposure including Varian TrueBeam. Associate Editor of Medical Physics & Radiation Physics and Chemistry, Editor of JRRAS, Executive Guest Editor for AI for Adaptive Radiotherapy, and AAPM Mentorship Program Mentor.'
      }
    };
    const nodes = document.querySelectorAll('[data-tl]');
    const detail = document.getElementById('timeline-detail');
    nodes.forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = data[btn.dataset.tl];
        if (!item || !detail) return;
        nodes.forEach((n) => {
          const act = n === btn;
          n.classList.toggle('is-active', act);
          n.setAttribute('aria-selected', String(act));
        });
        detail.innerHTML = '<h3>' + item.title + '</h3><p>' + item.body + '</p>';
      });
    });
  });
</script>

<section class="academic-section" aria-label="Selected recent publications">
  <p class="section-kicker">SELECTED SCHOLARSHIP (2025–2026)</p>
  <h2>Recent Peer-Reviewed Publications</h2>
  <div class="selected-pub-list">
    <article class="selected-pub-item">
      <div class="selected-pub-meta">
        <span class="pub-badge">Physica Medica · 2026</span>
        <span class="pub-badge pub-badge--honor">EFOMP Featured Article</span>
        <span>Vol. 150, 107206</span>
      </div>
      <h3><a href="https://doi.org/10.1016/j.ejmp.2026.107206">Clinical applications of the Halcyon O-ring linear accelerator in radiation therapy: a systematic review of treatment efficacy, workflow efficiency, and imaging integration</a></h3>
      <p class="selected-pub-authors"><strong>Duong, T.T.*</strong>, Tran, D., Bradley, D.A., and Chow, J.C.L.</p>
    </article>
    <article class="selected-pub-item">
      <div class="selected-pub-meta">
        <span class="pub-badge">JACMP · 2026</span>
        <span class="pub-badge pub-badge--honor">Top 10 Most-Downloaded 2026 (#9)</span>
        <span>Vol. 27, e70627</span>
      </div>
      <h3><a href="https://doi.org/10.1002/acm2.70627">Beyond TG-43: A PRISMA-based systematic review on model-based dose-calculation algorithms in brachytherapy</a></h3>
      <p class="selected-pub-authors">Tran, D., <strong>Duong, T.T.*</strong>, Wadi-Ramahi, S., Bradley, D., and Chow, J.C.L.</p>
    </article>
    <article class="selected-pub-item">
      <div class="selected-pub-meta">
        <span class="pub-badge">Frontiers in Oncology · 2025</span>
        <span class="pub-badge pub-badge--honor">OncoDaily Feature</span>
        <span>Article 1600821</span>
      </div>
      <h3><a href="https://doi.org/10.3389/fonc.2025.1600821">A proof-of-concept study of personalized dosimetry for targeted radioligand therapy using pre-treatment diagnostic dynamic PET/CT and Monte Carlo simulation</a></h3>
      <p class="selected-pub-authors"><strong>Duong, T.T.*</strong>, De Sarno, D., Fakir, H., Bauman, G., Martinov, M., Thomson, R., and Lee, T.-Y.</p>
    </article>
    <article class="selected-pub-item">
      <div class="selected-pub-meta">
        <span class="pub-badge">JACMP · 2025</span>
        <span class="pub-badge pub-badge--honor">AAPM JACMP Featured Article</span>
        <span>Vol. 26(7), e70144</span>
      </div>
      <h3><a href="https://doi.org/10.1002/acm2.70144">Novel Validation of HDR Brachytherapy Dosimetry for Cervical Cancer Using egs_brachy Monte Carlo Simulations: A Comparative Analysis with Oncentra Treatment Planning System</a></h3>
      <p class="selected-pub-authors"><strong>Duong, T.T.*</strong>, Nguyen, T.A.T., Tran, T.T., Pham, A.T., Chamberland, M.J.P., Sandwall, P., Bradley, D.A., and Chow, J.C.L.</p>
    </article>
  </div>
  <p class="name-variants" style="margin-bottom:0.85rem;"><strong>Indexed author name variants:</strong> Thanh-Tai Duong · Thanh Tai Duong · Duong Thanh Tai (ORCID <code>0000-0001-7276-8105</code>)</p>
  <p><a class="btn btn--inverse" href="/publications/">Browse all 69 publications →</a> <a class="btn btn--inverse" href="/editorial-service/">Editorial &amp; peer-review service →</a></p>
</section>

<section class="academic-section" aria-label="Clinical and academic moments">
  <p class="section-kicker">IN PRACTICE &amp; ACADEMIA</p>
  <h2>Clinical QA, Scientific Speaking &amp; Academic Milestones</h2>
  <div class="photo-gallery">
    <figure class="photo-card">
      <picture>
        <source srcset="/images/aapm-2026-poster.webp" type="image/webp">
        <img src="/images/aapm-2026-poster.jpg" width="1000" height="750" loading="lazy" decoding="async" alt="Dr. Thanh-Tai Duong presenting Monte Carlo LDR prostate brachytherapy poster at 2026 AAPM Spring Clinical Meeting in Orlando, FL">
      </picture>
      <figcaption><strong>2026 AAPM Spring Clinical Meeting</strong>Presenting Monte Carlo LDR prostate brachytherapy dosimetry research in Orlando, FL (Mar 2026).</figcaption>
    </figure>
    <figure class="photo-card">
      <picture>
        <source srcset="/images/clinical-linac-qa.webp" type="image/webp">
        <img src="/images/clinical-linac-qa.jpg" width="1400" height="1050" loading="lazy" decoding="async" alt="Linear accelerator 3D water-tank dosimetry QA setup with medical physics colleagues">
      </picture>
      <figcaption><strong>Clinical Linac Dosimetry QA</strong>Collaborative 3D water-phantom scanning setup under a clinical linear accelerator.</figcaption>
    </figure>
    <figure class="photo-card">
      <picture>
        <source srcset="/images/talk-nghean-presentation.webp" type="image/webp">
        <img src="/images/talk-nghean-presentation.jpg" width="1400" height="933" loading="lazy" decoding="async" alt="Dr. Thanh-Tai Duong delivering an invited scientific conference presentation">
      </picture>
      <figcaption><strong>Invited Conference Speaker</strong>Opening talk in the Nuclear Medicine &amp; Radiation Physics session (Aug 2026).</figcaption>
    </figure>
  </div>
</section>

<section class="statement-section">
  <p class="section-kicker">CLINICAL &amp; SCIENTIFIC PHILOSOPHY</p>
  <blockquote>“Measure carefully. Understand deeply. Improve deliberately.”</blockquote>
  <p>From jaws-only IMRT verification in Vietnam to Monte Carlo radiotheranostics in Canada and clinical therapeutic physics in the United States, my work is guided by rigorous measurement, transparent evidence, and international collaboration.</p>
</section>

<section class="academic-section">
  <h2>Collaboration &amp; Academic Inquiries</h2>
  <p>I welcome discussions regarding clinical-academic medical physics collaborations, radiotherapy dosimetry and QA research, special issue contributions, and trainee mentorship.</p>
  <p><a class="btn btn--primary" href="/contact/">Contact &amp; Academic Profiles →</a></p>
</section>
