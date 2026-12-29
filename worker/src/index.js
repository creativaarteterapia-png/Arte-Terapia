// Worker de Creativa arteterapia: API pública (catálogo y consultas) y panel de administración.
import adminHtml from "../admin/index.html";

const SERVICE_ID = /^[a-z0-9-]{2,40}$/;

const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...extra }
  });

const corsHeaders = (env) => ({
  "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "https://creativaarteterapia-png.github.io",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Max-Age": "600",
  Vary: "Origin"
});

const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function isAuthorized(request, env) {
  const header = request.headers.get("Authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  const expected = env.ADMIN_TOKEN || "";
  if (!token || !expected || token.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < token.length; i++) diff |= token.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}

function parseSessions(value) {
  if (value === null || value === undefined) return null;
  if (!Array.isArray(value)) throw new Error("sessions debe ser una lista");
  if (value.length === 0) return null;
  if (value.length > 12) throw new Error("Máximo 12 sesiones");
  return value.map((s) => {
    const title = str(Array.isArray(s) ? s[0] : s?.title, 120);
    const text = str(Array.isArray(s) ? s[1] : s?.text, 300);
    if (!title) throw new Error("Cada sesión necesita un título");
    return [title, text];
  });
}

function rowToService(r) {
  return {
    id: r.id,
    name: r.name,
    quote: r.quote,
    age: r.age,
    format: r.format,
    duration: r.duration,
    modality: r.modality,
    priced: !!r.priced,
    prices: {
      tallerOnline: r.price_taller_online,
      tallerHome: r.price_taller_home,
      sessionOnline: r.price_session_online,
      sessionHome: r.price_session_home
    },
    sessions: r.sessions ? JSON.parse(r.sessions) : null
  };
}

async function getCatalog(env) {
  const { results } = await env.DB.prepare("SELECT * FROM services ORDER BY position, name").all();
  const { results: textRows } = await env.DB.prepare("SELECT key, value FROM site_texts").all();
  const texts = Object.fromEntries(textRows.map((r) => [r.key, r.value]));
  return { services: results.map(rowToService), texts };
}

async function upsertService(request, env, id) {
  const body = await request.json();
  const name = str(body.name, 80);
  if (!name) return json({ error: "El nombre es obligatorio." }, 400);
  let sessions;
  try {
    sessions = parseSessions(body.sessions);
  } catch (e) {
    return json({ error: e.message }, 400);
  }
  const existing = await env.DB.prepare("SELECT position FROM services WHERE id = ?").bind(id).first();
  let position = existing?.position;
  if (position === undefined) {
    const max = await env.DB.prepare("SELECT COALESCE(MAX(position), -1) AS m FROM services").first();
    position = max.m + 1;
  }
  const pr = body.prices && typeof body.prices === "object" ? body.prices : {};
  await env.DB.prepare(
    `INSERT INTO services (id, position, name, quote, age, format, duration, modality, priced,
       price_taller_online, price_taller_home, price_session_online, price_session_home, sessions)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET name = excluded.name, quote = excluded.quote, age = excluded.age,
       format = excluded.format, duration = excluded.duration, modality = excluded.modality,
       priced = excluded.priced, price_taller_online = excluded.price_taller_online,
       price_taller_home = excluded.price_taller_home, price_session_online = excluded.price_session_online,
       price_session_home = excluded.price_session_home, sessions = excluded.sessions, position = excluded.position`
  )
    .bind(
      id,
      Number.isInteger(body.position) ? body.position : position,
      name,
      str(body.quote, 300),
      str(body.age, 80),
      str(body.format, 200),
      str(body.duration, 80),
      str(body.modality, 200),
      body.priced ? 1 : 0,
      str(pr.tallerOnline, 40),
      str(pr.tallerHome, 40),
      str(pr.sessionOnline, 40),
      str(pr.sessionHome, 40),
      sessions ? JSON.stringify(sessions) : null
    )
    .run();
  return json({ ok: true, id });
}

async function createLeadFromForm(request, env) {
  const body = await request.json();
  if (str(body.website, 100)) return json({ ok: true }, 201); // campo trampa para bots
  const name = str(body.name, 100);
  const contact = str(body.contact, 120);
  if (name.length < 2 || contact.length < 3) return json({ error: "Datos incompletos." }, 400);
  await env.DB.prepare("INSERT INTO leads (name, contact, who, service, message) VALUES (?, ?, ?, ?, ?)")
    .bind(name, contact, str(body.who, 60), str(body.service, 40), str(body.message, 1000))
    .run();
  return json({ ok: true }, 201);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;
    const method = request.method;
    const isApi = pathname.startsWith("/api/");

    if (method === "OPTIONS" && isApi) return new Response(null, { status: 204, headers: corsHeaders(env) });

    try {
      if (!isApi && (pathname === "/" || pathname === "/admin" || pathname === "/admin/")) {
        return new Response(adminHtml, {
          headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" }
        });
      }
      if (!isApi) return new Response("No encontrado", { status: 404 });

      const cors = corsHeaders(env);
      const reply = (res) => {
        Object.entries(cors).forEach(([k, v]) => res.headers.set(k, v));
        return res;
      };

      // Públicas
      if (method === "GET" && pathname === "/api/catalog") {
        const data = await getCatalog(env);
        return reply(json(data, 200, { "Cache-Control": "public, max-age=60" }));
      }
      if (method === "POST" && pathname === "/api/leads") {
        return reply(await createLeadFromForm(request, env));
      }

      // Administración: requiere token
      if (!isAuthorized(request, env)) return reply(json({ error: "No autorizado." }, 401));

      if (method === "GET" && pathname === "/api/session") return reply(json({ ok: true }));

      if (method === "GET" && pathname === "/api/leads") {
        const { results } = await env.DB.prepare("SELECT * FROM leads ORDER BY id DESC LIMIT 500").all();
        return reply(json({ leads: results }));
      }

      if (method === "PUT" && pathname === "/api/texts") {
        const body = await request.json();
        const stmts = Object.entries(body)
          .filter(([k, v]) => /^[a-z0-9_]{3,60}$/.test(k) && typeof v === "string")
          .map(([k, v]) => env.DB.prepare("INSERT OR REPLACE INTO site_texts (key, value) VALUES (?, ?)").bind(k, str(v, 600)));
        if (stmts.length) await env.DB.batch(stmts);
        return reply(json({ ok: true }));
      }

      const m = pathname.match(/^\/api\/services\/([a-z0-9-]+)$/);
      if (m && SERVICE_ID.test(m[1])) {
        if (method === "PUT") return reply(await upsertService(request, env, m[1]));
        if (method === "DELETE") {
          await env.DB.prepare("DELETE FROM services WHERE id = ?").bind(m[1]).run();
          return reply(json({ ok: true }));
        }
      }

      return reply(json({ error: "Ruta no encontrada." }, 404));
    } catch (err) {
      return json({ error: "Error interno: " + (err?.message || "desconocido") }, 500, corsHeaders(env));
    }
  }
};
