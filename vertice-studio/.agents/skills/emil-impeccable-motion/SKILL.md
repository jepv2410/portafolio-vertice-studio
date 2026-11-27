---
name: emil-impeccable-motion
description: Física real en animaciones, curvas de aceleración personalizadas, tipografía precisa, ritmo de espaciado y cero animaciones torpes (Emil Kowalski + Impeccable Design Rules). Activar en cualquier interfaz web, landing, app o componente interactivo.
---

# Emil Impeccable Motion & Typography

## 1. Física de Animación Creíble
- **Curvas naturales:** Usa `cubic-bezier(0.16, 1, 0.3, 1)` (ease-out exponencial) para entradas/drawers/modales y `cubic-bezier(0.22, 1, 0.36, 1)` para micro-interacciones. **Nunca uses `linear`** en UI (solo en marquees continuos o spinners).
- **Duraciones cortas:** `150ms–250ms` para hover/active/toggles; `280ms–420ms` máximo para modales, drawers o transiciones de vista.
- **Solo propiedades compuestas:** Anima únicamente `transform`, `opacity` y `clip-path`. Prohibido animar `width`, `height`, `top`, `left` o `margin`.
- **Accesibilidad:** Respeta siempre `@media (prefers-reduced-motion: reduce)` reduciendo duraciones a `0.01ms`.

## 2. Tipografía Impecable
- **Balance y flujo:** `text-wrap: balance` en títulos (`h1`–`h3`) y `text-wrap: pretty` en párrafos.
- **Números tabulares:** `font-variant-numeric: tabular-nums` obligatorio en precios, contadores, stock, timers y totales.
- **Tracking:** `letter-spacing: -0.02em` a `-0.03em` en titulares display grandes; `0.06em–0.12em` en micro-etiquetas uppercase.

## 3. Ritmo y Geometría
- **Escala de espaciado:** Múltiplos estrictos de `4px` / `8px` (`0.25rem`, `0.5rem`, `1rem`, `1.5rem`, `2rem`).
- **Radios concéntricos:** `outerRadius = innerRadius + padding` (ej. tarjeta con `padding: 12px` y botón interno `border-radius: 8px` → tarjeta `border-radius: 20px`).
- **Alineación óptica:** Centra iconos con `display: inline-flex; align-items: center; justify-content: center;` y ajusta `line-height: 1` en badges/botones compactos.
