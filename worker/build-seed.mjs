// Genera seed.sql a partir de los servicios actuales de js/main.js (cada servicio con sus precios).
import { readFileSync, writeFileSync } from "node:fs";

const src = readFileSync(new URL("../js/main.js", import.meta.url), "utf8");
const block = src.slice(src.indexOf("let SERVICES"), src.indexOf("const METHOD"));
const { SERVICES } = new Function(`${block}; return { SERVICES };`)();

const q = (v) => (v === null || v === undefined ? "NULL" : `'${String(v).replace(/'/g, "''")}'`);
const lines = ["-- Datos iniciales (generado desde js/main.js). Cada servicio con precio lleva sus propios valores."];

SERVICES.forEach((s, i) => {
  const sessions = s.sessions ? JSON.stringify(s.sessions) : null;
  const p = s.priced && s.prices ? s.prices : {};
  lines.push(
    "INSERT OR REPLACE INTO services (id, position, name, quote, age, format, duration, modality, priced, " +
    "price_taller_online, price_taller_home, price_session_online, price_session_home, sessions) VALUES " +
    `(${q(s.id)}, ${i}, ${q(s.name)}, ${q(s.quote)}, ${q(s.age)}, ${q(s.format)}, ${q(s.duration)}, ${q(s.modality)}, ${s.priced ? 1 : 0}, ` +
    `${q(p.tallerOnline ?? "")}, ${q(p.tallerHome ?? "")}, ${q(p.sessionOnline ?? "")}, ${q(p.sessionHome ?? "")}, ${q(sessions)});`
  );
});

writeFileSync(new URL("./seed.sql", import.meta.url), lines.join("\n") + "\n");
console.log(`seed.sql: ${SERVICES.length} servicios`);

// Textos editables: se toman del contenido actual de index.html (no sobrescribe lo que ya editaste).
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const textLines = ["-- Textos editables iniciales (generado desde index.html)"];
for (const m of html.matchAll(/<([a-z0-9]+)[^>]*\bdata-text="([^"]+)"[^>]*>([^<]*)</gi)) {
  textLines.push(`INSERT OR IGNORE INTO site_texts (key, value) VALUES (${q(m[2])}, ${q(m[3].trim())});`);
}
writeFileSync(new URL("./seed-texts.sql", import.meta.url), textLines.join("\n") + "\n");
console.log(`seed-texts.sql: ${textLines.length - 1} textos`);
