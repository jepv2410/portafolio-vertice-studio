import os
from pathlib import Path

from dotenv import load_dotenv
from flask import Flask, jsonify, request
from flask_cors import CORS

try:
    from backend.db import create_inquiry, init_db, list_inquiries, list_projects
except ImportError:
    from db import create_inquiry, init_db, list_inquiries, list_projects

load_dotenv()


def create_app(db_path: Path | str | None = None) -> Flask:
    app = Flask(__name__)
    resolved_db = init_db(db_path)
    app.config["DB_PATH"] = str(resolved_db)

    origins = [
        o.strip()
        for o in os.getenv("CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173").split(",")
        if o.strip()
    ]
    CORS(app, resources={r"/api/*": {"origins": origins}})

    @app.get("/api/health")
    def health():
        return jsonify({"status": "ok", "service": "vertice-studio-backend"})

    @app.get("/api/projects")
    def get_projects():
        projects = list_projects(app.config["DB_PATH"])
        return jsonify({"projects": projects, "count": len(projects)})

    @app.get("/api/inquiries")
    def get_inquiries():
        inquiries = list_inquiries(app.config["DB_PATH"])
        return jsonify({"inquiries": inquiries, "count": len(inquiries)})

    @app.post("/api/inquiries")
    def post_inquiry():
        payload = request.get_json(silent=True)
        if not isinstance(payload, dict):
            return jsonify({"error": "Cuerpo JSON inválido."}), 400

        business_name = str(
            payload.get("business_name") or payload.get("businessName") or ""
        ).strip()
        sector = str(payload.get("sector") or "").strip()
        contact = str(payload.get("contact") or "").strip()
        note = str(payload.get("note") or "").strip()

        if len(business_name) < 2 or len(business_name) > 120:
            return jsonify({"error": "Indica el nombre de tu local (2 a 120 caracteres)."}), 400
        if len(sector) < 2 or len(sector) > 80:
            return jsonify({"error": "Indica el rubro de tu local (2 a 80 caracteres)."}), 400
        if len(contact) < 3 or len(contact) > 120:
            return jsonify({"error": "Indica un WhatsApp o Instagram válido."}), 400
        if len(note) > 500:
            return jsonify({"error": "La nota breve no puede superar 500 caracteres."}), 400

        inquiry = create_inquiry(
            business_name=business_name,
            sector=sector,
            contact=contact,
            note=note,
            db_path=app.config["DB_PATH"],
        )
        return jsonify({"inquiry": inquiry, "code": inquiry["code"]}), 201

    return app


app = create_app()

if __name__ == "__main__":
    host = os.getenv("FLASK_HOST", "127.0.0.1")
    port = int(os.getenv("PORT") or os.getenv("FLASK_PORT", "5000"))
    debug = os.getenv("FLASK_DEBUG", "true").lower() in ("1", "true", "yes")
    app.run(host=host, port=port, debug=debug)
