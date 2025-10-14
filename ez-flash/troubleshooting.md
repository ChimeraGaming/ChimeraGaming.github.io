---
title: Troubleshooting
layout: single
permalink: /ez-flash/troubleshooting/
toc: true
toc_sticky: true
classes: wide
sidebar:
  nav: ezflash
---

# Troubleshooting

## Black Screen
- Reformat SD (FAT32, 64K).
- Clean copy of `ezkernel.bin`.

## Save Not Writing
- Confirm `.sav` in `/SAVER`.
- SD card not write-protected.
- ROM and save names match exactly.

## Firmware Loop
- Delete `ezkernel.bin`, copy a fresh one.
- Try a prior kernel version.
