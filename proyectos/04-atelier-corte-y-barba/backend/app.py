from __future__ import annotations

import os
from flask import Flask, jsonify, request
from flask_cors import CORS

try:
    from .db import (
        SlotConflictError,
        ValidationError,
        create_appointment,
        get_db_path,
        get_health_counts,
        init_db,
        list_appointments,
        list_catalog,
        reset_appointments,
        update_appointment_status,
    )
except ImportError:
    from db import (
        SlotConflictError,
        ValidationError,
        create_appointment,
        get_db_path,
        get_health_counts,
        init_db,
        list_appointments,
        list_catalog,
        reset_appointments,
        update_appointment_status,
    )

DEFAULT_CORS_ORIGINS = (
    "http://localhost:5177,http://127.0.0.1:5177,"
    "http://localhost:5173,http://127.0.0.1:5173"
)


def _parse_cors_origins() -> str | list[str]:
    raw = os.environ.get("CORS_ORIGINS", DEFAULT_CORS_ORIGINS).strip()
    if raw == "*":
        return "*"
    origins = [origin.strip() for origin in raw.split(",") if origin.strip()]
    return origins or [o.strip() for o in DEFAULT_CORS_ORIGINS.split(",")]


def create_app() -> Flask:
    app = Flask(__name__)
    CORS(app, resources={r"/api/*": {"origins": _parse_cors_origins()}})

    init_db()

    @app.get("/api/health")
    def health():
        counts = get_health_counts()
        return jsonify(
            {
                "status": "ok",
                "service": "atelier-corte-y-barba",
                "database": "sqlite",
                "dbPath": str(get_db_path()),
                "counts": counts,
            }
        )

    @app.get("/api/catalog")
    def catalog():
        return jsonify(list_catalog())

    @app.get("/api/appointments")
    def get_appointments():
        date_filter = request.args.get("date") or None
        barber_id = request.args.get("barberId") or None
        appointments = list_appointments(date_filter=date_filter, barber_id=barber_id)
        return jsonify({"appointments": appointments})

    @app.post("/api/appointments")
    def post_appointment():
        payload = request.get_json(silent=True)
        if not isinstance(payload, dict):
            return jsonify({"error": "Cuerpo JSON inválido."}), 400
        try:
            appointment = create_appointment(payload)
        except ValidationError as exc:
            return jsonify({"error": str(exc)}), 400
        except SlotConflictError as exc:
            return jsonify({"error": str(exc), "conflict": True}), 409

        return jsonify({"appointment": appointment}), 201

    @app.patch("/api/appointments/<code>")
    def patch_appointment(code: str):
        payload = request.get_json(silent=True)
        if not isinstance(payload, dict) or "status" not in payload:
            return jsonify({"error": "Debés enviar el campo 'status'."}), 400
        try:
            updated = update_appointment_status(code, str(payload["status"]).strip())
        except ValidationError as exc:
            return jsonify({"error": str(exc)}), 400

        if updated is None:
            return jsonify({"error": f"No se encontró la reserva {code}."}), 404

        return jsonify({"appointment": updated}), 200

    @app.post("/api/appointments/reset")
    def post_reset_appointments():
        appointments = reset_appointments()
        return jsonify({"appointments": appointments}), 200

    return app


app = create_app()


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5004"))
    app.run(host="127.0.0.1", port=port, debug=False)
