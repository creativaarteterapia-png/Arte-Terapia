-- Migración para bases creadas con precios compartidos (una sola vez).
-- Pasa los precios actuales a cada servicio con precio y elimina la tabla antigua.
ALTER TABLE services ADD COLUMN price_taller_online TEXT NOT NULL DEFAULT '';
ALTER TABLE services ADD COLUMN price_taller_home TEXT NOT NULL DEFAULT '';
ALTER TABLE services ADD COLUMN price_session_online TEXT NOT NULL DEFAULT '';
ALTER TABLE services ADD COLUMN price_session_home TEXT NOT NULL DEFAULT '';
UPDATE services SET
  price_taller_online = (SELECT value FROM prices WHERE key = 'taller_online'),
  price_taller_home = (SELECT value FROM prices WHERE key = 'taller_home'),
  price_session_online = (SELECT value FROM prices WHERE key = 'sesion_online'),
  price_session_home = (SELECT value FROM prices WHERE key = 'sesion_home')
WHERE priced = 1;
DROP TABLE IF EXISTS prices;
