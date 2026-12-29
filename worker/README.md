# Panel de administración · Creativa arteterapia

Un Worker de Cloudflare con una base D1 (SQLite). La web sigue en GitHub Pages y consulta este Worker para:

- **Servicios y precios:** el panel los edita, y la web los muestra. Si el Worker no responde, la web usa los datos de respaldo de `js/main.js`.
- **Consultas:** cada envío del formulario de contacto se guarda aquí, además de abrir WhatsApp o el correo.

El panel está en la raíz del Worker (`https://arte-terapia-admin.TU-SUBDOMINIO.workers.dev/`) y pide una clave.

## Puesta en marcha (una sola vez)

Desde esta carpeta (`worker/`):

```bash
npm install
npx wrangler login
npx wrangler d1 create arte-terapia-db
```

Copia el `database_id` que muestra el comando anterior y pégalo en `wrangler.toml`, en `database_id`. Luego:

```bash
npm run db:schema      # crea las tablas
npm run db:seed        # carga los servicios y precios actuales
npx wrangler secret put ADMIN_TOKEN   # escribe aquí la clave del panel
npm run deploy         # publica el Worker y muestra su URL
```

Con la URL que muestra `deploy`, reemplaza `TU-SUBDOMINIO` en `API_BASE`, en `js/main.js` (raíz del proyecto). Después haz commit y push a `main`; GitHub Pages publica el cambio.

## Desarrollo local

```bash
printf 'ADMIN_TOKEN=clave-de-prueba\nALLOWED_ORIGIN=http://localhost:8080\n' > .dev.vars
npx wrangler d1 execute arte-terapia-db --local --file=schema.sql
npx wrangler d1 execute arte-terapia-db --local --file=seed.sql
npm run dev
```

`.dev.vars` no se sube al repositorio.

## Notas

- `seed.sql` se genera desde los datos de `js/main.js` con `node build-seed.mjs`. Solo sirve para cargar la base por primera vez; después se edita desde el panel.
- La clave del panel es la única protección. Para cambiarla, ejecuta `npx wrangler secret put ADMIN_TOKEN` de nuevo.
- Las consultas contienen datos personales (nombre, contacto y, en menores, datos de la persona que solicita). Revisa el texto de consentimiento del formulario y la política de privacidad.

# Enlace en local
https://arte-terapia-admin.arte-terapia-admin.workers.dev/