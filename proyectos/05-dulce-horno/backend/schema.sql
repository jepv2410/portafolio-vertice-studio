PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS ready_cakes (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    subtitle TEXT NOT NULL,
    servings TEXT NOT NULL,
    price INTEGER NOT NULL CHECK (price >= 0),
    stock INTEGER NOT NULL CHECK (stock >= 0),
    initial_stock INTEGER NOT NULL CHECK (initial_stock >= 0),
    tag TEXT NOT NULL,
    ready_time TEXT NOT NULL,
    art_variant TEXT NOT NULL,
    specs_json TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
    code TEXT PRIMARY KEY,
    status TEXT NOT NULL CHECK (
        status IN ('Recibido', 'En horneado', 'Decoración', 'Listo para entrega')
    ),
    created_at TEXT NOT NULL,
    sort_ts INTEGER NOT NULL,
    order_type TEXT NOT NULL CHECK (order_type IN ('custom', 'ready')),
    ready_cake_id TEXT NULL REFERENCES ready_cakes(id),
    title TEXT NOT NULL,
    customer_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL DEFAULT '',
    delivery_mode TEXT NOT NULL CHECK (delivery_mode IN ('despacho', 'retiro')),
    address TEXT NOT NULL,
    delivery_date TEXT NOT NULL,
    delivery_slot TEXT NOT NULL,
    dedication TEXT NOT NULL DEFAULT '',
    payment_plan TEXT NOT NULL CHECK (payment_plan IN ('50', '100')),
    payment_method TEXT NOT NULL,
    total_price INTEGER NOT NULL CHECK (total_price >= 0),
    paid_amount INTEGER NOT NULL CHECK (paid_amount >= 0),
    specs_json TEXT NOT NULL
);
