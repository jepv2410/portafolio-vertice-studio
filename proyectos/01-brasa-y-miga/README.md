# Brasa & Miga — Menú Digital y Pedidos Directos

Aplicación web full-stack para restaurante local de hamburguesas artesanales y parrilla al carbón.

## Qué demuestra esta demo

- **Catálogo interactivo mobile-first** con 14 productos en 5 categorías (*Combos, Hamburguesas, Acompañantes, Bebidas, Postres*), barra fija de categorías, búsqueda instantánea y filtros rápidos (`Más vendidos`, `Picante`, `Vegetariano`).
- **Personalización nativa con `<dialog>`**: selección de término de carne, ingredientes removibles, extras pagos con recálculo automático en vivo y notas para cocina.
- **Carrito y checkout directo**: retiro en local o delivery con tarifa automática, validación accesible, generación de ticket (`#BM-XXXX`) y resumen estructurado listo para copiar o enviar por WhatsApp.
- **Backend Flask + SQLite**: API REST en `backend/` con catálogo precargado, validación de precios en servidor y persistencia real de pedidos en `brasa.db`, con respaldo elegante en **Modo demo (sin servidor)** si la API no está activa.

## Ejecutar en local

### 1. Backend (Flask + SQLite en puerto `5001`)

```bash
cd backend
pip install -r requirements.txt
python app.py
```

En Windows para producción local con Waitress:

```bash
cd backend
waitress-serve --host=127.0.0.1 --port=5001 wsgi:app
```

### 2. Frontend (Vite + React en puerto `5174`)

```bash
npm install
npm run dev
```

Vite redirige automáticamente `/api/*` hacia `http://127.0.0.1:5001` tanto en `npm run dev` como en `npm run preview`.

## Variables de entorno

| Variable | Ámbito | Valor por defecto | Descripción |
| --- | --- | --- | --- |
| `VITE_API_URL` | Frontend | *(vacío)* | URL base de la API en producción (ej. `https://api-brasa.ejemplo.com`). Vacío usa `/api` relativo vía proxy de Vite. |
| `PORT` | Backend | `5001` (`8080` en Docker) | Puerto HTTP donde escucha Flask/Gunicorn. |
| `DATABASE_PATH` | Backend | `backend/data/brasa.db` | Ruta al archivo SQLite. Crea la carpeta padre automáticamente si no existe. |
| `CORS_ORIGINS` | Backend | `http://localhost:5174,http://127.0.0.1:5174,http://localhost:5173,http://127.0.0.1:5173` | Lista separada por comas de orígenes permitidos para `/api/*`. |

## Receta de despliegue (agnóstica de proveedor)

### Frontend estático (Cloudflare Pages / Vercel / Netlify)

1. Configura la variable `VITE_API_URL` apuntando a la URL pública de tu backend (sin barra final).
2. Comando de build: `npm run build`
3. Carpeta de salida: `dist`

### Backend en contenedor (Railway / Render / Fly.io)

1. Usa `backend/Dockerfile` (o el `Procfile` de la raíz).
2. Configura `CORS_ORIGINS` con el dominio público del frontend y `DATABASE_PATH=/app/data/brasa.db`.
3. **Persistencia**: SQLite requiere montar un **volumen persistente** en `/app/data` para conservar los pedidos entre reinicios/despliegues. Si el tráfico crece o necesitas múltiples réplicas, puedes migrar el módulo `backend/db.py` a PostgreSQL (Supabase, Neon, etc.).
