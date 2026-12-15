---
layout: archive
title: "Sitemap"
permalink: /sitemap/
description: "Complete HTML sitemap directory of academic pages, research guides, peer-reviewed publications, talks, teaching resources, and interactive medical physics tools on thanhtaiduong.com."
author_profile: true
---

{% include base_path %}

A directory of all pages and scholarly collections on this site. An [XML sitemap]({{ base_path }}/sitemap.xml) is also available for search engines.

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
