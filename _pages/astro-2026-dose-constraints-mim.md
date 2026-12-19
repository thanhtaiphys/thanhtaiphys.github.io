---
permalink: /research/astro-2026-dose-constraints-mim/
title: "ASTRO 2026 Dose Constraints & MIM 7.4.5 CSV Templates: Interactive Searchable Appendix E3 Reference (634 Constraints)"
excerpt: "Interactive searchable reference of all 634 ASTRO 2026 Appendix E3 organ-at-risk (OAR) dose constraints across 42 clinical scenarios (T01–T25: Breast, Head & Neck, Liver, Lung, Prostate, Rectal) with verified MIM Maestro 7.4.5 CSV templates and Zenodo DOI."
author_profile: true
---

> **Quick Reference Answer (ASTRO 2026 Appendix E3 → MIM 7.4.5):** This open-source reference translates all **25 clinical tables (`T01`–`T25`)** from the **2026 ASTRO Consensus DVH Compendium** (*Puckett et al., Practical Radiation Oncology 2026;16:294–317*, DOI [`10.1016/j.prro.2025.11.003`](https://doi.org/10.1016/j.prro.2025.11.003), CC BY 4.0) into **42 scenario-specific, CI-validated MIM Maestro 7.4.5 CSV templates** totaling **634 organ-at-risk (OAR) dose constraints** across **Breast, Head & Neck, Liver, Lung, Prostate, and Rectal** radiotherapy. Archived with permanent **Zenodo DOI [`10.5281/zenodo.25363515`](https://doi.org/10.5281/zenodo.25363515)** and automated Python schema validation on [GitHub (`astro-2026-mim-dose-constraints`)](https://github.com/thanhtaiphys/astro-2026-mim-dose-constraints).

<div style="border-left:4px solid #b45309;background:#fffbeb;padding:0.85rem 1rem;border-radius:6px;margin:1rem 0 1.4rem;font-size:0.9rem;color:#78350f;">
  <strong>Clinical &amp; Educational Disclaimer:</strong> Provided strictly for physics reference, QA commissioning, and academic research. Clinical sites must independently verify every contour name (AAPM TG-263), dose/volume threshold, and secondary warning margin against the primary ASTRO 2026 consensus publication and local institutional physician directives prior to clinical deployment.
</div>

## Interactive Searchable ASTRO 2026 OAR Dose Constraints Explorer (634 Constraints)

Filter instantly by **anatomical site**, **clinical fractionation scenario (`T01a`–`T25b`)**, or search any **OAR structure, metric, or dose limit** (for example: `SpinalCord`, `Heart`, `BrachialPlexus`, `Esophagus`, `Rectum`, `V20Gy`, `D0.03cc`, `5fx`, `ChildPugh`):

<div id="astro2026-app" style="border:1px solid #cbd5e1;border-radius:10px;padding:1rem;background:#f8fafc;margin:1rem 0 1.6rem;">
  <div id="astro-site-pills" style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-bottom:0.8rem;" role="group" aria-label="Filter by anatomical site">
    <button type="button" data-site="ALL" class="astro-pill astro-pill-active">All Sites (634)</button>
    <button type="button" data-site="Lung" class="astro-pill">Lung (173)</button>
    <button type="button" data-site="Liver" class="astro-pill">Liver (135)</button>
    <button type="button" data-site="Breast & Chest Wall" class="astro-pill">Breast (120)</button>
    <button type="button" data-site="Prostate" class="astro-pill">Prostate (86)</button>
    <button type="button" data-site="Head & Neck" class="astro-pill">Head &amp; Neck (78)</button>
    <button type="button" data-site="Rectal" class="astro-pill">Rectal (42)</button>
  </div>

  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:0.65rem;margin-bottom:0.75rem;">
    <label style="display:block;font-size:0.82rem;font-weight:600;color:#1e293b;">
      Keyword / Organ / Metric
      <input id="astro-search" type="search" placeholder="e.g. SpinalCord, Heart, V20Gy, D0.03cc, T15..." style="width:100%;box-sizing:border-box;margin-top:0.25rem;padding:0.5rem 0.65rem;border:1px solid #94a3b8;border-radius:6px;font-size:0.9rem;background:#ffffff;color:#0f172a;">
    </label>
    <label style="display:block;font-size:0.82rem;font-weight:600;color:#1e293b;">
      Clinical Scenario / ASTRO Table (42 CSVs)
      <select id="astro-scenario" style="width:100%;box-sizing:border-box;margin-top:0.25rem;padding:0.5rem 0.65rem;border:1px solid #94a3b8;border-radius:6px;font-size:0.9rem;background:#ffffff;color:#0f172a;">
        <option value="ALL">All 42 Scenarios (T01a – T25b)</option>
      </select>
    </label>
  </div>

  <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:0.65rem;font-size:0.85rem;color:#334155;">
    <span id="astro-status">Loading 634 verified ASTRO 2026 Appendix E3 constraints...</span>
    <span style="display:flex;flex-wrap:wrap;gap:0.45rem;">
      <a id="astro-download-csv" href="https://github.com/thanhtaiphys/astro-2026-mim-dose-constraints" target="_blank" rel="noopener" style="display:inline-block;padding:0.32rem 0.7rem;border-radius:6px;background:#0f766e;color:#ffffff;text-decoration:none;font-weight:600;font-size:0.82rem;">Browse All 42 CSVs on GitHub ↗</a>
      <a href="https://doi.org/10.5281/zenodo.25363515" target="_blank" rel="noopener" style="display:inline-block;padding:0.32rem 0.7rem;border-radius:6px;background:#1e3a8a;color:#ffffff;text-decoration:none;font-weight:600;font-size:0.82rem;">Zenodo DOI ↗</a>
    </span>
  </div>

  <div style="width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch;border:1px solid #e2e8f0;border-radius:8px;background:#ffffff;">
    <table style="width:100%;border-collapse:collapse;font-size:0.84rem;min-width:620px;margin:0;">
      <thead>
        <tr style="background:#1e293b;color:#f8fafc;text-align:left;">
          <th style="padding:0.55rem 0.6rem;white-space:nowrap;">Table</th>
          <th style="padding:0.55rem 0.6rem;white-space:nowrap;">Site</th>
          <th style="padding:0.55rem 0.6rem;white-space:nowrap;">Contour</th>
          <th style="padding:0.55rem 0.6rem;">ASTRO 2026 Appendix E3 Constraint Specification</th>
          <th style="padding:0.55rem 0.6rem;white-space:nowrap;">MIM CSV</th>
        </tr>
      </thead>
      <tbody id="astro-tbody">
        <tr><td colspan="5" style="padding:0.9rem;color:#475569;">Initializing interactive table... (Static summary of all 25 tables is provided immediately below for non-JavaScript viewing.)</td></tr>
      </tbody>
    </table>
  </div>
  <div id="astro-pager" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;margin-top:0.6rem;font-size:0.83rem;color:#334155;"></div>
</div>

<style>
.astro-pill{padding:0.34rem 0.7rem;border:1px solid #94a3b8;border-radius:999px;background:#ffffff;color:#1e293b;font-size:0.81rem;font-weight:600;cursor:pointer;transition:all .15s ease;}
.astro-pill:hover{border-color:#0f766e;color:#0f766e;}
.astro-pill-active{background:#0f766e;border-color:#0f766e;color:#ffffff !important;}
#astro-tbody tr:nth-child(even){background:#f8fafc;}
#astro-tbody td{padding:0.5rem 0.6rem;border-top:1px solid #e2e8f0;vertical-align:top;color:#0f172a;}
</style>

<script>
(function(){
  const DATA_URL = "/assets/data/astro2026_constraints.json";
  const GH_RAW = "https://raw.githubusercontent.com/thanhtaiphys/astro-2026-mim-dose-constraints/main/";
  const GH_BLOB = "https://github.com/thanhtaiphys/astro-2026-mim-dose-constraints/blob/main/";
  const PAGE_SIZE = 40;
  let allData = null, activeSite = "ALL", activeScenario = "ALL", query = "", page = 1;

  const tbody = document.getElementById("astro-tbody");
  const statusEl = document.getElementById("astro-status");
  const pagerEl = document.getElementById("astro-pager");
  const scenSel = document.getElementById("astro-scenario");
  const searchIn = document.getElementById("astro-search");
  const dlBtn = document.getElementById("astro-download-csv");

  function esc(s){return String(s||"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));}

  function populateScenarios(){
    const list = allData.scenarios.filter(sc => activeSite === "ALL" || sc.site === activeSite);
    scenSel.innerHTML = `<option value="ALL">All ${list.length} Scenarios (${activeSite === "ALL" ? "T01a – T25b" : activeSite})</option>` +
      list.map(sc => `<option value="${esc(sc.file)}">${esc(sc.id)} — ${esc(sc.label)} (${sc.count})</option>`).join("");
    activeScenario = "ALL";
    updateDownloadBtn();
  }

  function updateDownloadBtn(){
    if(activeScenario !== "ALL"){
      dlBtn.href = GH_RAW + encodeURIComponent(activeScenario);
      dlBtn.textContent = "Download Selected MIM CSV ↗";
    } else {
      dlBtn.href = "https://github.com/thanhtaiphys/astro-2026-mim-dose-constraints";
      dlBtn.textContent = "Browse All 42 CSVs on GitHub ↗";
    }
  }

  function render(){
    if(!allData) return;
    const q = query.trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    const filtered = allData.constraints.filter(r => {
      if(activeSite !== "ALL" && r.s !== activeSite) return false;
      if(activeScenario !== "ALL" && r.f !== activeScenario) return false;
      if(tokens.length){
        const hay = (r.t + " " + r.s + " " + r.c + " " + r.n + " " + r.f).toLowerCase();
        for(const tok of tokens){ if(!hay.includes(tok)) return false; }
      }
      return true;
    });

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if(page > totalPages) page = 1;
    const slice = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    statusEl.textContent = `Showing ${slice.length ? ((page-1)*PAGE_SIZE+1) : 0}–${(page-1)*PAGE_SIZE+slice.length} of ${total} matching constraints (total catalog: ${allData.constraint_count} across ${allData.scenario_count} MIM 7.4.5 CSVs).`;

    if(!slice.length){
      tbody.innerHTML = '<tr><td colspan="5" style="padding:1rem;color:#475569;">No constraints match your current filter. Try clearing the search box or switching to "All Sites".</td></tr>';
    } else {
      tbody.innerHTML = slice.map(r => `<tr>
        <td style="white-space:nowrap;font-weight:700;color:#0f766e;">${esc(r.t)}</td>
        <td style="white-space:nowrap;">${esc(r.s)}</td>
        <td style="white-space:nowrap;"><code>${esc(r.c)}</code></td>
        <td>${esc(r.n)}</td>
        <td style="white-space:nowrap;"><a href="${GH_BLOB + encodeURIComponent(r.f)}" target="_blank" rel="noopener">CSV ↗</a></td>
      </tr>`).join("");
    }

    pagerEl.innerHTML = totalPages > 1
      ? `<span>Page ${page} of ${totalPages}</span><span style="display:flex;gap:0.4rem;">
          <button type="button" id="astro-prev" ${page<=1?"disabled":""} style="padding:0.28rem 0.65rem;border:1px solid #94a3b8;border-radius:6px;background:#fff;cursor:pointer;">← Prev</button>
          <button type="button" id="astro-next" ${page>=totalPages?"disabled":""} style="padding:0.28rem 0.65rem;border:1px solid #94a3b8;border-radius:6px;background:#fff;cursor:pointer;">Next →</button>
        </span>`
      : "";

    const prev = document.getElementById("astro-prev");
    const next = document.getElementById("astro-next");
    if(prev) prev.onclick = () => { if(page>1){ page--; render(); } };
    if(next) next.onclick = () => { if(page<totalPages){ page++; render(); } };
  }

  document.querySelectorAll(".astro-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".astro-pill").forEach(b => b.classList.remove("astro-pill-active"));
      btn.classList.add("astro-pill-active");
      activeSite = btn.dataset.site;
      page = 1;
      populateScenarios();
      render();
    });
  });

  scenSel.addEventListener("change", () => { activeScenario = scenSel.value; page = 1; updateDownloadBtn(); render(); });
  searchIn.addEventListener("input", () => { query = searchIn.value; page = 1; render(); });

  fetch(DATA_URL).then(r => r.json()).then(d => {
    allData = d;
    populateScenarios();
    render();
  }).catch(() => {
    statusEl.textContent = "Interactive data could not load; use the full static catalog table and GitHub repository below.";
  });
})();
</script>

---

## Complete ASTRO 2026 Appendix E3 Coverage Matrix (`T01`–`T25`)

Every scenario CSV follows the exact **MIM Maestro 7.4.5** constraint schema (`Created in version: 7.4.5`), encodes secondary constraints using MIM warning-margin fields where specified in Appendix E3, and passes automated CI validation (`pytest` + schema validator) on GitHub:

<div style="width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch;">

| Anatomical Site | ASTRO Tables | Clinical Fractionation Regimens Covered | Scenario CSVs | Verified Constraints |
| :--- | :--- | :--- | :---: | :---: |
| **Breast & Chest Wall** | `T01`–`T05` | Conventional 50–50.4 Gy (regional nodes), Moderate Hypo 40.05–42.56 Gy (15–16 fx, ± nodes), Partial Breast 30 Gy / 5 fx, Ultra-Hypo 26 Gy / 5 fx (Left & Right) | 10 | **120** |
| **Head & Neck** | `T06`–`T07` | Definitive 70 Gy Conventional (Oropharynx & Larynx, Bilateral & Unilateral Neck), Early Glottic 63–65.25 Gy (28–29 fx) | 5 | **78** |
| **Liver (SBRT & Hypo)** | `T08`–`T10` | 36–60 Gy / 3 fx, 40–60 Gy / 5 fx, and 45–67.5 Gy / 15 fx stratified by Non-cirrhotic, Child-Pugh A, and Child-Pugh B | 8 | **135** |
| **Lung (Conv & SBRT)** | `T11`–`T18` | Conventional 60–70 Gy (Two Lungs & One Lung), SBRT 27–34 Gy / 1 fx, 54 Gy / 3 fx, 48–50 Gy / 4 fx, 50–60 Gy / 5 fx, 60 Gy / 8 fx, 70 Gy / 10 fx, 60 Gy / 15 fx | 9 | **173** |
| **Prostate & Prostate Bed** | `T19`–`T23` | Conventional 74–81 Gy, Moderately Hypo 60 Gy / 20 fx & 70 Gy / 28 fx, Post-Op Prostate Bed 64–72 Gy, SBRT 36.25–40 Gy / 5 fx (Robotic Ablative & Linac-Based) | 6 | **86** |
| **Rectal Cancer** | `T24`–`T25` | Conventional 50–56 Gy & Short-Course 25 Gy / 5 fx (both Bowel Bag and Bowel Loops contouring conventions) | 4 | **42** |
| **Total Verified Catalog** | **`T01`–`T25`** | **All 6 disease sites & clinically split laterality/cirrhosis/bowel variants** | **42** | **634** |

</div>

---

## Automated Validation & Companion Open-Source Tools

- **GitHub Repository (MIT License + CI Validator):** [`thanhtaiphys/astro-2026-mim-dose-constraints`](https://github.com/thanhtaiphys/astro-2026-mim-dose-constraints) — includes `scripts/validate_templates.py` verifying MIM 7.4.5 header integrity, column alignment, unit normalization (`DOSE_UNIT_GY`, `VOLUME_UNIT_ML`, `VOLUME_UNIT_PERCENT_CONTOUR_VOL`), and non-negative thresholds across all 42 files.
- **Permanent Archival Citation:** Zenodo DOI [`10.5281/zenodo.25363515`](https://doi.org/10.5281/zenodo.25363515).
- **Companion Radiobiology & BED/EQD2 Tools:** Pair physical OAR dose limits with biological fractionation conversion using our live [Interactive BED & EQD2 Calculator](/bed-eqd2/), [TCP / NTCP Radiobiology Lab](/radiobiology-tcp/), or Python package `pip install radiobio-plan-eval` ([PyPI](https://pypi.org/project/radiobio-plan-eval/)).
- **Related Clinical Research Pillars:** [AI & Quantitative Physics for Adaptive Radiotherapy](/research/ai-adaptive-radiotherapy-physics/) · [Monte Carlo Simulation in Medical Physics (`EGSnrc`, `PHITS`, `TOPAS`)](/research/monte-carlo-simulation-medical-physics-egsnrc-phits-topas/) · [Vietnam Multi-Center Rectal Radiotherapy & Global Workforce Modeling](/research/vietnam-rectal-radiotherapy-global-workforce/).

---

## Frequently Asked Questions (ASTRO 2026 & MIM 7.4.5)

<details open>
<summary><strong>1. What is the primary scientific source behind these 634 dose constraints?</strong></summary>
<p>All 42 templates are derived directly from Appendix E3 of Puckett LL, et al., <em>Dose-Volume Histogram Compendium of Dose Constraints for Treatment Planning: An ASTRO Consensus Paper</em>, <em>Practical Radiation Oncology</em> 2026;16:294–317 (<a href="https://doi.org/10.1016/j.prro.2025.11.003" target="_blank" rel="noopener">DOI: 10.1016/j.prro.2025.11.003</a>), published under a Creative Commons Attribution 4.0 International License (CC BY 4.0). The MIM CSV wrappers, Python validator, and web explorer are released separately under the MIT License.</p>
</details>

<details>
<summary><strong>2. Why are the 25 ASTRO tables split into 42 separate CSV files?</strong></summary>
<p>Several ASTRO 2026 tables specify clinically distinct OAR limits depending on laterality (Left vs. Right breast), hepatic function (Non-cirrhotic vs. Child-Pugh A vs. Child-Pugh B liver), bowel contouring method (Bowel Bag vs. Bowel Loops in rectal plans), neck nodal laterality (Bilateral vs. Unilateral head-and-neck), or SBRT platform (Robotic vs. Linac-based prostate). Splitting them into 42 scenario-specific files prevents accidental constraint misapplication during clinical scorecard import in MIM Maestro 7.4.5.</p>
</details>

<details>
<summary><strong>3. How are secondary ("acceptable variation") ASTRO constraints represented in MIM 7.4.5?</strong></summary>
<p>When ASTRO 2026 Appendix E3 reports both a primary goal and a secondary acceptable limit (e.g., Heart Mean ≤ 4 Gy with Secondary ≤ 5 Gy), the primary threshold is encoded in the MIM <code>Dose</code> column and the secondary margin is encoded in MIM's <code>Positive Threshold</code> warning-margin column and documented explicitly inside the <code>Constraint Name</code> string.</p>
</details>

<details>
<summary><strong>4. Do the contour names follow AAPM TG-263 standardized nomenclature?</strong></summary>
<p>Yes—canonical TG-263 structure labels (such as <code>SpinalCord</code>, <code>Heart</code>, <code>Lung_L</code>, <code>Lung_R</code>, <code>BrachialPlexus</code>, <code>Bowel_Bag</code>) are used across the templates, and the GitHub repository includes an <code>ASTRO_MAP_*</code> structure-mapping reference to assist departments whose TPS templates use legacy structure aliases.</p>
</details>

<details>
<summary><strong>5. Can I use these constraints directly for clinical patient sign-off without local verification?</strong></summary>
<p>No. As with all open-source medical physics commissioning templates, each clinic must independently validate every imported scorecard against the primary ASTRO 2026 consensus manuscript and institutional physician-approved protocols before clinical use.</p>
</details>

<details>
<summary><strong>6. How should I cite this dataset and template catalog?</strong></summary>
<p>Cite both the original ASTRO consensus paper (Puckett et al., <em>Pract Radiat Oncol</em> 2026, <code>10.1016/j.prro.2025.11.003</code>) and the archived MIM 7.4.5 software/template catalog by Thanh-Tai Duong, Ph.D. via Zenodo DOI <a href="https://doi.org/10.5281/zenodo.25363515" target="_blank" rel="noopener"><code>10.5281/zenodo.25363515</code></a>.</p>
</details>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Dataset",
      "@id": "https://thanhtaiduong.com/research/astro-2026-dose-constraints-mim/#dataset",
      "name": "ASTRO 2026 Appendix E3 DVH Dose Constraints Catalog for MIM Maestro 7.4.5 (42 Scenarios, 634 Constraints)",
      "description": "42 scenario-specific MIM Maestro 7.4.5 CSV dose-constraint templates totaling 634 organ-at-risk (OAR) constraints covering all 25 ASTRO 2026 Appendix E3 consensus tables (T01-T25) across Breast, Head & Neck, Liver, Lung, Prostate, and Rectal radiotherapy, with automated Python schema validation.",
      "url": "https://thanhtaiduong.com/research/astro-2026-dose-constraints-mim/",
      "sameAs": [
        "https://doi.org/10.5281/zenodo.25363515",
        "https://github.com/thanhtaiphys/astro-2026-mim-dose-constraints"
      ],
      "identifier": [
        "https://doi.org/10.5281/zenodo.25363515"
      ],
      "version": "1.1.0",
      "license": "https://opensource.org/licenses/MIT",
      "isAccessibleForFree": true,
      "keywords": [
        "ASTRO 2026 dose constraints",
        "ASTRO 2026 Appendix E3",
        "MIM Maestro 7.4.5 CSV templates",
        "radiation oncology OAR dose limits",
        "SBRT dose constraints",
        "AAPM TG-263",
        "DVH compendium"
      ],
      "creator": {
        "@type": "Person",
        "@id": "https://thanhtaiduong.com/#person",
        "name": "Thanh-Tai Duong",
        "sameAs": [
          "https://orcid.org/0000-0001-7276-8105",
          "https://www.wikidata.org/wiki/Q88214705"
        ]
      },
      "citation": "Puckett LL, et al. Dose-Volume Histogram Compendium of Dose Constraints for Treatment Planning: An ASTRO Consensus Paper. Practical Radiation Oncology. 2026;16:294-317. https://doi.org/10.1016/j.prro.2025.11.003",
      "distribution": [
        {
          "@type": "DataDownload",
          "encodingFormat": "application/json",
          "contentUrl": "https://thanhtaiduong.com/assets/data/astro2026_constraints.json"
        },
        {
          "@type": "DataDownload",
          "encodingFormat": "text/csv",
          "contentUrl": "https://github.com/thanhtaiphys/astro-2026-mim-dose-constraints"
        }
      ]
    },
    {
      "@type": "TechArticle",
      "@id": "https://thanhtaiduong.com/research/astro-2026-dose-constraints-mim/#article",
      "headline": "ASTRO 2026 Dose Constraints & MIM 7.4.5 CSV Templates: Interactive Searchable Appendix E3 Reference (634 Constraints)",
      "author": {
        "@type": "Person",
        "@id": "https://thanhtaiduong.com/#person",
        "name": "Thanh-Tai Duong"
      },
      "datePublished": "2026-12-18",
      "dateModified": "2026-12-18",
      "url": "https://thanhtaiduong.com/research/astro-2026-dose-constraints-mim/",
      "inLanguage": "en-US",
      "about": [
        "Radiation Oncology",
        "Medical Physics",
        "ASTRO 2026 DVH Compendium",
        "Treatment Planning Dose Constraints"
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the primary scientific source behind these 634 ASTRO 2026 dose constraints?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "All 42 scenario CSV templates are derived directly from Appendix E3 of Puckett LL, et al., Dose-Volume Histogram Compendium of Dose Constraints for Treatment Planning: An ASTRO Consensus Paper, Practical Radiation Oncology 2026;16:294-317 (DOI: 10.1016/j.prro.2025.11.003, CC BY 4.0)."
          }
        },
        {
          "@type": "Question",
          "name": "Why are the 25 ASTRO 2026 tables split into 42 MIM Maestro 7.4.5 CSV templates?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Several ASTRO 2026 tables differentiate OAR limits by laterality (Left vs. Right breast), hepatic function (Non-cirrhotic vs. Child-Pugh A/B liver), bowel contouring (Bowel Bag vs. Bowel Loops), neck nodal laterality, or SBRT delivery platform. Splitting into 42 scenario-specific files prevents accidental constraint misapplication in MIM 7.4.5."
          }
        },
        {
          "@type": "Question",
          "name": "How are secondary acceptable-variation ASTRO constraints represented in MIM 7.4.5 CSVs?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Primary goals are encoded in the MIM Dose column, while secondary acceptable limits are encoded via the Positive Threshold warning-margin column and documented in each Constraint Name string."
          }
        }
      ]
    }
  ]
}
</script>
