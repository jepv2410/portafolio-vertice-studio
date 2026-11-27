# Guía Maestra de Deploy (100% Gratis: Netlify + Render)

Repositorio GitHub: `https://github.com/jepv2410/portafolio-obsidian`

> **Importante:** Este repositorio es un monorepo con 6 proyectos. Por eso en la raíz hay docs y scripts, y cada app vive en su subcarpeta.

---

## Paso 1 · Desplegar los 6 Backends gratis en Render (1 clic con `render.yaml`)

1. Entra a https://dashboard.render.com/ y haz clic en **Sign in with GitHub**.
2. Haz clic en **New +** → **Blueprint**.
3. Selecciona el repositorio `jepv2410/portafolio-obsidian` (Render leerá automáticamente `render.yaml` en la raíz y creará los 6 servicios en plan **Free**).
4. Haz clic en **Apply** y espera a que compilen.
5. Copia las 6 URLs generadas (`https://...-api.onrender.com`).

*(Nota: en el plan gratuito de Render, los servicios se duermen tras 15 min sin tráfico y despiertan en ~30s con la primera petición. Si un backend está dormido, los frontends funcionan igual en modo demo sin romperse.)*

---

## Paso 2 · Desplegar los 6 Frontends gratis en Netlify

1. Entra a https://app.netlify.com/ → **Add new site** → **Import an existing project** → **GitHub** → `jepv2410/portafolio-obsidian`.
2. Crea **6 sitios** (uno por proyecto) usando estos valores exactos:

| # | Proyecto | Base directory | Build command | Publish directory | Variables de entorno |
|---|---|---|---|---|---|
| 01 | **Brasa & Miga** | `proyectos/01-brasa-y-miga` | `npm run build` | `dist` | `VITE_API_URL` = URL de `brasa-y-miga-api` |
| 02 | **Nómada Urbano** | `proyectos/02-nomada-urbano` | `npm run build` | `dist` | `VITE_API_URL` = URL de `nomada-urbano-api` |
| 03 | **Bodegón Central** | `proyectos/03-bodegon-central` | `npm run build` | `dist` | `VITE_API_URL` = URL de `bodegon-central-api` |
| 04 | **Atelier Corte & Barba** | `proyectos/04-atelier-corte-y-barba` | `npm run build` | `dist` | `VITE_API_URL` = URL de `atelier-corte-api` |
| 05 | **Dulce Horno** | `proyectos/05-dulce-horno` | `npm run build` | `dist` | `VITE_API_URL` = URL de `dulce-horno-api` |
| 00 | **Obsidian (Hub)** | `obsidian/frontend` | `npm run build` | `dist` | `VITE_API_URL` = URL de `obsidian-api` + `VITE_DEMO_URL_01`..`05` con las 5 URLs de Netlify |
