# Guía Maestra de Deploy — Vértice Studio (100% Gratis: Netlify + Render)

Repositorio GitHub: `https://github.com/jepv2410/portafolio-vertice-studio`

> **Importante:** Este repositorio es un monorepo con 6 proyectos. Cada app vive en su propia subcarpeta.

---

## Mapa completo en producción

| # | Proyecto | Base directory (Netlify) | Frontend en vivo | API (Render) |
|---|---|---|---|---|
| 00 | **Vértice Studio (Hub)** | `vertice-studio/frontend` | https://portafolio-vertice-studio.primerajesuseduardo.workers.dev | https://obsidian-api-gb17.onrender.com |
| 01 | **Brasa & Miga** | `proyectos/01-brasa-y-miga` | https://brasa-y-miga-demo.netlify.app | https://brasa-y-miga-api.onrender.com |
| 02 | **Nómada Urbano** | `proyectos/02-nomada-urbano` | https://nomada-urbano-demo.netlify.app | https://nomada-urbano-api.onrender.com |
| 03 | **Bodegón Central** | `proyectos/03-bodegon-central` | https://bodegon-central-demo.netlify.app | https://bodegon-central-api.onrender.com |
| 04 | **Atelier Corte & Barba** | `proyectos/04-atelier-corte-y-barba` | https://atelier-corte-y-barba-demo.netlify.app | https://atelier-corte-api.onrender.com |
| 05 | **Dulce Horno** | `proyectos/05-dulce-horno` | https://dulce-horno-demo.netlify.app | https://dulce-horno-api.onrender.com |

---

## Configuración común en Netlify

- **Repositorio:** `jepv2410/portafolio-vertice-studio`
- **Branch:** `main`
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Variables de entorno:** definidas automáticamente en el `netlify.toml` de cada proyecto.
