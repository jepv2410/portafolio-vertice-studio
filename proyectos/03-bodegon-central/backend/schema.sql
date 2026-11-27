PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  unit TEXT NOT NULL,
  price REAL NOT NULL CHECK (price >= 0),
  original_price REAL,
  promo_badge TEXT,
  aisle TEXT NOT NULL,
  stock INTEGER NOT NULL CHECK (stock >= 0),
  art_type TEXT NOT NULL,
  accent TEXT NOT NULL,
  surface TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  created_epoch INTEGER NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL DEFAULT '',
  zone_id TEXT NOT NULL,
  zone_label TEXT NOT NULL,
  address TEXT NOT NULL DEFAULT '',
  payment_method TEXT NOT NULL,
  payment_label TEXT NOT NULL,
  payment_detail TEXT NOT NULL DEFAULT '',
  subtotal REAL NOT NULL CHECK (subtotal >= 0),
  delivery_fee REAL NOT NULL CHECK (delivery_fee >= 0),
  total REAL NOT NULL CHECK (total >= 0)
);

CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id TEXT NOT NULL,
  product_id TEXT NOT NULL,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  unit TEXT NOT NULL,
  price REAL NOT NULL CHECK (price >= 0),
  qty INTEGER NOT NULL CHECK (qty > 0),
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id)
);

CREATE INDEX IF NOT EXISTS idx_products_aisle ON products(aisle);
CREATE INDEX IF NOT EXISTS idx_orders_created_epoch ON orders(created_epoch DESC);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
