---
title: EZ-Flash Models
layout: single
classes: guide
toc: false
permalink: /ez-flash/models/
---

<!-- Pure-CSS tabs. markdown="1" makes Markdown render inside each panel. -->
<div class="tabbar tabbar--css">

  <!-- Radios (hidden via CSS) -->
  <input type="radio" name="modeltab" id="tab-omega-de" checked>
  <input type="radio" name="modeltab" id="tab-omega">
  <input type="radio" name="modeltab" id="tab-junior">
  <input type="radio" name="modeltab" id="tab-air">
  <input type="radio" name="modeltab" id="tab-iv">
  <input type="radio" name="modeltab" id="tab-parallel">

  <!-- Tab labels -->
  <div class="tabbar__list" role="tablist" aria-label="EZ-Flash Models">
    <label for="tab-omega-de" role="tab" aria-controls="panel-omega-de" aria-selected="true">Omega DE</label>
    <label for="tab-omega"    role="tab" aria-controls="panel-omega">Omega</label>
    <label for="tab-junior"   role="tab" aria-controls="panel-junior">Junior (GBC)</label>
    <label for="tab-air"      role="tab" aria-controls="panel-air">EZ-Flash Air</label>
    <label for="tab-iv"       role="tab" aria-controls="panel-iv">EZ-Flash IV</label>
    <label for="tab-parallel" role="tab" aria-controls="panel-parallel">Parallel (DS)</label>
  </div>

  <!-- Panels -->
  <section id="panel-omega-de" class="tabbar__panel" role="tabpanel" aria-labelledby="tab-omega-de" markdown="1">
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

  <section id="panel-omega" class="tabbar__panel" role="tabpanel" aria-labelledby="tab-omega" markdown="1">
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

  <section id="panel-junior" class="tabbar__panel" role="tabpanel" aria-labelledby="tab-junior" markdown="1">
  ## EZ-Flash Junior (GB/GBC)

  Dedicated **GB/GBC** flashcart.

  | Spec | Notes |
  |---|---|
  | Platform | GB / GBC |
  | Save | Battery-backed |
  | RTC | No |
  | Tip | Keep folder depth short |
  </section>

  <section id="panel-air" class="tabbar__panel" role="tabpanel" aria-labelledby="tab-air" markdown="1">
  ## EZ-Flash Air (DS/DSL)

  Wi-Fi enabled Slot-1 cart for **DS/DS Lite**.

  | Spec | Notes |
  |---|---|
  | Platform | Nintendo DS / DS Lite |
  | Save | Loader-dependent |
  | RTC | No |
  | Note | Different ecosystem than GBA carts |
  </section>

  <section id="panel-iv" class="tabbar__panel" role="tabpanel" aria-labelledby="tab-iv" markdown="1">
  ## EZ-Flash IV (legacy)

  Classic predecessor to Omega.

  | Spec | Notes |
  |---|---|
  | Save | Battery-backed |
  | RTC | No |
  | SD | ≤ 2 GB SD (non-HC) typical |
  </section>

  <section id="panel-parallel" class="tabbar__panel" role="tabpanel" aria-labelledby="tab-parallel" markdown="1">
  ## EZ-Flash Parallel (DS)

  Slot-1 DS flashcart (not for GBA).

  | Spec | Notes |
  |---|---|
  | Platform | DS / DS Lite |
  | Save | N/A |
  | Tip | If you meant GBA, see **Omega / Omega DE** tabs. |
  </section>

</div>
