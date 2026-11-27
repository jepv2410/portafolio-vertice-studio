from __future__ import annotations

import json
import os
import re
import sqlite3
from datetime import date, datetime, timedelta
from pathlib import Path
from typing import Any

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
DEFAULT_DB_PATH = DATA_DIR / "atelier.db"
SCHEMA_PATH = BASE_DIR / "schema.sql"


def get_db_path() -> Path:
    raw = os.environ.get("DATABASE_PATH") or os.environ.get("ATELIER_DB_PATH")
    if raw and raw.strip():
        candidate = Path(raw.strip())
        if not candidate.is_absolute():
            candidate = BASE_DIR / candidate
        return candidate
    return DEFAULT_DB_PATH


DB_PATH = get_db_path()

VALID_STATUSES = ("Confirmada", "En silla", "Completada")
VALID_PAYMENT_METHODS = ("deposit", "shop")

SEED_SERVICES = [
    (
        "corte-tijera",
        "Corte",
        "Corte Clásico a Tijera",
        "Diagnóstico capilar, corte esculpido íntegramente a tijera, lavado botánico y terminación con cera mate.",
        45,
        18000,
        1,
    ),
    (
        "fade-arquitectonico",
        "Corte",
        "Fade Arquitectónico",
        "Degradé milimétrico con transición limpia a navaja, contornos definidos y styling de precisión.",
        45,
        20000,
        0,
    ),
    (
        "corte-ejecutivo",
        "Corte",
        "Corte Ejecutivo & Styling",
        "Mantenimiento prolijo de líneas y nuca, peinado clásico con cepillo térmico y fijación ligera.",
        30,
        16000,
        0,
    ),
    (
        "perfilado-barba",
        "Barba",
        "Perfilado de Barba a Navaja",
        "Simetría de pómulos y cuello a navaja libre, rebaje uniforme y aceite seco de cedro y bergamota.",
        30,
        12000,
        0,
    ),
    (
        "esculpido-vapor",
        "Barba",
        "Esculpido de Barba + Vapor",
        "Diseño estructural para barbas medias o largas, vaporización aromática con eucalipto y bálsamo nutritivo.",
        45,
        15500,
        1,
    ),
    (
        "afeitado-tradicional",
        "Rituales",
        "Afeitado Tradicional Toalla Caliente",
        "Tres toallas calientes con aceites esenciales, espuma batida en cuenco, doble pasada a navaja y compresa fría.",
        45,
        16500,
        0,
    ),
    (
        "ritual-detox",
        "Rituales",
        "Ritual Capilar Detox & Masaje",
        "Exfoliación suave de cuero cabelludo con carbón activado, masaje craneal descontracturante y tónico de romero.",
        30,
        13000,
        0,
    ),
    (
        "combo-atelier",
        "Combos",
        "Combo Atelier (Corte + Barba)",
        "Nuestra firma: corte a medida más perfilado y nutrición de barba con toalla caliente y café de especialidad.",
        60,
        27500,
        1,
    ),
    (
        "combo-clasico",
        "Combos",
        "Combo Clásico (Corte + Afeitado)",
        "Corte clásico a tijera acompañado de afeitado tradicional completo a navaja con cierre de piedra de alumbre.",
        60,
        29000,
        0,
    ),
    (
        "experiencia-maestro",
        "Combos",
        "Experiencia Completa del Maestro",
        "Corte de autor, esculpido de barba con vapor, limpieza facial exprés con toalla caliente y masaje de hombros.",
        60,
        34000,
        0,
    ),
]

SEED_BARBERS = [
    (
        "mateo",
        "Mateo Soria",
        "Maestro Barbero · Fundador",
        "Corte clásico a tijera, textura natural y proporciones.",
        "11 años de oficio",
        "MS",
    ),
    (
        "julian",
        "Julián Verón",
        "Especialista en Geometría",
        "Skin fade limpio, crop texturizado y contornos nítidos.",
        "8 años de oficio",
        "JV",
    ),
    (
        "tomas",
        "Tomás Alarcón",
        "Barba & Rituales de Navaja",
        "Esculpido de barbas densas, vapor aromático y afeitado clásico.",
        "9 años de oficio",
        "TA",
    ),
]


class SlotConflictError(Exception):
    """Raised when an appointment overlaps an existing booking for the barber/date."""


class ValidationError(Exception):
    """Raised when client payload fails validation."""


def _time_to_minutes(time_str: str) -> int:
    match = re.fullmatch(r"(\d{2}):(\d{2})", time_str.strip())
    if not match:
        raise ValidationError("Formato de horario inválido (esperado HH:MM).")
    hours, minutes = int(match.group(1)), int(match.group(2))
    if not (0 <= hours <= 23 and 0 <= minutes <= 59):
        raise ValidationError("Horario fuera de rango.")
    return hours * 60 + minutes


def _ranges_overlap(start_a: int, dur_a: int, start_b: int, dur_b: int) -> bool:
    return start_a < (start_b + dur_b) and start_b < (start_a + dur_a)


def _build_seed_appointments() -> list[tuple[Any, ...]]:
    today = date.today().isoformat()
    tomorrow = (date.today() + timedelta(days=1)).isoformat()

    return [
        (
            "seed-1",
            "ACB-198",
            today,
            "10:00",
            "mateo",
            "Mateo Soria",
            json.dumps(["combo-atelier"]),
            json.dumps(["Combo Atelier (Corte + Barba)"]),
            60,
            27500,
            "deposit",
            8250,
            "Martín Echeverría",
            "+54 9 11 4920-8114",
            "martin.echeverria@correo.com",
            "Corte con tijera arriba, barba perfilada natural.",
            "Completada",
            f"{today}T08:15:00",
        ),
        (
            "seed-2",
            "ACB-199",
            today,
            "11:00",
            "julian",
            "Julián Verón",
            json.dumps(["fade-arquitectonico"]),
            json.dumps(["Fade Arquitectónico"]),
            45,
            20000,
            "shop",
            0,
            "Lucas Benítez",
            "+54 9 11 6312-9040",
            "",
            "Mid fade sin marcar demasiado los laterales.",
            "En silla",
            f"{today}T09:05:00",
        ),
        (
            "seed-3",
            "ACB-200",
            today,
            "11:00",
            "mateo",
            "Mateo Soria",
            json.dumps(["corte-tijera"]),
            json.dumps(["Corte Clásico a Tijera"]),
            45,
            18000,
            "deposit",
            5400,
            "Esteban Quiroga",
            "+54 9 11 5044-2219",
            "",
            "",
            "Confirmada",
            f"{today}T09:20:00",
        ),
        (
            "seed-4",
            "ACB-201",
            today,
            "11:00",
            "tomas",
            "Tomás Alarcón",
            json.dumps(["afeitado-tradicional"]),
            json.dumps(["Afeitado Tradicional Toalla Caliente"]),
            45,
            16500,
            "shop",
            0,
            "Diego Luján",
            "+54 9 11 3398-7712",
            "",
            "Piel sensible en el cuello.",
            "Confirmada",
            f"{today}T09:40:00",
        ),
        (
            "seed-5",
            "ACB-202",
            today,
            "15:00",
            "tomas",
            "Tomás Alarcón",
            json.dumps(["esculpido-vapor", "ritual-detox"]),
            json.dumps(["Esculpido de Barba + Vapor", "Ritual Capilar Detox & Masaje"]),
            75,
            28500,
            "deposit",
            8550,
            "Andrés Salgado",
            "+54 9 11 6701-5523",
            "",
            "Quiere mantener largo frontal de la barba.",
            "Confirmada",
            f"{today}T10:10:00",
        ),
        (
            "seed-6",
            "ACB-203",
            tomorrow,
            "12:00",
            "mateo",
            "Mateo Soria",
            json.dumps(["combo-clasico"]),
            json.dumps(["Combo Clásico (Corte + Afeitado)"]),
            60,
            29000,
            "deposit",
            8700,
            "Gonzalo Pereyra",
            "+54 9 11 5811-4402",
            "",
            "",
            "Confirmada",
            f"{today}T10:30:00",
        ),
    ]


def get_connection(db_path: Path | None = None, *, manual_tx: bool = False) -> sqlite3.Connection:
    target = db_path or get_db_path()
    target.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(
        str(target),
        timeout=10.0,
        isolation_level=None if manual_tx else "",
    )
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    conn.execute("PRAGMA journal_mode = WAL;")
    return conn


def init_db(db_path: Path | None = None) -> None:
    schema_sql = SCHEMA_PATH.read_text(encoding="utf-8")
    conn = get_connection(db_path)
    try:
        conn.executescript(schema_sql)

        service_count = conn.execute("SELECT COUNT(*) FROM services").fetchone()[0]
        if service_count == 0:
            conn.executemany(
                """
                INSERT INTO services (id, category, name, description, duration, price, featured)
                VALUES (?, ?, ?, ?, ?, ?, ?)
                """,
                SEED_SERVICES,
            )

        barber_count = conn.execute("SELECT COUNT(*) FROM barbers").fetchone()[0]
        if barber_count == 0:
            conn.executemany(
                """
                INSERT INTO barbers (id, name, role, specialty, experience, initials)
                VALUES (?, ?, ?, ?, ?, ?)
                """,
                SEED_BARBERS,
            )

        appt_count = conn.execute("SELECT COUNT(*) FROM appointments").fetchone()[0]
        if appt_count == 0:
            conn.executemany(
                """
                INSERT INTO appointments (
                    id, code, date, time, barber_id, barber_name,
                    service_ids_json, services_summary_json,
                    total_duration, total_price, payment_method, deposit_amount,
                    client_name, client_phone, client_email, notes, status, created_at
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                _build_seed_appointments(),
            )

        conn.commit()
    finally:
        conn.close()


def _serialize_service(row: sqlite3.Row) -> dict[str, Any]:
    return {
        "id": row["id"],
        "category": row["category"],
        "name": row["name"],
        "description": row["description"],
        "duration": row["duration"],
        "price": row["price"],
        "featured": bool(row["featured"]),
    }


def _serialize_barber(row: sqlite3.Row) -> dict[str, Any]:
    return {
        "id": row["id"],
        "name": row["name"],
        "role": row["role"],
        "specialty": row["specialty"],
        "experience": row["experience"],
        "initials": row["initials"],
    }


def _serialize_appointment(row: sqlite3.Row) -> dict[str, Any]:
    return {
        "id": row["id"],
        "code": row["code"],
        "date": row["date"],
        "time": row["time"],
        "barberId": row["barber_id"],
        "barberName": row["barber_name"],
        "serviceIds": json.loads(row["service_ids_json"]),
        "servicesSummary": json.loads(row["services_summary_json"]),
        "totalDuration": row["total_duration"],
        "totalPrice": row["total_price"],
        "paymentMethod": row["payment_method"],
        "depositAmount": row["deposit_amount"],
        "clientName": row["client_name"],
        "clientPhone": row["client_phone"],
        "clientEmail": row["client_email"],
        "notes": row["notes"],
        "status": row["status"],
        "createdAt": row["created_at"],
    }


def get_health_counts(db_path: Path | None = None) -> dict[str, int]:
    conn = get_connection(db_path)
    try:
        return {
            "services": conn.execute("SELECT COUNT(*) FROM services").fetchone()[0],
            "barbers": conn.execute("SELECT COUNT(*) FROM barbers").fetchone()[0],
            "appointments": conn.execute("SELECT COUNT(*) FROM appointments").fetchone()[0],
        }
    finally:
        conn.close()


def list_catalog(db_path: Path | None = None) -> dict[str, list[dict[str, Any]]]:
    conn = get_connection(db_path)
    try:
        service_rows = conn.execute("SELECT * FROM services ORDER BY rowid ASC").fetchall()
        barber_rows = conn.execute("SELECT * FROM barbers ORDER BY rowid ASC").fetchall()
        return {
            "services": [_serialize_service(r) for r in service_rows],
            "barbers": [_serialize_barber(r) for r in barber_rows],
        }
    finally:
        conn.close()


def list_appointments(
    db_path: Path | None = None,
    *,
    date_filter: str | None = None,
    barber_id: str | None = None,
) -> list[dict[str, Any]]:
    conn = get_connection(db_path)
    try:
        clauses: list[str] = []
        params: list[Any] = []
        if date_filter:
            clauses.append("date = ?")
            params.append(date_filter)
        if barber_id and barber_id != "all":
            clauses.append("barber_id = ?")
            params.append(barber_id)

        where = f"WHERE {' AND '.join(clauses)}" if clauses else ""
        rows = conn.execute(
            f"SELECT * FROM appointments {where} ORDER BY date ASC, time ASC, code ASC",
            params,
        ).fetchall()
        return [_serialize_appointment(r) for r in rows]
    finally:
        conn.close()


def _next_code(conn: sqlite3.Connection) -> str:
    rows = conn.execute("SELECT code FROM appointments").fetchall()
    max_num = 203
    for row in rows:
        match = re.fullmatch(r"ACB-(\d+)", row["code"] or "")
        if match:
            max_num = max(max_num, int(match.group(1)))
    return f"ACB-{max_num + 1}"


def _barber_has_conflict(
    conn: sqlite3.Connection,
    barber_id: str,
    date_str: str,
    start_min: int,
    duration: int,
) -> bool:
    existing = conn.execute(
        "SELECT time, total_duration FROM appointments WHERE date = ? AND barber_id = ?",
        (date_str, barber_id),
    ).fetchall()
    for row in existing:
        existing_start = _time_to_minutes(row["time"])
        existing_dur = max(int(row["total_duration"] or 30), 30)
        if _ranges_overlap(start_min, duration, existing_start, existing_dur):
            return True
    return False


def create_appointment(payload: dict[str, Any], db_path: Path | None = None) -> dict[str, Any]:
    date_str = str(payload.get("date", "")).strip()
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", date_str):
        raise ValidationError("Fecha inválida (esperado YYYY-MM-DD).")

    time_str = str(payload.get("time", "")).strip()
    start_min = _time_to_minutes(time_str)

    raw_service_ids = payload.get("serviceIds")
    if not isinstance(raw_service_ids, list) or len(raw_service_ids) == 0:
        raise ValidationError("Seleccioná al menos un servicio.")
    service_ids = [str(sid).strip() for sid in raw_service_ids if str(sid).strip()]

    client_name = str(payload.get("clientName", "")).strip()
    client_phone = str(payload.get("clientPhone", "")).strip()
    client_email = str(payload.get("clientEmail", "")).strip()
    notes = str(payload.get("notes", "")).strip()
    if len(client_name) < 2:
        raise ValidationError("Ingresá tu nombre y apellido.")
    if len(client_phone) < 7:
        raise ValidationError("Ingresá un teléfono o WhatsApp válido.")

    payment_method = str(payload.get("paymentMethod", "deposit")).strip()
    if payment_method not in VALID_PAYMENT_METHODS:
        raise ValidationError("Modalidad de pago inválida.")

    requested_barber_id = str(payload.get("barberId", "any")).strip() or "any"

    conn = get_connection(db_path, manual_tx=True)
    try:
        conn.execute("BEGIN IMMEDIATE")

        placeholders = ",".join("?" for _ in service_ids)
        service_rows = conn.execute(
            f"SELECT id, name, duration, price FROM services WHERE id IN ({placeholders})",
            service_ids,
        ).fetchall()
        service_map = {r["id"]: r for r in service_rows}
        missing = [sid for sid in service_ids if sid not in service_map]
        if missing:
            raise ValidationError(f"Servicios no encontrados: {', '.join(missing)}.")

        ordered_services = [service_map[sid] for sid in service_ids]
        total_duration = sum(int(r["duration"]) for r in ordered_services)
        total_price = sum(int(r["price"]) for r in ordered_services)
        services_summary = [r["name"] for r in ordered_services]
        effective_duration = max(total_duration, 30)
        deposit_amount = round(total_price * 0.3) if payment_method == "deposit" else 0

        if requested_barber_id == "any":
            barbers = conn.execute("SELECT id, name FROM barbers ORDER BY rowid ASC").fetchall()
            chosen_barber = None
            for barber in barbers:
                if not _barber_has_conflict(
                    conn, barber["id"], date_str, start_min, effective_duration
                ):
                    chosen_barber = barber
                    break
            if chosen_barber is None:
                raise SlotConflictError(
                    "Todos los barberos están ocupados en ese horario. Elegí otro turno disponible."
                )
        else:
            chosen_barber = conn.execute(
                "SELECT id, name FROM barbers WHERE id = ?",
                (requested_barber_id,),
            ).fetchone()
            if chosen_barber is None:
                raise ValidationError("Barbero seleccionado no válido.")
            if _barber_has_conflict(
                conn, chosen_barber["id"], date_str, start_min, effective_duration
            ):
                raise SlotConflictError(
                    f"{chosen_barber['name']} ya tiene un turno que se superpone el {date_str} a las {time_str} hs."
                )

        code = _next_code(conn)
        created_at = datetime.now().isoformat(timespec="seconds")
        appt_id = f"appt-{code.lower()}-{int(datetime.now().timestamp() * 1000)}"

        conn.execute(
            """
            INSERT INTO appointments (
                id, code, date, time, barber_id, barber_name,
                service_ids_json, services_summary_json,
                total_duration, total_price, payment_method, deposit_amount,
                client_name, client_phone, client_email, notes, status, created_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Confirmada', ?)
            """,
            (
                appt_id,
                code,
                date_str,
                time_str,
                chosen_barber["id"],
                chosen_barber["name"],
                json.dumps(service_ids),
                json.dumps(services_summary),
                total_duration,
                total_price,
                payment_method,
                deposit_amount,
                client_name,
                client_phone,
                client_email,
                notes,
                created_at,
            ),
        )
        row = conn.execute("SELECT * FROM appointments WHERE code = ?", (code,)).fetchone()
        conn.execute("COMMIT")
        return _serialize_appointment(row)
    except Exception:
        if conn.in_transaction:
            conn.execute("ROLLBACK")
        raise
    finally:
        conn.close()


def update_appointment_status(
    code: str, status: str, db_path: Path | None = None
) -> dict[str, Any] | None:
    if status not in VALID_STATUSES:
        raise ValidationError(
            f"Estado inválido. Valores permitidos: {', '.join(VALID_STATUSES)}."
        )

    conn = get_connection(db_path, manual_tx=True)
    try:
        conn.execute("BEGIN IMMEDIATE")
        cur = conn.execute(
            "UPDATE appointments SET status = ? WHERE code = ?",
            (status, code.strip().upper()),
        )
        if cur.rowcount == 0:
            conn.execute("ROLLBACK")
            return None
        row = conn.execute(
            "SELECT * FROM appointments WHERE code = ?",
            (code.strip().upper(),),
        ).fetchone()
        conn.execute("COMMIT")
        return _serialize_appointment(row)
    except Exception:
        if conn.in_transaction:
            conn.execute("ROLLBACK")
        raise
    finally:
        conn.close()


def reset_appointments(db_path: Path | None = None) -> list[dict[str, Any]]:
    conn = get_connection(db_path, manual_tx=True)
    try:
        conn.execute("BEGIN IMMEDIATE")
        conn.execute("DELETE FROM appointments")
        conn.executemany(
            """
            INSERT INTO appointments (
                id, code, date, time, barber_id, barber_name,
                service_ids_json, services_summary_json,
                total_duration, total_price, payment_method, deposit_amount,
                client_name, client_phone, client_email, notes, status, created_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            _build_seed_appointments(),
        )
        conn.execute("COMMIT")
    except Exception:
        if conn.in_transaction:
            conn.execute("ROLLBACK")
        raise
    finally:
        conn.close()
    return list_appointments(db_path)
