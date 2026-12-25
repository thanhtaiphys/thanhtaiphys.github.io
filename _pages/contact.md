---
layout: single
title: "Contact"
permalink: /contact/
author_profile: true
description: "Professional contact details, Search Committee & Speaker Quick Kit, and verified academic profiles for Thanh-Tai Duong, Ph.D."
---

I welcome inquiries across clinical medical physics, translational research, editorial service, invited lectures, and trainee mentorship.

<div class="contact-grid" aria-label="Inquiry pathways">
  <article class="contact-card">
    <p class="section-kicker">RECRUITMENT &amp; ACADEMIC ROLES</p>
    <h3>Clinical &amp; Academic Opportunities</h3>
    <p>Iowa-licensed therapeutic medical physicist (<code>RTH10115</code>, AMP Brachytherapy) and U.S. Permanent Resident (EB-1A; no employer sponsorship required). Clinical coverage across Elekta Versa HD / Monaco / MOSAIQ and Varian Halcyon / TrueBeam.</p>
    <div class="innov-actions">
      <a class="doi-link" href="mailto:thanhtaiphys@gmail.com?subject=Clinical%20or%20Academic%20Opportunity%20%E2%80%94%20Thanh-Tai%20Duong">Email Inquiry →</a>
      <a class="doi-link" href="/cv/">Curriculum Vitae</a>
      <a class="doi-link" href="/clinical-experience/">Clinical Experience</a>
    </div>
  </article>

  <article class="contact-card">
    <p class="section-kicker">JOURNALS &amp; SPECIAL ISSUES</p>
    <h3>Editorial Service &amp; Guest Editing</h3>
    <p>Associate Editor (<em>Medical Physics</em>, <em>Radiation Physics and Chemistry</em>), Editor (<em>JRRAS</em>), Editorial Board Member (<em>BPEX</em>), Physics Advisory Editor (<em>Medical Dosimetry</em>), Academic Editor (<em>PLOS ONE</em>), and Executive Guest Editor for <em>AI for Adaptive Radiotherapy</em> (Jan–Jun 2027).</p>
    <div class="innov-actions">
      <a class="doi-link" href="mailto:thanhtaiphys@gmail.com?subject=Editorial%20%2F%20Special%20Issue%20Inquiry">Editorial Inquiry →</a>
      <a class="doi-link" href="/editorial-service/">Editorial Service</a>
    </div>
  </article>

  <article class="contact-card">
    <p class="section-kicker">MONTE CARLO, QA &amp; RPT</p>
    <h3>Research Collaboration &amp; Open-Source</h3>
    <p>Collaborative validation in Monte Carlo dosimetry (<code>EGSnrc</code>, <code>egs_brachy</code>, <code>egs_mird</code>, <code>PHITS</code>, <code>TOPAS</code>), Halcyon/VMAT QA, SBRT/HDR brachytherapy, and <sup>177</sup>Lu/<sup>161</sup>Tb radiotheranostics.</p>
    <div class="innov-actions">
      <a class="doi-link" href="mailto:tduong28@uwo.ca?subject=Research%20Collaboration%20Inquiry">Email (UWO) →</a>
      <a class="doi-link" href="/research/">Research Program</a>
      <a class="doi-link" href="/innovation/">Innovation Hub</a>
    </div>
  </article>

  <article class="contact-card">
    <p class="section-kicker">SPEAKING &amp; MENTORSHIP</p>
    <h3>Invited Talks &amp; Trainee Mentorship</h3>
    <p>Active Mentor in the <strong>AAPM Mentorship Program</strong>, Founder of the <strong>Vietnamese Medical Physics Community (VMPC)</strong>, and invited lecturer for hospital QA workshops and international graduate seminars.</p>
    <div class="innov-actions">
      <a class="doi-link" href="mailto:thanhtaiphys@gmail.com?subject=Mentorship%20or%20Invited%20Talk%20Inquiry">Speaking / Mentorship →</a>
      <a class="doi-link" href="/teaching-presentations/">Teaching &amp; Talks</a>
    </div>
  </article>
</div>

<section class="quick-kit-box" aria-label="Search Committee and Conference Speaker Quick Kit">
  <p class="section-kicker">SEARCH COMMITTEE &amp; SPEAKER QUICK KIT</p>
  <h2 style="margin-top:0.1rem;">Direct Downloads &amp; One-Click Copy</h2>
  <p style="margin:0 0 0.5rem;font-size:0.88rem;"><strong>Primary email:</strong> <a href="mailto:thanhtaiphys@gmail.com">thanhtaiphys@gmail.com</a> · <strong>Research email:</strong> <a href="mailto:tduong28@uwo.ca">tduong28@uwo.ca</a> · <strong>Affiliations:</strong> Jaeger Corporation at Spencer Hospital (USA) · Western University (Canada) · Nguyen Tat Thanh University (Vietnam)</p>
  <div class="quick-kit-actions">
    <a class="btn btn--primary" href="/files/01_Duong_CV.pdf" target="_blank" rel="noopener">Full CV (PDF, 14 pp.)</a>
    <a class="btn btn--inverse" href="/files/thanh-tai-duong-academic-profile.pdf" target="_blank" rel="noopener">2-Page Executive Profile (PDF)</a>
    <button type="button" class="cite-btn" id="copy-email-btn">Copy Email Address</button>
    <button type="button" class="cite-btn" id="copy-bio-btn">Copy 100-Word Speaker Bio</button>
  </div>
  <div id="speaker-bio-text" class="quick-kit-bio">Thanh-Tai Duong, Ph.D., is an Iowa-licensed Therapeutic Medical Physicist (Jaeger Corporation at Spencer Hospital, USA), Research Associate at Robarts Research Institute (Western University, Canada), and Lecturer at Nguyen Tat Thanh University (Vietnam). Since 2009, he has bridged clinical radiotherapy implementation—including leading commissioning of Vietnam’s first clinical Varian Halcyon™—with Monte Carlo dosimetry (Top 1.31% worldwide in Monte Carlo productivity, ScholarGPS® 2024), Beyond TG-43 brachytherapy, and 177Lu-PSMA radiotheranostics. Author of 69 scholarly outputs, he serves as Associate Editor of Medical Physics and Radiation Physics and Chemistry, Editor of JRRAS, AAPM Mentor, and Founder of VMPC.</div>
</section>

<script>
document.addEventListener('DOMContentLoaded', function () {
  function wireCopy(btnId, textFn, label) {
    var btn = document.getElementById(btnId);
    if (!btn) return;
    btn.addEventListener('click', function () {
      var val = textFn();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(function () {
          btn.textContent = 'Copied ✓';
          btn.classList.add('is-copied');
          setTimeout(function () { btn.textContent = label; btn.classList.remove('is-copied'); }, 1700);
        });
      }
    });
  }
  wireCopy('copy-email-btn', function () { return 'thanhtaiphys@gmail.com'; }, 'Copy Email Address');
  wireCopy('copy-bio-btn', function () {
    var el = document.getElementById('speaker-bio-text');
    return el ? el.textContent.trim() : '';
  }, 'Copy 100-Word Speaker Bio');
});
</script>

## Verified Academic &amp; Scholarly Profiles

[Google Scholar](https://scholar.google.com/citations?hl=en&user=D_fwrx4AAAAJ) · [ORCID](https://orcid.org/0000-0001-7276-8105) · [Scopus](https://www.scopus.com/authid/detail.uri?authorId=57194330291) · [Web of Science](https://www.webofscience.com/wos/author/record/U-9445-2018) · [Semantic Scholar](https://www.semanticscholar.org/author/Thanh-Tai-Duong/2189581273) · [OpenAlex](https://openalex.org/A5063326025) · [PubMed My Bibliography (.gov)](https://www.ncbi.nlm.nih.gov/myncbi/duong%20thanh.tai.1/bibliography/public/) · [ResearchGate](https://www.researchgate.net/profile/Thanh-Tai-Duong) · [LinkedIn](https://www.linkedin.com/in/drduongthanhtai/) · [GitHub](https://github.com/thanhtaiphys)

For publications and identity disambiguation, the publication name variants **Duong Thanh Tai** and **Thanh Tai Duong** may also appear in indexed records.

---

**Cố vấn Chuyên môn Độc lập, Đào tạo &amp; Hợp tác Nghiên cứu (Tiếng Việt):** Nếu Quý Bệnh viện, Trường Đại học hoặc Doanh nghiệp tại Việt Nam có nhu cầu tư vấn độc lập về Vật lý Y khoa, đào tạo đội ngũ xạ trị hoặc hợp tác nghiên cứu công bố quốc tế, vui lòng xem chi tiết tại **[thanhtaiduong.com/tu-van/](/tu-van/)** hoặc bài tổng hợp **[Medical Physics in Vietnam &amp; VMPC](/research/medical-physics-in-vietnam/)**.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": "https://thanhtaiduong.com/contact/#contactpage",
      "url": "https://thanhtaiduong.com/contact/",
      "name": "Contact — Thanh-Tai Duong, Ph.D.",
      "description": "Contact Thanh-Tai Duong, Ph.D. for academic collaboration, clinical medical physics, editorial service, Special Issue submissions, and mentorship.",
      "inLanguage": ["en-US", "vi-VN"],
      "mainEntity": { "@id": "https://thanhtaiduong.com/#person" },
      "isPartOf": { "@id": "https://thanhtaiduong.com/#website" }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://thanhtaiduong.com/" },
        { "@type": "ListItem", "position": 2, "name": "Contact", "item": "https://thanhtaiduong.com/contact/" }
      ]
    }
  ]
}
</script>
