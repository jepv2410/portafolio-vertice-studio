---
name: interaction-craft-rauno
description: Micro-interacciones táctiles, estados de carga elegantes, atajos de teclado, feedback inmediato y sensación de software de estudio (Rauno Freiberg / Linear / Vercel). Activar en dashboards, apps web interactivas y flujos de usuario.
---

# Interaction Craft (Rauno / Linear / Vercel)

## 1. Sensación Táctil y Feedback Inmediato
- Cada acción del usuario debe tener respuesta visual en `< 100ms`: `:hover` con intención, `:active` con compresión sutil (`scale(0.98)`), y confirmación clara (toast discreto o cambio de estado inline).
- **Estados vacíos y carga:** Diseña *empty states* con personalidad y acción directa; usa *skeletons* en lugar de spinners genéricos cuando carguen datos.

## 2. Teclado, Foco y Estabilidad
- **Foco visible:** Estiliza `:focus-visible` (`outline: 2px solid var(--accent); outline-offset: 3px;`) a juego con la marca.
- **Atajos útiles:** Soporta `Esc` para cerrar modales/drawers y `Enter` en buscadores o formularios.
- **CLS = 0:** Reserva espacio para imágenes (`aspect-ratio`), barras de scroll (`scrollbar-gutter: stable`) y mensajes de error para evitar saltos de layout.
