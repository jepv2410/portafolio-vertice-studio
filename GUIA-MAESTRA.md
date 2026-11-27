# GUÍA MAESTRA DEL PORTAFOLIO · OBSIDIAN & MEJORA TU LOCAL

> Documento operativo completo con todas las herramientas, skills, scripts, bases de datos y comandos del entorno en `C:\Users\DELL\portafolio\`.

---

## 1. Estructura del Workspace

```text
C:\Users\DELL\portafolio\
├── portafolio.code-workspace        # Workspace unificado de VS Code (abre los 6 proyectos)
├── iniciar-portafolio.ps1           # Lanzador 1-clic: 6 Frontends Vite + 6 Backends Flask
├── REPORTE-ESTADO-PORTAFOLIO.pdf    # Reporte ejecutivo en PDF
├── GUIA-MAESTRA.md                  # Esta guía operativa
├── obsidian\                        # 00 · Cuartel General (Puerto 5173 | API 5000)
│   ├── GEMINI.md                    # Reglas e índice maestro de las 12 skills
│   ├── .env / .env.example          # Variables locales (incluye placeholder FIGMA_API_KEY)
│   ├── .vscode\                     # settings, tasks, launch (F5 debug) y extensions
│   ├── .agents\skills\              # Las 12 skills del estudio
│   ├── scripts\
│   │   ├── doctor.ps1               # Verificador hermético (16/16 checks)
│   │   └── qa-visual.mjs            # QA visual automático con Playwright
│   ├── backend\                     # Flask + SQLite (obsidian.db) + pytest + ruff
│   └── frontend\                    # React 19 + Vite 6 + Three.js/R3F + sharp + Playwright
└── proyectos\
    ├── 01-brasa-y-miga\             # 5174 | API 5001 | brasa.db
    ├── 02-nomada-urbano\            # 5175 | API 5002 | nomada.db
    ├── 03-bodegon-central\          # 5176 | API 5003 | bodegon.db
    ├── 04-atelier-corte-y-barba\    # 5177 | API 5004 | atelier.db
    └── 05-dulce-horno\              # 5178 | API 5005 | dulce.db
```

---

## 2. Cómo Usar las Herramientas Nuevas

### A. Playwright QA Visual Automatizado (`qa-visual.mjs`)
- **Qué hace:** Abre cualquier URL en Chromium real en **Desktop (`1440x900`)** y **Mobile (`390x844`)**, guarda capturas en `.qa-screenshots/`, detecta errores de consola/red (`console.error`, `pageerror`) y verifica que no haya scroll horizontal (`scrollWidth <= innerWidth`).
- **Cómo ejecutarlo:**
  ```powershell
  node C:\Users\DELL\portafolio\obsidian\scripts\qa-visual.mjs http://localhost:5173
  ```
- **MCP conectado:** `playwright` ya está registrado en `C:\Users\DELL\.gemini\config\mcp_config.json` y `figma_figma` ya está activo en Antigravity.

### B. Lanzador Unificado (`iniciar-portafolio.ps1`)
- **Qué hace:** Levanta simultáneamente los 6 backends Flask (`5000`–`5005`) y los 6 frontends Vite (`5173`–`5178`). Al presionar `Ctrl+C`, cierra todos los procesos limpiamente.
- **Cómo ejecutarlo:**
  ```powershell
  powershell -ExecutionPolicy Bypass -File "C:\Users\DELL\portafolio\iniciar-portafolio.ps1"
  ```

### C. Verificador Hermético (`doctor.ps1`)
- **Qué hace:** Comprueba 16 puntos del entorno (Git, FFmpeg, FFprobe, Blender, Node, npm, Python venv, imports, Ruff, Pytest, ESLint, Prettier, Vite build, sharp + three, 4 extensiones de VS Code y repo Git).
- **Cómo ejecutarlo:**
  ```powershell
  powershell -ExecutionPolicy Bypass -File "C:\Users\DELL\portafolio\obsidian\scripts\doctor.ps1"
  ```

---

## 3. Las 12 Skills Activas (`.agents/skills/`)

| # | Skill | Qué hace y qué reglas aplica | Cuándo se activa |
|---|---|---|---|
| 1 | `caveman-tokens` | Respuestas técnicas directas, cero relleno, edición quirúrgica y flujo Plan → Ejecución → Verificación. | Siempre |
| 2 | `superpowers` | Arquitectura modular: Backend en Python + Flask (APIs JSON) y Frontend en React + Vite con proxy `/api`. | Proyectos full-stack |
| 3 | `frontend-design` | Base de diseño web responsivo, escala 4/8px, contraste y microinteracciones limpias. | Cualquier UI |
| 4 | `threejs-builder` | Escenas 3D optimizadas en Three.js / React Three Fiber (`dpr`, `dispose()`) y scripts `bpy` para Blender. | Proyectos 3D / Blender |
| 5 | `document-media` | Automatización de Word (`python-docx`), PDF (`pypdf`/`fpdf2`), Excel (`openpyxl`) e imagen/vídeo (`Pillow`, `sharp`, `ffmpeg`). | Documentos y multimedia |
| 6 | `emil-impeccable-motion` | Curvas `cubic-bezier` naturales (nunca `linear` en UI), duraciones `150–300ms`, solo `transform`/`opacity`/`clip-path`, `tabular-nums`, `text-wrap: balance`, escala 4/8px y radios concéntricos. | Cualquier web/UI |
| 7 | `taste-visual-direction` | Criterio anti-AI-slop: prohíbe gradientes clichés y tarjetas genéricas; exige dirección de arte (paleta, escala, densidad) y oculta badges técnicos en vista comercial. | Antes de diseñar cualquier pantalla |
| 8 | `modern-css-architecture` | Tokens semánticos en `:root`, `clamp()`, `@container`, `subgrid`, `<dialog>` nativo (`showModal()`, `overscroll-behavior: contain`), `100dvh`, cero `100vw` y WCAG AA. | Todo frontend |
| 9 | `interaction-craft-rauno` | Feedback `<100ms`, `:focus-visible` estilizado, skeletons en vez de spinners genéricos, atajos de teclado y `CLS = 0`. | Apps y dashboards |
| 10 | `ecommerce-conversion-ux` | Jerarquía above-the-fold, selectores de talla/color con stock real, carrito accesible, barra `<progress>` de envío gratis y checkout rápido. | Tiendas, menús y drops |
| 11 | `underground-y2k-brutalism` | Neo-brutalismo (`2–3px solid`, sombras duras `4px 4px 0px`), texturas SVG/halftone/CRT, marquees y paletas *Blood & Ink* / *Acid Y2K* con usabilidad e-commerce intacta. | Streetwear, drops, emo-rock |
| 12 | `figma-playwright-qa` | Extrae tokens desde Figma MCP cuando hay diseño y valida obligatoriamente con Playwright en Desktop (`1440x900`) y Mobile (`390x844`). | Diseño Figma o cierre de UI |

---

## 4. Los 6 Proyectos y sus Bases de Datos SQLite

| # | Proyecto | URL Local | API Flask | Base de Datos | Qué demuestra |
|---|---|---|---|---|---|
| 00 | **Obsidian** | `http://localhost:5173` | `:5000` | `obsidian.db` | Cuartel general Link-Tree, filtros por rubro y captura de leads (`OBS-XXXX`). |
| 01 | **Brasa & Miga** | `http://localhost:5174` | `:5001` | `brasa.db` | Menú QR, modificadores de plato, carrito y ticket WhatsApp (`#BM-XXXX`). |
| 02 | **Nómada Urbano** | `http://localhost:5175` | `:5002` | `nomada.db` | Stock atómico por talla/color (`BEGIN IMMEDIATE`), checkout 3 pasos (`NU-XXXX`) y *Vista Dueño*. |
| 03 | **Bodegón Central** | `http://localhost:5176` | `:5003` | `bodegon.db` | Buscador autocompletado, `- 1 +` en grilla, delivery gratis, cálculo de vuelto y recompra (`BC-XXXXXX`). |
| 04 | **Atelier Corte & Barba** | `http://localhost:5177` | `:5004` | `atelier.db` | Reservas anti-solape (`ACB-XXX`), `.ics`, WhatsApp y *Agenda del día*. |
| 05 | **Dulce Horno** | `http://localhost:5178` | `:5005` | `dulce.db` | Configurador 5 pasos en vivo, abono 50%, seguimiento (`DH-XXXX`) y *Panel de Taller*. |

---

## 5. Próximo Paso al Restablecerse la Cuota
1. Hacer QA visual con `qa-visual.mjs` en las 6 URLs y aplicar el último pase de pulido (ocultar badges técnicos de SQLite en vista comercial y ajustar botones/scroll).
2. Preparar configuración de producción (`VITE_API_URL`, `Dockerfile`, `gunicorn`/`waitress`) y desplegar frontends en **Cloudflare Pages/Vercel** + backends en **Railway/Render** (o PostgreSQL en **Supabase/Neon**).
