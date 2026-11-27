from __future__ import annotations

import json
import os
import random
from datetime import datetime
from typing import Any

from flask import Flask, jsonify, request
from flask_cors import CORS

try:
    from .db import (
        CATEGORIES,
        DONENESS_OPTIONS,
        PAYMENT_METHODS,
        RESTAURANT,
        get_connection,
        get_db_path,
        init_db,
        serialize_order,
        serialize_product,
    )
except ImportError:
    from db import (
        CATEGORIES,
        DONENESS_OPTIONS,
        PAYMENT_METHODS,
        RESTAURANT,
        get_connection,
        get_db_path,
        init_db,
        serialize_order,
        serialize_product,
    )

DEFAULT_PORT = 5001
DEFAULT_CORS_ORIGINS = (
    "http://localhost:5174,http://127.0.0.1:5174,"
    "http://localhost:5173,http://127.0.0.1:5173"
)


def _parse_cors_origins() -> str | list[str]:
    raw = os.environ.get("CORS_ORIGINS", DEFAULT_CORS_ORIGINS).strip()
    if not raw or raw == "*":
        return "*"
    origins = [origin.strip() for origin in raw.split(",") if origin.strip()]
    return origins or ["http://localhost:5174", "http://127.0.0.1:5174"]

VALID_PAYMENT_IDS = {pm["id"] for pm in PAYMENT_METHODS}
DONENESS_LABELS = {d["id"]: d["label"] for d in DONENESS_OPTIONS}
PAYMENT_LABELS = {pm["id"]: pm["label"] for pm in PAYMENT_METHODS}


def _fmt_price(value: float) -> str:
    return f"${value:.2f}"


def _build_whatsapp_text(
    *,
    ticket_code: str,
    items: list[dict[str, Any]],
    delivery_mode: str,
    customer_name: str,
    customer_phone: str,
    customer_address: str,
    payment_method: str,
    subtotal: float,
    delivery_fee: float,
    total: float,
) -> str:
    lines = [
        f"🔥 *NUEVO PEDIDO — {RESTAURANT['name'].upper()}*",
        f"Ticket: *{ticket_code}*",
        f"Modalidad: *{'Delivery' if delivery_mode == 'delivery' else 'Retiro en local'}*",
        f"Cliente: {customer_name}",
    ]
    if customer_phone:
        lines.append(f"Teléfono: {customer_phone}")
    if delivery_mode == "delivery" and customer_address:
        lines.append(f"Dirección: {customer_address}")
    lines.append(f"Pago: *{PAYMENT_LABELS.get(payment_method, payment_method)}*")
    lines.append("")
    lines.append("*Detalle del pedido:*")

    for item in items:
        line_total = item["unitPrice"] * item["quantity"]
        lines.append(f"• {item['quantity']}x {item['name']} — {_fmt_price(line_total)}")
        if item["doneness"]:
            lines.append(f"   Término: {DONENESS_LABELS.get(item['doneness'], item['doneness'])}")
        if item["removed"]:
            lines.append(f"   Sin: {', '.join(item['removed'])}")
        if item["extras"]:
            extras_str = ", ".join(
                f"{ex['name']} (+{_fmt_price(ex['price'])})" for ex in item["extras"]
            )
            lines.append(f"   Extras: {extras_str}")
        if item["notes"]:
            lines.append(f"   Nota: {item['notes']}")

    lines.append("")
    lines.append(f"Subtotal: {_fmt_price(subtotal)}")
    if delivery_mode == "delivery":
        lines.append(f"Delivery: {_fmt_price(delivery_fee)}")
    lines.append(f"*TOTAL: {_fmt_price(total)}*")
    return "\n".join(lines)


def _generate_unique_ticket_code(conn) -> str:
    for _ in range(30):
        code = f"#BM-{random.randint(1000, 9999)}"
        exists = conn.execute(
            "SELECT 1 FROM orders WHERE ticket_code = ?", (code,)
        ).fetchone()
        if not exists:
            return code
    return f"#BM-{random.randint(10000, 99999)}"


def create_app() -> Flask:
    init_db()

    app = Flask(__name__)
    CORS(app, resources={r"/api/*": {"origins": _parse_cors_origins()}})

    @app.get("/api/health")
    def health():
        db_path = get_db_path()
        with get_connection(db_path) as conn:
            products_count = conn.execute("SELECT COUNT(*) FROM products").fetchone()[0]
            orders_count = conn.execute("SELECT COUNT(*) FROM orders").fetchone()[0]
        return jsonify(
            {
                "status": "ok",
                "service": "brasa-y-miga-api",
                "database": "sqlite",
                "dbFile": db_path.name,
                "productsCount": products_count,
                "ordersCount": orders_count,
            }
        )

    @app.get("/api/menu")
    def get_menu():
        with get_connection() as conn:
            rows = conn.execute(
                "SELECT * FROM products ORDER BY sort_order ASC, id ASC"
            ).fetchall()
        items = [serialize_product(r) for r in rows]
        return jsonify(
            {
                "restaurant": RESTAURANT,
                "categories": CATEGORIES,
                "donenessOptions": DONENESS_OPTIONS,
                "paymentMethods": PAYMENT_METHODS,
                "items": items,
            }
        )

    @app.get("/api/orders")
    def list_orders():
        limit = request.args.get("limit", default=20, type=int)
        limit = max(1, min(limit or 20, 100))

        with get_connection() as conn:
            total_orders = conn.execute("SELECT COUNT(*) FROM orders").fetchone()[0]
            order_rows = conn.execute(
                "SELECT * FROM orders ORDER BY id DESC LIMIT ?", (limit,)
            ).fetchall()

            orders = []
            for order_row in order_rows:
                item_rows = conn.execute(
                    "SELECT * FROM order_items WHERE order_id = ? ORDER BY id ASC",
                    (order_row["id"],),
                ).fetchall()
                orders.append(serialize_order(order_row, item_rows))

        return jsonify({"orders": orders, "totalOrders": total_orders})

    @app.post("/api/orders")
    def create_order():
        payload = request.get_json(silent=True)
        if not isinstance(payload, dict):
            return jsonify({"error": "Cuerpo JSON inválido."}), 400

        customer_name = str(payload.get("customerName", "")).strip()
        customer_phone = str(payload.get("customerPhone", "")).strip()
        customer_address = str(payload.get("customerAddress", "")).strip()
        delivery_mode = str(payload.get("deliveryMode", "pickup")).strip()
        payment_method = str(payload.get("paymentMethod", "pago-movil")).strip()
        raw_items = payload.get("items")

        if len(customer_name) < 2:
            return jsonify({"error": "Ingresa tu nombre para identificar el pedido."}), 400
        if delivery_mode not in ("pickup", "delivery"):
            return jsonify({"error": "Modalidad de entrega inválida."}), 400
        if delivery_mode == "delivery" and len(customer_address) < 6:
            return jsonify(
                {"error": "Indica la dirección y un punto de referencia para el delivery."}
            ), 400
        if payment_method not in VALID_PAYMENT_IDS:
            return jsonify({"error": "Método de pago inválido."}), 400
        if not isinstance(raw_items, list) or len(raw_items) == 0:
            return jsonify({"error": "Agrega al menos un producto al pedido."}), 400

        with get_connection() as conn:
            product_rows = conn.execute("SELECT * FROM products").fetchall()
            products_by_id = {row["id"]: serialize_product(row) for row in product_rows}

            normalized_items: list[dict[str, Any]] = []
            subtotal = 0.0

            for raw in raw_items:
                if not isinstance(raw, dict):
                    return jsonify({"error": "Formato de producto inválido."}), 400
                product_id = str(raw.get("productId", "")).strip()
                product = products_by_id.get(product_id)
                if not product:
                    return jsonify({"error": f"Producto no encontrado: {product_id}"}), 400

                try:
                    quantity = int(raw.get("quantity", 1))
                except (TypeError, ValueError):
                    return jsonify({"error": "Cantidad inválida."}), 400
                if quantity < 1 or quantity > 50:
                    return jsonify({"error": "La cantidad debe estar entre 1 y 50."}), 400

                doneness = str(raw.get("doneness", "")).strip()
                if product["hasDoneness"]:
                    if doneness not in DONENESS_LABELS:
                        doneness = "tres-cuartos"
                else:
                    doneness = ""

                allowed_removables = set(product["removable"])
                raw_removed = raw.get("removed") or []
                removed = [
                    str(r) for r in raw_removed if isinstance(r, str) and r in allowed_removables
                ]

                extras_by_id = {ex["id"]: ex for ex in product["extras"]}
                raw_extras = raw.get("extras") or []
                validated_extras: list[dict[str, Any]] = []
                seen_extra_ids: set[str] = set()
                for ex in raw_extras:
                    ex_id = ex.get("id") if isinstance(ex, dict) else str(ex)
                    if ex_id in extras_by_id and ex_id not in seen_extra_ids:
                        seen_extra_ids.add(ex_id)
                        validated_extras.append(extras_by_id[ex_id])

                notes = str(raw.get("notes", "")).strip()[:140]
                extras_sum = sum(float(ex["price"]) for ex in validated_extras)
                base_price = float(product["price"])
                unit_price = round(base_price + extras_sum, 2)
                subtotal = round(subtotal + unit_price * quantity, 2)

                normalized_items.append(
                    {
                        "productId": product["id"],
                        "name": product["name"],
                        "basePrice": base_price,
                        "unitPrice": unit_price,
                        "quantity": quantity,
                        "doneness": doneness,
                        "removed": removed,
                        "extras": validated_extras,
                        "notes": notes,
                    }
                )

            delivery_fee = float(RESTAURANT["deliveryFee"]) if delivery_mode == "delivery" else 0.0
            total = round(subtotal + delivery_fee, 2)
            ticket_code = _generate_unique_ticket_code(conn)
            created_at = datetime.now().strftime("%H:%M")

            whatsapp_text = _build_whatsapp_text(
                ticket_code=ticket_code,
                items=normalized_items,
                delivery_mode=delivery_mode,
                customer_name=customer_name,
                customer_phone=customer_phone,
                customer_address=customer_address,
                payment_method=payment_method,
                subtotal=subtotal,
                delivery_fee=delivery_fee,
                total=total,
            )

            cursor = conn.execute(
                """
                INSERT INTO orders (
                    ticket_code, customer_name, customer_phone, customer_address,
                    delivery_mode, payment_method, subtotal, delivery_fee, total,
                    whatsapp_text, status, created_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Recibido', ?)
                """,
                (
                    ticket_code,
                    customer_name,
                    customer_phone,
                    customer_address if delivery_mode == "delivery" else "",
                    delivery_mode,
                    payment_method,
                    subtotal,
                    delivery_fee,
                    total,
                    whatsapp_text,
                    created_at,
                ),
            )
            order_id = cursor.lastrowid

            for item in normalized_items:
                conn.execute(
                    """
                    INSERT INTO order_items (
                        order_id, product_id, product_name, base_price, unit_price,
                        quantity, doneness, removed_json, extras_json, notes
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        order_id,
                        item["productId"],
                        item["name"],
                        item["basePrice"],
                        item["unitPrice"],
                        item["quantity"],
                        item["doneness"],
                        json.dumps(item["removed"], ensure_ascii=False),
                        json.dumps(item["extras"], ensure_ascii=False),
                        item["notes"],
                    ),
                )

            conn.commit()

            order_row = conn.execute(
                "SELECT * FROM orders WHERE id = ?", (order_id,)
            ).fetchone()
            item_rows = conn.execute(
                "SELECT * FROM order_items WHERE order_id = ? ORDER BY id ASC",
                (order_id,),
            ).fetchall()
            total_orders = conn.execute("SELECT COUNT(*) FROM orders").fetchone()[0]

        order_data = serialize_order(order_row, item_rows)
        return jsonify({"order": order_data, "totalOrders": total_orders}), 201

    return app


app = create_app()

if __name__ == "__main__":
    port = int(os.environ.get("PORT", str(DEFAULT_PORT)))
    app.run(host="127.0.0.1", port=port, debug=False)
