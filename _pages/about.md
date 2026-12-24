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
      <h1>Bridging clinical radiation oncology physics with quantitative dosimetry and translational research.</h1>
      <p class="hero-role">Thanh-Tai Duong, Ph.D.</p>
      <p class="hero-affiliations">Jaeger Corporation at Spencer Hospital (Iowa, USA) · Research Associate, Western University (Canada) · Lecturer, Nguyen Tat Thanh University (Vietnam)</p>
    </div>
    <figure class="hero-viz-wrap" aria-label="Interactive 3D Halcyon VMAT radiotherapy model">
      <style>#hero-3d-poster:focus-visible{outline:2px solid #5eead4;outline-offset:-3px;}</style>
      <div id="hero-3d-stage" style="position:relative;width:260px;height:260px;border-radius:8px;overflow:hidden;background:#0b1220;">
        <iframe id="hero-3d-iframe" data-src="/3d-vmat/?hero=1" src="about:blank" loading="lazy" aria-hidden="true" tabindex="-1" title="Interactive 3D Halcyon VMAT Radiotherapy Model" style="width:260px;height:260px;border:0;border-radius:8px;display:block;background:#0b1220;"></iframe>
        <button id="hero-3d-poster" type="button" style="position:absolute;inset:0;width:100%;height:100%;border:0;margin:0;padding:16px;background:radial-gradient(circle at 50% 42%,rgba(30,58,95,0.85),#0b1220 78%);color:#f1f5f9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;cursor:pointer;text-align:center;">
          <svg width="72" height="72" viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="28" fill="none" stroke="#5eead4" stroke-width="2" stroke-opacity="0.75"/><circle cx="36" cy="36" r="20" fill="none" stroke="#93c5fd" stroke-width="1.4" stroke-dasharray="4 3"/><polygon points="36,10 27,40 45,40" fill="#5eead4" fill-opacity="0.22" stroke="#5eead4" stroke-width="1.2"/><circle cx="36" cy="36" r="5" fill="#5eead4"/></svg>
          <span style="font-size:13px;font-weight:600;line-height:1.3;color:#f8fafc;">3D Halcyon™ VMAT Studio</span>
          <span id="hero-3d-poster-cta" aria-live="polite" style="font-size:11.5px;font-weight:600;color:#0b1220;background:#5eead4;padding:4px 10px;border-radius:999px;">Tap to Load 3D Model</span>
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
          var isDesktop = window.matchMedia && window.matchMedia('(min-width: 769px)').matches;
          var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          if (isDesktop && !reducedMotion) {
            ['pointerdown','mousemove','scroll'].forEach(function(ev){
              window.addEventListener(ev, loadHero3D, { once: true, passive: true });
            });
            window.addEventListener('load', function(){ setTimeout(loadHero3D, 4800); }, { once: true });
          }
        })();
      </script>
    </figure>
  </div>
  <p class="hero-lede">I am a Vietnamese medical physicist practicing in the United States, licensed in radiation therapy physics in Iowa, with clinical, research, and university teaching experience across three continents—Vietnam, Canada, and the U.S.—since 2009. My work connects routine clinical radiotherapy implementation with Monte Carlo dose verification, quantitative imaging, and personalized radiotheranostics.</p>
  <div class="credential-pills" aria-label="Key credentials">
    <span class="credential-pill">Iowa License RTH10115</span>
    <span class="credential-pill">AMP — Brachytherapy</span>
    <span class="credential-pill">Associate Editor, Medical Physics</span>
    <span class="credential-pill">AAPM Mentorship Program Mentor</span>
    <span class="credential-pill">U.S. Permanent Resident (EB-1A)</span>
  </div>
  <p class="name-variants"><strong>Indexed publication name variants:</strong> Thanh-Tai Duong · Thanh Tai Duong · Duong Thanh Tai</p>
  <div class="hero-actions">
    <a class="btn btn--primary" href="/cv/">Curriculum Vitae</a>
    <a class="btn btn--inverse" href="/publications/">Publications (69)</a>
    <a class="btn btn--inverse" href="/innovation/">Innovation Platform</a>
    <a class="btn btn--inverse" href="/contact/">Collaborate &amp; Contact</a>
  </div>
</section>

<section class="metrics-strip" aria-label="Academic and clinical overview">
  <div class="metric-box">
    <span class="metric-value" data-count="2009">2009</span>
    <span class="metric-label">Start of clinical &amp; academic career in medical physics</span>
  </div>
  <div class="metric-box">
    <span class="metric-value" data-count="69">69</span>
    <span class="metric-label">Peer-reviewed articles, proceedings &amp; abstracts</span>
  </div>
  <div class="metric-box">
    <span class="metric-value" data-count="6">6</span>
    <span class="metric-label">Current editorial board &amp; editor appointments</span>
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
      <p>Commissioning, beam modeling, TG-142/TG-119 quality assurance, IMRT/VMAT/SBRT planning, Halcyon O-ring workflows, and HDR/LDR brachytherapy.</p>
    </article>
    <article>
      <span class="focus-index">02</span>
      <h3>Monte Carlo Dosimetry</h3>
      <p>Physics-based independent dose verification and transport modeling using EGSnrc, BEAMnrc, TOPAS, egs_brachy, and egs_mird for external beam and brachytherapy.</p>
    </article>
    <article>
      <span class="focus-index">03</span>
      <h3>Quantitative Imaging &amp; Adaptive Foundations</h3>
      <p>CT/CBCT calibration, image-to-dose workflows, stratified daily imaging risk modeling, and benchmarked deep-learning / radiomics classification.</p>
    </article>
    <article>
      <span class="focus-index">04</span>
      <h3>Personalized Radiotheranostics</h3>
      <p>Voxel-wise patient-specific dosimetry for ¹⁷⁷Lu-PSMA radioligand therapy from dynamic PET/CT and radiobiological modeling of combined-modality regimens.</p>
    </article>
  </div>
</section>

<section class="academic-section" aria-label="Interactive physics laboratories">
  <p class="section-kicker">INTERACTIVE RESEARCH LABS</p>
  <h2>Explore Published Physics Directly in Your Browser</h2>
  <p style="margin:0 0 0.4rem;color:var(--acad-muted);font-size:0.92rem;">Hands-on simulations built directly from equations, source code, and clinical data in my peer-reviewed papers:</p>
  <div class="labs-spotlight">
    <a class="lab-mini-card" href="/3d-vmat/" style="border-left-width: 4px;">
      <div class="lab-mini-head">
        <svg class="lab-mini-svg" viewBox="0 0 56 44" aria-hidden="true"><circle cx="28" cy="22" r="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-opacity="0.75"/><circle cx="28" cy="22" r="12" fill="none" stroke="var(--acad-accent)" stroke-width="1" stroke-dasharray="2.5 2"/><polygon points="28,6 22,26 34,26" fill="currentColor" fill-opacity="0.18"/><circle cx="28" cy="21" r="4.5" fill="var(--acad-accent)"/><ellipse cx="28" cy="29" rx="5" ry="2.2" fill="currentColor" fill-opacity="0.55"/></svg>
        <div>
          <span class="lab-mini-kicker">★ 3D Studio 01 · Halcyon™ &amp; Versa HD</span>
          <span class="lab-mini-title">3D VMAT Linac &amp; Volumetric Isodose</span>
        </div>
      </div>
      <span class="lab-mini-desc">Rotate 360° &amp; watch 6 MV arcs sculpt 3D 95%/80%/50% isodose shells while sparing Spinal Cord &amp; Lungs.</span>
      <span class="lab-mini-go">Launch 3D VMAT studio <span class="lab-mini-arrow">→</span></span>
    </a>
    <a class="lab-mini-card" href="/3d-brachy/" style="border-left-width: 4px;">
      <div class="lab-mini-head">
        <svg class="lab-mini-svg" viewBox="0 0 56 44" aria-hidden="true"><path d="M28 6 Q31 18 28 38" fill="none" stroke="currentColor" stroke-width="2"/><ellipse cx="21" cy="28" rx="4.5" ry="6" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.2"/><ellipse cx="35" cy="28" rx="4.5" ry="6" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.2"/><path d="M28 8 C37 14 40 34 28 36 C16 34 19 14 28 8 Z" fill="var(--acad-accent)" fill-opacity="0.18" stroke="var(--acad-accent)" stroke-width="1.2" stroke-dasharray="2.5 2"/><circle cx="28" cy="18" r="2.8" fill="#ef4444"/></svg>
        <div>
          <span class="lab-mini-kicker">★ 3D Studio 02 · JACMP 2025 &amp; 2026</span>
          <span class="lab-mini-title">3D Beyond TG-43 HDR Brachytherapy</span>
        </div>
      </div>
      <span class="lab-mini-desc">Utrecht ¹⁹²Ir stepping source &amp; 3D pear isodose contraction across pelvic bone &amp; rectal air (egs_brachy MC).</span>
      <span class="lab-mini-go">Launch 3D Brachy studio <span class="lab-mini-arrow">→</span></span>
    </a>
    <a class="lab-mini-card" href="/3d-rpt/" style="grid-column: 1 / -1; border-left-width: 4px;">
      <div class="lab-mini-head">
        <svg class="lab-mini-svg" viewBox="0 0 56 44" aria-hidden="true"><ellipse cx="28" cy="22" rx="22" ry="15" fill="currentColor" fill-opacity="0.10" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.55"/><circle cx="14" cy="22" r="4.5" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="1"/><circle cx="42" cy="22" r="4.5" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="1"/><circle cx="28" cy="23" r="6" fill="currentColor" fill-opacity="0.22"/><circle cx="30" cy="24" r="3.2" fill="#ef4444"/><path d="M22 6 L20 18 M34 6 L36 18" stroke="#ef4444" stroke-width="1.4" stroke-linecap="round"/></svg>
        <div>
          <span class="lab-mini-kicker">★ 3D Studio 03 · Frontiers in Oncology 2025 (1600821)</span>
          <span class="lab-mini-title">3D Pre-Treatment ¹⁷⁷Lu-PSMA-617 Voxel Dosimetry (Proposed 1-PET vs. 3-Day SPECT)</span>
        </div>
      </div>
      <span class="lab-mini-desc">Compare all 6 IGPC-2 patients (50.6–146.3 Gy tumor dose, 59.1–230.4 Gy BED, 5.3–11.0 Gy femur marrow) with live Logan Plot (R² = 0.99997), Iliac AIF flow, and ¹⁷⁷Lu β⁻/γ Monte Carlo tracks.</span>
      <span class="lab-mini-go">Launch 3D ¹⁷⁷Lu-PSMA studio <span class="lab-mini-arrow">→</span></span>
    </a>
    <a class="lab-mini-card" href="/research/#lab-brachy">
      <div class="lab-mini-head">
        <svg class="lab-mini-svg" viewBox="0 0 56 44" aria-hidden="true"><circle cx="20" cy="22" r="16" fill="none" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2"/><circle cx="20" cy="22" r="10" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="2 2"/><circle cx="20" cy="22" r="3.5" fill="var(--acad-accent)"/><rect x="34" y="10" width="14" height="24" rx="2" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.2"/></svg>
        <div>
          <span class="lab-mini-kicker">Lab 01 · JACMP 2025 &amp; 2026</span>
          <span class="lab-mini-title">Beyond TG-43: egs_brachy MC vs. Water</span>
        </div>
      </div>
      <span class="lab-mini-desc">Compare 12 HDR cervical fractions across Patients A–C with live ¹⁹²Ir MC convergence.</span>
      <span class="lab-mini-go">Launch interactive lab <span class="lab-mini-arrow">→</span></span>
    </a>
    <a class="lab-mini-card" href="/research/#lab-aircavity">
      <div class="lab-mini-head">
        <svg class="lab-mini-svg" viewBox="0 0 56 44" aria-hidden="true"><rect x="20" y="6" width="16" height="32" fill="var(--acad-accent)" fill-opacity="0.16"/><path d="M4 12 L20 15 Q28 33 36 16 L52 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M4 12 L20 15 L36 19 L52 24" fill="none" stroke="var(--acad-accent)" stroke-width="1.4" stroke-dasharray="3 2"/></svg>
        <div>
          <span class="lab-mini-kicker">Lab 02 · RPOR 2019 (Figs. 7–8)</span>
          <span class="lab-mini-title">JO-IMRT Small-Field Air-Cavity Re-Buildup</span>
        </div>
      </div>
      <span class="lab-mini-desc">Toggle 1×1, 3×3, and 5×5 cm² 6 MV jaws to see electronic disequilibrium &amp; EGSnrc vs. CCC.</span>
      <span class="lab-mini-go">Launch interactive lab <span class="lab-mini-arrow">→</span></span>
    </a>
    <a class="lab-mini-card" href="/research/#lab-gamma">
      <div class="lab-mini-head">
        <svg class="lab-mini-svg" viewBox="0 0 56 44" aria-hidden="true"><path d="M4 32 L13 32 L17 10 L39 10 L43 32 L52 32" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M6 32 L15 32 L19 12 L41 12 L45 32 L52 32" fill="none" stroke="var(--acad-accent)" stroke-width="1.5" stroke-dasharray="2.5 2"/><rect x="14" y="36" width="28" height="4" rx="1.5" fill="#15803d" fill-opacity="0.75"/></svg>
        <div>
          <span class="lab-mini-kicker">Lab 03 · JKSUS 2023 Open Software</span>
          <span class="lab-mini-title">1D Gamma Index QA Explorer</span>
        </div>
      </div>
      <span class="lab-mini-desc">Drag spatial shift and dose-error sliders under 3%/3mm, TG-218 (3%/2mm), and 2%/2mm criteria.</span>
      <span class="lab-mini-go">Launch interactive lab <span class="lab-mini-arrow">→</span></span>
    </a>
    <a class="lab-mini-card" href="/research/#lab-rpt">
      <div class="lab-mini-head">
        <svg class="lab-mini-svg" viewBox="0 0 56 44" aria-hidden="true"><path d="M6 10 Q18 14 28 24 T50 36 L50 38 L6 38 Z" fill="var(--acad-accent)" fill-opacity="0.16"/><path d="M6 10 Q18 14 28 24 T50 36" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="22" cy="19" r="3" fill="var(--acad-accent)"/></svg>
        <div>
          <span class="lab-mini-kicker">Lab 04 · Frontiers in Oncology 2025</span>
          <span class="lab-mini-title">¹⁷⁷Lu-PSMA Dosimetry &amp; BED Calculator</span>
        </div>
      </div>
      <span class="lab-mini-desc">Explore PET/CT avidity, injected GBq, and live 33.5-day decay &amp; Lea–Catcheside BED kinetics.</span>
      <span class="lab-mini-go">Launch interactive lab <span class="lab-mini-arrow">→</span></span>
    </a>
    <a class="lab-mini-card" href="/research/#lab-cbct" style="grid-column: 1 / -1;">
      <div class="lab-mini-head">
        <svg class="lab-mini-svg" viewBox="0 0 56 44" aria-hidden="true"><rect x="6" y="8" width="16" height="30" fill="var(--acad-accent)" fill-opacity="0.16"/><path d="M6 10 Q18 24 50 36" fill="none" stroke="var(--acad-accent)" stroke-width="2"/><path d="M6 20 Q20 30 50 37" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"/><circle cx="17" cy="19" r="2.8" fill="var(--acad-accent)"/></svg>
        <div>
          <span class="lab-mini-kicker">Lab 05 · JACMP 2025 (e70414) &amp; Open Python Toolkit</span>
          <span class="lab-mini-title">Stratified Daily MV-CBCT Imaging Dose, NTCP &amp; Secondary Cancer Risk (EAR)</span>
        </div>
      </div>
      <span class="lab-mini-desc">Compare 5 MU vs. 10 MU Varian Halcyon daily MV-CBCT across Breast (25 fx), Pelvis (28 fx), and Head &amp; Neck (35 fx) cohorts with live age-stratified Schneider EAR curves (&lt;40, 40–60, &gt;60 yrs).</span>
      <span class="lab-mini-go">Launch interactive lab <span class="lab-mini-arrow">→</span></span>
    </a>
  </div>
  <p style="margin-top:1rem;"><a class="btn btn--inverse" href="/innovation/">Explore Full Innovation Platform (3D Studios, Interactive Calculators &amp; 6 MIT Open-Source Toolkits) →</a></p>
  <script defer src="/assets/js/site-motion.js"></script>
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
  <p><a class="btn btn--inverse" href="/publications/">Browse all 69 publications →</a> <a class="btn btn--inverse" href="/editorial-service/">Editorial &amp; peer-review service →</a></p>
</section>

<section class="academic-section" aria-label="Clinical and academic moments">
  <p class="section-kicker">IN PRACTICE &amp; ACADEMIA</p>
  <h2>Clinical QA, Scientific Speaking &amp; Academic Milestones</h2>
  <div class="photo-gallery">
    <figure class="photo-card">
      <img src="/images/aapm-2026-poster.jpg" width="1000" height="750" loading="lazy" decoding="async" alt="Dr. Thanh-Tai Duong presenting Monte Carlo LDR prostate brachytherapy poster at 2026 AAPM Spring Clinical Meeting in Orlando, FL">
      <figcaption><strong>2026 AAPM Spring Clinical Meeting</strong>Presenting Monte Carlo LDR prostate brachytherapy dosimetry research in Orlando, FL (Mar 2026).</figcaption>
    </figure>
    <figure class="photo-card">
      <img src="/images/clinical-linac-qa.jpg" width="1400" height="1050" loading="lazy" decoding="async" alt="Linear accelerator 3D water-tank dosimetry QA setup with medical physics colleagues">
      <figcaption><strong>Clinical Linac Dosimetry QA</strong>Collaborative 3D water-phantom scanning setup under a clinical linear accelerator.</figcaption>
    </figure>
    <figure class="photo-card">
      <img src="/images/talk-nghean-presentation.jpg" width="1400" height="933" loading="lazy" decoding="async" alt="Dr. Thanh-Tai Duong delivering an invited scientific conference presentation">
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
