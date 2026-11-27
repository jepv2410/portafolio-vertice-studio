PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS services (
    id TEXT PRIMARY KEY,
    category TEXT NOT NULL,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    duration INTEGER NOT NULL CHECK (duration > 0),
    price INTEGER NOT NULL CHECK (price >= 0),
    featured INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS barbers (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    specialty TEXT NOT NULL,
    experience TEXT NOT NULL,
    initials TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS appointments (
    id TEXT PRIMARY KEY,
    code TEXT NOT NULL UNIQUE,
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    barber_id TEXT NOT NULL REFERENCES barbers(id),
    barber_name TEXT NOT NULL,
    service_ids_json TEXT NOT NULL,
    services_summary_json TEXT NOT NULL,
    total_duration INTEGER NOT NULL CHECK (total_duration > 0),
    total_price INTEGER NOT NULL CHECK (total_price >= 0),
    payment_method TEXT NOT NULL CHECK (payment_method IN ('deposit', 'shop')),
    deposit_amount INTEGER NOT NULL DEFAULT 0 CHECK (deposit_amount >= 0),
    client_name TEXT NOT NULL,
    client_phone TEXT NOT NULL,
    client_email TEXT NOT NULL DEFAULT '',
    notes TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'Confirmada' CHECK (status IN ('Confirmada', 'En silla', 'Completada')),
    created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_appointments_date_barber
    ON appointments (date, barber_id);
