---
title: TarimApp
summary: App móvil que calcula las piezas necesarias para armar un escenario modular.
stack: [React Native, Expo, TypeScript]
repo: https://github.com/agusmont616/tarimApp
gallery:
  - src: ../../../assets/projects/tarimapp/1-inicial.png
    alt: Pantalla inicial de TarimApp, con la cuadrícula vacía y los campos para ingresar las medidas del escenario.
    caption: Cuadrícula vacía
  - src: ../../../assets/projects/tarimapp/2-dibujo.png
    alt: Un escenario de 6 por 3 celdas dibujado en la cuadrícula.
    caption: Planta dibujada (6 × 3)
  - src: ../../../assets/projects/tarimapp/3-calculado.png
    alt: Resultado del cálculo, con el escenario cubierto por nueve chapones de 2x1.
    caption: Distribución en chapones 2x1
  - src: ../../../assets/projects/tarimapp/4-piezas.png
    alt: 'Lista de piezas: 9 chapones 2x1, 16 patas, 12 lados de 2 m y 12 lados de 1 m.'
    caption: Piezas necesarias
featured: true
order: 1
lang: es
---

Se dibuja la planta del escenario en una cuadrícula y la app devuelve los paneles, patas y barandas necesarios. El algoritmo de distribución prioriza paneles de 2x1, completa con 1x1 y deriva las patas y barandas sin duplicados.

La lógica de cálculo está desacoplada de la interfaz y los builds de Android se generan con EAS. **Se usa en LUMA, la empresa donde trabajo, cada vez que se arma un escenario.**
