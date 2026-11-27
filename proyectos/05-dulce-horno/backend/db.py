import json
import os
import random
import sqlite3
import time
from datetime import date, datetime, timedelta
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
DEFAULT_DB_PATH = DATA_DIR / "dulce.db"
SCHEMA_PATH = BASE_DIR / "schema.sql"


def get_db_path() -> Path:
    env_path = os.environ.get("DATABASE_PATH", "").strip()
    if env_path:
        return Path(env_path).expanduser().resolve()
    return DEFAULT_DB_PATH


DB_PATH = get_db_path()

STATUS_LABEL_TO_ID = {
    "Recibido": "recibido",
    "En horneado": "horneado",
    "Decoración": "decoracion",
    "Listo para entrega": "listo",
}

STATUS_ID_TO_LABEL = {v: k for k, v in STATUS_LABEL_TO_ID.items()}


def normalize_status_label(value: str) -> str | None:
    if not isinstance(value, str):
        return None
    cleaned = value.strip()
    if cleaned in STATUS_LABEL_TO_ID:
        return cleaned
    lowered = cleaned.lower()
    if lowered in STATUS_ID_TO_LABEL:
        return STATUS_ID_TO_LABEL[lowered]
    for label in STATUS_LABEL_TO_ID:
        if label.lower() == lowered:
            return label
    return None


SEED_READY_CAKES = [
    {
        "id": "ready-red-velvet",
        "name": "Red Velvet & Mascarpone",
        "subtitle": "Cacao suave, terciopelo rojo y frosting de queso crema batido",
        "servings": "10–12 porciones",
        "price": 36900,
        "stock": 2,
        "initial_stock": 2,
        "tag": "Favorita de la casa",
        "ready_time": "Lista desde las 11:00",
        "art_variant": "red-velvet",
        "specs": {
            "sizeLabel": "12 personas (20 cm)",
            "spongeLabel": "Red Velvet",
            "fillingLabel": "Queso Crema Mascarpone",
            "frostingLabel": "Cream Cheese Suave",
            "extrasLabels": ["Frutas frescas"],
        },
    },
    {
        "id": "ready-maracuya",
        "name": "Tres Leches de Maracuyá",
        "subtitle": "Bizcocho esponjoso embebido con glaseado cítrico y merengue dorado",
        "servings": "8–10 porciones",
        "price": 32500,
        "stock": 3,
        "initial_stock": 3,
        "tag": "Recién salida",
        "ready_time": "Lista ahora",
        "art_variant": "maracuya",
        "specs": {
            "sizeLabel": "10 personas (18 cm)",
            "spongeLabel": "Vainilla de Madagascar",
            "fillingLabel": "Curd de Maracuyá",
            "frostingLabel": "Merengue Suizo Tostado",
            "extrasLabels": ["Flores comestibles"],
        },
    },
    {
        "id": "ready-cacao",
        "name": "Selva Negra Cacao 70%",
        "subtitle": "Chocolate belga intenso, compota de cerezas y crema chantilly",
        "servings": "12 porciones",
        "price": 39500,
        "stock": 1,
        "initial_stock": 1,
        "tag": "Última unidad",
        "ready_time": "Lista ahora",
        "art_variant": "chocolate",
        "specs": {
            "sizeLabel": "12 personas (20 cm)",
            "spongeLabel": "Chocolate Belga 70%",
            "fillingLabel": "Ganache & Cerezas",
            "frostingLabel": "Ganache Chocolate Oscuro",
            "extrasLabels": ["Frutas frescas"],
        },
    },
    {
        "id": "ready-limon",
        "name": "Limón Amalfi & Amapolas",
        "subtitle": "Miga húmeda de limón natural, curd artesanal y macarons cítricos",
        "servings": "6–8 porciones",
        "price": 27900,
        "stock": 4,
        "initial_stock": 4,
        "tag": "Fresca y ligera",
        "ready_time": "Lista desde las 12:00",
        "art_variant": "limon",
        "specs": {
            "sizeLabel": "6–8 personas (15 cm)",
            "spongeLabel": "Limón Artesanal",
            "fillingLabel": "Curd de Limón",
            "frostingLabel": "Buttercream Vainilla",
            "extrasLabels": ["Macarons artesanales"],
        },
    },
    {
        "id": "ready-frutilla",
        "name": "Naked Cake Frutos del Bosque",
        "subtitle": "Capas semi-desnudas de vainilla, dulce de leche y berries orgánicos",
        "servings": "12 porciones",
        "price": 35900,
        "stock": 2,
        "initial_stock": 2,
        "tag": "Artesanal",
        "ready_time": "Lista ahora",
        "art_variant": "naked-berries",
        "specs": {
            "sizeLabel": "12 personas (20 cm)",
            "spongeLabel": "Vainilla de Madagascar",
            "fillingLabel": "Crema de Frutilla",
            "frostingLabel": "Naked Rústica",
            "extrasLabels": ["Frutas frescas", "Flores comestibles"],
        },
    },
]


def _seed_orders():
    today = date.today().isoformat()
    tomorrow = (date.today() + timedelta(days=1)).isoformat()
    base_ts = int(time.time() * 1000) - 600_000
    return [
        {
            "code": "DH-7391",
            "status": "En horneado",
            "created_at": "Hoy · 08:40",
            "sort_ts": base_ts + 3000,
            "order_type": "custom",
            "ready_cake_id": None,
            "title": "Torta a la medida · 12 personas",
            "customer_name": "Camila Valdés",
            "phone": "+56 9 8421 3390",
            "email": "camila.valdes@ejemplo.cl",
            "delivery_mode": "despacho",
            "address": "Av. Italia 1420, Depto 402, Providencia",
            "delivery_date": tomorrow,
            "delivery_slot": "Mañana · 10:00 – 12:30",
            "dedication": "Feliz cumpleaños mamá, te amamos infinito",
            "payment_plan": "50",
            "payment_method": "Transferencia bancaria",
            "total_price": 54700,
            "paid_amount": 27350,
            "specs": {
                "sizeId": "12",
                "sizeLabel": "12 personas",
                "spongeId": "red-velvet",
                "spongeLabel": "Red Velvet",
                "fillingId": "mascarpone",
                "fillingLabel": "Queso Crema Mascarpone",
                "frostingId": "buttercream",
                "frostingLabel": "Buttercream Vainilla",
                "extrasIds": ["frutas", "flores"],
                "extrasLabels": ["Frutas frescas", "Flores comestibles"],
            },
        },
        {
            "code": "DH-7408",
            "status": "Decoración",
            "created_at": "Hoy · 09:15",
            "sort_ts": base_ts + 2000,
            "order_type": "custom",
            "ready_cake_id": None,
            "title": "Torta a la medida · 20 personas",
            "customer_name": "Matías Rojas",
            "phone": "+56 9 7710 5822",
            "email": "matias.rojas@ejemplo.cl",
            "delivery_mode": "retiro",
            "address": "Retiro en Taller Dulce Horno (Barrio Lastarria)",
            "delivery_date": today,
            "delivery_slot": "Tarde · 16:30 – 19:30",
            "dedication": "Felices 30 Sofía",
            "payment_plan": "100",
            "payment_method": "Tarjeta débito / crédito",
            "total_price": 77100,
            "paid_amount": 77100,
            "specs": {
                "sizeId": "20",
                "sizeLabel": "20 personas",
                "spongeId": "chocolate",
                "spongeLabel": "Chocolate",
                "fillingId": "dulce-leche",
                "fillingLabel": "Dulce de Leche Artesanal",
                "frostingId": "terracotta-rose",
                "frostingLabel": "Buttercream Rosa Terracota",
                "extrasIds": ["topper", "macarons"],
                "extrasLabels": ["Topper personalizado", "Macarons artesanales"],
            },
        },
        {
            "code": "DH-7422",
            "status": "Listo para entrega",
            "created_at": "Hoy · 07:55",
            "sort_ts": base_ts + 1000,
            "order_type": "ready",
            "ready_cake_id": "ready-maracuya",
            "title": "Tres Leches de Maracuyá",
            "customer_name": "Elena Fuentes",
            "phone": "+56 9 6340 1984",
            "email": "elena.fuentes@ejemplo.cl",
            "delivery_mode": "retiro",
            "address": "Retiro en Taller Dulce Horno (Barrio Lastarria)",
            "delivery_date": today,
            "delivery_slot": "Mediodía · 13:00 – 16:00",
            "dedication": "Gracias por todo, abuela",
            "payment_plan": "100",
            "payment_method": "Pago digital / QR",
            "total_price": 32500,
            "paid_amount": 32500,
            "specs": {
                "sizeId": "12",
                "sizeLabel": "8–10 porciones",
                "spongeId": "vainilla",
                "spongeLabel": "Vainilla de Madagascar",
                "fillingId": "curd-limon",
                "fillingLabel": "Curd de Maracuyá",
                "frostingId": "merengue",
                "frostingLabel": "Merengue Suizo Tostado",
                "extrasIds": ["flores"],
                "extrasLabels": ["Flores comestibles"],
            },
        },
    ]


def get_connection(db_path: Path | None = None) -> sqlite3.Connection:
    resolved = db_path if db_path is not None else get_db_path()
    resolved.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(str(resolved), timeout=10.0)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn


def _serialize_ready_cake(row: sqlite3.Row) -> dict:
    return {
        "id": row["id"],
        "name": row["name"],
        "subtitle": row["subtitle"],
        "servings": row["servings"],
        "price": row["price"],
        "stock": row["stock"],
        "initialStock": row["initial_stock"],
        "tag": row["tag"],
        "readyTime": row["ready_time"],
        "artVariant": row["art_variant"],
        "specs": json.loads(row["specs_json"]),
    }


def _serialize_order(row: sqlite3.Row) -> dict:
    status_label = row["status"]
    return {
        "code": row["code"],
        "status": status_label,
        "statusId": STATUS_LABEL_TO_ID.get(status_label, "recibido"),
        "createdAt": row["created_at"],
        "orderType": row["order_type"],
        "readyCakeId": row["ready_cake_id"],
        "title": row["title"],
        "customerName": row["customer_name"],
        "phone": row["phone"],
        "email": row["email"],
        "deliveryMode": row["delivery_mode"],
        "address": row["address"],
        "deliveryDate": row["delivery_date"],
        "deliverySlot": row["delivery_slot"],
        "dedication": row["dedication"],
        "paymentPlan": row["payment_plan"],
        "paymentMethod": row["payment_method"],
        "totalPrice": row["total_price"],
        "paidAmount": row["paid_amount"],
        "specs": json.loads(row["specs_json"]),
    }


def _insert_seed_data(conn: sqlite3.Connection) -> None:
    for cake in SEED_READY_CAKES:
        conn.execute(
            """
            INSERT INTO ready_cakes (
                id, name, subtitle, servings, price, stock, initial_stock,
                tag, ready_time, art_variant, specs_json
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                cake["id"],
                cake["name"],
                cake["subtitle"],
                cake["servings"],
                cake["price"],
                cake["stock"],
                cake["initial_stock"],
                cake["tag"],
                cake["ready_time"],
                cake["art_variant"],
                json.dumps(cake["specs"], ensure_ascii=False),
            ),
        )

    for order in _seed_orders():
        conn.execute(
            """
            INSERT INTO orders (
                code, status, created_at, sort_ts, order_type, ready_cake_id,
                title, customer_name, phone, email, delivery_mode, address,
                delivery_date, delivery_slot, dedication, payment_plan,
                payment_method, total_price, paid_amount, specs_json
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                order["code"],
                order["status"],
                order["created_at"],
                order["sort_ts"],
                order["order_type"],
                order["ready_cake_id"],
                order["title"],
                order["customer_name"],
                order["phone"],
                order["email"],
                order["delivery_mode"],
                order["address"],
                order["delivery_date"],
                order["delivery_slot"],
                order["dedication"],
                order["payment_plan"],
                order["payment_method"],
                order["total_price"],
                order["paid_amount"],
                json.dumps(order["specs"], ensure_ascii=False),
            ),
        )


def init_db(db_path: Path | None = None) -> None:
    schema_sql = SCHEMA_PATH.read_text(encoding="utf-8")
    with get_connection(db_path) as conn:
        conn.executescript(schema_sql)
        ready_count = conn.execute("SELECT COUNT(*) FROM ready_cakes").fetchone()[0]
        order_count = conn.execute("SELECT COUNT(*) FROM orders").fetchone()[0]
        if ready_count == 0 and order_count == 0:
            _insert_seed_data(conn)
            conn.commit()


def reset_db(db_path: Path | None = None) -> dict:
    init_db(db_path)
    with get_connection(db_path) as conn:
        conn.execute("BEGIN IMMEDIATE")
        conn.execute("DELETE FROM orders")
        conn.execute("DELETE FROM ready_cakes")
        _insert_seed_data(conn)
        conn.commit()
    return {
        "readyCakes": list_ready_cakes(db_path),
        "orders": list_orders(db_path),
    }


def list_ready_cakes(db_path: Path | None = None) -> list[dict]:
    with get_connection(db_path) as conn:
        rows = conn.execute("SELECT * FROM ready_cakes ORDER BY rowid ASC").fetchall()
        return [_serialize_ready_cake(r) for r in rows]


def list_orders(db_path: Path | None = None) -> list[dict]:
    with get_connection(db_path) as conn:
        rows = conn.execute(
            "SELECT * FROM orders ORDER BY sort_ts DESC, rowid DESC"
        ).fetchall()
        return [_serialize_order(r) for r in rows]


def get_order_by_code(code: str, db_path: Path | None = None) -> dict | None:
    normalized = code.strip().upper()
    with get_connection(db_path) as conn:
        row = conn.execute(
            "SELECT * FROM orders WHERE UPPER(code) = ?", (normalized,)
        ).fetchone()
        return _serialize_order(row) if row else None


def _generate_unique_code(conn: sqlite3.Connection) -> str:
    for _ in range(60):
        candidate = f"DH-{random.randint(1000, 9999)}"
        exists = conn.execute(
            "SELECT 1 FROM orders WHERE code = ?", (candidate,)
        ).fetchone()
        if not exists:
            return candidate
    return f"DH-{str(int(time.time() * 1000))[-4:]}"


class OutOfStockError(Exception):
    pass


class ValidationError(Exception):
    pass


def create_order(payload: dict, db_path: Path | None = None) -> tuple[dict, list[dict]]:
    order_type = (payload.get("orderType") or "custom").strip()
    if order_type not in ("custom", "ready"):
        raise ValidationError("orderType debe ser 'custom' o 'ready'.")

    customer_name = str(payload.get("customerName") or "").strip()
    phone = str(payload.get("phone") or "").strip()
    if not customer_name or not phone:
        raise ValidationError("Nombre completo y teléfono son obligatorios.")

    delivery_mode = str(payload.get("deliveryMode") or "despacho").strip()
    if delivery_mode not in ("despacho", "retiro"):
        raise ValidationError("deliveryMode inválido.")

    address = str(payload.get("address") or "").strip()
    if delivery_mode == "retiro" and not address:
        address = "Retiro en Taller Dulce Horno (Barrio Lastarria)"
    if not address:
        raise ValidationError("La dirección de entrega es obligatoria.")

    payment_plan = str(payload.get("paymentPlan") or "50").strip()
    if payment_plan not in ("50", "100"):
        raise ValidationError("paymentPlan debe ser '50' o '100'.")

    payment_method = str(payload.get("paymentMethod") or "Transferencia bancaria").strip()
    delivery_date = str(payload.get("deliveryDate") or date.today().isoformat()).strip()
    delivery_slot = str(payload.get("deliverySlot") or "Mediodía · 13:00 – 16:00").strip()
    dedication = str(payload.get("dedication") or "").strip()
    email = str(payload.get("email") or "sin-correo@cliente.cl").strip()
    ready_cake_id = payload.get("readyCakeId") if order_type == "ready" else None
    specs = payload.get("specs") if isinstance(payload.get("specs"), dict) else {}

    conn = get_connection(db_path)
    try:
        conn.execute("BEGIN IMMEDIATE")

        if order_type == "ready":
            if not ready_cake_id:
                raise ValidationError("readyCakeId es obligatorio para tortas listas hoy.")
            cake_row = conn.execute(
                "SELECT * FROM ready_cakes WHERE id = ?", (ready_cake_id,)
            ).fetchone()
            if not cake_row:
                raise ValidationError("Torta lista no encontrada.")
            if cake_row["stock"] <= 0:
                raise OutOfStockError(
                    f"Lo sentimos, '{cake_row['name']}' se acaba de agotar por hoy."
                )

            conn.execute(
                "UPDATE ready_cakes SET stock = stock - 1 WHERE id = ? AND stock > 0",
                (ready_cake_id,),
            )
            title = str(payload.get("title") or cake_row["name"]).strip()
            total_price = int(cake_row["price"])
            if not specs:
                specs = json.loads(cake_row["specs_json"])
        else:
            title = str(payload.get("title") or "Torta a la medida").strip()
            try:
                total_price = int(payload.get("totalPrice", 0))
            except (TypeError, ValueError) as exc:
                raise ValidationError("totalPrice inválido.") from exc
            if total_price <= 0:
                raise ValidationError("totalPrice debe ser mayor a 0.")

        paid_amount = (
            round(total_price * 0.5) if payment_plan == "50" else total_price
        )
        code = _generate_unique_code(conn)
        created_at = f"Hoy · {datetime.now().strftime('%H:%M')}"
        sort_ts = int(time.time() * 1000)

        conn.execute(
            """
            INSERT INTO orders (
                code, status, created_at, sort_ts, order_type, ready_cake_id,
                title, customer_name, phone, email, delivery_mode, address,
                delivery_date, delivery_slot, dedication, payment_plan,
                payment_method, total_price, paid_amount, specs_json
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                code,
                "Recibido",
                created_at,
                sort_ts,
                order_type,
                ready_cake_id,
                title,
                customer_name,
                phone,
                email,
                delivery_mode,
                address,
                delivery_date,
                delivery_slot,
                dedication,
                payment_plan,
                payment_method,
                total_price,
                paid_amount,
                json.dumps(specs, ensure_ascii=False),
            ),
        )
        conn.commit()

        order_row = conn.execute(
            "SELECT * FROM orders WHERE code = ?", (code,)
        ).fetchone()
        ready_rows = conn.execute(
            "SELECT * FROM ready_cakes ORDER BY rowid ASC"
        ).fetchall()
        return _serialize_order(order_row), [_serialize_ready_cake(r) for r in ready_rows]
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


def update_order_status(
    code: str, new_status: str, db_path: Path | None = None
) -> dict | None:
    canonical = normalize_status_label(new_status)
    if not canonical:
        raise ValidationError(
            "Estado inválido. Debe ser: Recibido, En horneado, Decoración o Listo para entrega."
        )

    normalized_code = code.strip().upper()
    with get_connection(db_path) as conn:
        conn.execute("BEGIN IMMEDIATE")
        cur = conn.execute(
            "UPDATE orders SET status = ? WHERE UPPER(code) = ?",
            (canonical, normalized_code),
        )
        if cur.rowcount == 0:
            conn.rollback()
            return None
        conn.commit()
        row = conn.execute(
            "SELECT * FROM orders WHERE UPPER(code) = ?", (normalized_code,)
        ).fetchone()
        return _serialize_order(row)
