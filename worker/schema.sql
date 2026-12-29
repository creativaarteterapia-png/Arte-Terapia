-- Esquema de la base D1 (arte-terapia-db). Cada servicio guarda sus propios precios.
CREATE TABLE IF NOT EXISTS services (
  id TEXT PRIMARY KEY,
  position INTEGER NOT NULL DEFAULT 0,
  name TEXT NOT NULL,
  quote TEXT NOT NULL DEFAULT '',
  age TEXT NOT NULL DEFAULT '',
  format TEXT NOT NULL DEFAULT '',
  duration TEXT NOT NULL DEFAULT '',
  modality TEXT NOT NULL DEFAULT '',
  priced INTEGER NOT NULL DEFAULT 1,
  price_taller_online TEXT NOT NULL DEFAULT '',
  price_taller_home TEXT NOT NULL DEFAULT '',
  price_session_online TEXT NOT NULL DEFAULT '',
  price_session_home TEXT NOT NULL DEFAULT '',
  sessions TEXT
);

CREATE TABLE IF NOT EXISTS site_texts (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  name TEXT NOT NULL,
  contact TEXT NOT NULL,
  who TEXT NOT NULL DEFAULT '',
  service TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL DEFAULT ''
);
