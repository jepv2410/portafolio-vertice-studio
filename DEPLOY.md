# Guía Maestra de Deploy — Vértice Studio (100% Gratis: Cloudflare + Render)

Repositorio GitHub: `https://github.com/jepv2410/portafolio-vertice-studio`

> **Importante:** Este repositorio es un monorepo con 6 proyectos. Los 6 frontends están desplegados en **Cloudflare** (`verticestudio-ca.workers.dev`) vía Wrangler y las 6 APIs en **Render**.

---

## Mapa completo en producción

| # | Proyecto | Carpeta | Frontend en vivo (Cloudflare) | API (Render) |
|---|---|---|---|---|
| 00 | **Vértice Studio (Hub)** | `vertice-studio/frontend` | https://vertice-studio-portafolio.verticestudio-ca.workers.dev | https://obsidian-api-gb17.onrender.com |
| 01 | **Brasa & Miga** | `proyectos/01-brasa-y-miga` | https://brasa-y-miga-demo.verticestudio-ca.workers.dev | https://brasa-y-miga-api.onrender.com |
| 02 | **Nómada Urbano** | `proyectos/02-nomada-urbano` | https://nomada-urbano-demo.verticestudio-ca.workers.dev | https://nomada-urbano-api.onrender.com |
| 03 | **Bodegón Central** | `proyectos/03-bodegon-central` | https://bodegon-central-demo.verticestudio-ca.workers.dev | https://bodegon-central-api.onrender.com |
| 04 | **Atelier Corte & Barba** | `proyectos/04-atelier-corte-y-barba` | https://atelier-corte-y-barba-demo.verticestudio-ca.workers.dev | https://atelier-corte-api.onrender.com |
| 05 | **Dulce Horno** | `proyectos/05-dulce-horno` | https://dulce-horno-demo.verticestudio-ca.workers.dev | https://dulce-horno-api.onrender.com |

---

## Redeploy rápido desde terminal (Wrangler)

```powershell
# Ejemplo para cualquier proyecto:
$env:VITE_API_URL = "https://<tu-api>.onrender.com"
npm run build
npx wrangler deploy --assets=./dist --name=<nombre-proyecto> --compatibility-date=2026-12-02
```
