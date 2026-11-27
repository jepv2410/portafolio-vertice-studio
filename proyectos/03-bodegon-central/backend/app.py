from __future__ import annotations

import os
import random
import time
from datetime import datetime
from pathlib import Path

from flask import Flask, jsonify, request
from flask_cors import CORS

try:
    from .db import (
        DELIVERY_ZONES,
        FREE_DELIVERY_THRESHOLD,
        MIN_ORDER_AMOUNT,
        PAYMENT_METHOD_LABELS,
        fetch_orders,
        fetch_products,
        get_connection,
        init_db,
        reset_db,
        resolve_db_path,
    )
except ImportError:
    from db import (
        DELIVERY_ZONES,
        FREE_DELIVERY_THRESHOLD,
        MIN_ORDER_AMOUNT,
        PAYMENT_METHOD_LABELS,
        fetch_orders,
        fetch_products,
        get_connection,
        init_db,
        reset_db,
        resolve_db_path,
    )

DEFAULT_CORS_ORIGINS = (
    "http://localhost:5176,http://127.0.0.1:5176,"
    "http://localhost:5173,http://127.0.0.1:5173"
)


def _parse_cors_origins() -> list[str] | str:
    raw = os.environ.get("CORS_ORIGINS", DEFAULT_CORS_ORIGINS).strip()
    if raw == "*":
        return "*"
    origins = [origin.strip() for origin in raw.split(",") if origin.strip()]
    return origins or ["http://localhost:5176", "http://127.0.0.1:5176"]


def _format_money(val: float) -> str:
    return f"${val:.2f}"


def _format_time_label() -> str:
    now = datetime.now()
    hour = now.hour
    suffix = "a. m." if hour < 12 else "p. m."
    hour12 = hour % 12 or 12
    return f"Hoy · {hour12}:{now.minute:02d} {suffix}"


def _generate_unique_order_code(conn) -> str:
    for _ in range(25):
        code = f"BC-{random.randint(100000, 999999)}"
        exists = conn.execute(
            "SELECT 1 FROM orders WHERE id = ?", (code,)
        ).fetchone()
        if not exists:
            return code
    return f"BC-{int(time.time()) % 1000000:06d}"


def create_app(db_path: Path | str | None = None) -> Flask:
    app = Flask(__name__)
    CORS(app, resources={r"/api/*": {"origins": _parse_cors_origins()}})

    active_db_path = resolve_db_path(db_path)
    app.config["DB_PATH"] = active_db_path
    init_db(active_db_path)

    @app.get("/api/health")
    def health():
        conn = get_connection(app.config["DB_PATH"])
        try:
            products_count = conn.execute("SELECT COUNT(*) FROM products").fetchone()[0]
            orders_count = conn.execute("SELECT COUNT(*) FROM orders").fetchone()[0]
            return jsonify(
                {
                    "status": "ok",
                    "service": "bodegon-central-api",
                    "database": "sqlite",
                    "dbPath": str(app.config["DB_PATH"]),
                    "productsCount": products_count,
                    "ordersCount": orders_count,
                }
            )
        finally:
            conn.close()

    @app.get("/api/products")
    def get_products():
        conn = get_connection(app.config["DB_PATH"])
        try:
            products = fetch_products(conn)
            return jsonify(
                {
                    "products": products,
                    "freeDeliveryThreshold": FREE_DELIVERY_THRESHOLD,
                    "minOrderAmount": MIN_ORDER_AMOUNT,
                }
            )
        finally:
            conn.close()

    @app.get("/api/orders")
    def get_orders():
        conn = get_connection(app.config["DB_PATH"])
        try:
            orders = fetch_orders(conn)
            return jsonify({"orders": orders})
        finally:
            conn.close()

    @app.post("/api/orders")
    def create_order():
        payload = request.get_json(silent=True) or {}

        customer_name = str(payload.get("customerName") or "").strip()
        customer_phone = str(payload.get("customerPhone") or "").strip()
        zone_id = str(payload.get("zoneId") or "centro").strip()
        address = str(payload.get("address") or "").strip()
        payment_method = str(payload.get("paymentMethod") or "").strip()
        raw_items = payload.get("items")

        if not isinstance(raw_items, list) or len(raw_items) == 0:
            return jsonify({"error": "Agrega al menos un producto antes de confirmar."}), 400

        if not customer_name:
            return jsonify({"error": "Indica tu nombre para preparar el pedido."}), 400

        zone = DELIVERY_ZONES.get(zone_id)
        if not zone:
            return jsonify({"error": "Zona de delivery no válida."}), 400

        if zone_id != "retiro" and not address:
            return jsonify({"error": "Indica una dirección o referencia corta de entrega."}), 400

        if payment_method not in PAYMENT_METHOD_LABELS:
            return jsonify({"error": "Método de pago no válido."}), 400

        # Consolidate requested quantities by productId
        requested_qty: dict[str, int] = {}
        for item in raw_items:
            if not isinstance(item, dict):
                return jsonify({"error": "Formato de producto inválido."}), 400
            pid = str(item.get("productId") or "").strip()
            try:
                qty = int(item.get("qty", 0))
            except (TypeError, ValueError):
                return jsonify({"error": "Cantidad inválida."}), 400
            if not pid or qty <= 0:
                return jsonify({"error": "Cada producto debe tener una cantidad mayor a 0."}), 400
            requested_qty[pid] = requested_qty.get(pid, 0) + qty

        conn = get_connection(app.config["DB_PATH"])
        try:
            conn.execute("BEGIN IMMEDIATE")

            line_items = []
            subtotal = 0.0
            for pid, qty in requested_qty.items():
                row = conn.execute(
                    "SELECT * FROM products WHERE id = ?", (pid,)
                ).fetchone()
                if not row:
                    conn.execute("ROLLBACK")
                    return jsonify({"error": f"Producto no encontrado: {pid}"}), 404
                available = int(row["stock"])
                if qty > available:
                    conn.execute("ROLLBACK")
                    return (
                        jsonify(
                            {
                                "error": (
                                    f"Stock insuficiente para {row['name']} "
                                    f"(disponible: {available}, solicitado: {qty})."
                                ),
                                "productId": pid,
                                "availableStock": available,
                            }
                        ),
                        409,
                    )
                price = round(float(row["price"]), 2)
                subtotal = round(subtotal + price * qty, 2)
                line_items.append(
                    {
                        "productId": row["id"],
                        "name": row["name"],
                        "brand": row["brand"],
                        "unit": row["unit"],
                        "price": price,
                        "qty": qty,
                    }
                )

            if zone_id != "retiro" and subtotal < MIN_ORDER_AMOUNT:
                conn.execute("ROLLBACK")
                return (
                    jsonify(
                        {
                            "error": (
                                f"El pedido mínimo para delivery es {_format_money(MIN_ORDER_AMOUNT)}. "
                                "Agrega productos o elige Retiro en tienda."
                            )
                        }
                    ),
                    400,
                )

            delivery_fee = (
                0.0
                if (zone_id == "retiro" or subtotal >= FREE_DELIVERY_THRESHOLD)
                else float(zone["fee"])
            )
            total = round(subtotal + delivery_fee, 2)

            # Validate payment details & compute cash change server-side
            payment_detail = ""
            cash_change = None
            if payment_method == "pago-movil":
                ref = str(payload.get("pagoMovilRef") or payload.get("paymentRef") or "").strip()
                if len(ref) < 4:
                    conn.execute("ROLLBACK")
                    return (
                        jsonify(
                            {"error": "Ingresa los últimos dígitos de la referencia de Pago Móvil."}
                        ),
                        400,
                    )
                payment_detail = f"Ref. {ref}"
            elif payment_method == "zelle":
                ref = str(payload.get("zelleRef") or payload.get("paymentRef") or "").strip()
                if len(ref) < 3:
                    conn.execute("ROLLBACK")
                    return (
                        jsonify(
                            {"error": "Ingresa el titular o confirmación de tu Zelle."}
                        ),
                        400,
                    )
                payment_detail = ref
            elif payment_method == "efectivo":
                raw_cash = payload.get("cashGiven")
                try:
                    cash_given = float(raw_cash)
                except (TypeError, ValueError):
                    conn.execute("ROLLBACK")
                    return (
                        jsonify(
                            {
                                "error": f"El monto en efectivo debe ser al menos {_format_money(total)}."
                            }
                        ),
                        400,
                    )
                if cash_given + 1e-6 < total:
                    conn.execute("ROLLBACK")
                    return (
                        jsonify(
                            {
                                "error": f"El monto en efectivo debe ser al menos {_format_money(total)}."
                            }
                        ),
                        400,
                    )
                cash_change = round(max(0.0, cash_given - total), 2)
                if cash_change > 0.004:
                    payment_detail = (
                        f"Paga con {_format_money(cash_given)} · "
                        f"Vuelto {_format_money(cash_change)}"
                    )
                else:
                    payment_detail = f"Monto exacto ({_format_money(cash_given)})"
            else:
                payment_detail = "Punto inalámbrico al entregar"

            # Atomic stock decrement
            for item in line_items:
                conn.execute(
                    "UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?",
                    (item["qty"], item["productId"], item["qty"]),
                )

            order_id = _generate_unique_order_code(conn)
            created_at = _format_time_label()
            created_epoch = int(time.time())
            clean_address = "" if zone_id == "retiro" else address

            conn.execute(
                """
                INSERT INTO orders (
                    id, created_at, created_epoch, customer_name, customer_phone,
                    zone_id, zone_label, address, payment_method, payment_label,
                    payment_detail, subtotal, delivery_fee, total
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    order_id,
                    created_at,
                    created_epoch,
                    customer_name,
                    customer_phone,
                    zone_id,
                    zone["label"],
                    clean_address,
                    payment_method,
                    PAYMENT_METHOD_LABELS[payment_method],
                    payment_detail,
                    subtotal,
                    delivery_fee,
                    total,
                ),
            )

            conn.executemany(
                """
                INSERT INTO order_items (order_id, product_id, name, brand, unit, price, qty)
                VALUES (?, ?, ?, ?, ?, ?, ?)
                """,
                [
                    (
                        order_id,
                        item["productId"],
                        item["name"],
                        item["brand"],
                        item["unit"],
                        item["price"],
                        item["qty"],
                    )
                    for item in line_items
                ],
            )

            conn.execute("COMMIT")

            created_order = {
                "id": order_id,
                "createdAt": created_at,
                "customerName": customer_name,
                "customerPhone": customer_phone,
                "zoneId": zone_id,
                "zoneLabel": zone["label"],
                "address": clean_address,
                "paymentMethod": payment_method,
                "paymentLabel": PAYMENT_METHOD_LABELS[payment_method],
                "paymentDetail": payment_detail,
                "subtotal": subtotal,
                "deliveryFee": delivery_fee,
                "total": total,
                "cashChange": cash_change,
                "items": line_items,
            }
            updated_products = fetch_products(conn)
            return jsonify({"order": created_order, "products": updated_products}), 201
        except Exception as exc:
            if conn.in_transaction:
                conn.execute("ROLLBACK")
            return jsonify({"error": f"Error interno al registrar el pedido: {exc}"}), 500
        finally:
            conn.close()

    @app.post("/api/reset")
    def reset_demo():
        reset_db(app.config["DB_PATH"])
        conn = get_connection(app.config["DB_PATH"])
        try:
            return jsonify(
                {
                    "status": "reset",
                    "products": fetch_products(conn),
                    "orders": fetch_orders(conn),
                }
            )
        finally:
            conn.close()

    return app


app = create_app()

if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5003"))
    app.run(host="127.0.0.1", port=port, debug=False)
