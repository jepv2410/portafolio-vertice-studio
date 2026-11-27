import os

from flask import Flask, jsonify, request
from flask_cors import CORS

try:
    from .db import (
        OutOfStockError,
        ValidationError,
        create_order,
        get_db_path,
        get_order_by_code,
        init_db,
        list_orders,
        list_ready_cakes,
        reset_db,
        update_order_status,
    )
except ImportError:
    from db import (
        OutOfStockError,
        ValidationError,
        create_order,
        get_db_path,
        get_order_by_code,
        init_db,
        list_orders,
        list_ready_cakes,
        reset_db,
        update_order_status,
    )

DEFAULT_CORS_ORIGINS = (
    "http://localhost:5178,"
    "http://127.0.0.1:5178,"
    "http://localhost:5173,"
    "http://127.0.0.1:5173"
)


def _parse_cors_origins() -> list[str]:
    raw = os.environ.get("CORS_ORIGINS", DEFAULT_CORS_ORIGINS)
    origins = [origin.strip() for origin in raw.split(",") if origin.strip()]
    return origins or ["http://localhost:5178", "http://127.0.0.1:5178"]


app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": _parse_cors_origins()}})
init_db()


@app.get("/api/health")
def health():
    ready_cakes = list_ready_cakes()
    orders = list_orders()
    return jsonify(
        {
            "status": "ok",
            "service": "dulce-horno-api",
            "database": get_db_path().name,
            "readyCakesCount": len(ready_cakes),
            "ordersCount": len(orders),
        }
    )


@app.get("/api/ready-cakes")
def api_ready_cakes():
    return jsonify({"readyCakes": list_ready_cakes()})


@app.get("/api/orders")
def api_orders():
    return jsonify({"orders": list_orders()})


@app.get("/api/orders/<code>")
def api_order_detail(code: str):
    order = get_order_by_code(code)
    if not order:
        return jsonify({"error": f"Pedido {code} no encontrado."}), 404
    return jsonify({"order": order})


@app.post("/api/orders")
def api_create_order():
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        return jsonify({"error": "Cuerpo JSON inválido."}), 400
    try:
        order, ready_cakes = create_order(payload)
        return jsonify({"order": order, "readyCakes": ready_cakes}), 201
    except OutOfStockError as exc:
        return jsonify({"error": str(exc)}), 409
    except ValidationError as exc:
        return jsonify({"error": str(exc)}), 400


@app.patch("/api/orders/<code>/status")
def api_update_order_status(code: str):
    payload = request.get_json(silent=True) or {}
    new_status = payload.get("status")
    try:
        updated = update_order_status(code, new_status)
    except ValidationError as exc:
        return jsonify({"error": str(exc)}), 400
    if not updated:
        return jsonify({"error": f"Pedido {code} no encontrado."}), 404
    return jsonify({"order": updated})


@app.post("/api/reset")
def api_reset():
    data = reset_db()
    return jsonify({"ok": True, **data})


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5005"))
    app.run(host="127.0.0.1", port=port, debug=False)
