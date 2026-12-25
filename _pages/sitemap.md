---
layout: archive
title: "Sitemap"
permalink: /sitemap/
description: "Complete HTML sitemap directory of academic pages, research guides, peer-reviewed publications, talks, teaching resources, and interactive medical physics tools on thanhtaiduong.com."
author_profile: true
---

{% include base_path %}

A directory of all pages and scholarly collections on this site. An [XML sitemap]({{ base_path }}/sitemap.xml) is also available for search engines.

<h2>Interactive Labs &amp; Clinical Physics Calculators</h2>
<ul>
  <li><a href="{{ base_path }}/3d-vmat/">3D VMAT Halcyon Studio (Interactive WebGL LINAC &amp; Isodose)</a></li>
  <li><a href="{{ base_path }}/3d-brachy/">3D HDR Brachytherapy Studio (Beyond TG-43 &amp; egs_brachy)</a></li>
  <li><a href="{{ base_path }}/3d-rpt/">3D 177Lu-PSMA Radiotheranostics &amp; MIRD Studio</a></li>
  <li><a href="{{ base_path }}/bed-eqd2/">BED &amp; EQD2 Calculator (EBRT + HDR Brachytherapy, GEC-ESTRO)</a></li>
  <li><a href="{{ base_path }}/linac-anatomy/">Exploded-View Medical LINAC Anatomy</a></li>
  <li><a href="{{ base_path }}/ion-chamber/">Farmer Ionization Chamber &amp; AAPM TG-51 Cutaway</a></li>
  <li><a href="{{ base_path }}/vmat-4d/">Dynamic MLC &amp; VMAT 4D Respiratory Motion Lab</a></li>
  <li><a href="{{ base_path }}/rpt-multiscale/">Multiscale 177Lu vs. 225Ac RPT Dosimetry Lab</a></li>
  <li><a href="{{ base_path }}/mc-3d/">3D Monte Carlo Particle Transport Simulator</a></li>
  <li><a href="{{ base_path }}/phantom-viewer/">Tri-Planar Synthetic Phantom CT &amp; Isodose Viewer</a></li>
  <li><a href="{{ base_path }}/proton-shielding/">Multilayer Proton/LEO Shielding &amp; Cyclotron 18F Lab</a></li>
  <li><a href="{{ base_path }}/quantum-ai/">4-Qubit Quantum CNN &amp; Data-Leakage Audit Lab</a></li>
  <li><a href="{{ base_path }}/radiobiology-tcp/">Clinical Radiobiology: Poisson-LQ TCP &amp; EBRT+TRT Lab</a></li>
  <li><a href="{{ base_path }}/pb11-fusion/">Aneutronic p-11B Fusion Lawson Criterion Explorer</a></li>
  <li><a href="{{ base_path }}/research-atlas/">Interactive 69-Paper Research Atlas (2016–2026)</a></li>
  <li><a href="{{ base_path }}/tu-van/">Cố vấn Chuyên môn Độc lập &amp; Đào tạo Vật lý Y khoa (Tiếng Việt)</a></li>
</ul>

<h2>Pages</h2>
{% for post in site.pages %}
  {% if post.title and post.title != "" and post.url != "/404.html" and post.url != "/sitemap/" %}
    {% include archive-single.html %}
  {% endif %}
{% endfor %}

{% capture written_label %}'None'{% endcapture %}

{% for collection in site.collections %}
{% unless collection.output == false or collection.label == "posts" %}
  {% capture label %}{{ collection.label }}{% endcapture %}
  {% if label != written_label %}
  <h2>{{ label | capitalize }}</h2>
  {% capture written_label %}{{ label }}{% endcapture %}
  {% endif %}
{% endunless %}
{% for post in collection.docs %}
  {% unless collection.output == false or collection.label == "posts" %}
  {% include archive-single.html %}
  {% endunless %}
{% endfor %}
{% endfor %}
