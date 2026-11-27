PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS projects (
    id TEXT PRIMARY KEY,
    number TEXT NOT NULL,
    name TEXT NOT NULL,
    sector TEXT NOT NULL,
    categories_json TEXT NOT NULL,
    headline TEXT NOT NULL,
    problem TEXT NOT NULL,
    tags_json TEXT NOT NULL,
    accent TEXT NOT NULL,
    demo_url TEXT NOT NULL,
    local_url TEXT NOT NULL,
    api_port INTEGER NOT NULL,
    folder_name TEXT NOT NULL,
    sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL UNIQUE,
    business_name TEXT NOT NULL,
    sector TEXT NOT NULL,
    contact TEXT NOT NULL,
    note TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'Recibida' CHECK(status IN ('Recibida', 'En revisión', 'Contactado')),
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_projects_sort ON projects (sort_order ASC);
CREATE INDEX IF NOT EXISTS idx_inquiries_created ON inquiries (created_at DESC, id DESC);
