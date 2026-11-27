# Nómada Urbano

Demo interactiva de tienda local de streetwear, gorras y calzado con inventario real por variante (color × talla), checkout ordenado en 3 pasos y panel **Vista Dueño (Stock)** conectado a una API Flask + SQLite.

## Qué demuestra esta app

- **Catálogo con stock real por variante**: filtros por categoría (`Calzado`, `Franelas`, `Gorras`, `Accesorios`), talla (`S`–`XL`, `40`–`43`, `Única`) y disponibilidad (`Solo en stock`).
- **Alertas de inventario**: etiquetas de stock bajo (`<= 2` unidades) y bloqueo automático en variantes agotadas (`0`).
- **Checkout atómico en 3 pasos** (`<dialog>` nativo): datos del cliente → retiro en tienda o delivery → pago ordenado (Pago Móvil / Zelle copiables en 1 clic + comprobante simulado). Al confirmar, descuenta el stock exacto en SQLite (`BEGIN IMMEDIATE` con protección HTTP `409` ante falta de stock) y genera código `NU-XXXX`.
- **Vista Dueño (Stock)**: ajuste manual de cantidades por variante, pausa/reactivación de productos, historial de pedidos y restauración de datos demo.
- **Modo demo offline**: si el servidor Flask no está corriendo, la app muestra un estado discreto *"Modo demo (sin servidor)"* y sigue siendo 100% funcional con respaldo local en `localStorage`.

## Ejecutar en local

### 1. Backend (Flask + SQLite en puerto `5002`)

```powershell
cd backend
pip install -r requirements.txt
python app.py
```

La base de datos SQLite se inicializa y siembra automáticamente en `backend/data/nomada.db`.

### 2. Frontend (Vite 6 + React 19 en puerto `5175`)

```powershell
npm install
npm run dev
```

Abre `http://localhost:5175`. En desarrollo y `npm run preview`, Vite redirige `/api/*` automáticamente a `http://127.0.0.1:5002`.

## Variables de entorno

| Variable | Servicio | Valor por defecto | Descripción |
|---|---|---|---|
| `VITE_API_URL` | Frontend | *(vacío)* | URL base del backend en producción (ej. `https://api-nomada.ejemplo.com`). Vacío usa `/api` relativo vía proxy de Vite. |
| `PORT` | Backend | `5002` | Puerto HTTP del servidor API (`8080` en el `Dockerfile`). |
| `DATABASE_PATH` | Backend | `backend/data/nomada.db` | Ruta al archivo SQLite. Crea los directorios padres si no existen. |
| `CORS_ORIGINS` | Backend | `http://localhost:5175,http://127.0.0.1:5175,http://localhost:5173,http://127.0.0.1:5173` | Lista separada por comas de orígenes permitidos para `/api/*`. |

## Guía de despliegue (agnóstica de proveedor)

### Frontend estático (Cloudflare Pages, Vercel, Netlify)

1. Configura la variable de entorno `VITE_API_URL` apuntando a la URL pública de tu backend (sin barra final).
2. Comando de compilación: `npm run build`
3. Directorio de publicación: `dist`

### Backend en contenedor (Railway, Render, Fly.io)

1. Usa `backend/Dockerfile` como imagen del servicio (o el `Procfile` raíz para entornos buildpack).
2. Configura `CORS_ORIGINS` con el dominio de tu frontend estático y `DATABASE_PATH=/app/data/nomada.db`.
3. **Persistencia**: monta un **volumen persistente** en `/app/data` para conservar la base de datos SQLite entre reinicios/deploys (o migra el acceso a datos a PostgreSQL en producción de alto tráfico).
