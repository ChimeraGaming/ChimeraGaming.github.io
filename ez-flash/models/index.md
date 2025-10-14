---
title: Models
---

<div class="models-tabs" data-mm-theme="dark">
  <!-- Tablist -->
  <div class="models-tabs__list" role="tablist" aria-label="EZ-Flash Models">
    <button role="tab" aria-selected="true" aria-controls="panel-omega-de" id="tab-omega-de">Omega DE</button>
    <button role="tab" aria-selected="false" aria-controls="panel-omega" id="tab-omega">Omega</button>
    <button role="tab" aria-selected="false" aria-controls="panel-junior" id="tab-junior">Junior (GBC)</button>
    <button role="tab" aria-selected="false" aria-controls="panel-iv" id="tab-iv">EZ-Flash IV</button>
    <button role="tab" aria-selected="false" aria-controls="panel-reform" id="tab-reform">Reform</button>
    <button role="tab" aria-selected="false" aria-controls="panel-parallel" id="tab-parallel">Parallel (DS)</button>
  </div>

  <!-- Panels -->
  <section id="panel-omega-de" class="models-tabs__panel" role="tabpanel" tabindex="0" aria-labelledby="tab-omega-de">
    ## EZ-Flash Omega Definitive Edition

    Premium GBA cart with **FRAM** saves (no save battery risk), **RTC**, fast menu, and in-menu tools.

    **Best for:** daily use, large libraries, QoL features.

    | Spec | Notes |
    |---|---|
    | Save type | **FRAM** (no battery for saves) |
    | RTC | Yes |
    | MicroSD | FAT32 recommended (32K–64K clusters) |
    | Typical issues | Menu slow with giant folders; verify FAT32 |

    **Start here:** [Setup](/ez-flash/getting-started/) → [Firmware](/ez-flash/firmware/)  
    **Trouble?** See [Troubleshooting](/ez-flash/troubleshooting/).
  </section>

  <section id="panel-omega" class="models-tabs__panel" role="tabpanel" tabindex="0" aria-labelledby="tab-omega" hidden>
    ## EZ-Flash Omega

    Solid GBA cart. Uses **SRAM + battery** for saves.

    **Best for:** budget builds, reliable baseline.

    | Spec | Notes |
    |---|---|
    | Save type | SRAM + **CR1220/CR2025** battery |
    | RTC | Model-dependent / limited |
    | MicroSD | FAT32 (avoid exFAT on GBA) |
    | Typical issues | Weak save battery → lost saves; long file paths |

    **See also:** [Firmware](/ez-flash/firmware/) · [Troubleshooting](/ez-flash/troubleshooting/)
  </section>

  <section id="panel-junior" class="models-tabs__panel" role="tabpanel" tabindex="0" aria-labelledby="tab-junior" hidden>
    ## EZ-Flash Junior (Game Boy / GBC)

    Focused on **Game Boy / GBC** titles.

    | Spec | Notes |
    |---|---|
    | Platform | GB / GBC (not GBA) |
    | Save type | Battery-backed |
    | RTC | No (game-specific workarounds apply) |
    | Typical issues | Battery aging; verify ROM dumps |

    **Tips:** keep folder depth short and filenames clean.
  </section>

  <section id="panel-iv" class="models-tabs__panel" role="tabpanel" tabindex="0" aria-labelledby="tab-iv" hidden>
    ## EZ-Flash IV (legacy)

    Older but still used. Requires **FAT32** and careful file organization.

    | Spec | Notes |
    |---|---|
    | Save type | Battery-backed |
    | RTC | No |
    | Notes | Legacy hardware—expect quirks with large microSDs |
  </section>

  <section id="panel-reform" class="models-tabs__panel" role="tabpanel" tabindex="0" aria-labelledby="tab-reform" hidden>
    ## EZ-Flash Reform (legacy)

    Similar constraints to IV with different shell/PCB.

    | Spec | Notes |
    |---|---|
    | Save type | Battery-backed |
    | RTC | No |
    | Notes | Consider Omega / Omega DE for modern QoL |
  </section>

  <section id="panel-parallel" class="models-tabs__panel" role="tabpanel" tabindex="0" aria-labelledby="tab-parallel" hidden>
    ## EZ-Flash Parallel (Nintendo DS Slot-1)

    DS flashcart (not GBA). Useful for **DS homebrew/mods**.

    | Spec | Notes |
    |---|---|
    | Platform | Nintendo DS / DS Lite |
    | Save type | N/A (varies by loader) |
    | Notes | Different ecosystem than GBA carts |

    **If you meant GBA:** use **Omega / Omega DE** tabs above.
  </section>
</div>

<script>
(function() {
  const root = document.querySelector('.models-tabs');
  if (!root) return;

  const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
  const panels = Array.from(root.querySelectorAll('[role="tabpanel"]'));

  function activate(id, updateHash = true) {
    tabs.forEach(t => {
      const sel = (t.id === 'tab-' + id);
      t.setAttribute('aria-selected', sel);
      t.tabIndex = sel ? 0 : -1;
    });
    panels.forEach(p => {
      const show = (p.id === 'panel-' + id);
      p.hidden = !show;
    });
    if (updateHash) {
      history.replaceState(null, '', '#' + id);
    }
  }

  // Click
  tabs.forEach(t => {
    t.addEventListener('click', () => activate(t.id.replace('tab-','')));
    t.addEventListener('keydown', (e) => {
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); tabs[(i+1)%tabs.length].focus(); }
      if (e.key === 'ArrowLeft')  { e.preventDefault(); tabs[(i-1+tabs.length)%tabs.length].focus(); }
      if (e.key === 'Home') { e.preventDefault(); tabs[0].focus(); }
      if (e.key === 'End')  { e.preventDefault(); tabs[tabs.length-1].focus(); }
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tabs[i].click(); }
    });
  });

  // Deep link via hash (#omega-de, etc.)
  const hash = (location.hash || '').replace('#','');
  if (hash && root.querySelector('#panel-' + hash)) {
    activate(hash, false);
  }
})();
</script>
