import json
import os
import secrets
import sqlite3
from pathlib import Path
from typing import Any

BASE_DIR = Path(__file__).resolve().parent
SCHEMA_PATH = BASE_DIR / "schema.sql"
DEFAULT_DB_PATH = BASE_DIR / "data" / "vertice-studio.db"

SEED_PROJECTS: tuple[dict[str, Any], ...] = (
    {
        "id": "brasa-y-miga",
        "number": "01",
        "name": "Brasa & Miga",
        "sector": "Restaurante & Parrilla",
        "categories": ["menus", "pagos"],
        "headline": "Menú interactivo QR + pedidos rápidos sin mensajes repetidos.",
        "problem": (
            "Elimina preguntas repetidas de ingredientes y precios con modificadores "
            "de plato y orden lista para WhatsApp o caja."
        ),
        "tags": ["Menú QR", "Modificadores", "Pedido WhatsApp", "Mobile-First"],
        "accent": "#E85D2A",
        "demo_url": "https://brasa-y-miga-demo.verticestudio-ca.workers.dev",
        "local_url": "https://brasa-y-miga-demo.verticestudio-ca.workers.dev",
        "api_port": 5001,
        "folder_name": "01-brasa-y-miga",
        "sort_order": 1,
    },
    {
        "id": "nomada-urbano",
        "number": "02",
        "name": "Nómada Urbano",
        "sector": "Moda & Calzado",
        "categories": ["ecommerce", "pagos"],
        "headline": "E-commerce conectado a inventario real por talla y color.",
        "problem": (
            "Evita vender tallas agotadas: descuenta stock al instante en cada compra "
            "y ofrece panel de control para el dueño."
        ),
        "tags": ["Stock en vivo", "Variantes", "Checkout 3 pasos", "Vista Dueño"],
        "accent": "#D97706",
        "demo_url": "https://nomada-urbano-demo.verticestudio-ca.workers.dev",
        "local_url": "https://nomada-urbano-demo.verticestudio-ca.workers.dev",
        "api_port": 5002,
        "folder_name": "02-nomada-urbano",
        "sort_order": 2,
    },
    {
        "id": "bodegon-central",
        "number": "03",
        "name": "Bodegón Central",
        "sector": "Minimarket Local",
        "categories": ["pagos", "ecommerce"],
        "headline": "Catálogo exprés de alta rotación + flujo de pagos ordenado.",
        "problem": (
            "Acelera compras cotidianas con controles (- 1 +) en grilla, barra de "
            "delivery gratis, cálculo de vuelto y recompra en 1 clic."
        ),
        "tags": ["Autocompletado", "Grilla exprés", "Cálculo de vuelto", "Recompra 1 clic"],
        "accent": "#10B981",
        "demo_url": "https://bodegon-central-demo.verticestudio-ca.workers.dev",
        "local_url": "https://bodegon-central-demo.verticestudio-ca.workers.dev",
        "api_port": 5003,
        "folder_name": "03-bodegon-central",
        "sort_order": 3,
    },
    {
        "id": "atelier-corte",
        "number": "04",
        "name": "Atelier Corte & Barba",
        "sector": "Barbería & Servicios",
        "categories": ["servicios"],
        "headline": "Web clara con precios transparentes y reservas sin ida y vuelta.",
        "problem": (
            "Muestra tarifas y duración real, bloquea horarios ocupados, emite Pase "
            "de Cita y sincroniza la agenda del dueño."
        ),
        "tags": ["Precios claros", "Bloques horarios", "Pase de Cita", "Agenda Dueño"],
        "accent": "#C59B5F",
        "demo_url": "https://atelier-corte-y-barba-demo.verticestudio-ca.workers.dev",
        "local_url": "https://atelier-corte-y-barba-demo.verticestudio-ca.workers.dev",
        "api_port": 5004,
        "folder_name": "04-atelier-corte-y-barba",
        "sort_order": 4,
    },
    {
        "id": "dulce-horno",
        "number": "05",
        "name": "Dulce Horno",
        "sector": "Pastelería Artesanal",
        "categories": ["servicios", "pagos"],
        "headline": "Configurador de pedidos a la medida + seguimiento de órdenes.",
        "problem": (
            "Convierte 20 mensajes en un cotizador visual paso a paso con reserva del "
            "50%, código de orden y tracker en vivo."
        ),
        "tags": ["Configurador", "Precio en vivo", "Abono 50%", "Tracking de orden"],
        "accent": "#C96A5B",
        "demo_url": "https://dulce-horno-demo.verticestudio-ca.workers.dev",
        "local_url": "https://dulce-horno-demo.verticestudio-ca.workers.dev",
        "api_port": 5005,
        "folder_name": "05-dulce-horno",
        "sort_order": 5,
    },
)


def resolve_db_path(db_path: Path | str | None = None) -> Path:
    if db_path is not None:
        return Path(db_path)
    env_path = os.getenv("DATABASE_PATH") or os.getenv("VERTICE_DB_PATH") or os.getenv("OBSIDIAN_DB_PATH")
    if env_path:
        return Path(env_path)
    return DEFAULT_DB_PATH


def get_connection(db_path: Path | str | None = None) -> sqlite3.Connection:
    path = resolve_db_path(db_path)
    path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(path)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode = WAL;")
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn


def init_db(db_path: Path | str | None = None) -> Path:
    path = resolve_db_path(db_path)
    schema_sql = SCHEMA_PATH.read_text(encoding="utf-8")
    conn = get_connection(path)
    try:
        conn.executescript(schema_sql)
        conn.executemany(
            """
            INSERT OR IGNORE INTO projects (
                id, number, name, sector, categories_json, headline, problem,
                tags_json, accent, demo_url, local_url, api_port, folder_name, sort_order
            ) VALUES (
                :id, :number, :name, :sector, :categories_json, :headline, :problem,
                :tags_json, :accent, :demo_url, :local_url, :api_port, :folder_name, :sort_order
            )
            """,
            [
                {
                    **project,
                    "categories_json": json.dumps(project["categories"], ensure_ascii=False),
                    "tags_json": json.dumps(project["tags"], ensure_ascii=False),
                }
                for project in SEED_PROJECTS
            ],
        )
        conn.commit()
    finally:
        conn.close()
    return path


def _serialize_project(row: sqlite3.Row) -> dict[str, Any]:
    return {
        "id": row["id"],
        "number": row["number"],
        "name": row["name"],
        "sector": row["sector"],
        "categories": json.loads(row["categories_json"]),
        "headline": row["headline"],
        "problem": row["problem"],
        "tags": json.loads(row["tags_json"]),
        "accent": row["accent"],
        "demoUrl": row["demo_url"],
        "localUrl": row["local_url"],
        "apiPort": row["api_port"],
        "folderName": row["folder_name"],
    }


def _serialize_inquiry(row: sqlite3.Row) -> dict[str, Any]:
    return {
        "id": row["id"],
        "code": row["code"],
        "business_name": row["business_name"],
        "sector": row["sector"],
        "contact": row["contact"],
        "note": row["note"],
        "status": row["status"],
        "created_at": row["created_at"],
    }


def list_projects(db_path: Path | str | None = None) -> list[dict[str, Any]]:
    conn = get_connection(db_path)
    try:
        rows = conn.execute("SELECT * FROM projects ORDER BY sort_order ASC").fetchall()
        return [_serialize_project(row) for row in rows]
    finally:
        conn.close()


def list_inquiries(db_path: Path | str | None = None) -> list[dict[str, Any]]:
    conn = get_connection(db_path)
    try:
        rows = conn.execute(
            "SELECT * FROM inquiries ORDER BY created_at DESC, id DESC"
        ).fetchall()
        return [_serialize_inquiry(row) for row in rows]
    finally:
        conn.close()


def create_inquiry(
    *,
    business_name: str,
    sector: str,
    contact: str,
    note: str = "",
    db_path: Path | str | None = None,
) -> dict[str, Any]:
    conn = get_connection(db_path)
    try:
        for _ in range(10):
            code = f"VRT-{secrets.randbelow(9000) + 1000}"
            try:
                cursor = conn.execute(
                    """
                    INSERT INTO inquiries (code, business_name, sector, contact, note)
                    VALUES (?, ?, ?, ?, ?)
                    """,
                    (code, business_name, sector, contact, note),
                )
                conn.commit()
                row = conn.execute(
                    "SELECT * FROM inquiries WHERE id = ?",
                    (cursor.lastrowid,),
                ).fetchone()
                if row is None:
                    raise RuntimeError("Failed to fetch created inquiry")
                return _serialize_inquiry(row)
            except sqlite3.IntegrityError:
                conn.rollback()
        raise RuntimeError("Unable to generate unique inquiry code")
    finally:
        conn.close()
