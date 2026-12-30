// Worker de Creativa arteterapia: API pública (catálogo y consultas) y panel de administración.
import adminHtml from "../admin/index.html";

const SERVICE_ID = /^[a-z0-9-]{2,40}$/;

const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...extra }
  });

// Sitio publicado y servidores locales para probar el formulario
const DEV_ORIGINS = ["http://127.0.0.1:5500", "http://localhost:5500", "http://127.0.0.1:8080", "http://localhost:8080"];
const allowedOrigin = (request, env) => {
  const origin = request?.headers?.get("Origin");
  const published = env.ALLOWED_ORIGIN || "https://creativaarteterapia-png.github.io";
  return origin && (origin === published || DEV_ORIGINS.includes(origin)) ? origin : published;
};
const corsHeaders = (env, request) => ({
  "Access-Control-Allow-Origin": allowedOrigin(request, env),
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

// Mismas reglas que el formulario (js/main.js): estructura, saltos de línea y largos máximos
function emailIsValid(raw) {
  if (typeof raw !== "string") return false;
  const t = raw.trim();
  if (t.length > 254 || /[\x00-\x1f\x7f\s]/.test(t) || /%0[ad]/i.test(t)) return false;
  const parts = t.split("@");
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (!local || local.length > 64) return false;
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) return false;
  if (!/^[A-Za-z0-9!#$%&'*+\/=?^_`{|}~.-]+$/.test(local)) return false;
  const labels = domain.split(".");
  if (labels.length < 2 || !/^[A-Za-z]{2,}$/.test(labels[labels.length - 1])) return false;
  const okLabel = (l) => l.length >= 1 && l.length <= 63 && /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/.test(l);
  return labels.every(okLabel);
}

async function createLeadFromForm(request, env) {
  const body = await request.json();
  if (str(body.website, 100)) return json({ ok: true }, 201); // campo trampa para bots
  const name = str(body.name, 100);
  const contact = str(body.contact, 120);
  if (name.length < 2 || contact.length < 3) return json({ error: "Datos incompletos." }, 400);
  const emailRaw = str(body.email, 254);
  if (emailRaw && !emailIsValid(emailRaw)) return json({ error: "Escribe un correo electrónico válido." }, 400);
  body.email = emailRaw.toLowerCase();
  const who = str(body.who, 60);
  const service = str(body.service, 40);
  const message = str(body.message, 2000);
  await env.DB.prepare("INSERT INTO leads (name, contact, who, service, message) VALUES (?, ?, ?, ?, ?)")
    .bind(name, contact, who, service, message)
    .run();
  // El correo es un extra: si falla, la solicitud igual queda guardada
  try {
    await sendLeadEmail(env, {
      name,
      email: str(body.email, 254),
      whatsapp: str(body.whatsapp, 40),
      who,
      servicio: str(body.servicio, 120),
      message
    });
  } catch (err) {
    console.error("No se pudo enviar el correo de la solicitud", err);
  }
  return json({ ok: true }, 201);
}

const escHtml = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

async function sendLeadEmail(env, lead) {
  if (!env.RESEND_API_KEY || !env.LEAD_EMAIL) return;
  const rows = [
    ["Nombre", lead.name],
    ["Correo electrónico", lead.email],
    ["Teléfono / WhatsApp", lead.whatsapp],
    ["Solicito para", lead.who],
    ["Taller de interés", lead.servicio]
  ].filter(([, v]) => v);
  const rowsHtml = rows.map(([label, value]) => `
    <tr><td style="padding:14px 0;border-bottom:1px solid #e6e1ee;">
      <div style="font-size:12px;letter-spacing:.02em;color:#505d6b;margin-bottom:4px;">${escHtml(label)}</div>
      <div style="font-size:16px;color:#36424f;">${escHtml(value)}</div>
    </td></tr>`).join("");
  const html = `<!DOCTYPE html><html lang="es"><body style="margin:0;padding:24px;background:#f6f4fa;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:28px 8px 28px 8px;overflow:hidden;">
    <tr><td style="background:#dac2ea;padding:26px 28px;">
      <div style="font-family:Georgia,'Times New Roman',serif;font-size:26px;color:#36424f;">Creativa Arteterapia</div>
      <div style="font-size:14px;color:#36424f;margin-top:6px;">${escHtml(lead.servicio || "Nueva solicitud de entrevista")}</div>
    </td></tr>
    <tr><td style="padding:24px 28px 8px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rowsHtml}</table>
    </td></tr>
    <tr><td style="padding:18px 28px 28px;">
      <div style="font-size:12px;letter-spacing:.02em;color:#505d6b;margin-bottom:8px;">Mensaje</div>
      <div style="background:#e2f0e2;border-radius:18px 4px 18px 4px;padding:16px 18px;font-size:15px;line-height:1.6;color:#36424f;white-space:pre-wrap;">${escHtml(lead.message || "Sin mensaje.")}</div>
    </td></tr>
  </table>
  <div style="max-width:560px;margin:14px auto 0;text-align:center;font-size:12px;color:#505d6b;">Responde directamente a este correo para contactar a la persona.</div>
  </body></html>`;
  const text = [
    `Nombre: ${lead.name}`,
    lead.email ? `Correo electrónico: ${lead.email}` : null,
    lead.whatsapp ? `Teléfono / WhatsApp: ${lead.whatsapp}` : null,
    lead.who ? `Solicito para: ${lead.who}` : null,
    lead.servicio ? `Taller de interés: ${lead.servicio}` : null,
    `Mensaje: ${lead.message || "Sin mensaje."}`
  ].filter(Boolean).join("\n");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Creativa arteterapia <onboarding@resend.dev>",
      to: [env.LEAD_EMAIL],
      reply_to: lead.email || undefined,
      subject: `Nueva solicitud de ${lead.name} · Creativa arteterapia`,
      html,
      text
    })
  });
  if (!res.ok) throw new Error(`Resend respondió ${res.status}: ${await res.text()}`);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;
    const method = request.method;
    const isApi = pathname.startsWith("/api/");

    if (method === "OPTIONS" && isApi) return new Response(null, { status: 204, headers: corsHeaders(env, request) });

    try {
      if (!isApi && (pathname === "/" || pathname === "/admin" || pathname === "/admin/")) {
        return new Response(adminHtml, {
          headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" }
        });
      }
      if (!isApi) return new Response("No encontrado", { status: 404 });

      const cors = corsHeaders(env, request);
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
      return json({ error: "Error interno: " + (err?.message || "desconocido") }, 500, corsHeaders(env, request));
    }
  }
};
