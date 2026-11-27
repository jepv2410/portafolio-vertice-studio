# Atelier Corte & Barba

Demo interactiva full-stack para una barbería y estudio de cuidado masculino local (Vite 6 + React 19 + Flask + SQLite).

## Qué muestra la demo

- **Landing artesanal**: propuesta de valor, carta transparente de 10 servicios (Corte, Barba, Rituales, Combos), galería curada en SVG, reseñas verificadas y mapa estilizado con horarios.
- **Reserva paso a paso**: selección múltiple de servicios con duración y total en vivo, elección de barbero (`Mateo`, `Julián`, `Tomás` o `Cualquiera disponible`), calendario de 7 días con bloqueo atómico de horarios superpuestos (HTTP `409` en conflictos) y modalidad de seña (30%) o pago en el local.
- **Pase de Cita (`<dialog>` nativo)**: código único (`ACB-XXX`), descarga de evento `.ics` para calendario y texto listo para copiar a WhatsApp.
- **Agenda del día (Demo Dueño)**: vista cronológica con filtros, KPIs y cambio de estado (`Confirmada` / `En silla` / `Completada`) persistido en SQLite (o `localStorage` en modo demo sin servidor).

## Correr en local

### 1. Backend (Flask + SQLite en puerto `5004`)

```powershell
cd backend
pip install -r requirements.txt
python app.py
```

La base de datos `backend/data/atelier.db` se crea y siembra automáticamente al iniciar (10 servicios, 3 barberos y citas iniciales `ACB-198`..`ACB-203`).

### 2. Frontend (Vite en puerto `5177`)

```powershell
npm install
npm run dev
```

Vite redirige automáticamente `/api` hacia `http://127.0.0.1:5004` tanto en `npm run dev` como en `npm run preview`. Si el backend no está encendido, la app muestra **Modo demo (sin servidor)** y mantiene todos los flujos operativos usando `localStorage`.

## Variables de entorno

| Variable | Ubicación | Valor por defecto | Descripción |
|---|---|---|---|
| `VITE_API_URL` | Frontend (`.env`) | `""` (vacío) | URL base del backend en producción (sin barra final). Vacío usa `/api` vía proxy de Vite. |
| `PORT` | Backend | `5004` | Puerto HTTP donde escucha la API Flask/Gunicorn. |
| `DATABASE_PATH` | Backend | `backend/data/atelier.db` | Ruta al archivo SQLite (crea carpetas padre si no existen). |
| `CORS_ORIGINS` | Backend | `http://localhost:5177,http://127.0.0.1:5177,http://localhost:5173,http://127.0.0.1:5173` | Lista separada por comas de orígenes permitidos para `/api/*`. |

## Receta de despliegue (agnóstica de proveedor)

1. **Frontend estático** (Cloudflare Pages, Vercel, Netlify, etc.):
   - Comando de build: `npm run build`
   - Directorio de salida: `dist/`
   - Variable de entorno: `VITE_API_URL=https://<tu-backend>`
2. **Backend en contenedor** (Railway, Render, Fly.io, etc.):
   - Construir desde `backend/Dockerfile` (o usar el `Procfile` raíz en PaaS con buildpacks).
   - Configurar `CORS_ORIGINS` con la URL pública del frontend y `DATABASE_PATH=/app/data/atelier.db`.
   - **Persistencia**: SQLite requiere montar un **volumen persistente** en `/app/data` (si el proyecto escala a múltiples instancias, migrar la capa `backend/db.py` a PostgreSQL).
