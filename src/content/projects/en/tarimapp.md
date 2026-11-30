---
title: TarimApp
summary: Mobile app that works out the parts needed to build a modular stage.
stack: [React Native, Expo, TypeScript]
repo: https://github.com/agusmont616/tarimApp
gallery:
  - src: ../../../assets/projects/tarimapp/1-inicial.png
    alt: TarimApp start screen, with an empty grid and the fields for entering the stage size.
    caption: Empty grid
  - src: ../../../assets/projects/tarimapp/2-dibujo.png
    alt: A 6 by 3 cell stage drawn on the grid.
    caption: Floor plan drawn (6 × 3)
  - src: ../../../assets/projects/tarimapp/3-calculado.png
    alt: Calculation result, with the stage covered by nine 2x1 panels.
    caption: Layout with 2x1 panels
  - src: ../../../assets/projects/tarimapp/4-piezas.png
    alt: 'Parts list: 9 2x1 panels, 16 legs, 12 two-meter sides and 12 one-meter sides.'
    caption: Parts needed
featured: true
order: 1
lang: en
---

You draw the stage floor plan on a grid and the app returns the panels, legs and railings needed. The layout algorithm prioritizes 2x1 panels, fills the gaps with 1x1 panels, and derives legs and railings without duplicates.

The calculation logic is decoupled from the UI, and Android builds are produced with EAS. **LUMA, the company I work for, uses it every time a stage is built.**
