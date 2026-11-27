# Bodegón Central — Minimarket y Conveniencia Local

Aplicación full-stack (**Vite 6 + React 19** + **Flask + SQLite**) para un bodegón y minimarket de conveniencia local con compra directa sin fricción.

## Qué muestra esta demo

- **Buscador superior con autocompletado instantáneo** por nombre de producto o marca (clic para agregar en 1 paso y navegación por teclado).
- **Catálogo compacto por pasillos** (`Todos`, `Promos del día`, `Snacks`, `Bebidas`, `Despensa`, `Café y Té`, `Limpieza`) con 18 productos cotidianos e ilustraciones SVG propias.
- **Controles de cantidad en línea** (`+ Agregar` → `− 1 +`) en cada tarjeta respetando el stock disponible en tiempo real.
- **Barra nativa `<progress>`** de pedido mínimo (`$5.00`) y envío gratis desde `$25.00`.
- **Checkout exprés en una pantalla** sobre `<dialog>` nativo (`showModal()`): carrito editable, selector de zona con tarifa automática (gratis al superar el umbral), métodos de pago (`Pago Móvil` con referencia, `Zelle`, `Efectivo` con cálculo automático de vuelto y `Tarjeta`) y recibo digital copiable (`BC-XXXXXX`).
- **Pedidos recientes** con recompra en 1 clic, sincronizados con **SQLite** (y respaldo automático en `localStorage` con indicador *Modo demo (sin servidor)* si el backend no está activo).

## Ejecución local

### 1. Backend (Flask + SQLite en `:5003`)

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate  |  Linux/macOS: source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

En producción en Windows puedes usar `waitress-serve --listen=127.0.0.1:5003 wsgi:app`.

### 2. Frontend (Vite en `:5176`)

```bash
npm install
npm run dev
```

Abre `http://localhost:5176`. Vite reenvía automáticamente `/api/*` hacia `http://127.0.0.1:5003` (tanto en `npm run dev` como en `npm run preview`).

## Variables de entorno

| Variable | Donde se usa | Valor por defecto | Descripción |
| --- | --- | --- | --- |
| `VITE_API_URL` | Frontend (`.env`) | `""` (vacío) | URL pública del backend en producción (sin `/` final). Vacío usa `/api` vía proxy Vite. |
| `PORT` | Backend | `5003` | Puerto HTTP del servidor Flask / Gunicorn. |
| `DATABASE_PATH` | Backend | `backend/data/bodegon.db` | Ruta al archivo SQLite (crea carpetas padre automáticamente). |
| `CORS_ORIGINS` | Backend | `http://localhost:5176,http://127.0.0.1:5176,http://localhost:5173,http://127.0.0.1:5173` | Lista separada por comas de orígenes permitidos por CORS. |

## Receta de despliegue

### Frontend estático (Cloudflare Pages, Vercel o Netlify)

1. Configura la variable de entorno `VITE_API_URL` apuntando a la URL pública de tu backend (por ejemplo `https://bodegon-api.onrender.com`).
2. Comando de build: `npm run build` → directorio de salida: `dist/`.

### Backend en contenedor (Railway, Render o Fly.io)

1. Usa `backend/Dockerfile` (o el `Procfile` en la raíz).
2. Define `CORS_ORIGINS` con el dominio de tu frontend estático y `DATABASE_PATH` dentro de un **volumen persistente** (por ejemplo `/data/bodegon.db`), ya que SQLite almacena el estado en disco local.
3. Si en el futuro necesitas escalar horizontalmente o multi-instancia, reemplaza la capa `backend/db.py` por PostgreSQL (Neon / Supabase).
