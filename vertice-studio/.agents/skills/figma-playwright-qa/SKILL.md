---
name: figma-playwright-qa
description: Flujo de diseño con Figma MCP y verificación visual real con Playwright en Desktop (1440x900) y Mobile (390x844). Activar al maquetar desde Figma o al terminar cualquier UI antes de entregar.
---

# Figma MCP + Playwright Visual QA

## 1. Fase Figma (cuando exista URL o archivo Figma)
- Usa el servidor MCP de Figma (`get_design_context`, `get_variable_defs`, `get_screenshot`) para extraer tokens exactos (colores, tipografías, radios, espaciados), jerarquía de componentes y copy antes de escribir código.

## 2. Fase Playwright (obligatoria al terminar cualquier UI)
1. Levanta el servidor local (`npm run dev` o `npm run preview`).
2. Abre la app con Playwright en **Desktop (`1440x900`)** y **Mobile (`390x844`)**.
3. Toma capturas en una carpeta temporal de QA (ej. `.qa-screenshots/`) y verifica:
   - Cero errores de consola o red (`console.error`, `pageerror`, HTTP 4xx/5xx).
   - Cero overflow horizontal (`document.documentElement.scrollWidth <= window.innerWidth`).
   - Botones/badges sin saltos de línea rotos, modales centrados sin cortes y contraste legible.
4. Corrige cualquier hallazgo, vuelve a capturar para confirmar y limpia la carpeta temporal antes de entregar.
