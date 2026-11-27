---
name: modern-css-architecture
description: Tokens semánticos, CSS moderno (container queries, subgrid, color-mix(), <dialog> nativo, clamp() fluido) y accesibilidad real sin romper el diseño. Activar en todo proyecto frontend.
---

# Modern CSS Architecture & Accessibility

## 1. Tokens y Layout Fluido
- Define tokens semánticos en `:root` (`--bg`, `--surface`, `--border`, `--text`, `--muted`, `--accent`, `--radius-*`).
- Usa `clamp()` para tipografía y espaciado fluido; `@container` queries para componentes reutilizables y `subgrid` para alinear tarjetas hermanas.
- Usa `100dvh` en lugar de `100vh` en móvil. **Nunca uses `100vw`** (causa scroll horizontal por el ancho del scrollbar); usa `100%` o `100dvw`.

## 2. `<dialog>` Nativo y Accesibilidad
- Modales siempre con `<dialog>` nativo + `.showModal()`. **No** agregues `role="dialog"`, `aria-modal`, ni `overflow: hidden` en `body`.
- Aplica `dialog[open] { display: block; }`, `dialog:modal { overscroll-behavior: contain; }` y `dialog::backdrop { overflow: hidden; overscroll-behavior: contain; }`.
- HTML semántico estricto (`<header>`, `<nav>`, `<main>`, `<footer>`), un único `<h1>` por página, `<label htmlFor>` explícito en cada input y contraste mínimo WCAG AA.
