# Obsidian — Cuartel General ("Mejora tu local")

Hub central del portafolio **Mejora tu local** (`Antigravity Studio`): presenta las 5 soluciones interactivas por rubro local con filtros por categoría, vista previa de enlaces desplegados o locales y un formulario de consulta rápida con persistencia en SQLite (`OBS-XXXX`) + fallback automático en modo demo sin servidor.

## Qué incluye la demo

- **Catálogo interactivo**: 5 soluciones locales (`01 Brasa & Miga` a `05 Dulce Horno`) con filtros por categoría y tarjetas enlazables vía variables `VITE_DEMO_URL_01`..`05`.
- **Consulta rápida**: formulario compacto en *"¿Cómo empezamos?"* que guarda leads en `POST /api/inquiries` (código `OBS-XXXX`) o en `localStorage` si la API está offline (`Modo demo (sin servidor)`).
- **API Flask + SQLite (WAL)**: `GET /api/health`, `GET /api/projects`, `GET /api/inquiries`, `POST /api/inquiries`.

## Ejecutar en local

### Backend (puerto `5000`)

```powershell
cd C:\Users\DELL\portafolio\obsidian
.\venv\Scripts\python.exe backend\app.py
```

### Frontend (puerto `5173`)

```powershell
cd C:\Users\DELL\portafolio\obsidian\frontend
npm install
npm run dev
```

> Para levantar las 6 apps completas (frontends + backends) a la vez, ejecuta `..\iniciar-portafolio.ps1`.

## Variables de entorno

### Frontend (`frontend/.env`)

| Variable | Default | Descripción |
| --- | --- | --- |
| `VITE_API_URL` | `""` (vacío) | URL base del backend en producción (vacío usa proxy local `/api`). |
| `VITE_DEMO_URL_01` | `#brasa-y-miga` | URL pública de **01 · Brasa & Miga**. |
| `VITE_DEMO_URL_02` | `#nomada-urbano` | URL pública de **02 · Nómada Urbano**. |
| `VITE_DEMO_URL_03` | `#bodegon-central` | URL pública de **03 · Bodegón Central**. |
| `VITE_DEMO_URL_04` | `#atelier-corte` | URL pública de **04 · Atelier Corte & Barba**. |
| `VITE_DEMO_URL_05` | `#dulce-horno` | URL pública de **05 · Dulce Horno**. |

### Backend (`backend/.env`)

| Variable | Default | Descripción |
| --- | --- | --- |
| `PORT` | `5000` | Puerto HTTP de escucha (compatibilidad con `FLASK_PORT`). |
| `DATABASE_PATH` | `backend/data/obsidian.db` | Ruta al archivo SQLite (crea carpetas padre automáticamente). |
| `CORS_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173` | Lista separada por comas de orígenes permitidos. |
| `FLASK_HOST` | `127.0.0.1` | Host solo para ejecución directa con `python backend/app.py`. |
| `FLASK_DEBUG` | `true` | Modo debug local (`false` en producción). |

## Receta de despliegue

1. **Frontend estático** (Cloudflare Pages / Vercel / Netlify):
   - Root directory: `frontend`
   - Build command: `npm run build`
   - Output directory: `dist`
   - Env vars: `VITE_API_URL=https://tu-api-obsidian...` y `VITE_DEMO_URL_01`..`05`.
2. **Backend contenedor** (Railway / Render / Fly.io):
   - Build context: `backend/` usando `backend/Dockerfile` (o `Procfile` con `gunicorn wsgi:app`).
   - Env vars: `CORS_ORIGINS=https://tu-hub...`, `DATABASE_PATH=/app/data/obsidian.db`.
   - **Persistencia**: monta un volumen persistente en `/app/data` para conservar `obsidian.db` entre reinicios (o migra `backend/db.py` a PostgreSQL en Supabase/Neon cuando escales).
