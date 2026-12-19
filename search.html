---
layout: retro
title: Search
permalink: /search/
---
<h1>Search</h1><input id="site-query" type="search" placeholder="Search guides and pages" aria-label="Search guides and pages"><ul id="site-results" class="search-results"></ul>
<script type="application/json" id="search-data">[{% assign pages = site.pages | where_exp: 'p', 'p.title != nil' %}{% for p in pages %}{"title":{{ p.title | jsonify }},"url":{{ p.url | jsonify }},"text":{{ p.content | strip_html | strip_newlines | jsonify }}}{% unless forloop.last %},{% endunless %}{% endfor %}]</script>
<script>document.addEventListener('DOMContentLoaded',()=>{const q=document.querySelector('#site-query'),out=document.querySelector('#site-results'),data=JSON.parse(document.querySelector('#search-data').textContent);function run(){out.replaceChildren();const v=q.value.toLowerCase().trim();if(!v)return;for(const p of data.filter(p=>(p.title+' '+p.text).toLowerCase().includes(v))){const li=document.createElement('li'),a=document.createElement('a');a.href=p.url;a.textContent=p.title;li.append(a);out.append(li)}}q.addEventListener('input',run)});</script>
