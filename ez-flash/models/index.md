---
title: EZ-Flash Models
layout: single
classes: guide
toc: false
permalink: /ez-flash/models/
---

<div class="tabbar" data-mm-theme="dark">
  <!-- Tab bar -->
  <div class="tabbar__list" role="tablist" aria-label="EZ-Flash Models">
    <button role="tab" aria-selected="true"  aria-controls="panel-omega-de" id="tab-omega-de">Omega DE</button>
    <button role="tab" aria-selected="false" aria-controls="panel-omega"    id="tab-omega">Omega</button>
    <button role="tab" aria-selected="false" aria-controls="panel-junior"   id="tab-junior">Junior (GBC)</button>
    <button role="tab" aria-selected="false" aria-controls="panel-air"      id="tab-air">EZ-Flash Air</button>
    <button role="tab" aria-selected="false" aria-controls="panel-iv"       id="tab-iv">EZ-Flash IV</button>
    <button role="tab" aria-selected="false" aria-controls="panel-parallel" id="tab-parallel">Parallel (DS)</button>
  </div>

  <!-- Panels -->
  <section id="panel-omega-de" class="tabbar__panel" role="tabpanel" tabindex="0" aria-labelledby="tab-omega-de">
  ## EZ-Flash Omega Definitive Edition

  Premium GBA cart with **FRAM** saves (no save-battery risk), **RTC**, and fast menu.

  | Spec | Notes |
  |---|---|
  | Save | **FRAM** (battery only for RTC) |
  | RTC | Yes |
  | microSD | FAT32, 32K–64K clusters |
  | Known quirks | Very large folders slow the menu |

  **Start here:** [Getting Started](/ez-flash/getting-started/) → [Firmware](/ez-flash/firmware/)
  </section>

  <section id="panel-omega" class="tabbar__panel" role="tabpanel" tabindex="0" aria-labelledby="tab-omega" hidden>
  ## EZ-Flash Omega

  Solid GBA cart using **SRAM + battery** for saves.

  | Spec | Notes |
  |---|---|
  | Save | SRAM + coin cell |
  | RTC | Limited |
  | microSD | FAT32 (avoid exFAT) |
  | Known quirks | Weak battery → lost saves |

  **See:** [Firmware](/ez-flash/firmware/) · [Troubleshooting](/ez-flash/troubleshooting/)
  </section>

  <section id="panel-junior" class="tabbar__panel" role="tabpanel" tabindex="0" aria-labelledby="tab-junior" hidden>
  ## EZ-Flash Junior (GB/GBC)

  Dedicated **GB/GBC** flashcart.

  | Spec | Notes |
  |---|---|
  | Platform | GB / GBC |
  | Save | Battery-backed |
  | RTC | No |
  | Tip | Keep folder depth short |

  </section>

  <section id="panel-air" class="tabbar__panel" role="tabpanel" tabindex="0" aria-labelledby="tab-air" hidden>
  ## EZ-Flash Air (DS/DSL)

  Wi-Fi enabled Slot-1 cart for **DS/DS Lite**.

  | Spec | Notes |
  |---|---|
  | Platform | Nintendo DS / DS Lite |
  | Save | Loader-dependent |
  | RTC | No |
  | Note | Different ecosystem than GBA carts |
  </section>

  <section id="panel-iv" class="tabbar__panel" role="tabpanel" tabindex="0" aria-labelledby="tab-iv" hidden>
  ## EZ-Flash IV (legacy)

  Classic predecessor to Omega.

  | Spec | Notes |
  |---|---|
  | Save | Battery-backed |
  | RTC | No |
  | SD | ≤ 2 GB SD (non-HC) typical |
  </section>

  <section id="panel-parallel" class="tabbar__panel" role="tabpanel" tabindex="0" aria-labelledby="tab-parallel" hidden>
  ## EZ-Flash Parallel (DS)

  Slot-1 DS flashcart (not for GBA).

  | Spec | Notes |
  |---|---|
  | Platform | DS / DS Lite |
  | Save | N/A |
  | Tip | If you meant GBA, see **Omega / Omega DE** tabs. |
  </section>
</div>

<script>
(function(){
  const root = document.querySelector('.tabbar');
  if (!root) return;

  const tabs   = Array.from(root.querySelectorAll('[role="tab"]'));
  const panels = Array.from(root.querySelectorAll('[role="tabpanel"]'));

  function activate(id, updateHash=true){
    tabs.forEach(t=>{
      const on = (t.id === 'tab-' + id);
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach(p=>{
      const show = (p.id === 'panel-' + id);
      p.hidden = !show;
    });
    if (updateHash) history.replaceState(null,'','#'+id);
  }

  // Clicks
  tabs.forEach(t=>{
    t.addEventListener('click', ()=> activate(t.id.replace('tab-','')));
    t.addEventListener('keydown', e=>{
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); tabs[(i+1)%tabs.length].focus(); }
      if (e.key === 'ArrowLeft')  { e.preventDefault(); tabs[(i-1+tabs.length)%tabs.length].focus(); }
      if (e.key === 'Home')       { e.preventDefault(); tabs[0].focus(); }
      if (e.key === 'End')        { e.preventDefault(); tabs[tabs.length-1].focus(); }
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tabs[i].click(); }
    });
  });

  // Deep-link (#omega-de etc.)
  const hash = (location.hash||'').replace('#','');
  if (hash && root.querySelector('#panel-'+hash)) activate(hash,false);
})();
</script>
