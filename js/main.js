/* =========================================================
   Creativa Arteterapia · Interacción y contenido dinámico
   ========================================================= */

(() => {
  "use strict";

  /* ---------- Datos del sitio (editar aquí, la web se regenera sola) ---------- */

  const CONTACT = {
    phone: "+56985633009",              // WhatsApp / teléfono
    waNumber: "56985633009",
    email: "creativa.arteterapia@gmail.com",
    instagram: "https://www.instagram.com/arte.janet"
  };

  const SERVICES = [
    {
      id: "semillas",
      name: "Semillas",
      sub: "Crear jugando",
      age: "4 a 7 años",
      quote: "Jugar, imaginar y moverse para empezar a nombrar lo que se siente.",
      group: "Exclusivo con adulto acompañante (bloques de 30 a 35 min)",
      duration: "30 a 45 minutos por sesión",
      sessionsCount: 6,
      modality: "Domicilio como primera opción",
      prices: { online: "$120.000 taller de 6 sesiones · $20.000 por sesión", home: "$160.000 taller de 6 sesiones · $25.000 por sesión" },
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
      id: "exploradores",
      name: "Exploradores",
      sub: "Jugar, pensar y crear",
      age: "7 a 14 años",
      quote: "Retos creativos para concentrarse, planear y probar nuevas soluciones.",
      group: "Grupo pequeño o individual",
      duration: "60 minutos",
      sessionsCount: 6,
      modality: "Cualquiera; domicilio si el niño se cansa frente a pantalla",
      prices: { online: "$120.000 taller de 6 sesiones · $20.000 por sesión", home: "$160.000 taller de 6 sesiones · $25.000 por sesión" },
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
      id: "descubridores",
      name: "Descubridores",
      sub: "Tu espacio, sin juicio",
      age: "14 a 21 años",
      quote: "Un lugar sin notas ni juicios para explorar quién eres.",
      group: "Grupal o individual",
      duration: "60 minutos",
      sessionsCount: 6,
      modality: "Online para grupos; domicilio para procesos individuales",
      prices: { online: "$120.000 taller de 6 sesiones · $20.000 por sesión", home: "$160.000 taller de 6 sesiones · $25.000 por sesión" },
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
      id: "volver-a-crear",
      name: "Volver a crear",
      sub: "Desarrollo anímico y espiritual",
      age: "21 años en adelante",
      quote: "Seis semanas para escuchar tu voz interior y recuperar el gusto de crear.",
      group: "Individual",
      duration: "90 minutos",
      sessionsCount: 6,
      modality: "Online y domicilio, para quien lo prefiera",
      prices: { online: "$120.000 taller de 6 sesiones · $20.000 por sesión", home: "$160.000 taller de 6 sesiones · $25.000 por sesión" },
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
      id: "individual",
      name: "Acompañamiento individual",
      sub: "Un proceso a tu medida",
      age: "Todas las edades",
      quote: "Un proceso a tu medida, con acompañamiento cercano.",
      prices: null
    }
  ];

  const SKILLS = [
    { title: "Reconocimiento emocional y autorregulación",
      text: "Explorar estados emocionales y regularlos a través de la pintura, el modelado, el dibujo, el movimiento y la escritura.",
      icon: '<path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/>' },
    { title: "Identidad y autoconocimiento",
      text: "Responder con calma preguntas como ¿qué siento?, ¿qué me diferencia? o ¿qué quiero construir?",
      icon: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/>' },
    { title: "Seguridad psicológica y pertenencia",
      text: "Sentirse escuchado, colaborar sin competir y compartir las propias producciones con confianza.",
      icon: '<circle cx="9" cy="9" r="3.5"/><circle cx="16" cy="10" r="3"/><path d="M3 19c0-3 2.7-5 6-5s6 2 6 5M14.5 19c0-2 1.5-3.5 3.5-3.5s3.5 1.5 3.5 3.5"/>' },
    { title: "Funciones cognitivas superiores",
      text: "Atención sostenida, memoria de trabajo, flexibilidad, planificación y resolución de problemas.",
      icon: '<path d="M3 12h4l2.5-6 4 12 2.5-6H21"/>' },
    { title: "Bienestar, creatividad y sentido de logro",
      text: "Explorar sin miedo a equivocarse y reconocer tus propios avances, más allá del rendimiento.",
      icon: '<circle cx="12" cy="12" r="3.5"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>' }
  ];

  const MVV = {
    mision: { label: "Misión", text: "Practicar el bienestar y el autoconocimiento mediante la creación artística." },
    vision: { label: "Visión", text: "Ser un espacio de referencia donde crear sea una forma cotidiana de cuidarse." },
    valores: { label: "Valores", list: ["Favorecer el proceso antes que el producto", "Confidencialidad", "Inclusión", "Juego"] }
  };

  const TEAM = [
    { initial: "J", name: "Jeannette Rojas Chávez", role: "Artista visual · Docente de arte · Arteterapeuta",
      text: "Profesional de las Artes Visuales, la Docencia y la Arteterapia, con experiencia en terapia biográfica antroposófica y en procesos creativos." }
  ];

  const METHOD = [
    { num: "01", title: "Sentirse a salvo",
      text: "Un encuadre claro y un ambiente protegido para probar y equivocarse.",
      basis: "Neurocepción de seguridad (Porges, 2011): reduce la hipervigilancia y libera recursos para explorar." },
    { num: "02", title: "Explorar creando",
      text: "Propuestas artísticas y juegos adaptados a cada edad, que desafían la memoria de trabajo, el control inhibitorio y la flexibilidad cognitiva.",
      basis: "Andamiaje de funciones ejecutivas en la zona de desarrollo próximo, con estímulos multisensoriales y alternancia entre juego libre y consigna (Diamond & Ling, 2016)." },
    { num: "03", title: "Reflexionar y llevarlo a la vida",
      text: "Conversar sobre lo vivido, reconocer cambios y elegir un pequeño paso.",
      basis: "Mentalización, integración narrativa y consolidación de la agencia personal mediante metas acotadas." }
  ];

  const PRINCIPLES = [
    { title: "Proceso antes que resultado", text: "No evaluamos talento técnico: habitamos el acto creativo." },
    { title: "Creatividad entrenable", text: "Es una destreza que se practica, no un don exclusivo." },
    { title: "Recorrido en espiral", text: "Avances y retrocesos son parte del camino." },
    { title: "Interdisciplinariedad real", text: "Artes visuales, música, movimiento, teatro y escritura." },
    { title: "Placer sin presión", text: "Espacios de disfrute sin notas, metas ni exigencias." }
  ];

  const JOURNEY = [
    { title: "Contacto por formulario", text: "Cuéntanos qué buscas desde la sección de contacto." },
    { title: "Correo o WhatsApp", text: "Te respondemos en un máximo de 2 días hábiles." },
    { title: "Primera entrevista", text: "Conocemos tu motivo y tus objetivos. En menores, con madre, padre o tutor." },
    { title: "Inicio del proceso", text: "Comenzamos con un plan, horario y valores acordados." }
  ];

  /* Testimonios: se muestran SOLO cuando existan testimonios reales y autorizados por escrito.
     Mientras la lista esté vacía, la sección permanece oculta. */
  const TESTIMONIALS = [
    // { quote: "…", author: "Nombre o iniciales", role: "Taller Volver a crear" }
  ];

  const MOODS = {
    ruido: {
      tag: "Ejercicio 1 · Vaciar", title: "Escribe sin parar",
      text: "Escribe sin parar ni corregir durante 3 minutos. Deja que salgan las palabras tal como llegan, sin ordenarlas."
    },
    energia: {
      tag: "Ejercicio 2 · Presencia", title: "Elige un color y llena una hoja",
      text: "Con trazos lentos. No hay forma correcta: solo el ritmo de tu mano y el color que elegiste."
    },
    explorar: {
      tag: "Ejercicio 3 · Descubrir", title: "Arma un mini collage",
      text: "Con tres imágenes que te llamen. Sin pensarlo demasiado: confía en lo que te atrae."
    }
  };

  /* ---------- Utilidades ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Render de contenido ---------- */
  function renderSkills() {
    $("#skills").innerHTML = SKILLS.map((s) => `
      <article class="skill glass reveal">
        <div class="skill__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">${s.icon}</svg>
        </div>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.text)}</p>
      </article>`).join("");
  }

  function renderMVV() {
    $("#mvv").innerHTML = `
      <article class="mvv__card glass reveal">
        <span class="mvv__label">${MVV.mision.label}</span>
        <p>${esc(MVV.mision.text)}</p>
      </article>
      <article class="mvv__card glass reveal">
        <span class="mvv__label">${MVV.vision.label}</span>
        <p>${esc(MVV.vision.text)}</p>
      </article>
      <article class="mvv__card glass reveal">
        <span class="mvv__label">${MVV.valores.label}</span>
        <ul>${MVV.valores.list.map((v) => `<li>${esc(v)}</li>`).join("")}</ul>
      </article>`;
  }

  function renderTeam() {
    $("#team").innerHTML = TEAM.map((m) => `
      <article class="member glass reveal">
        <div class="member__avatar" aria-hidden="true">${esc(m.initial)}</div>
        <h3>${esc(m.name)}</h3>
        <span class="member__role">${esc(m.role)}</span>
        <p>${esc(m.text)}</p>
      </article>`).join("");
  }

  function renderMethod() {
    $("#method").innerHTML = METHOD.map((m) => `
      <li class="step-m glass reveal">
        <span class="step-m__num">${m.num}</span>
        <h3>${esc(m.title)}</h3>
        <p>${esc(m.text)}</p>
        <details>
          <summary>Fundamento</summary>
          <p>${esc(m.basis)}</p>
        </details>
      </li>`).join("");
    $("#principles").innerHTML = PRINCIPLES.map((p) => `
      <li class="reveal">${esc(p.title)}<small>${esc(p.text)}</small></li>`).join("");
  }

  function renderServices() {
    $("#services").innerHTML = SERVICES.map((s) => `
      <article class="service glass reveal" id="${s.id}">
        <div class="service__head">
          <h3 class="service__name">${esc(s.name)}</h3>
          <span class="service__age">${esc(s.age)}</span>
        </div>
        ${s.sub ? `<span class="service__sub">${esc(s.sub)}</span>` : ""}
        <blockquote class="service__quote">«${esc(s.quote)}»</blockquote>
        ${s.group ? `<p class="service__meta"><strong>Formato:</strong> ${esc(s.group)}${s.duration ? " · " + esc(s.duration) : ""}</p>` : ""}
        ${s.sessionsCount ? `<p class="service__meta"><strong>Sesiones:</strong> ${s.sessionsCount}</p>` : ""}
        ${s.modality ? `<p class="service__meta"><strong>Modalidad:</strong> ${esc(s.modality)}</p>` : ""}
        ${s.prices
          ? `<div class="service__prices"><p><strong>Online:</strong> ${esc(s.prices.online)}</p><p><strong>A domicilio:</strong> ${esc(s.prices.home)}</p></div>`
          : `<p class="service__meta"><strong>Aranceles:</strong> a confirmar</p>`}
        ${s.sessions ? `
          <details class="sessions">
            <summary>Ver las ${s.sessions.length} sesiones</summary>
            <ol>${s.sessions.map(([t, o]) => `<li><strong>${esc(t)}.</strong> ${esc(o)}</li>`).join("")}</ol>
          </details>` : ""}
        <button class="btn btn--primary btn--sm service__cta" type="button" data-service="${s.id}">Quiero este espacio</button>
      </article>`).join("");
  }

  function renderJourney() {
    $("#journey").innerHTML = JOURNEY.map((j, i) => `
      <li class="reveal">
        <div class="journey__dot">${i + 1}</div>
        <h3>${esc(j.title)}</h3>
        <p>${esc(j.text)}</p>
      </li>`).join("");
  }

  function renderTestimonials() {
    if (!TESTIMONIALS.length) return;               // sin testimonios reales: sección oculta
    $("#testimonios").hidden = false;
    $("#testimonials").innerHTML = TESTIMONIALS.map((t) => `
      <figure class="testimonial glass reveal">
        <p>«${esc(t.quote)}»</p>
        <cite>${esc(t.author)}${t.role ? " · " + esc(t.role) : ""}</cite>
      </figure>`).join("");
  }

  /* ---------- Navbar ---------- */
  function initNav() {
    const nav = $("#nav");
    const burger = $("#burger");
    const menu = $("#menu");

    const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const setOpen = (open) => {
      menu.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    };
    burger.addEventListener("click", () => setOpen(!menu.classList.contains("is-open")));
    menu.addEventListener("click", (e) => { if (e.target.matches("a")) setOpen(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });

    // Enlace activo según la sección visible
    const links = $$(".nav__link");
    const sections = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Revelado al hacer scroll ---------- */
  function initReveal() {
    const items = $$(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((el) => io.observe(el));
  }

  /* ---------- Carrusel del hero ---------- */
  function initCarousel() {
    const slides = $$(".slide");
    const dotsWrap = $("#dots");
    const INTERVAL = 7000;
    let index = 0;
    let timer = null;
    let paused = false;

    dotsWrap.style.setProperty("--dur", INTERVAL / 1000 + "s");
    dotsWrap.innerHTML = slides.map((_, i) => `
      <button class="dot" type="button" role="tab" aria-label="Diapositiva ${i + 1}" aria-selected="false"></button>`).join("");
    const dots = $$(".dot", dotsWrap);

    function go(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach((s, n) => {
        const active = n === index;
        s.classList.toggle("is-active", active);
        s.setAttribute("aria-hidden", String(!active));
      });
      dots.forEach((d, n) => {
        const active = n === index;
        d.classList.toggle("is-active", active);
        d.setAttribute("aria-selected", String(active));
        d.classList.remove("is-active");
        void d.offsetWidth;                 // reinicia la animación de progreso
        d.classList.toggle("is-active", active);
      });
    }

    function start() {
      clearInterval(timer);
      if (reduceMotion || paused) return;
      timer = setInterval(() => go(index + 1), INTERVAL);
    }

    dots.forEach((d, i) => d.addEventListener("click", () => { go(i); start(); }));

    const carousel = $("#carousel");
    carousel.addEventListener("mouseenter", () => { paused = true; clearInterval(timer); });
    carousel.addEventListener("mouseleave", () => { paused = false; start(); });

    go(0);
    start();
  }

  /* ---------- Partículas "constelación" del hero ---------- */
  function initParticles() {
    const canvas = $("#particles");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const hero = canvas.parentElement;
    const COLORS = ["159,180,216", "143,191,154", "240,162,130"];
    let w, h, dpr, pts = [], raf = null, visible = true;
    const mouse = { x: -9999, y: -9999 };

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = hero.clientWidth; h = hero.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(95, Math.floor((w * h) / 16000));
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.4,
        c: COLORS[Math.floor(Math.random() * COLORS.length)]
      }));
    }

    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 22000) { p.x += dx * 0.012; p.y += dy * 0.012; }   // se aparta suavemente del cursor
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${a.c},0.85)`; ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy);
          if (d < 130) {
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(159,180,216,${(1 - d / 130) * 0.22})`;
            ctx.lineWidth = 0.7; ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(frame);
    }

    function loop() { if (!raf && visible && !reduceMotion) raf = requestAnimationFrame(frame); }

    hero.addEventListener("pointermove", (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    hero.addEventListener("pointerleave", () => { mouse.x = -9999; mouse.y = -9999; });

    window.addEventListener("resize", () => { resize(); if (reduceMotion) frame_static(); });

    // Solo anima mientras el hero es visible (ahorra batería)
    new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) loop(); else { cancelAnimationFrame(raf); raf = null; }
    }).observe(hero);

    function frame_static() { ctx.clearRect(0, 0, w, h); pts.forEach((p) => { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fillStyle = `rgba(${p.c},0.6)`; ctx.fill(); }); }

    resize();
    if (reduceMotion) frame_static(); else loop();
  }

  /* ---------- Cursor glow (desktop) ---------- */
  function initCursorGlow() {
    const glow = $(".cursor-glow");
    if (!glow || reduceMotion || matchMedia("(hover: none)").matches) return;
    let x = 0, y = 0, cx = 0, cy = 0;
    window.addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; }, { passive: true });
    (function follow() {
      cx += (x - cx) * 0.12; cy += (y - cy) * 0.12;
      glow.style.transform = `translate(${cx}px, ${cy}px)`;
      requestAnimationFrame(follow);
    })();
  }

  /* ---------- Brillo que sigue el cursor en las tarjetas de servicio ---------- */
  function initCardGlow() {
    $("#services").addEventListener("pointermove", (e) => {
      const card = e.target.closest(".service");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  }

  /* ---------- Experiencia interactiva: ejercicio de 3 minutos ---------- */
  function initExperience() {
    const DURATION = 180;
    const C = 2 * Math.PI * 52;           // circunferencia del anillo
    const box = $("#exercise");
    const bar = $("#timerBar");
    const text = $("#timerText");
    const startBtn = $("#exStart");
    const done = $("#exDone");
    bar.style.strokeDasharray = C;

    let remaining = DURATION, running = false, last = 0, rafId = null, currentMood = null;

    const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.ceil(s % 60)).padStart(2, "0")}`;

    function paint() {
      text.textContent = fmt(remaining);
      bar.style.strokeDashoffset = C * (1 - remaining / DURATION);
    }

    function tick(now) {
      if (!running) return;
      remaining -= (now - last) / 1000;
      last = now;
      if (remaining <= 0) {
        remaining = 0; running = false; paint();
        startBtn.textContent = "¡Lo lograste! ✓";
        done.hidden = false;
        return;
      }
      paint();
      rafId = requestAnimationFrame(tick);
    }

    startBtn.addEventListener("click", () => {
      if (remaining <= 0) return;
      running = !running;
      if (running) {
        last = performance.now();
        rafId = requestAnimationFrame(tick);
        startBtn.textContent = "Pausar";
      } else {
        cancelAnimationFrame(rafId);
        startBtn.textContent = "Continuar";
      }
    });

    $("#exReset").addEventListener("click", () => {
      running = false; cancelAnimationFrame(rafId);
      remaining = DURATION; paint();
      startBtn.textContent = "Iniciar 3 minutos";
      done.hidden = true;
    });

    $$(".mood").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.mood;
        const data = MOODS[key];
        $$(".mood").forEach((b) => b.setAttribute("aria-checked", String(b === btn)));
        currentMood = key;

        $("#exTag").textContent = data.tag;
        $("#exTitle").textContent = data.title;
        $("#exText").textContent = data.text;

        running = false; cancelAnimationFrame(rafId);
        remaining = DURATION; paint();
        startBtn.textContent = "Iniciar 3 minutos";
        done.hidden = true;

        box.hidden = false;
        box.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      });
    });
    paint();
  }

  /* ---------- Formulario y preselección de servicio ---------- */
  function selectService(id) {
    const select = $("#fService");
    select.value = id || "";
  }

  function initForm() {
    const form = $("#contactForm");
    const result = $("#formResult");

    // Botones "Quiero este espacio" → preselecciona el servicio y lleva al formulario
    $("#services").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-service]");
      if (!btn) return;
      selectService(btn.dataset.service);
      $("#contacto").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      setTimeout(() => $("#fName").focus({ preventScroll: true }), 600);
    });

    const setError = (id, msg) => {
      const el = $("#" + id);
      const field = el.closest(".field") || el.parentElement;
      field.classList.toggle("is-invalid", !!msg);
      const err = form.querySelector(`[data-error-for="${id}"]`);
      if (err) err.textContent = msg || "";
      return !msg;
    };

    const validators = {
      fName: (v) => (v.trim().length >= 2 ? "" : "Escribe tu nombre."),
      fContact: (v) => {
        const t = v.trim();
        const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t);
        const isPhone = /^\+?[\d\s-]{8,}$/.test(t);
        return isEmail || isPhone ? "" : "Ingresa un correo o un número de WhatsApp válido.";
      },
      fConsent: (_, el) => (el.checked ? "" : "Necesitamos tu consentimiento para contactarte.")
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;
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
        `Contacto: ${data.get("contact").trim()}`,
        `Solicito para: ${data.get("who")}`,
        `Servicio de interés: ${serviceLabel}`
      ];
      const msg = data.get("message").trim();
      if (msg) lines.push(`Mensaje: ${msg}`);
      const text = lines.join("\n");

      $("#sendWa").href = `https://wa.me/${CONTACT.waNumber}?text=${encodeURIComponent(text)}`;
      $("#sendMail").href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Solicitud de entrevista · Creativa Arteterapia")}&body=${encodeURIComponent(text)}`;

      result.hidden = false;
      result.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
    });

    // Limpia el error al corregir
    form.addEventListener("input", (e) => {
      const id = e.target.id;
      if (validators[id]) setError(id, validators[id](e.target.value ?? "", e.target));
    });
    form.addEventListener("change", (e) => {
      if (e.target.id === "fConsent") setError("fConsent", validators.fConsent("", e.target));
      result.hidden = true;
    });
  }

  /* ---------- Enlaces con destino a un servicio concreto ---------- */
  function initServiceLinks() {
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[data-target]");
      if (!a) return;
      const target = document.getElementById(a.dataset.target);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      target.animate?.([{ boxShadow: "0 0 0 0 rgba(143,191,154,0.0)" }, { boxShadow: "0 0 0 6px rgba(143,191,154,0.45)" }, { boxShadow: "0 0 0 0 rgba(143,191,154,0)" }], { duration: 1400 });
    });
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    $("#year").textContent = new Date().getFullYear();

    renderSkills();
    renderMVV();
    renderTeam();
    renderMethod();
    renderServices();
    renderJourney();
    renderTestimonials();

    initNav();
    initCarousel();
    initParticles();
    initCursorGlow();
    initCardGlow();
    initExperience();
    initForm();
    initServiceLinks();
    initReveal();          // después del render para observar también las tarjetas nuevas
  });
})();
