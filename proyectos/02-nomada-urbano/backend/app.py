import os
import random
from datetime import datetime, timezone
from flask import Flask, jsonify, request
from flask_cors import CORS

try:
    from backend.db import (
        DELIVERY_FEE,
        fetch_all_orders,
        fetch_all_products,
        get_connection,
        get_db_path,
        init_db,
        reset_db,
    )
except ImportError:
    from db import (
        DELIVERY_FEE,
        fetch_all_orders,
        fetch_all_products,
        get_connection,
        get_db_path,
        init_db,
        reset_db,
    )

DEFAULT_CORS_ORIGINS = (
    "http://localhost:5175,"
    "http://127.0.0.1:5175,"
    "http://localhost:5173,"
    "http://127.0.0.1:5173"
)


def _parse_cors_origins() -> list[str] | str:
    raw = os.environ.get("CORS_ORIGINS", DEFAULT_CORS_ORIGINS).strip()
    if not raw or raw == "*":
        return "*"
    origins = [origin.strip() for origin in raw.split(",") if origin.strip()]
    return origins if origins else "*"


app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": _parse_cors_origins()}})

# Auto-initialize and seed SQLite database (respects DATABASE_PATH env var)
init_db()


def _generate_unique_order_code(conn) -> str:
    for _ in range(30):
        code = f"NU-{random.randint(1000, 9999)}"
        exists = conn.execute(
            "SELECT 1 FROM orders WHERE code = ?", (code,)
        ).fetchone()
        if not exists:
            return code
    return f"NU-{int(datetime.now(timezone.utc).timestamp()) % 10000:04d}"


@app.get("/api/health")
def health():
    conn = get_connection()
    try:
        products_count = conn.execute("SELECT COUNT(*) FROM products").fetchone()[0]
        variants_count = conn.execute("SELECT COUNT(*) FROM variants").fetchone()[0]
        orders_count = conn.execute("SELECT COUNT(*) FROM orders").fetchone()[0]
    finally:
        conn.close()

    return jsonify(
        {
            "status": "ok",
            "service": "nomada-urbano-api",
            "database": "sqlite",
            "dbPath": str(get_db_path()),
            "products": products_count,
            "variants": variants_count,
            "orders": orders_count,
        }
    )


@app.get("/api/products")
def list_products():
    conn = get_connection()
    try:
        products = fetch_all_products(conn)
    finally:
        conn.close()
    return jsonify({"products": products})


@app.get("/api/orders")
def list_orders():
    conn = get_connection()
    try:
        orders = fetch_all_orders(conn)
    finally:
        conn.close()
    return jsonify({"orders": orders})


@app.post("/api/orders")
def create_order():
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        return jsonify({"error": "Cuerpo JSON inválido."}), 400

    items = payload.get("items")
    if not isinstance(items, list) or len(items) == 0:
        return jsonify({"error": "El pedido debe incluir al menos un artículo."}), 400

    customer = payload.get("customer") or {}
    full_name = str(customer.get("fullName", "")).strip()
    phone = str(customer.get("phone", "")).strip()
    email = str(customer.get("email", "")).strip()
    document_id = str(customer.get("documentId", "")).strip()

    if len(full_name) < 2 or len(phone) < 7 or "@" not in email:
        return jsonify({"error": "Datos del cliente incompletos o inválidos."}), 400

    delivery_method = payload.get("deliveryMethod", "pickup")
    if delivery_method not in ("pickup", "delivery"):
        return jsonify({"error": "Método de entrega inválido."}), 400

    delivery_address = str(
        payload.get(
            "deliveryAddress",
            "Av. Francisco de Miranda, Nivel Galería, Local 14 · Chacao",
        )
    ).strip()
    delivery_reference = str(payload.get("deliveryReference", "")).strip()

    payment_method = payload.get("paymentMethod", "pagoMovil")
    if payment_method not in ("pagoMovil", "zelle"):
        return jsonify({"error": "Método de pago inválido."}), 400

    payment_reference = str(payload.get("paymentReference", "Adjunto")).strip()
    receipt_name = str(payload.get("receiptName", "Comprobante")).strip()

    # Consolidate duplicate lines by (productId, color, size) or variantId
    conn = get_connection()
    try:
        conn.execute("BEGIN IMMEDIATE")
        try:
            requested_by_variant: dict[int, dict] = {}
            conflicts = []

            for raw_item in items:
                if not isinstance(raw_item, dict):
                    conn.execute("ROLLBACK")
                    return jsonify({"error": "Artículo inválido en el pedido."}), 400

                try:
                    qty = int(raw_item.get("quantity", 0))
                except (TypeError, ValueError):
                    qty = 0

                if qty <= 0:
                    conn.execute("ROLLBACK")
                    return jsonify({"error": "Cantidad de artículo inválida."}), 400

                variant_id = raw_item.get("variantId")
                if variant_id is not None:
                    row = conn.execute(
                        """
                        SELECT v.id AS variant_id, v.product_id, v.color, v.size, v.stock,
                               p.sku, p.name, p.price, p.paused
                        FROM variants v
                        JOIN products p ON p.id = v.product_id
                        WHERE v.id = ?
                        """,
                        (int(variant_id),),
                    ).fetchone()
                else:
                    product_id = str(raw_item.get("productId", "")).strip()
                    color = str(raw_item.get("color", "")).strip()
                    size = str(raw_item.get("size", "")).strip()
                    row = conn.execute(
                        """
                        SELECT v.id AS variant_id, v.product_id, v.color, v.size, v.stock,
                               p.sku, p.name, p.price, p.paused
                        FROM variants v
                        JOIN products p ON p.id = v.product_id
                        WHERE v.product_id = ? AND v.color = ? AND v.size = ?
                        """,
                        (product_id, color, size),
                    ).fetchone()

                if row is None:
                    conn.execute("ROLLBACK")
                    return jsonify({"error": "Variante de producto no encontrada."}), 404

                vid = int(row["variant_id"])
                if vid in requested_by_variant:
                    requested_by_variant[vid]["quantity"] += qty
                else:
                    requested_by_variant[vid] = {
                        "variant_id": vid,
                        "product_id": row["product_id"],
                        "sku": row["sku"],
                        "name": row["name"],
                        "color": row["color"],
                        "size": row["size"],
                        "unit_price": float(row["price"]),
                        "paused": bool(row["paused"]),
                        "available_stock": int(row["stock"]),
                        "quantity": qty,
                    }

            # Verify availability atomically before decrementing
            for line in requested_by_variant.values():
                if line["paused"]:
                    conflicts.append(
                        f"{line['name']} está pausado temporalmente y no disponible."
                    )
                elif line["available_stock"] < line["quantity"]:
                    conflicts.append(
                        f"{line['name']} ({line['color']} · {line['size']}): solicitaste {line['quantity']} y quedan {line['available_stock']}."
                    )

            if conflicts:
                conn.execute("ROLLBACK")
                return (
                    jsonify(
                        {
                            "error": "Stock insuficiente para completar el pedido.",
                            "code": "INSUFFICIENT_STOCK",
                            "details": conflicts,
                        }
                    ),
                    409,
                )

            # Decrement variant stock atomically with CHECK(stock >= 0) guard
            subtotal = 0.0
            for line in requested_by_variant.values():
                cursor = conn.execute(
                    """
                    UPDATE variants
                    SET stock = stock - ?
                    WHERE id = ? AND stock >= ?
                    """,
                    (line["quantity"], line["variant_id"], line["quantity"]),
                )
                if cursor.rowcount != 1:
                    conn.execute("ROLLBACK")
                    return (
                        jsonify(
                            {
                                "error": "Stock insuficiente por actualización concurrente.",
                                "code": "INSUFFICIENT_STOCK",
                            }
                        ),
                        409,
                    )
                subtotal += line["unit_price"] * line["quantity"]

            shipping_cost = DELIVERY_FEE if delivery_method == "delivery" else 0.0
            total = subtotal + shipping_cost
            code = _generate_unique_order_code(conn)
            created_at = datetime.now(timezone.utc).isoformat()

            order_cursor = conn.execute(
                """
                INSERT INTO orders (
                    code, customer_name, customer_phone, customer_email,
                    customer_document_id, delivery_method, delivery_address,
                    delivery_reference, payment_method, payment_reference,
                    receipt_name, subtotal, shipping_cost, total, created_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    code,
                    full_name,
                    phone,
                    email,
                    document_id,
                    delivery_method,
                    delivery_address,
                    delivery_reference,
                    payment_method,
                    payment_reference,
                    receipt_name,
                    subtotal,
                    shipping_cost,
                    total,
                    created_at,
                ),
            )
            order_id = order_cursor.lastrowid

            for line in requested_by_variant.values():
                conn.execute(
                    """
                    INSERT INTO order_items (
                        order_id, product_id, variant_id, product_name,
                        sku, color, size, quantity, unit_price
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        order_id,
                        line["product_id"],
                        line["variant_id"],
                        line["name"],
                        line["sku"],
                        line["color"],
                        line["size"],
                        line["quantity"],
                        line["unit_price"],
                    ),
                )

            conn.execute("COMMIT")
        except Exception:
            conn.execute("ROLLBACK")
            raise

        products = fetch_all_products(conn)
        orders = fetch_all_orders(conn)
        created_order = next((o for o in orders if o["code"] == code), orders[0])
    finally:
        conn.close()

    return jsonify({"order": created_order, "products": products}), 201


@app.patch("/api/owner/variants/<int:variant_id>")
def update_variant_stock(variant_id: int):
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict) or "stock" not in payload:
        return jsonify({"error": "Debes indicar 'stock' (entero >= 0)."}), 400

    try:
        stock = int(payload["stock"])
    except (TypeError, ValueError):
        return jsonify({"error": "Stock inválido."}), 400

    if stock < 0 or stock > 9999:
        return jsonify({"error": "El stock debe estar entre 0 y 9999."}), 400

    conn = get_connection()
    try:
        conn.execute("BEGIN IMMEDIATE")
        try:
            cursor = conn.execute(
                "UPDATE variants SET stock = ? WHERE id = ?",
                (stock, variant_id),
            )
            if cursor.rowcount == 0:
                conn.execute("ROLLBACK")
                return jsonify({"error": "Variante no encontrada."}), 404
            conn.execute("COMMIT")
        except Exception:
            conn.execute("ROLLBACK")
            raise

        updated_row = conn.execute(
            "SELECT id, product_id, color, size, stock FROM variants WHERE id = ?",
            (variant_id,),
        ).fetchone()
        products = fetch_all_products(conn)
    finally:
        conn.close()

    return jsonify(
        {
            "variant": {
                "id": int(updated_row["id"]),
                "productId": updated_row["product_id"],
                "color": updated_row["color"],
                "size": updated_row["size"],
                "stock": int(updated_row["stock"]),
            },
            "products": products,
        }
    )


@app.patch("/api/owner/products/<product_id>")
def update_product_pause(product_id: str):
    payload = request.get_json(silent=True) or {}

    conn = get_connection()
    try:
        conn.execute("BEGIN IMMEDIATE")
        try:
            row = conn.execute(
                "SELECT id, paused FROM products WHERE id = ?",
                (product_id,),
            ).fetchone()
            if row is None:
                conn.execute("ROLLBACK")
                return jsonify({"error": "Producto no encontrado."}), 404

            if "paused" in payload:
                next_paused = 1 if bool(payload["paused"]) else 0
            else:
                next_paused = 0 if row["paused"] else 1

            conn.execute(
                "UPDATE products SET paused = ? WHERE id = ?",
                (next_paused, product_id),
            )
            conn.execute("COMMIT")
        except Exception:
            conn.execute("ROLLBACK")
            raise

        products = fetch_all_products(conn)
        updated_product = next((p for p in products if p["id"] == product_id), None)
    finally:
        conn.close()

    return jsonify({"product": updated_product, "products": products})


@app.post("/api/owner/reset")
def reset_inventory():
    reset_db()
    conn = get_connection()
    try:
        products = fetch_all_products(conn)
    finally:
        conn.close()
    return jsonify({"status": "reset", "products": products, "orders": []})


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5002"))
    app.run(host="127.0.0.1", port=port, debug=False)
