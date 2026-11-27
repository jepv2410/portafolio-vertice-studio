import re
from pathlib import Path

from backend.app import create_app


def test_projects_endpoint_returns_five_seeded_projects(tmp_path: Path):
    db_file = tmp_path / "obsidian.db"
    app = create_app(db_path=db_file)
    client = app.test_client()

    response = client.get("/api/projects")

    assert db_file.exists()
    assert response.status_code == 200
    payload = response.get_json()
    assert payload["count"] == 5
    ids = [item["id"] for item in payload["projects"]]
    assert ids == [
        "brasa-y-miga",
        "nomada-urbano",
        "bodegon-central",
        "atelier-corte",
        "dulce-horno",
    ]
    assert payload["projects"][0]["apiPort"] == 5001
    assert payload["projects"][-1]["apiPort"] == 5005


def test_post_and_get_inquiries_persist_in_sqlite(tmp_path: Path):
    db_file = tmp_path / "obsidian.db"
    app = create_app(db_path=db_file)
    client = app.test_client()

    create_response = client.post(
        "/api/inquiries",
        json={
            "business_name": "Café del Parque",
            "sector": "Cafetería & Panadería",
            "contact": "@cafedelparque",
            "note": "Queremos menú QR con pedidos rápidos.",
        },
    )

    assert create_response.status_code == 201
    created = create_response.get_json()
    assert re.fullmatch(r"OBS-\d{4}", created["code"])
    assert created["inquiry"]["business_name"] == "Café del Parque"
    assert created["inquiry"]["sector"] == "Cafetería & Panadería"
    assert created["inquiry"]["contact"] == "@cafedelparque"
    assert created["inquiry"]["status"] == "Recibida"

    list_response = client.get("/api/inquiries")
    assert list_response.status_code == 200
    listed = list_response.get_json()
    assert listed["count"] == 1
    assert listed["inquiries"][0]["code"] == created["code"]
    assert listed["inquiries"][0]["business_name"] == "Café del Parque"


def test_post_inquiry_rejects_missing_fields(tmp_path: Path):
    app = create_app(db_path=tmp_path / "obsidian.db")
    client = app.test_client()

    response = client.post(
        "/api/inquiries",
        json={"business_name": "A", "sector": "", "contact": ""},
    )

    assert response.status_code == 400
    assert "error" in response.get_json()


def test_database_path_env_override(tmp_path: Path, monkeypatch):
    env_db = tmp_path / "nested" / "custom_obsidian.db"
    monkeypatch.setenv("DATABASE_PATH", str(env_db))

    app = create_app()
    client = app.test_client()

    assert env_db.exists()
    health = client.get("/api/health")
    assert health.status_code == 200

    res = client.post(
        "/api/inquiries",
        json={
            "business_name": "Panadería Sol",
            "sector": "Pastelería",
            "contact": "@panaderiasol",
            "note": "Prueba de override DATABASE_PATH",
        },
    )
    assert res.status_code == 201
    assert app.config["DB_PATH"] == str(env_db)

