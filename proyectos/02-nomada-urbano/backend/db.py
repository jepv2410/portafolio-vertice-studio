import json
import os
import sqlite3
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
SCHEMA_PATH = BASE_DIR / "schema.sql"
DEFAULT_DB_PATH = BASE_DIR / "data" / "nomada.db"

DELIVERY_FEE = 4.0

SEED_PRODUCTS = [
    {
        "id": "nu-snk-01",
        "sku": "NU-01",
        "name": "Asfalto Low '02",
        "category": "Calzado",
        "price": 98,
        "edition": "DROP 02 · CUERO Y GAMUZA",
        "description": "Silueta baja vulcanizada con suela copa en goma cruda y puntera reforzada.",
        "artwork": "sneaker-low",
        "paused": False,
        "colors": [
            {"name": "Hueso", "hex": "#E8E2D5", "accentHex": "#262422", "secondaryHex": "#C5BBA7"},
            {"name": "Obsidiana", "hex": "#1F1F21", "accentHex": "#E7E4DC", "secondaryHex": "#3B3B40"},
            {"name": "Musgo", "hex": "#4B5647", "accentHex": "#EAE5DA", "secondaryHex": "#2F362C"},
        ],
        "sizes": ["40", "41", "42", "43"],
        "variants": {
            "Hueso|40": 3,
            "Hueso|41": 2,
            "Hueso|42": 1,
            "Hueso|43": 0,
            "Obsidiana|40": 4,
            "Obsidiana|41": 2,
            "Obsidiana|42": 5,
            "Obsidiana|43": 1,
            "Musgo|40": 0,
            "Musgo|41": 2,
            "Musgo|42": 3,
            "Musgo|43": 2,
        },
    },
    {
        "id": "nu-snk-02",
        "sku": "NU-02",
        "name": "Concreto Runner V3",
        "category": "Calzado",
        "price": 115,
        "edition": "MESH TÉCNICO · SUELA EVA",
        "description": "Entresuela de doble densidad con paneles reflectivos y malla transpirable.",
        "artwork": "sneaker-runner",
        "paused": False,
        "colors": [
            {"name": "Grafito", "hex": "#383A3F", "accentHex": "#F3EFE6", "secondaryHex": "#686C74"},
            {"name": "Arena", "hex": "#D6C8B4", "accentHex": "#181818", "secondaryHex": "#9C8C77"},
        ],
        "sizes": ["40", "41", "42", "43"],
        "variants": {
            "Grafito|40": 2,
            "Grafito|41": 4,
            "Grafito|42": 2,
            "Grafito|43": 3,
            "Arena|40": 1,
            "Arena|41": 0,
            "Arena|42": 4,
            "Arena|43": 2,
        },
    },
    {
        "id": "nu-snk-03",
        "sku": "NU-03",
        "name": "Bulevar Suede Mule",
        "category": "Calzado",
        "price": 84,
        "edition": "GAMUZA CEPILLADA · CORCHO",
        "description": "Calzado slip-on minimalista con plantilla anatómica y suela estriada urbana.",
        "artwork": "mule",
        "paused": False,
        "colors": [
            {"name": "Tabaco", "hex": "#7D5C43", "accentHex": "#F5EFE6", "secondaryHex": "#4F3928"},
            {"name": "Carbón", "hex": "#28282A", "accentHex": "#DDD6C9", "secondaryHex": "#49494D"},
        ],
        "sizes": ["40", "41", "42", "43"],
        "variants": {
            "Tabaco|40": 2,
            "Tabaco|41": 1,
            "Tabaco|42": 0,
            "Tabaco|43": 2,
            "Carbón|40": 3,
            "Carbón|41": 2,
            "Carbón|42": 1,
            "Carbón|43": 0,
        },
    },
    {
        "id": "nu-tee-01",
        "sku": "NU-04",
        "name": 'Franela Boxy 280g "Tránsito"',
        "category": "Franelas",
        "price": 36,
        "edition": "ALGODÓN PEINADO · 280 GSM",
        "description": "Corte cuadrado hombro caído, cuello rib grueso y estampa tipográfica en espalda.",
        "artwork": "tee-boxy",
        "paused": False,
        "colors": [
            {"name": "Carbón Lavado", "hex": "#2D2E30", "accentHex": "#EFECE4", "secondaryHex": "#48494D"},
            {"name": "Crudo", "hex": "#EDE8DC", "accentHex": "#151515", "secondaryHex": "#CFC7B6"},
            {"name": "Oliva", "hex": "#555E4B", "accentHex": "#F2EEE6", "secondaryHex": "#3A4133"},
        ],
        "sizes": ["S", "M", "L", "XL"],
        "variants": {
            "Carbón Lavado|S": 4,
            "Carbón Lavado|M": 2,
            "Carbón Lavado|L": 5,
            "Carbón Lavado|XL": 1,
            "Crudo|S": 3,
            "Crudo|M": 6,
            "Crudo|L": 2,
            "Crudo|XL": 0,
            "Oliva|S": 2,
            "Oliva|M": 3,
            "Oliva|L": 1,
            "Oliva|XL": 2,
        },
    },
    {
        "id": "nu-tee-02",
        "sku": "NU-05",
        "name": 'Franela Heavyweight "Ruta Norte"',
        "category": "Franelas",
        "price": 42,
        "edition": "SERIGRAFÍA DE ALTA DENSIDAD",
        "description": "Tejido compacto de caída estructurada con coordenadas del estudio en pecho.",
        "artwork": "tee-heavy",
        "paused": False,
        "colors": [
            {"name": "Blanco Tiza", "hex": "#F4F2EC", "accentHex": "#111111", "secondaryHex": "#D8D3C7"},
            {"name": "Negro Tinta", "hex": "#171718", "accentHex": "#F3F0E8", "secondaryHex": "#353538"},
        ],
        "sizes": ["S", "M", "L", "XL"],
        "variants": {
            "Blanco Tiza|S": 5,
            "Blanco Tiza|M": 1,
            "Blanco Tiza|L": 3,
            "Blanco Tiza|XL": 2,
            "Negro Tinta|S": 2,
            "Negro Tinta|M": 4,
            "Negro Tinta|L": 0,
            "Negro Tinta|XL": 3,
        },
    },
    {
        "id": "nu-tee-03",
        "sku": "NU-06",
        "name": 'Longsleeve Waffle "Estación 04"',
        "category": "Franelas",
        "price": 48,
        "edition": "TEJIDO TÉRMICO · 310 GSM",
        "description": "Manga larga en algodón waffle texturizado con costuras planas expuestas.",
        "artwork": "longsleeve",
        "paused": False,
        "colors": [
            {"name": "Piedra", "hex": "#C7C0B4", "accentHex": "#181818", "secondaryHex": "#9C9486"},
            {"name": "Grafito", "hex": "#34363A", "accentHex": "#ECE8DF", "secondaryHex": "#505359"},
        ],
        "sizes": ["S", "M", "L", "XL"],
        "variants": {
            "Piedra|S": 0,
            "Piedra|M": 2,
            "Piedra|L": 2,
            "Piedra|XL": 1,
            "Grafito|S": 3,
            "Grafito|M": 3,
            "Grafito|L": 1,
            "Grafito|XL": 0,
        },
    },
    {
        "id": "nu-cap-01",
        "sku": "NU-07",
        "name": 'Gorra 5-Panel Nylon "Nómada"',
        "category": "Gorras",
        "price": 28,
        "edition": "NYLON REPELENTE · BROCHE TÁCTICO",
        "description": "Perfil bajo ultraligero con correa ajustable de cinta tejida y etiqueta tejida.",
        "artwork": "cap-5panel",
        "paused": False,
        "colors": [
            {"name": "Negro Mate", "hex": "#1B1B1D", "accentHex": "#F0EDE6", "secondaryHex": "#3B3B40"},
            {"name": "Arena", "hex": "#D8CCB8", "accentHex": "#181818", "secondaryHex": "#B2A38C"},
            {"name": "Bosque", "hex": "#2F4337", "accentHex": "#EFEBE2", "secondaryHex": "#1E2D24"},
        ],
        "sizes": ["Única"],
        "variants": {
            "Negro Mate|Única": 5,
            "Arena|Única": 2,
            "Bosque|Única": 1,
        },
    },
    {
        "id": "nu-cap-02",
        "sku": "NU-08",
        "name": 'Dad Cap Sarga "Distrito"',
        "category": "Gorras",
        "price": 26,
        "edition": "ALGODÓN LAVADO · BORDADO PLANO",
        "description": "Corona desestructurada de 6 paneles con visera curva y hebilla metálica cepillada.",
        "artwork": "cap-dad",
        "paused": False,
        "colors": [
            {"name": "Crudo", "hex": "#EAE4D7", "accentHex": "#1B1B1B", "secondaryHex": "#C5BCAB"},
            {"name": "Azul Marino", "hex": "#222F42", "accentHex": "#EFECE4", "secondaryHex": "#384A66"},
        ],
        "sizes": ["Única"],
        "variants": {
            "Crudo|Única": 2,
            "Azul Marino|Única": 0,
        },
    },
    {
        "id": "nu-acc-01",
        "sku": "NU-09",
        "name": "Crossbody Ripstop 3L",
        "category": "Accesorios",
        "price": 44,
        "edition": "CORDURA RIPSTOP · CIERRE YKK",
        "description": "Bolso cruzado compacto con divisor interno acolchado y gancho rápido para llaves.",
        "artwork": "crossbody",
        "paused": False,
        "colors": [
            {"name": "Negro Técnico", "hex": "#1A1B1D", "accentHex": "#E8E5DD", "secondaryHex": "#3D3F44"},
            {"name": "Caqui", "hex": "#8E8268", "accentHex": "#151515", "secondaryHex": "#635A46"},
        ],
        "sizes": ["Única"],
        "variants": {
            "Negro Técnico|Única": 3,
            "Caqui|Única": 2,
        },
    },
    {
        "id": "nu-acc-02",
        "sku": "NU-10",
        "name": "Medias Crew Ribbed Pack x2",
        "category": "Accesorios",
        "price": 18,
        "edition": "ALGODÓN PEINADO · TALÓN REFORZADO",
        "description": "Dúo de medias caña media con tejido acanalado firme y marca tejida en puño.",
        "artwork": "socks",
        "paused": False,
        "colors": [
            {"name": "Hueso + Negro", "hex": "#EAE4D8", "accentHex": "#151515", "secondaryHex": "#1F1F21"},
            {"name": "Arena + Oliva", "hex": "#D8CBB6", "accentHex": "#282F23", "secondaryHex": "#535D49"},
        ],
        "sizes": ["Única"],
        "variants": {
            "Hueso + Negro|Única": 7,
            "Arena + Oliva|Única": 1,
        },
    },
]


def get_db_path() -> Path:
    custom = os.environ.get("DATABASE_PATH") or os.environ.get("NOMADA_DB_PATH")
    if custom:
        path = Path(custom)
        if not path.is_absolute():
            path = (BASE_DIR / path).resolve()
        return path
    return DEFAULT_DB_PATH


def get_connection() -> sqlite3.Connection:
    db_path = get_db_path()
    db_path.parent.mkdir(parents=True, exist_ok=True)
    # isolation_level=None enables manual BEGIN IMMEDIATE / COMMIT / ROLLBACK transactions
    conn = sqlite3.connect(str(db_path), timeout=10.0, isolation_level=None)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    conn.execute("PRAGMA busy_timeout = 5000;")
    return conn


def _seed_products(conn: sqlite3.Connection) -> None:
    for sort_order, prod in enumerate(SEED_PRODUCTS):
        conn.execute(
            """
            INSERT INTO products (
                id, sku, name, category, price, edition, description,
                artwork, paused, colors_json, sizes_json, sort_order
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                prod["id"],
                prod["sku"],
                prod["name"],
                prod["category"],
                float(prod["price"]),
                prod["edition"],
                prod["description"],
                prod["artwork"],
                1 if prod["paused"] else 0,
                json.dumps(prod["colors"], ensure_ascii=False),
                json.dumps(prod["sizes"], ensure_ascii=False),
                sort_order,
            ),
        )
        for color_obj in prod["colors"]:
            color_name = color_obj["name"]
            for size in prod["sizes"]:
                key = f"{color_name}|{size}"
                stock = int(prod["variants"].get(key, 0))
                conn.execute(
                    """
                    INSERT INTO variants (product_id, color, size, stock)
                    VALUES (?, ?, ?, ?)
                    """,
                    (prod["id"], color_name, size, max(0, stock)),
                )


def init_db() -> Path:
    conn = get_connection()
    try:
        conn.execute("PRAGMA journal_mode = WAL;")
        schema_sql = SCHEMA_PATH.read_text(encoding="utf-8")
        conn.executescript(schema_sql)
        conn.execute("PRAGMA foreign_keys = ON;")

        count = conn.execute("SELECT COUNT(*) FROM products").fetchone()[0]
        if count == 0:
            conn.execute("BEGIN IMMEDIATE")
            try:
                _seed_products(conn)
                conn.execute("COMMIT")
            except Exception:
                conn.execute("ROLLBACK")
                raise
    finally:
        conn.close()
    return get_db_path()


def reset_db() -> None:
    conn = get_connection()
    try:
        conn.execute("BEGIN IMMEDIATE")
        try:
            conn.execute("DELETE FROM order_items")
            conn.execute("DELETE FROM orders")
            conn.execute("DELETE FROM variants")
            conn.execute("DELETE FROM products")
            conn.execute(
                "DELETE FROM sqlite_sequence WHERE name IN ('variants', 'orders', 'order_items')"
            )
            _seed_products(conn)
            conn.execute("COMMIT")
        except Exception:
            conn.execute("ROLLBACK")
            raise
    finally:
        conn.close()


def fetch_all_products(conn: sqlite3.Connection) -> list[dict]:
    product_rows = conn.execute(
        """
        SELECT id, sku, name, category, price, edition, description,
               artwork, paused, colors_json, sizes_json
        FROM products
        ORDER BY sort_order ASC, id ASC
        """
    ).fetchall()

    variant_rows = conn.execute(
        """
        SELECT id, product_id, color, size, stock
        FROM variants
        ORDER BY id ASC
        """
    ).fetchall()

    variants_by_product: dict[str, list[sqlite3.Row]] = {}
    for v in variant_rows:
        variants_by_product.setdefault(v["product_id"], []).append(v)

    result = []
    for row in product_rows:
        v_rows = variants_by_product.get(row["id"], [])
        variants_map = {}
        variant_ids = {}
        variant_list = []

        for v in v_rows:
            key = f"{v['color']}|{v['size']}"
            variants_map[key] = int(v["stock"])
            variant_ids[key] = int(v["id"])
            variant_list.append(
                {
                    "id": int(v["id"]),
                    "color": v["color"],
                    "size": v["size"],
                    "stock": int(v["stock"]),
                }
            )

        price_val = float(row["price"])
        result.append(
            {
                "id": row["id"],
                "sku": row["sku"],
                "name": row["name"],
                "category": row["category"],
                "price": int(price_val) if price_val.is_integer() else price_val,
                "edition": row["edition"],
                "description": row["description"],
                "artwork": row["artwork"],
                "paused": bool(row["paused"]),
                "colors": json.loads(row["colors_json"]),
                "sizes": json.loads(row["sizes_json"]),
                "variants": variants_map,
                "variantIds": variant_ids,
                "variantList": variant_list,
            }
        )
    return result


def fetch_all_orders(conn: sqlite3.Connection) -> list[dict]:
    order_rows = conn.execute(
        """
        SELECT id, code, customer_name, customer_phone, customer_email,
               customer_document_id, delivery_method, delivery_address,
               delivery_reference, payment_method, payment_reference,
               receipt_name, subtotal, shipping_cost, total, created_at
        FROM orders
        ORDER BY id DESC
        """
    ).fetchall()

    if not order_rows:
        return []

    item_rows = conn.execute(
        """
        SELECT order_id, product_id, variant_id, product_name, sku,
               color, size, quantity, unit_price
        FROM order_items
        ORDER BY id ASC
        """
    ).fetchall()

    items_by_order: dict[int, list[dict]] = {}
    for item in item_rows:
        items_by_order.setdefault(item["order_id"], []).append(
            {
                "productId": item["product_id"],
                "variantId": int(item["variant_id"]),
                "name": item["product_name"],
                "sku": item["sku"],
                "color": item["color"],
                "size": item["size"],
                "quantity": int(item["quantity"]),
                "unitPrice": float(item["unit_price"]),
            }
        )

    orders = []
    for row in order_rows:
        orders.append(
            {
                "id": int(row["id"]),
                "code": row["code"],
                "createdAt": row["created_at"],
                "customer": {
                    "fullName": row["customer_name"],
                    "phone": row["customer_phone"],
                    "email": row["customer_email"],
                    "documentId": row["customer_document_id"],
                },
                "deliveryMethod": row["delivery_method"],
                "deliveryAddress": row["delivery_address"],
                "deliveryReference": row["delivery_reference"],
                "paymentMethod": row["payment_method"],
                "paymentReference": row["payment_reference"],
                "receiptName": row["receipt_name"],
                "subtotal": float(row["subtotal"]),
                "shippingCost": float(row["shipping_cost"]),
                "total": float(row["total"]),
                "items": items_by_order.get(row["id"], []),
            }
        )
    return orders
