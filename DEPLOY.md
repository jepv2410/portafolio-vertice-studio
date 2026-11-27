# Guía Maestra de Despliegue — Portafolio "Mejora tu local"

Checklist agnóstico de proveedor para publicar los **6 proyectos independientes** (6 frontends estáticos + 6 backends Flask/SQLite) sin acoplarse a ninguna plataforma específica.

---

## Proveedores recomendados

| Capa | Opciones recomendadas | Notas |
| --- | --- | --- |
| **Frontends estáticos (Vite + React)** | Cloudflare Pages · Vercel · Netlify | Build rápido, HTTPS automático, previews por PR, capa gratuita generosa. |
| **Backends contenedor (Flask + Gunicorn)** | Railway · Render · Fly.io | Despliegue directo desde `backend/Dockerfile`; requieren **volumen persistente** para SQLite. |
| **Base de datos futura (Postgres)** | Supabase · Neon | Cuando un cliente pase de demo a producción multi-instancia, reemplaza `sqlite3` por Postgres (`DATABASE_URL`). |

---

## Mapa de los 6 proyectos

### 1. Frontends estáticos

| # | Proyecto | Carpeta | Build | Output | Puerto local | Env vars en producción |
| --- | --- | --- | --- | --- | --- | --- |
| `00` | **Obsidian (Hub)** | `obsidian/frontend` | `npm run build` | `dist` | `5173` | `VITE_API_URL`, `VITE_DEMO_URL_01`..`05` |
| `01` | **Brasa & Miga** | `proyectos/01-brasa-y-miga` | `npm run build` | `dist` | `5174` | `VITE_API_URL` |
| `02` | **Nómada Urbano** | `proyectos/02-nomada-urbano` | `npm run build` | `dist` | `5175` | `VITE_API_URL` |
| `03` | **Bodegón Central** | `proyectos/03-bodegon-central` | `npm run build` | `dist` | `5176` | `VITE_API_URL` |
| `04` | **Atelier Corte & Barba** | `proyectos/04-atelier-corte-y-barba` | `npm run build` | `dist` | `5177` | `VITE_API_URL` |
| `05` | **Dulce Horno** | `proyectos/05-dulce-horno` | `npm run build` | `dist` | `5178` | `VITE_API_URL` |

> Si despliegas solo los frontends (sin backends aún), deja `VITE_API_URL` vacío: cada app detecta la ausencia de servidor, muestra **"Modo demo (sin servidor)"** y mantiene todos los flujos operativos en local.

### 2. Backends contenedor (Flask + SQLite)

| # | Proyecto | Dockerfile / Context | Puerto local | Archivo SQLite | Volumen recomendado | Env vars en producción |
| --- | --- | --- | --- | --- | --- | --- |
| `00` | **Obsidian** | `obsidian/backend/Dockerfile` | `5000` | `obsidian.db` | `/app/data` | `PORT`, `DATABASE_PATH=/app/data/obsidian.db`, `CORS_ORIGINS` |
| `01` | **Brasa & Miga** | `proyectos/01-brasa-y-miga/backend/Dockerfile` | `5001` | `brasa.db` | `/app/data` | `PORT`, `DATABASE_PATH=/app/data/brasa.db`, `CORS_ORIGINS` |
| `02` | **Nómada Urbano** | `proyectos/02-nomada-urbano/backend/Dockerfile` | `5002` | `nomada.db` | `/app/data` | `PORT`, `DATABASE_PATH=/app/data/nomada.db`, `CORS_ORIGINS` |
| `03` | **Bodegón Central** | `proyectos/03-bodegon-central/backend/Dockerfile` | `5003` | `bodegon.db` | `/app/data` | `PORT`, `DATABASE_PATH=/app/data/bodegon.db`, `CORS_ORIGINS` |
| `04` | **Atelier Corte & Barba** | `proyectos/04-atelier-corte-y-barba/backend/Dockerfile` | `5004` | `atelier.db` | `/app/data` | `PORT`, `DATABASE_PATH=/app/data/atelier.db`, `CORS_ORIGINS` |
| `05` | **Dulce Horno** | `proyectos/05-dulce-horno/backend/Dockerfile` | `5005` | `dulce.db` | `/app/data` | `PORT`, `DATABASE_PATH=/app/data/dulce.db`, `CORS_ORIGINS` |

> Todos los contenedores arrancan como usuario no-root (`appuser`), escuchan en `0.0.0.0:${PORT:-8080}` con `gunicorn wsgi:app` y auto-inicializan/siembran su base de datos en el primer arranque. También existe `Procfile` en la raíz de cada proyecto para PaaS sin Docker.

---

## Orden recomendado de despliegue

1. **Publica los 5 backends de demos (`01`..`05`)**
   - Monta un volumen persistente en `/app/data` por servicio.
   - Configura `DATABASE_PATH=/app/data/<nombre>.db`.
   - Verifica `GET https://<api-url>/api/health` -> HTTP `200`.
2. **Publica los 5 frontends de demos (`01`..`05`)**
   - Configura `VITE_API_URL=https://<api-url-correspondiente>` (sin barra final).
   - Anota las 5 URLs públicas HTTPS resultantes.
3. **Publica el backend de Obsidian (`00`)**
   - Monta volumen en `/app/data`, configura `DATABASE_PATH=/app/data/obsidian.db`.
   - Verifica `GET https://<obsidian-api>/api/health` y `/api/projects`.
4. **Publica el frontend de Obsidian (`00`)**
   - Configura `VITE_API_URL=https://<obsidian-api>` y `VITE_DEMO_URL_01`..`05` con las 5 URLs del paso 2.
5. **Cierra `CORS_ORIGINS` en los 6 backends**
   - Establece en cada backend `CORS_ORIGINS=https://<frontend-url-exacto>` (sin `*`).

---

## Checklist de verificación post-despliegue

- [ ] Cada backend responde `200 OK` en `/api/health`.
- [ ] Cada frontend muestra el indicador de BD activa (y si apagas el backend, degrada limpiamente a *"Modo demo (sin servidor)"*).
- [ ] Las tarjetas `01`..`05` en Obsidian muestran estado `Live` y abren cada demo pública en nueva pestaña.
- [ ] Una escritura de prueba por app (`POST /api/inquiries`, `POST /api/orders`, `POST /api/appointments`) sobrevive a un reinicio del contenedor (confirma que el volumen `/app/data` está bien montado).
- [ ] Ningún archivo `.db`, `.env` o secreto está trackeado en Git.
