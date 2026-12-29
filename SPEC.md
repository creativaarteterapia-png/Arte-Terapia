# Especificaciones · Creativa arteterapia

Este archivo describe el proyecto tal como está hoy: estructura, reglas de contenido, diseño, comportamiento de la web, API, panel de administración y despliegue. Si cambias algo importante, actualiza esta especificación en el mismo cambio.

Ver también: [AGENT.md](AGENT.md) (descripción corta del proyecto).

no puedes modificar, eliminar, editar nada sin mi permiso

---

## 1. Resumen

- **Qué es:** sitio web de talleres de arteterapia en Santiago, Chile (sesiones presenciales en Centro Violeta, Ñuñoa, y online; a domicilio). Su responsable es **Jeannette Rojas Chávez**, artista visual, docente de arte y arteterapeuta.
- **Para quién:** niños, adolescentes y adultos. **Quien contrata** suele ser un adulto (padre, madre, tutor o la propia persona adulta).
- **Dónde vive:**
  - Web estática en **GitHub Pages**: `https://creativaarteterapia-png.github.io/Arte-Terapia/` (repositorio `creativaarteterapia-png/Arte-Terapia`, rama `main`).
  - Panel de administración y API en un **Cloudflare Worker** con base **D1**: `https://arte-terapia-admin.arte-terapia-admin.workers.dev/`.
- **Idioma:** español de Chile, trato de «tú». Sin tildes en las URLs ni en los identificadores de código.

Fuente de contenido: el brief de Janet, `brief-Janet.docx`, en la carpeta padre del proyecto (`1.Arte-Terapia/`). Es el documento de referencia; si el brief y esta especificación difieren, manda el brief más reciente y esta especificación se corrige.

---

## 2. Estructura de archivos

```
arte-terapia/
├── index.html            Página única (todas las secciones)
├── css/styles.css        Estilos (sistema de diseño completo)
├── js/main.js            Interacción, render de servicios, formulario, carga de datos del Worker
├── assets/img/
│   ├── logo.png          Logo (nav, marca del pie, favicon)
│   ├── janet.jpeg        Foto de «Quiénes somos»
│   └── fachada.jpg       Ya no se usa en la página (se puede borrar)
├── AGENT.md              Descripción corta del proyecto
├── SPEC.md               Esta especificación
├── .agents/, .claude/    Skill frontend-design instalada (no forma parte del sitio)
└── worker/               Backend: API + panel de administración (no se publica en GitHub Pages)
    ├── src/index.js      Worker (rutas, validaciones, CORS, autenticación)
    ├── admin/index.html  Panel de administración (se sirve desde el Worker)
    ├── schema.sql        Esquema de la base D1 (idempotente: CREATE TABLE IF NOT EXISTS)
    ├── seed.sql          Servicios iniciales (generado por build-seed.mjs)
    ├── seed-texts.sql    Textos editables iniciales (generado desde index.html)
    ├── build-seed.mjs    Genera seed.sql y seed-texts.sql a partir de js/main.js e index.html
    ├── migrate-precios-por-servicio.sql   Migración única: precios compartidos → precios por servicio
    ├── wrangler.toml     Configuración del Worker y del enlace a D1 (binding DB)
    ├── package.json      Scripts: dev, deploy, db:schema, db:seed
    └── README.md         Guía de puesta en marcha y despliegue
```

Regla de publicación: GitHub Pages publica la raíz del repositorio. `worker/` se sube al repositorio pero no es parte de la web pública. Nunca subir `.dev.vars`, `node_modules/` ni `.wrangler/` (ya están en `worker/.gitignore`).

---

## 3. Reglas de contenido

### 3.1 Qué se puede y qué no se puede decir

- **No indicar quién paga ni quién contrata** en los títulos de la sección de públicos. Se usa «Talleres para niños, adolescentes y adultos.».
- **No usar «Somos tres amigas» ni mencionar a Macarena o Lenya.** El equipo es solo Jeannette.
- **No atribuir propiedades neurocientíficas a la pedagogía Waldorf/antroposófica.** Las referencias científicas (Porges, Diamond & Ling) se presentan como fundamento del método, no como garantía clínica.
- **No publicar testimonios** hasta tenerlos con autorización. La sección de testimonios está oculta.
- **Menores de edad:** la primera entrevista se hace con madre, padre o tutor, y el formulario pide consentimiento para contactar.
- **Sin horario de atención:** el brief no lo define. No mostrar horario hasta que Janet lo confirme.
- **Precios y duración:** están «sujetos a confirmación final» (texto que aparece en la sección de servicios). Mantener esa nota.

### 3.2 Texto de marca fijo (usar tal cual)

- **Definición:** «La arteterapia es una técnica creativa con mediación artística…» (cita destacada debajo de «Quiénes somos»).
- **Frase de bienvenida:** «La creatividad se entrena: es una habilidad que todas las personas pueden desarrollar. A través de las artes te acompañamos a conocerte, expresar lo que cuesta decir y cuidar tu bienestar emocional.»
- **Llamado del formulario:** «¡Anímate! No necesitas experiencia artística».
- **Bio de Jeannette** (en «Quiénes somos», panel sobre la foto): rol «Artista visual · Docente de arte · Arteterapeuta»; texto «Profesional de las Artes Visuales, la Docencia y la Arteterapia, con experiencia en terapia biográfica antroposófica y en procesos creativos.»
- **Nota de marca:** «Volver a crear toma inspiración…» va al final de «Quiénes somos».

### 3.3 Datos de contacto

- Teléfono: **+56 9 8563 3009** (enlace `tel:+56985633009` solo en el formulario y en «Contacto»; en el pie aparece como texto simple, sin enlace).
- Correo: **creativa.arteterapia@gmail.com** (en el pie aparece como «Correo: …» en texto simple).
- WhatsApp: mismo número, `https://wa.me/56985633009`. En el pie no se escribe la palabra «WhatsApp» junto al teléfono.
- Instagram: `https://www.instagram.com/creativa.arteterapia/` (ícono en el pie).
- Dirección: **Centro Violeta · José Domingo Cañas #2183, segundo piso, Ñuñoa, Santiago**. Aparece en «Contacto» (con enlace a Google Maps) y en el pie. Se conserva por indicación de la dueña.
- Modalidad general: la bajada de «Servicios» dice «Los talleres se realizan de forma presencial y online». Cada servicio tiene su modalidad propia (campo `modality`), por ejemplo «Online para grupos; domicilio para procesos individuales». No hay texto de modalidad en las tarjetas de contacto ni en el pie.
- Tiempo de respuesta: «máximo 2 días hábiles».

### 3.4 Servicios (datos iniciales; editables desde el panel)

| Servicio | Edad | Formato | Duración | Precios |
|---|---|---|---|---|
| Semillas | 4 a 7 años | Exclusivo con adulto acompañante · bloques de 30 a 35 min | 30 a 45 min por sesión | Sí |
| Exploradores | 7 a 14 años | Grupo pequeño o individual | 60 min | Sí |
| Descubridores | 14 a 21 años | Grupal o individual | 60 min | Sí |
| Volver a crear | 21 años en adelante | Individual | 90 min | Sí |
| Acompañamiento individual | Todas las edades | Sesión a medida | — | «A confirmar» |

Precios iniciales de cada servicio con precio:
- Taller de 6 sesiones: **online $120.000 · a domicilio $160.000**
- Sesión suelta: **online $20.000 · a domicilio $25.000**

Cada servicio tiene sus **propios** precios (no hay precios compartidos). Cada servicio incluye: nombre, frase, edad, formato, duración, modalidad, si tiene precio, sus cuatro precios, y su lista de sesiones (título + descripción; máximo 12). Las sesiones de Semillas, Exploradores, Descubridores y Volver a crear están en `js/main.js` (constante `SERVICES`) y en `worker/seed.sql`.

Nota del brief: «Volver a crear» aparece como individual de 90 min en la tabla, pero su precio se muestra como taller de 6 sesiones. Confirmar con Janet antes de publicar esos precios.

### 3.5 Públicos

Tres tarjetas: **Niños** (4 a 14 años), **Adolescentes** (14 a 21 años), **Adultos** (21 años en adelante). El brief menciona «Adolescentes 13 a 17» en una sección; la tabla de servicios manda (14 a 21). Confirmar con Janet.

### 3.6 Método

Tres movimientos, cada uno con texto breve y un «Fundamento» desplegable: **Sentirse a salvo**, **Explorar creando**, **Reflexionar y llevarlo a la vida**. Cinco principios: Proceso antes que resultado, Creatividad entrenable, Recorrido en espiral, Interdisciplinariedad real, Placer sin presión.

### 3.7 Cómo empezar

Cuatro pasos: Escribes → Respondemos (máximo 2 días hábiles) → Conversamos (primera entrevista; en menores, con madre, padre o tutor) → Empezamos (plan, horario y valores acordados).

---

## 4. Diseño

### 4.1 Dirección visual (obligatoria)

- Estética **limpia y editorial**, con los colores pastel de los siete chakras como identidad. Acento en la pintura del hero (canvas `#paint`, que usa los mismos siete pasteles).
- **Paleta (vigente desde el 29 de diciembre de 2026):** los siete pasteles se asignan a servicios y secciones, y el texto va en tinta `#36424F` sobre blanco.

| Variable | Valor | Uso |
|---|---|---|
| `--paper` | `#ffffff` | Fondo general y pie |
| `--ink` | `#36424f` | Títulos, textos y botones |
| `--ink-soft` | `#505d6b` | Textos secundarios |
| `--on-ink` | `#ffffff` | Texto sobre fondos oscuros (botón al pasar el mouse) |
| `--rule` | `rgba(54,66,79,.16)` | Líneas y bordes |
| `--error` | `#a3303a` | Mensajes de error del formulario |
| `--accent` | `#4c5968` | Foco, enlaces al pasar el mouse, números (gris azulado del logo) |
| `--accent-2` | `#9daecc` | Foco del teclado y subrayado de campos (azul del logo) |
| `--hero` | `#fadedf` por defecto (rojo aclarado) | Portada y barra. Cambia con el color elegido en el selector: el valor es el color aclarado (42 % color, 58 % blanco). El violeta aclarado (`#efe5f6`) ya no es el inicial |
| `--tint` | `#e2f0e2` | Sección «Cómo empezar» (verde aclarado) |
| `--c-semillas` | `#f4b1b0` | Rojo · servicio Semillas |
| `--c-exploradores` | `#f9cba5` | Naranja · servicio Exploradores; borde de principios; niños |
| `--c-descubridores` | `#f7e39b` | Amarillo · servicio Descubridores; adolescentes |
| `--c-volver` | `#b9dcba` | Verde · servicio Volver a crear; adultos |
| `--c-individual` | `#afd9ea` | Celeste · Acompañamiento individual |
| `--c-quienes` | `#bcc4ec` | Índigo · bloque y panel de «Quiénes somos» |
| `--c-contacto` | `#dac2ea` | Violeta · sección de contacto |
| WhatsApp | `#25d366` | Solo el botón flotante (color de marca de WhatsApp) |

- **Botones (`.btn`):** forma de hoja (`border-radius: 24px 5px 24px 5px`), fondo `#36424F` con texto blanco, texto Albert Sans 600 y altura mínima de 44 px. Al pasar el cursor quedan solo con contorno (fondo transparente y texto `#36424F`). El botón de la barra de navegación usa la misma clase, sin tamaño especial.
- Cada servicio del catálogo tiene una franja de su color a la izquierda, y su botón de apertura se pinta con ese color al pasar el mouse o al abrirse.
- **Tipografías:** *Hedvig Letters Serif* Regular (400) para títulos, y *Albert Sans* para el texto: 400 en párrafos, 500 en el menú, 600 en botones y datos destacados. No usar 700.
- **Pie de página:** fondo `--paper`, texto en `--ink`, tres columnas (marca con redes, contacto, dirección) y franja inferior con copyright y la nota ética. No hay columna de horario.
- **Títulos de columna:** con mayúscula inicial, no en mayúsculas. No usar etiquetas en mayúsculas ni flechas «→» en los enlaces.
- **Barra de desplazamiento oculta** (`scrollbar-width: none`); la página sigue siendo desplazable.
- **Botón flotante de WhatsApp:** círculo de 60 px, solo ícono (el texto está oculto).
- **Accesibilidad:** foco visible (`:focus-visible`), respeto a `prefers-reduced-motion`.
- **Breakpoints:** 1080 px, 900 px y 640 px.

### 4.2 Secciones de `index.html` (en orden)

1. `header.nav` — marca con el símbolo `assets/img/logo-simbolo.png` (72 px de alto) y la palabra «Creativa» en Hedvig Letters Serif (2.1 rem), menú (Talleres, Método, Quiénes somos, Contacto; al pasar el mouse se subraya con línea de 2 px) y botón con forma de hoja «Pedir entrevista». La barra mide 88 px.
2. `section.hero#inicio` — título animado «¿Qué color tiene / hoy tu mundo / interior?», canvas de pintura, espiral de siete anillos (`svg.hero__swirl`, a la derecha), selector «Elige tu color de hoy» con siete botones (`.swatch`, uno por pastel, primero seleccionado por defecto: rojo), respuesta «Hoy, {color}. No hay respuesta correcta.» y botones. Al elegir un color, `--hero` del `:root` cambia al color aclarado (42 % color, 58 % blanco), y así cambian la portada y la barra. `initHeroColor()` en `js/main.js` hace esto.
3. `section.who` — «Talleres para niños, adolescentes y adultos.», tres tarjetas y nota para madres, padres y tutores.
4. `section#servicios` — título «Un camino creativo para cada etapa.», bajada de presencial/online, catálogo generado por JS.
5. `section#metodo` — tres movimientos y cinco principios (generados por JS).
6. `section#quienes` — foto de Jeannette con panel de datos, texto, cita de definición y nota de marca.
7. `section#como-empezar` — cuatro pasos (generados por JS).
8. `section#contacto` (fondo oscuro) — datos, nota ética y formulario `#contactForm`.
9. `footer.footer` — pie descrito en 4.1.
10. `a.wa-float` — botón flotante de WhatsApp.

### 4.3 Textos editables desde el panel

Marcados en `index.html` con `data-text="clave"`. Hoy son 11 (sección «Para quién»):
`who_title`, `who_1_title`, `who_1_age`, `who_1_text`, `who_2_title`, `who_2_age`, `who_2_text`, `who_3_title`, `who_3_age`, `who_3_text`, `who_note`.

Reglas: una clave nueva solo se activa si el elemento tiene `data-text` y la clave aparece en la lista `TEXT_FIELDS` del panel. Un campo vacío no reemplaza el texto original del HTML.

---

## 5. Comportamiento de la web (`js/main.js`)

La web es una IIFE sin dependencias. Se ejecuta al cargar el DOM.

### 5.1 Datos

- `CONTACT` — número de WhatsApp y correo.
- `API_BASE` — URL del Worker (sin barra final). Si contiene `TU-SUBDOMINIO`, la web no consulta el Worker y usa solo los datos de este archivo.
- `SERVICES` (`let`) — servicios de respaldo. Se reemplaza por los datos del Worker si responde.
- `METHOD`, `PRINCIPLES`, `JOURNEY` — contenido fijo.

### 5.2 Funciones

| Función | Qué hace |
|---|---|
| `renderServices()` | Pinta el catálogo: fila con nombre, edad y precios; panel desplegable con formato, duración, modalidad, precios y sesiones; botón «Quiero este espacio». |
| `renderMethod()` | Pinta los movimientos del método (con «Fundamento» desplegable) y los principios. |
| `renderJourney()` | Pinta los cuatro pasos de «Cómo empezar». |
| `renderServiceOptions()` | Llena el desplegable «Taller de interés» con los servicios actuales («Nombre (edad)») y la opción «Aún no lo tengo claro · quiero orientación». Conserva la selección si sigue existiendo. |
| `applyTexts(texts)` | Reemplaza el texto de los elementos con `data-text` por los valores guardados. |
| `loadRemoteCatalog()` | Pide `GET {API_BASE}/api/catalog`; aplica textos, reemplaza `SERVICES` y vuelve a pintar. Si falla, queda el respaldo. |
| `initCatalog()` | Abre y cierra servicios (`is-open`, `aria-expanded`, `inert`). El botón «Quiero este espacio» preselecciona el servicio en el formulario. |
| `initNav()` | Menú responsive y estado de la barra de navegación al hacer scroll. |
| `initPaint()` | Canvas de pintura del hero: el cursor deja trazos de color que se desvanecen; respeta reduced motion. |
| `saveLead(lead)` | `POST {API_BASE}/api/leads` con `keepalive`. No bloquea el envío por WhatsApp o correo. |
| `initForm()` | Valida el formulario, arma el mensaje y el enlace de WhatsApp y de correo, guarda la consulta y muestra el resultado. |

### 5.3 Formulario de contacto

- Campos: `fName` (nombre, mínimo 2 letras), `fContact` (correo o teléfono válido), `fWho` (quién solicita), `fService` (taller de interés), `fMsg` (mensaje opcional), `fConsent` (obligatorio).
- Al enviar valida, arma el mensaje y muestra dos botones: WhatsApp (`#sendWa`) y correo (`#sendMail`, asunto «Solicitud de entrevista · Creativa arteterapia»).
- Además envía la consulta al Worker (`saveLead`). El campo oculto `website` debe ir vacío; si se llena, el Worker descarta el registro (trampa para bots).
- Cualquier cambio de campo oculta el resultado.

### 5.4 Reglas de comportamiento

- Siempre mostrar contenido de respaldo primero; el Worker solo reemplaza datos cuando responde correctamente.
- Un error de red nunca debe impedir el envío por WhatsApp o correo.
- No usar `innerHTML` con datos que no pasen por `esc()`.

---

## 6. Backend (`worker/`)

### 6.1 Modelo de datos (D1, binding `DB`, base `arte-terapia-db`, región ENAM)

- **`services`**: `id` (slug, PK), `position`, `name`, `quote`, `age`, `format`, `duration`, `modality`, `priced` (0/1), `price_taller_online`, `price_taller_home`, `price_session_online`, `price_session_home` (texto, por servicio), `sessions` (JSON `[[título, descripción], …]` o NULL).
- **`site_texts`**: `key` (PK), `value`.
- **`leads`**: `id` (autoincremental), `created_at`, `name`, `contact`, `who`, `service`, `message`.

La tabla antigua `prices` (precios compartidos) fue eliminada por la migración `migrate-precios-por-servicio.sql`.

### 6.2 Rutas

| Método y ruta | Acceso | Qué hace |
|---|---|---|
| `GET /` o `/admin` | Público | Sirve el panel (`noindex`). |
| `OPTIONS /api/*` | Público | Preflight CORS. |
| `GET /api/catalog` | Público (cache 60 s) | Devuelve `{ services: [...], texts: {...} }`. |
| `POST /api/leads` | Público | Guarda una consulta. Valida nombre (mín. 2) y contacto (mín. 3). Campo `website` no vacío = descartar. Responde 201. |
| `GET /api/session` | Clave | Verifica la clave. |
| `GET /api/leads` | Clave | Lista las últimas 500 consultas. |
| `PUT /api/services/:id` | Clave | Crea o actualiza un servicio. `id` debe cumplir `^[a-z0-9-]{2,40}$`. Máximo 12 sesiones. |
| `DELETE /api/services/:id` | Clave | Elimina un servicio. |
| `PUT /api/texts` | Clave | Guarda textos. Solo acepta claves `^[a-z0-9_]{3,60}$`; valores de hasta 600 caracteres. |

Cualquier otra ruta responde 404. Cualquier error interno responde 500 con mensaje.

### 6.3 Seguridad

- **Clave de administración:** secreto `ADMIN_TOKEN` en Cloudflare. Se envía como `Authorization: Bearer <clave>`. Se compara en tiempo constante. Si el secreto no existe, todas las rutas protegidas responden 401.
- **CORS:** solo el origen `ALLOWED_ORIGIN` (por defecto `https://creativaarteterapia-png.github.io`). Otros orígenes no reciben `Access-Control-Allow-Origin`.
- **Panel:** `noindex`; la clave se guarda solo en `sessionStorage` del navegador. Al responder 401 vuelve a la pantalla de acceso.
- **Consultas:** contienen datos personales. No exponerlas en rutas públicas.

### 6.4 Variables

- `ALLOWED_ORIGIN` (en `wrangler.toml`).
- `ADMIN_TOKEN` (secreto, no va en el repositorio).
- Para desarrollo local: `worker/.dev.vars` (no se sube).

---

## 7. Panel de administración (`worker/admin/index.html`)

Una sola página, con pantalla de acceso y tres pestañas:

1. **Servicios**
   - Lista de tarjetas: nombre, edad, formato y precios del taller (o «Precio a confirmar»).
   - **Reordenar arrastrando** el ícono ⋮⋮. Al soltar, se guardan las posiciones que cambiaron.
   - **Nuevo servicio:** el `id` se genera del nombre (sin tildes, en minúsculas, guiones). No puede repetirse.
   - **Editar:** nombre, edad, frase, formato, duración, modalidad, casilla «Muestra precios de taller» (si está desactivada, se ocultan los cuatro campos de precio), los cuatro precios y la lista de sesiones (agregar y quitar).
   - **Eliminar:** pide confirmación.
2. **Textos:** los 11 campos de la sección «Para quién». Guardar envía todos.
3. **Consultas:** tabla con fecha (zona horaria de Santiago), nombre, contacto, quién solicita, taller y mensaje. Solo lectura.

Reglas del panel:
- Todo texto que llega del servidor pasa por `esc()` antes de entrar al HTML.
- Un error 401 cierra la sesión.
- Los mensajes de éxito o error se muestran junto al formulario, no con alertas (salvo confirmaciones de borrado y errores de reordenar).

---

## 8. Puesta en marcha y despliegue

### 8.1 Web (GitHub Pages)

- Rama `main` del repositorio `creativaarteterapia-png/Arte-Terapia`. GitHub Pages publica la raíz.
- Antes de publicar, `API_BASE` en `js/main.js` debe apuntar a la URL del Worker publicado.
- Flujo: cambios en una rama de feature → Pull Request → merge a `main`. No hacer push directo a `main` sin pedirlo.

### 8.2 Worker (Cloudflare)

Desde `worker/`:

```bash
npm install
npx wrangler login
npx wrangler d1 create arte-terapia-db          # solo la primera vez; pegar database_id en wrangler.toml
npx wrangler d1 execute arte-terapia-db --remote --file=schema.sql
npx wrangler d1 execute arte-terapia-db --remote --file=seed.sql        # solo la primera vez
npx wrangler d1 execute arte-terapia-db --remote --file=seed-texts.sql  # solo la primera vez
npx wrangler secret put ADMIN_TOKEN
npx wrangler deploy
```

Notas:
- `schema.sql` y `seed-texts.sql` son seguros de repetir (`IF NOT EXISTS` e `INSERT OR IGNORE`). `seed.sql` usa `INSERT OR REPLACE`: repetirlo sobrescribe los servicios editados desde el panel. No volver a ejecutarlo en producción sin confirmación.
- Después de cambiar `schema.sql` en producción, aplicar solo la parte nueva con un archivo de migración, no repetir todo.
- Tras un `deploy`, la respuesta de `/api/catalog` puede tardar hasta 60 s en reflejar cambios por la cache.

### 8.3 Desarrollo local

```bash
printf 'ADMIN_TOKEN=clave-de-prueba\nALLOWED_ORIGIN=http://localhost:8080\n' > .dev.vars
npx wrangler d1 execute arte-terapia-db --local --file=schema.sql
npx wrangler d1 execute arte-terapia-db --local --file=seed.sql
npx wrangler d1 execute arte-terapia-db --local --file=seed-texts.sql
npm run dev
```

Borrar `.dev.vars` y `.wrangler/` al terminar.

### 8.4 Generar los seeds

`node build-seed.mjs` (desde `worker/`) regenera `seed.sql` desde `SERVICES` de `js/main.js`, y `seed-texts.sql` desde los `data-text` de `index.html`. Ejecutar después de cambiar esos datos en el código, antes de sembrar una base nueva.

---

## 9. Pruebas y verificación

Antes de dar un cambio por terminado:

1. `node --check js/main.js` y el script del panel (extraer el bloque `<script>` de `worker/admin/index.html`) deben pasar.
2. El HTML debe estar balanceado (sin etiquetas abiertas ni cerradas de más).
3. Probar la API con `curl`: `401` sin clave, `200` con clave, y que las consultas se guarden y aparezcan en el panel.
4. Revisar la página en el navegador (escritorio y móvil). Cuando no sea posible, decirlo explícitamente.
5. No dar por bueno un cambio visual solo con pruebas de código.

---

## 10. Pendientes y dudas abiertas

- **Horario de atención:** no definido.
- **Precios de «Volver a crear»:** el brief dice individual de 90 min; el precio mostrado es de taller de 6 sesiones. Confirmar.
- **Edad de adolescentes:** 14 a 21 (tabla de servicios) frente a 13 a 17 (sección de públicos del brief). Confirmar.
- **Acompañamiento individual:** sin precio; se muestra «A confirmar».
- **Modalidad por servicio:** confirmar si Semillas, Exploradores y Descubridores se ofrecen también presenciales en Centro Violeta.
- **Foto `fachada.jpg`:** no se usa; se puede borrar.
- **Protección del panel:** solo clave compartida. Considerar Cloudflare Access si se suma más gente.
- **Textos de otras secciones:** hoy solo los de «Para quién» son editables desde el panel.
- **Política de privacidad:** las consultas guardan datos personales. Falta el texto de política y el consentimiento informado, según la ley de datos personales de Chile vigente desde diciembre de 2026.
- **Cambios sin subir:** `js/main.js`, `index.html` y `worker/` (nuevo) no están en GitHub. Ver `git status`.

---

## 11. Cómo mantener esta especificación

- Si un cambio altera una regla de contenido, un servicio, un precio, una ruta de API o un paso de despliegue, actualiza la sección correspondiente en el mismo cambio.
- Lo que no esté confirmado va en la sección 10, no en las reglas.
- Esta especificación describe el estado del proyecto a la fecha de su última edición (29 de diciembre de 2026). Si algo aquí contradice el código, el código manda y esta especificación se corrige.
