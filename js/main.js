/* =========================================================
   Creativa arteterapia · Interacción y contenido
   ========================================================= */

(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Datos (editar aquí) ---------- */

  const CONTACT = { waNumber: "56985633009", email: "creativa.arteterapia@gmail.com" };

  // Worker de Cloudflare (API de servicios, precios y consultas). Sin barra final.
  // Mientras tenga el texto de ejemplo, la web usa solo los datos de este archivo.
  const API_BASE = "https://arte-terapia-admin.arte-terapia-admin.workers.dev";
  const API_ENABLED = !API_BASE.includes("TU-SUBDOMINIO");


  let SERVICES = [
    {
      id: "semillas", name: "Semillas", quote: "Jugar, imaginar y moverse para empezar a nombrar lo que se siente.",
      age: "4 a 7 años", format: "Exclusivo con adulto acompañante · bloques de 30 a 35 min",
      duration: "30 a 45 minutos por sesión", modality: "Domicilio como primera opción", priced: true,
      prices: { tallerOnline: "$120.000", tallerHome: "$160.000", sessionOnline: "$20.000", sessionHome: "$25.000" },
      sessions: [
        ["Pintar y esperar", "Practicar la espera y la inhibición de impulsos mediante la interacción con los colores."],
        ["Mis emociones tienen color", "Nombrar emociones y asociarlas a colores y gestos."],
        ["Imaginar con un plan", "Planificar un juego antes de empezar y sostenerlo."],
        ["Mi cuento", "Ordenar una secuencia y recordarla."],
        ["Las manos y la materia", "Explorar y modelar (barro, cera o plastilina)."],
        ["Pintura compartida y cierre", "Pintar juntos una atmósfera de cuento (acuarela, hoja grande)."]
      ]
    },
    {
      id: "exploradores", name: "Exploradores", quote: "Retos creativos para concentrarse, planear y probar nuevas soluciones.",
      age: "7 a 14 años", format: "Grupo pequeño o individual · 60 minutos",
      duration: "60 minutos", modality: "Cualquiera; domicilio si el niño se cansa frente a pantalla", priced: true,
      prices: { tallerOnline: "$120.000", tallerHome: "$160.000", sessionOnline: "$20.000", sessionHome: "$25.000" },
      sessions: [
        ["Ritmo y atención", "Mantener la atención y coordinar cuerpo y música."],
        ["Mis emociones en movimiento", "Reconocer emociones y cambiar de estrategia al regularlas."],
        ["Planificar y resolver", "Dividir un proyecto en pasos y ajustar el plan."],
        ["Crear juntos", "Colaborar, negociar y respetar ideas ajenas."],
        ["Caminar la forma", "Recorrer líneas con el cuerpo y dibujarlas (bloques de cera o ceras)."],
        ["Encuadernar y cerrar", "Encuadernar carpeta para guardar las obras. Cierre de proceso."]
      ]
    },
    {
      id: "descubridores", name: "Descubridores", quote: "Un lugar sin notas ni juicios para explorar quién eres.",
      age: "14 a 21 años", format: "Grupal o individual · 60 minutos",
      duration: "60 minutos", modality: "Online para grupos; domicilio para procesos individuales", priced: true,
      prices: { tallerOnline: "$120.000", tallerHome: "$160.000", sessionOnline: "$20.000", sessionHome: "$25.000" },
      sessions: [
        ["Reconocimiento emocional", "Identificar y expresar emociones y sensaciones."],
        ["Identidad y autoconocimiento", "Reconocer intereses, fortalezas y valores."],
        ["Vínculos y pertenencia", "Comunicarse y cooperar respetando la diversidad."],
        ["Cuerpo y autorregulación", "Reconocer la activación del cuerpo y ensayar estrategias."],
        ["Narrativa y proyección", "Construir sentido y plantear una meta propia."],
        ["Encuadernar y cerrar", "Encuadernar carpeta con las obras y cierre de proceso."]
      ]
    },
    {
      id: "volver-a-crear", name: "Volver a crear", quote: "Seis semanas para escuchar tu voz interior y recuperar el gusto de crear.",
      age: "21 años en adelante", format: "Individual · 90 minutos",
      duration: "90 minutos", modality: "Online y domicilio, para quien lo prefiera", priced: true,
      prices: { tallerOnline: "$120.000", tallerHome: "$160.000", sessionOnline: "$20.000", sessionHome: "$25.000" },
      sessions: [
        ["Seguridad e identidad", "Instalar el hábito reduciendo la autocrítica y reconociendo gustos y valores propios."],
        ["Poder e integridad", "Identificar bloqueos creativos y alinear acciones con los valores personales."],
        ["Posibilidad y abundancia", "Explorar nuevas alternativas, reconocer recursos disponibles y aprender a recibir."],
        ["Conexión y fortaleza", "Desarrollar pertenencia en el proceso creativo y sostenerlo ante las dificultades."],
        ["Compasión y autoprotección", "Cultivar la autocompasión ante los errores y resguardar el tiempo y espacio creativo."],
        ["Autonomía y fe", "Tomar decisiones creativas con independencia, integrando el camino recorrido."]
      ]
    },
    {
      id: "individual", name: "Acompañamiento individual", quote: "Un proceso a tu medida, con acompañamiento cercano.",
      age: "Todas las edades", format: "Sesión individual a medida de tus objetivos",
      duration: "", modality: "A convenir", priced: false, sessions: null
    }
  ];

  const METHOD = [
    { title: "Sentirse a salvo",
      text: "Un encuadre claro y un ambiente protegido para probar y equivocarse.",
      basis: "“En el acto artístico, esa seguridad psicológica, entendida como poder asumir riesgos sin temor a consecuencias negativas, se vincula con una mayor implicación creativa (Nurturing creativity in comfort, 2026)”."},
    { title: "Explorar creando",
      text: "Propuestas artísticas y juegos adaptados a cada edad, que desafían la memoria de trabajo, el control inhibitorio y la flexibilidad cognitiva.",
      basis: "Andamiaje de funciones ejecutivas con retos graduales y un clima emocional seguro, alternando juego libre y consigna (Diamond y Ling, 2016)." },
    { title: "Reflexionar y llevarlo a la vida",
      text: "Conversar sobre lo vivido, reconocer cambios y elegir un pequeño paso.",
      basis: "“Crear una imagen permite externalizar lo que se siente y mirarlo a distancia, lo que favorece la mentalización, es decir, comprender los propios estados internos y los de otros (Verfaille, 2016; Parkinson et al., 2024)”." }
  ];

  const PRINCIPLES = [
    { title: "Proceso antes que resultado", text: "No evaluamos talento técnico: habitamos el acto creativo." },
    { title: "Creatividad entrenable", text: "Es una destreza que se practica, no un don exclusivo." },
    { title: "Recorrido en espiral", text: "Avances y retrocesos son parte del camino." },
    { title: "Interdisciplinariedad real", text: "Artes visuales, música, movimiento, teatro y escritura." },
    { title: "Placer sin presión", text: "Espacios de disfrute sin notas, metas ni exigencias." }
  ];

  const JOURNEY = [
    { title: "Escribes", text: "Cuéntanos qué buscas desde el formulario de contacto o por el WhatsApp." },
    { title: "Respondemos", text: "Te escribimos en un máximo de 2 días hábiles, por correo o WhatsApp." },
    { title: "Conversamos", text: "Una primera entrevista para conocer tu motivo y tus objetivos. En menores, con madre, padre o tutor." },
    { title: "Empezamos", text: "Comenzamos con un plan, horario y valores acordados." }
  ];

  /* ---------- Render ---------- */

  function renderServices() {
    $("#services").innerHTML = SERVICES.map((s, i) => {
      const open = i === 0; // el primer servicio viene desplegado
      const prices = s.priced
        ? `<span class="svc__cell"><small>Online</small><strong>${esc(s.prices.tallerOnline)}</strong></span>
           <span class="svc__cell"><small>A domicilio</small><strong>${esc(s.prices.tallerHome)}</strong></span>`
        : `<span class="svc__cell"><small>Online</small><strong>A confirmar</strong></span>
           <span class="svc__cell"><small>A domicilio</small><strong>A confirmar</strong></span>`;

      const sessions = s.sessions
        ? `<div>
             <h4>Las ${s.sessions.length} sesiones</h4>
             <ol>${s.sessions.map(([t, o]) => `<li><div><strong>${esc(t)}</strong><span>${esc(o)}</span></div></li>`).join("")}</ol>
           </div>`
        : `<div>
             <h4>Cómo funciona</h4>
             <p>Un acompañamiento individual, con objetivos acordados en la primera entrevista. Los aranceles se confirman en esa conversación.</p>
           </div>`;

      const priceBlock = s.priced
        ? `<div class="svc__prices">
             <p><strong>Taller de 6 sesiones</strong></p>
             <p>Online ${esc(s.prices.tallerOnline)}, a domicilio ${esc(s.prices.tallerHome)}</p>
             <p><strong>Sesión suelta</strong></p>
             <p>Online ${esc(s.prices.sessionOnline)}, a domicilio ${esc(s.prices.sessionHome)}</p>
           </div>`
        : "";

      return `
      <article class="svc${open ? " is-open" : ""}" id="${s.id}">
        <button class="svc__row" type="button" aria-expanded="${open}" aria-controls="${s.id}-panel">
          <span class="svc__cell">
            <span class="svc__name">${esc(s.name)}</span>
            <span class="svc__quote">${esc(s.quote)}</span>
          </span>
          <span class="svc__cell"><small>Edad</small><strong>${esc(s.age)}</strong></span>
          ${prices}
          <span class="svc__toggle" aria-hidden="true">+</span>
        </button>

        <div class="svc__panel" id="${s.id}-panel"${open ? "" : " inert"}>
          <div>
            <div class="svc__detail">
              <div>
                <p class="svc__meta"><strong>Formato</strong> ${esc(s.format)}</p>
                ${s.duration ? `<p class="svc__meta"><strong>Duración</strong> ${esc(s.duration)}</p>` : ""}
                <p class="svc__meta"><strong>Modalidad</strong> ${esc(s.modality)}</p>
                ${priceBlock}
                <p class="svc__cta"><a class="btn btn--sm" href="#contacto" data-service="${s.id}">Quiero este espacio</a></p>
              </div>
              ${sessions}
            </div>
          </div>
        </div>
      </article>`;
    }).join("");
  }

  function renderMethod() {
    $("#method").innerHTML = METHOD.map((m) => `
      <li>
        <h3>${esc(m.title)}</h3>
        <p>${esc(m.text)}</p>
        <details>
          <summary>Fundamento</summary>
          <p>${esc(m.basis)}</p>
        </details>
      </li>`).join("");
    $("#principles").innerHTML = PRINCIPLES.map((p) => `
      <li>${esc(p.title)}<small>${esc(p.text)}</small></li>`).join("");
  }

  function renderJourney() {
    $("#journey").innerHTML = JOURNEY.map((j) => `
      <li>
        <h3>${esc(j.title)}</h3>
        <p>${esc(j.text)}</p>
      </li>`).join("");
  }

  function renderServiceOptions() {
    const sel = $("#fService");
    if (!sel) return;
    const current = sel.value;
    sel.innerHTML = '<option value="">Aún no lo tengo claro · quiero orientación</option>' +
      SERVICES.map((s) => `<option value="${esc(s.id)}">${esc(s.name)} (${esc(s.age)})</option>`).join("");
    if ([...sel.options].some((o) => o.value === current)) sel.value = current;
  }

  // Textos editables desde el panel: reemplazan el contenido de los elementos con data-text.
  // Textos de "Para quién": se muestra la primera frase y un botón + despliega el resto
  function buildWho(el, full) {
    el.dataset.full = full;
    const key = el.dataset.text;
    el.parentElement.querySelectorAll(`.who__more-btn[data-for="${key}"], .who__rest[data-for="${key}"]`).forEach((n) => n.remove());
    // Misma cantidad de texto visible en todas las tarjetas: corte en el último espacio antes de 110 caracteres
    const LIMIT = 110;
    const cut = full.length > LIMIT ? full.lastIndexOf(" ", LIMIT) : -1;
    const m = cut > 0 ? [null, full.slice(cut + 1)] : null;
    el.textContent = m ? `${full.slice(0, cut)}…` : full;
    if (!m) return;

    const id = `${key}-rest`;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "who__more-btn";
    btn.dataset.for = key;
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", id);
    btn.textContent = "Lee más +";

    const rest = document.createElement("p");
    rest.className = "who__rest";
    rest.id = id;
    rest.dataset.for = key;
    rest.hidden = true;
    rest.textContent = m[1];

    el.append(" ", btn);
    el.after(rest);
  }

  function applyTexts(texts) {
    Object.entries(texts).forEach(([key, value]) => {
      if (!value) return;
      document.querySelectorAll(`[data-text="${key}"]`).forEach((el) => {
        if (/^who_\d_text$/.test(key)) buildWho(el, value);
        else el.textContent = value;
      });
    });
  }

  function initWhoMore() {
    $$('[data-text^="who_"][data-text$="_text"]').forEach((el) => buildWho(el, el.textContent.trim()));
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".who__more-btn");
      if (!btn) return;
      const rest = document.getElementById(btn.getAttribute("aria-controls"));
      const open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      btn.classList.toggle("is-open", open);
      rest.hidden = !open;
    });
  }

  // Colores guardados desde el panel. Si un valor no es un color válido, se usa el original.
  const COLOR_VARS = {
    color_semillas: "--c-semillas",
    color_exploradores: "--c-exploradores",
    color_descubridores: "--c-descubridores",
    color_volver: "--c-volver",
    color_individual: "--c-individual",
    color_quienes: "--c-quienes",
    color_contacto: "--c-contacto",
    color_ink: "--ink"
  };
  const SWATCH_KEYS = ["color_semillas", "color_exploradores", "color_descubridores", "color_volver", "color_individual", "color_quienes", "color_contacto"];

  function applyColors(texts) {
    const root = document.documentElement;
    const valid = (v) => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v);
    Object.entries(COLOR_VARS).forEach(([key, cssVar]) => {
      if (valid(texts[key])) root.style.setProperty(cssVar, texts[key]);
    });
    // Las hojas del selector toman los mismos colores, en el mismo orden
    $$(".hojas span").forEach((span, i) => {
      const key = SWATCH_KEYS[i];
      if (key && valid(texts[key])) span.style.setProperty("--c", texts[key]);
    });
    // Si ya hay un color elegido en la portada, se actualiza a su nuevo valor
    const checked = $(".hojas input:checked");
    if (checked) {
      const hex = getComputedStyle($$(".hojas span")[Number(checked.value)]).getPropertyValue("--c").trim();
      if (hex) root.style.setProperty("--hoy", hex);
    }
  }

  // Reemplaza los datos de respaldo por los que están guardados en Cloudflare.
  // Si no hay conexión o la respuesta no es válida, queda lo que ya se mostró.
  async function loadRemoteCatalog() {
    if (!API_ENABLED) return;
    try {
      const res = await fetch(`${API_BASE}/api/catalog`);
      if (!res.ok) return;
      const data = await res.json();
      applyTexts(data.texts || {});
      applyColors(data.texts || {});
      if (!Array.isArray(data.services) || data.services.length === 0) return;
      SERVICES = data.services;
      renderServices();
      renderServiceOptions();
    } catch (_) {
      /* sin conexión: se mantiene el contenido de respaldo */
    }
  }

  /* ---------- Catálogo: abrir y cerrar cada servicio ---------- */

  function initCatalog() {
    $("#services").addEventListener("click", (e) => {
      const row = e.target.closest(".svc__row");
      if (!row) return;
      const card = row.closest(".svc");
      const open = !card.classList.contains("is-open");
      card.classList.toggle("is-open", open);
      row.setAttribute("aria-expanded", String(open));
      $(".svc__panel", card).inert = !open;
    });

  }

  /* ---------- Navegación ---------- */

  function initNav() {
    const nav = $("#nav");
    const burger = $("#burger");
    const menu = $("#menu");

    const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Al abrir se fija el body en la posición actual (evita que la página se mueva detrás del menú en iOS)
    let lockedY = 0;
    const setOpen = (open) => {
      const wasOpen = menu.classList.contains("is-open");
      if (open === wasOpen) return;
      if (open) lockedY = window.scrollY; // leer antes de fijar el body
      menu.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
      if (open) {
        document.body.style.top = `-${lockedY}px`;
      } else {
        document.body.style.top = "";
        window.scrollTo({ top: lockedY, left: 0, behavior: "instant" });
      }
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    };
    burger.addEventListener("click", () => setOpen(!menu.classList.contains("is-open")));
    menu.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (!a) return;
      const id = a.getAttribute("href");
      if (!id || !id.startsWith("#")) return;
      e.preventDefault();
      setOpen(false);
      const target = document.querySelector(id);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  }

  /* ---------- Inicio: la pintura sigue el cursor ---------- */

  function initPaint() {
    const hero = $("#inicio");
    const canvas = $("#paint");
    if (!canvas || reduceMotion) return;

    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, last = null;
    // El trazo usa el color elegido en el selector "Elige tu color de hoy"
    const currentColor = () => getComputedStyle(document.documentElement).getPropertyValue("--hoy").trim() || "#f4b1b0";

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = hero.clientWidth; h = hero.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    hero.addEventListener("pointermove", (e) => {
      const r = canvas.getBoundingClientRect();
      const p = { x: e.clientX - r.left, y: e.clientY - r.top };
      if (last) {
        const speed = Math.hypot(p.x - last.x, p.y - last.y);
        ctx.strokeStyle = currentColor();
        ctx.lineCap = "round";
        ctx.lineWidth = Math.min(40, Math.max(6, speed * 0.8));
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.moveTo(last.x, last.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      last = p;
    });
    hero.addEventListener("pointerleave", () => { last = null; });

    // La pintura se desvanece poco a poco, para que el lienzo siempre quede limpio
    (function fade() {
      ctx.globalCompositeOperation = "destination-out";
      ctx.globalAlpha = 0.02;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      requestAnimationFrame(fade);
    })();
  }

  /* ---------- Formulario ---------- */

  // Guarda la consulta en Cloudflare sin bloquear el envío por WhatsApp o correo.
  function saveLead(lead) {
    if (!API_ENABLED) return;
    fetch(`${API_BASE}/api/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, website: "" }),
      keepalive: true
    }).catch(() => {});
  }

  // Valida el correo: estructura básica, sin saltos de línea ni caracteres de control, y largos máximos (RFC 5321)
  function emailError(raw) {
    if (typeof raw !== "string") return "Escribe un correo electrónico válido.";
    const t = raw.trim();
    if (t.length > 254 || /[\x00-\x1f\x7f\s]/.test(t) || /%0[ad]/i.test(t)) return "Escribe un correo electrónico válido.";
    const parts = t.split("@");
    if (parts.length !== 2) return "Escribe un correo electrónico válido.";
    const [local, domain] = parts;
    if (!local || local.length > 64) return "Escribe un correo electrónico válido.";
    if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) return "Escribe un correo electrónico válido.";
    if (!/^[A-Za-z0-9!#$%&'*+\/=?^_`{|}~.-]+$/.test(local)) return "Escribe un correo electrónico válido.";
    const labels = domain.split(".");
    if (labels.length < 2 || !/^[A-Za-z]{2,}$/.test(labels[labels.length - 1])) return "Escribe un correo electrónico válido.";
    const okLabel = (l) => l.length >= 1 && l.length <= 63 && /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/.test(l);
    if (!labels.every(okLabel)) return "Escribe un correo electrónico válido.";
    return "";
  }

  /* ---------- Modal reutilizable ----------
     Uso: const m = createModal(el, { onClose, onOpen });
     - Cierra con cualquier elemento [data-close] dentro del modal, con Escape o tocando el fondo.
     - m.open(), m.close() y m.isOpen() */
  function createModal(modal, { onOpen, onClose } = {}) {
    const isOpen = () => !modal.hidden;
    const open = () => {
      if (isOpen()) return;
      modal.hidden = false;
      onOpen && onOpen();
    };
    const close = () => {
      if (!isOpen()) return;
      modal.hidden = true;
      onClose && onClose();
    };
    modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
    return { open, close, isOpen };
  }

  function initForm() {
    const form = $("#contactForm");
    // El correo y el teléfono se validan al enviar; después se corrigen mientras se escribe
    let formSubmitted = false;
    const confirmModal = createModal($("#formModal"), {
      onOpen: () => $("#formModal .modal__box .btn").focus()
    });

    const setError = (id, msg) => {
      const el = $("#" + id);
      const field = el.closest(".field") || el.parentElement;
      field.classList.toggle("is-invalid", !!msg);
      const err = form.querySelector(`[data-error-for="${id}"]`);
      if (id === "fName") {
        // El mensaje del nombre aparece dentro del campo (como guía)
        el.placeholder = msg || "Ingresa tu nombre y apellido";
        if (err) err.textContent = "";
      } else if (err) {
        err.textContent = msg || "";
      }
      return !msg;
    };

    const validators = {
      fName: (v) => (v.trim().length < 2 ? "Escribe tu nombre." : v.trim().length > 30 ? "Máximo 30 caracteres." : /^[\p{L} ]+$/u.test(v.trim()) ? "" : "Usa solo letras."),
      fEmail: (v) => {
        const t = v.trim();
        if (!t && !$("#fWhatsapp").value.trim()) return "Escribe un correo electrónico válido.";
        return !t ? "" : emailError(t);
      },
      fWhatsapp: (v) => {
        const digits = v.replace(/\D/g, "");
        if (!digits) return "";
        return digits.length === 8 ? "" : "Escribe los 8 dígitos del teléfono.";
      },
      fConsent: (_, el) => (el.checked ? "" : "Necesitamos tu consentimiento para contactarte.")
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;
      formSubmitted = true;
      for (const [id, check] of Object.entries(validators)) {
        const el = $("#" + id);
        ok = setError(id, check(el.value ?? "", el)) && ok;
      }
      if (!ok) {
        const firstBad = form.querySelector(".is-invalid input, .is-invalid select");
        firstBad && firstBad.focus();
        return;
      }

      const data = new FormData(form);
      const serviceSel = $("#fService");
      const serviceLabel = serviceSel.options[serviceSel.selectedIndex].text;
      const lines = [
        "Hola, quisiera solicitar una entrevista.",
        `Nombre: ${data.get("name").trim()}`,
        `Correo: ${(data.get("email") || "").trim() || "—"}`,
        `WhatsApp: ${(data.get("whatsapp") || "").trim() || "—"}`,
        `Solicito para: ${data.get("who")}`,
        `Taller de interés: ${serviceLabel}`
      ];
      const msg = data.get("message").trim();
      if (msg) lines.push(`Mensaje: ${msg}`);
      const text = lines.join("\n");

      const email = (data.get("email") || "").trim().toLowerCase();
      const phoneDigits = (data.get("whatsapp") || "").replace(/\D/g, "");
      const whatsapp = phoneDigits ? `+56 9 ${phoneDigits.slice(0, 4)} ${phoneDigits.slice(4)}` : "";
      saveLead({
        name: data.get("name").trim(),
        contact: [email, whatsapp].filter(Boolean).join(" · "),
        email,
        whatsapp,
        who: data.get("who") || "",
        service: data.get("service") || "",
        servicio: serviceLabel,
        message: msg || ""
      });

      form.reset();
      window.closeServicioModal && window.closeServicioModal();
      confirmModal.open();
    });

    form.addEventListener("input", (e) => {
      const id = e.target.id;
      if (id === "fWhatsapp") {
        // 8 dígitos con un espacio después del cuarto: 1234 5678
        const pos = e.target.selectionStart;
        const before = e.target.value;
        const digitsBefore = before.slice(0, pos).replace(/\D/g, "").length;
        let digits = before.replace(/\D/g, "");
        // El primer dígito no puede ser 1 ni 2: se descartan al escribir
        while (digits && /[12]/.test(digits[0])) digits = digits.slice(1);
        digits = digits.slice(0, 8);
        const formatted = digits.length > 4 ? `${digits.slice(0, 4)} ${digits.slice(4)}` : digits;
        if (formatted !== before) {
          e.target.value = formatted;
          let newPos = 0, seen = 0;
          while (newPos < formatted.length && seen < digitsBefore) { if (/\d/.test(formatted[newPos])) seen++; newPos++; }
          e.target.setSelectionRange(newPos, newPos);
        }
      }
      if (id === "fEmail") {
        // El correo siempre se ve en minúsculas, mientras se escribe
        const pos = e.target.selectionStart;
        const before = e.target.value;
        const lower = before.toLowerCase();
        if (lower !== before) {
          e.target.value = lower;
          e.target.setSelectionRange(pos, pos);
        }
      }
      if (id === "fName") {
        // Solo letras y espacios: se quitan números y símbolos al escribir
        // Cada palabra empieza con mayúscula y el resto va en minúscula
        const pos = e.target.selectionStart;
        const before = e.target.value;
        const clean = before.replace(/[^\p{L} ]/gu, "").toLowerCase().replace(/(^|\s)(\p{L})/gu, (_, sp, c) => sp + c.toUpperCase());
        if (clean !== before) {
          e.target.value = clean;
          // Mantiene el cursor donde estaba mientras se escribe
          const shift = clean.length - before.length;
          e.target.setSelectionRange(pos + shift, pos + shift);
        }
      }
      if (id === "fEmail" || id === "fWhatsapp") {
        // Solo el botón Enviar muestra el error; al escribir únicamente se quita si ya quedó bien
        if (validators[id](e.target.value ?? "", e.target) === "") setError(id, "");
        return;
      }
      if (validators[id]) setError(id, validators[id](e.target.value ?? "", e.target));
    });
    form.addEventListener("change", (e) => {
      if (e.target.id === "fConsent") setError("fConsent", validators.fConsent("", e.target));
    });
  }

  /* ---------- Formulario en modal (desde "Quiero este espacio") ---------- */

  function initServicioModal() {
    const content = $("#servicioModalContent");
    const form = $("#contactForm");
    // Marca donde vuelve el formulario al cerrar el modal
    const slot = document.createElement("div");
    slot.hidden = true;
    form.before(slot);

    const modal = createModal($("#servicioModal"), {
      onOpen: () => {
        content.append(form);
        const first = form.querySelector("input, select, textarea");
        first && first.focus({ preventScroll: true });
      },
      onClose: () => slot.before(form)
    });
    window.closeServicioModal = modal.close;

    // Un solo listener en el documento (renderServices se puede volver a ejecutar)
    document.addEventListener("click", (e) => {
      const link = e.target.closest("[data-service]");
      if (link && link.closest("#services")) {
        e.preventDefault();
        $("#fService").value = link.dataset.service;
        modal.open();
      }
    });
  }

  /* ---------- Inicio de la página ---------- */

  /* ---------- Portada: elegir el color de hoy ---------- */

  function initHeroColor() {
    // Cada visita o recarga empieza sin color elegido; al elegir uno, queda mientras se navega.
    const COLORS = ["Rojo", "Naranja", "Amarillo", "Verde", "Celeste", "Índigo", "Violeta"];
    const hexes = $$(".hojas span").map((el) => getComputedStyle(el).getPropertyValue("--c").trim());
    const answer = $("#colorAnswer");
    const root = document.documentElement;
    const choose = (i) => {
      root.style.setProperty("--hoy", hexes[i]);
      root.style.setProperty("--giro", `${i * 20}deg`);
      answer.textContent = `Hoy, ${COLORS[i].toLowerCase()}. No hay respuesta correcta.`;
    };
    $$(".hojas input").forEach((input) => {
      input.checked = false;
      input.addEventListener("change", () => choose(Number(input.value)));
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    $("#year").textContent = new Date().getFullYear();

    initWhoMore();
    renderServices();
    renderServiceOptions();
    renderMethod();
    renderJourney();

    initNav();
    initServicioModal();
    initCatalog();
    initPaint();
    initHeroColor();
    initForm();
    loadRemoteCatalog();
  });
})();
