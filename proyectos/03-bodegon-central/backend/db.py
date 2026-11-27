from __future__ import annotations

import os
import sqlite3
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
DEFAULT_DB_PATH = DATA_DIR / "bodegon.db"
SCHEMA_PATH = BASE_DIR / "schema.sql"


def resolve_db_path(db_path: Path | str | None = None) -> Path:
    if db_path is not None:
        return Path(db_path)
    env_path = os.environ.get("DATABASE_PATH") or os.environ.get("BODEGON_DB_PATH")
    if env_path and env_path.strip():
        return Path(env_path.strip())
    return DEFAULT_DB_PATH


DB_PATH = resolve_db_path()

FREE_DELIVERY_THRESHOLD = 25.0
MIN_ORDER_AMOUNT = 5.0

DELIVERY_ZONES = {
    "retiro": {
        "id": "retiro",
        "label": "Retiro en tienda (Av. Principal)",
        "fee": 0.0,
        "eta": "Listo en 10 min",
    },
    "centro": {
        "id": "centro",
        "label": "Zona Centro / Casco",
        "fee": 1.5,
        "eta": "15–25 min",
    },
    "este": {
        "id": "este",
        "label": "Zona Este / Altamira",
        "fee": 2.5,
        "eta": "20–30 min",
    },
    "norte": {
        "id": "norte",
        "label": "Zona Norte / El Bosque",
        "fee": 3.0,
        "eta": "25–35 min",
    },
    "oeste": {
        "id": "oeste",
        "label": "Zona Oeste / Paraíso",
        "fee": 3.5,
        "eta": "30–40 min",
    },
}

PAYMENT_METHOD_LABELS = {
    "pago-movil": "Pago Móvil",
    "zelle": "Zelle",
    "efectivo": "Efectivo",
    "tarjeta": "Tarjeta",
}

SEED_PRODUCTS = [
    # SNACKS (4)
    ("snk-01", "Papas Fritas Onduladas", "Ruffles", "150 g", 2.40, 2.85, "-16%", "snacks", 14, "chips", "#2563EB", "#EFF6FF", 1),
    ("snk-02", "Galletas Crema Chocolate", "Oreo", "144 g · 12 und", 1.95, None, None, "snacks", 20, "cookies", "#1E3A8A", "#EEF2FF", 2),
    ("snk-03", "Maní Tostado con Sal", "Planters", "200 g", 3.20, 3.80, "Promo", "snacks", 9, "nuts", "#B45309", "#FFFBEB", 3),
    ("snk-04", "Nachos Queso Cheddar", "Doritos", "170 g", 2.65, None, None, "snacks", 12, "nachos", "#DC2626", "#FEF2F2", 4),
    # BEBIDAS (4)
    ("beb-01", "Refresco Cola Original", "Coca-Cola", "1.5 L", 2.10, 2.50, "-16%", "bebidas", 18, "soda", "#B91C1C", "#FEF2F2", 5),
    ("beb-02", "Agua Mineral Sin Gas", "Minalba", "Pack 6 × 500 ml", 3.50, None, None, "bebidas", 15, "water", "#0284C7", "#F0F9FF", 6),
    ("beb-03", "Jugo de Naranja 100%", "Yukery", "1 L · Tetra", 2.75, None, None, "bebidas", 10, "juice", "#EA580C", "#FFF7ED", 7),
    ("beb-04", "Cerveza Pilsen Rubia", "Polar", "Six-pack · 330 ml", 6.80, 7.75, "Pack -12%", "bebidas", 8, "beer", "#CA8A04", "#FEFCE8", 8),
    # DESPENSA (4)
    ("des-01", "Harina de Maíz Blanca", "P.A.N.", "1 kg", 1.60, None, None, "despensa", 24, "flour", "#D97706", "#FFFBEB", 9),
    ("des-02", "Aceite de Oliva Extra Virgen", "Carbonell", "500 ml", 7.90, 9.20, "Oferta", "despensa", 6, "olive-oil", "#3F6212", "#F7FEE7", 10),
    ("des-03", "Pasta Fusilli al Bronce", "Barilla", "500 g", 2.30, None, None, "despensa", 16, "pasta", "#1D4ED8", "#EFF6FF", 11),
    ("des-04", "Arroz Blanco Tipo I", "Mary", "1 kg", 1.75, None, None, "despensa", 22, "rice", "#0F766E", "#F0FDFA", 12),
    # CAFÉ Y TÉ (3)
    ("caf-01", "Café Molido Gourmet", "Café Madrid", "250 g", 4.40, 4.90, "-10%", "cafe-te", 11, "coffee", "#78350F", "#FEF3C7", 13),
    ("caf-02", "Té Verde con Limón", "Twinings", "25 bolsitas", 3.90, None, None, "cafe-te", 10, "tea", "#15803D", "#F0FDF4", 14),
    ("caf-03", "Cacao en Polvo Premium", "Savoy", "200 g", 3.15, None, None, "cafe-te", 9, "cocoa", "#9A3412", "#FFF7ED", 15),
    # LIMPIEZA (3)
    ("lim-01", "Detergente Líquido Ropa", "Ariel", "1.2 L", 5.80, 6.50, "Ahorro", "limpieza", 7, "detergent", "#047857", "#ECFDF5", 16),
    ("lim-02", "Lavaplatos Limón Activo", "Axion", "750 ml", 2.85, None, None, "limpieza", 14, "dishsoap", "#16A34A", "#F0FDF4", 17),
    ("lim-03", "Papel Higiénico Doble Hoja", "Rosal", "Pack 4 rollos", 3.40, None, None, "limpieza", 13, "paper", "#0369A1", "#F0F9FF", 18),
]

SEED_ORDER = {
    "id": "BC-240915",
    "created_at": "Ayer · 6:42 p. m.",
    "created_epoch": 1700000000,
    "customer_name": "María Gabriela R.",
    "customer_phone": "0414-555-0148",
    "zone_id": "centro",
    "zone_label": "Zona Centro / Casco",
    "address": "Av. Bolívar, Edif. Parque Central",
    "payment_method": "pago-movil",
    "payment_label": "Pago Móvil",
    "payment_detail": "Ref. 849201",
    "subtotal": 17.90,
    "delivery_fee": 1.50,
    "total": 19.40,
    "items": [
        ("caf-01", "Café Molido Gourmet", "Café Madrid", "250 g", 4.40, 1),
        ("des-01", "Harina de Maíz Blanca", "P.A.N.", "1 kg", 1.60, 2),
        ("des-02", "Aceite de Oliva Extra Virgen", "Carbonell", "500 ml", 7.90, 1),
        ("snk-01", "Papas Fritas Onduladas", "Ruffles", "150 g", 2.40, 1),
    ],
}


def get_connection(db_path: Path | str | None = None) -> sqlite3.Connection:
    target = resolve_db_path(db_path)
    target.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(str(target), isolation_level=None, timeout=10.0)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    conn.execute("PRAGMA journal_mode = WAL;")
    return conn


def _seed_defaults(conn: sqlite3.Connection) -> None:
    conn.executemany(
        """
        INSERT INTO products (
            id, name, brand, unit, price, original_price, promo_badge,
            aisle, stock, art_type, accent, surface, sort_order
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        SEED_PRODUCTS,
    )
    conn.execute(
        """
        INSERT INTO orders (
            id, created_at, created_epoch, customer_name, customer_phone,
            zone_id, zone_label, address, payment_method, payment_label,
            payment_detail, subtotal, delivery_fee, total
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (
            SEED_ORDER["id"],
            SEED_ORDER["created_at"],
            SEED_ORDER["created_epoch"],
            SEED_ORDER["customer_name"],
            SEED_ORDER["customer_phone"],
            SEED_ORDER["zone_id"],
            SEED_ORDER["zone_label"],
            SEED_ORDER["address"],
            SEED_ORDER["payment_method"],
            SEED_ORDER["payment_label"],
            SEED_ORDER["payment_detail"],
            SEED_ORDER["subtotal"],
            SEED_ORDER["delivery_fee"],
            SEED_ORDER["total"],
        ),
    )
    conn.executemany(
        """
        INSERT INTO order_items (order_id, product_id, name, brand, unit, price, qty)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        """,
        [(SEED_ORDER["id"], *item) for item in SEED_ORDER["items"]],
    )


def init_db(db_path: Path | None = None) -> None:
    schema_sql = SCHEMA_PATH.read_text(encoding="utf-8")
    conn = get_connection(db_path)
    try:
        conn.executescript(schema_sql)
        conn.execute("BEGIN IMMEDIATE")
        count = conn.execute("SELECT COUNT(*) FROM products").fetchone()[0]
        if count == 0:
            _seed_defaults(conn)
        conn.execute("COMMIT")
    except Exception:
        if conn.in_transaction:
            conn.execute("ROLLBACK")
        raise
    finally:
        conn.close()


def reset_db(db_path: Path | None = None) -> None:
    conn = get_connection(db_path)
    try:
        conn.execute("BEGIN IMMEDIATE")
        conn.execute("DELETE FROM order_items")
        conn.execute("DELETE FROM orders")
        conn.execute("DELETE FROM products")
        _seed_defaults(conn)
        conn.execute("COMMIT")
    except Exception:
        if conn.in_transaction:
            conn.execute("ROLLBACK")
        raise
    finally:
        conn.close()


def serialize_product(row: sqlite3.Row) -> dict:
    return {
        "id": row["id"],
        "name": row["name"],
        "brand": row["brand"],
        "unit": row["unit"],
        "price": round(float(row["price"]), 2),
        "originalPrice": round(float(row["original_price"]), 2)
        if row["original_price"] is not None
        else None,
        "promoBadge": row["promo_badge"],
        "aisle": row["aisle"],
        "stock": int(row["stock"]),
        "artType": row["art_type"],
        "accent": row["accent"],
        "surface": row["surface"],
    }


def fetch_products(conn: sqlite3.Connection) -> list[dict]:
    rows = conn.execute(
        "SELECT * FROM products ORDER BY sort_order ASC, name ASC"
    ).fetchall()
    return [serialize_product(r) for r in rows]


def fetch_orders(conn: sqlite3.Connection, limit: int = 20) -> list[dict]:
    order_rows = conn.execute(
        "SELECT * FROM orders ORDER BY created_epoch DESC, rowid DESC LIMIT ?",
        (limit,),
    ).fetchall()
    if not order_rows:
        return []

    order_ids = [r["id"] for r in order_rows]
    placeholders = ",".join("?" for _ in order_ids)
    item_rows = conn.execute(
        f"SELECT * FROM order_items WHERE order_id IN ({placeholders}) ORDER BY id ASC",
        order_ids,
    ).fetchall()

    items_by_order: dict[str, list[dict]] = {oid: [] for oid in order_ids}
    for ir in item_rows:
        items_by_order[ir["order_id"]].append(
            {
                "productId": ir["product_id"],
                "name": ir["name"],
                "brand": ir["brand"],
                "unit": ir["unit"],
                "price": round(float(ir["price"]), 2),
                "qty": int(ir["qty"]),
            }
        )

    result = []
    for r in order_rows:
        result.append(
            {
                "id": r["id"],
                "createdAt": r["created_at"],
                "customerName": r["customer_name"],
                "customerPhone": r["customer_phone"],
                "zoneId": r["zone_id"],
                "zoneLabel": r["zone_label"],
                "address": r["address"],
                "paymentMethod": r["payment_method"],
                "paymentLabel": r["payment_label"],
                "paymentDetail": r["payment_detail"],
                "subtotal": round(float(r["subtotal"]), 2),
                "deliveryFee": round(float(r["delivery_fee"]), 2),
                "total": round(float(r["total"]), 2),
                "items": items_by_order.get(r["id"], []),
            }
        )
    return result
