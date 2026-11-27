# Dulce Horno — Pastelería & Repostería Artesanal

Aplicación web full-stack (React 19 + Vite 6 + Flask + SQLite) para pastelería artesanal bajo pedido.

## Qué muestra esta demo

- **Vitrina "Tortas listas para hoy"**: 5 tortas recién horneadas con arte SVG artesanal, stock limitado en tiempo real y reserva directa con descuento atómico de inventario.
- **Configurador visual paso a paso**: selección de tamaño (6, 12, 20 personas / 2 pisos), bizcocho, relleno, cobertura, extras decorativos, dedicatoria manuscrita y entrega, con vista previa SVG en vivo y resumen lateral sticky (barra inferior flotante en móvil).
- **Checkout en `<dialog>` nativo**: pago de abono 50% o total 100%, generación de código de seguimiento `DH-XXXX` y resumen estructurado copiable.
- **Seguimiento de pedido + Panel de Taller (Demo Dueño)**: progreso en vivo (`Recibido` → `En horneado` → `Decoración` → `Listo para entrega`) sincronizado con SQLite (y fallback transparente a `localStorage` en modo demo sin servidor).

## Ejecutar en local

### 1. Backend (Flask + SQLite en puerto `5005`)

```bash
cd backend
pip install -r requirements.txt
python app.py
```

En Windows con WSGI de producción local (`waitress`):

```bash
cd backend
waitress-serve --listen=127.0.0.1:5005 wsgi:app
```

### 2. Frontend (Vite en puerto `5178`)

```bash
npm install
npm run dev
```

Abre `http://localhost:5178`. Las peticiones a `/api/*` se proxean automáticamente a `http://127.0.0.1:5005`.

## Variables de entorno

| Variable | Ubicación | Valor por defecto | Descripción |
|---|---|---|---|
| `VITE_API_URL` | Frontend (`.env`) | `""` (vacío) | URL base del backend en producción (sin `/` final). Vacío usa el proxy `/api`. |
| `PORT` | Backend | `5005` (`8080` en Docker) | Puerto de escucha HTTP del backend. |
| `DATABASE_PATH` | Backend | `backend/data/dulce.db` | Ruta al archivo SQLite (crea carpetas padre automáticamente). |
| `CORS_ORIGINS` | Backend | `http://localhost:5178,http://127.0.0.1:5178,http://localhost:5173,http://127.0.0.1:5173` | Lista separada por comas de orígenes permitidos por CORS. |

## Receta de despliegue (agnóstica de proveedor)

### Frontend estático (Cloudflare Pages, Vercel, Netlify)

1. Configura la variable de entorno `VITE_API_URL=https://tu-backend.ejemplo.com`.
2. Comando de build: `npm run build`.
3. Directorio de publicación: `dist/`.

### Backend en contenedor (Railway, Render, Fly.io)

1. Construye usando `backend/Dockerfile` (o el `Procfile` raíz en plataformas PaaS).
2. Define `CORS_ORIGINS` con la URL pública del frontend y `DATABASE_PATH=/app/data/dulce.db`.
3. **Persistencia**: monta un volumen persistente en `/app/data` para conservar `dulce.db` entre reinicios (o migra el acceso SQL a PostgreSQL cuando el volumen de pedidos lo requiera).
