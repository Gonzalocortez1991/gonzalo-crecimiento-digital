# Contexto técnico — Gonzalo Crecimiento Digital

Sitio estático de landings, herramientas interactivas y embudo de captación para infoproductos.
Contexto de negocio, estrategia, clientes y credenciales: **fuera de este repo** (`_private/`, ignorado).

## Stack

| Capa | Tecnología |
| --- | --- |
| Sitio | HTML, CSS y JavaScript inline, sin framework ni build |
| Hosting | Vercel, output `site/` |
| Pagos | Whop (links externos) |
| Captación | Google Apps Script → Google Sheets + emails |
| Tracking | Meta Pixel + Google Analytics 4 |
| Tooling | Node 20+, Playwright solo para capturas |

No hay `public/` ni copias en la raíz. **`site/` es la única fuente de verdad.**

## Estructura

```text
site/
├── index.html                     # Home
├── LANDING-GCD.html               # Landing de marca
├── SISTEMA-ESCALAMIENTO.html
├── INDEX-GCD-LINKS.html           # Linktree (/links)
├── LINKS-REFERIDOS-GCD.html       # (/referidos)
├── BANCO-HOOKS.html               # (/hooks)
├── toolkit-prompts-gcd.html       # (/toolkit)
├── sample-codigo-de-fuga.html     # (/muestra)
├── privacidad.html                # (/privacidad)
├── 404.html
├── landings/                      # Oferta, herramientas, formularios y gracias
├── alaya/                         # Programa Escalamiento Consciente
├── assets/                        # PDFs y páginas HTML descargables
└── activos/                       # Imágenes públicas
tools/                             # dev-server, check-links, screenshots
docs/                              # ARCHITECTURE.md, DEPLOY.md, screenshots
vercel.json                        # Rewrites, headers y CSP
```

## Comandos

```bash
npm install
npm run dev           # http://127.0.0.1:3000, respeta rewrites de vercel.json
npm run check:links   # valida enlaces locales en site/
npm run screenshots   # regenera docs/screenshots con Playwright
```

CI: `.github/workflows/validate.yml` ejecuta `npm ci --ignore-scripts` + `check:links` en push/PR a `main`.

## Convenciones

- **Sin build.** Vercel publica `site/` tal cual. No agregar bundlers ni frameworks sin decisión explícita.
- **Página autocontenida.** Cada HTML lleva su CSS y JS embebidos; no hay hoja de estilos ni script compartido.
- **Encoding:** UTF-8 sin BOM, con acentos y símbolos reales (`á`, `—`, `·`). No introducir escapes HTML innecesarios.
- **Line endings:** LF (`* text=auto eol=lf` en `.gitattributes`). Binarios ya marcados.
- **URLs públicas vía rewrites.** Los archivos viven en subdirectorios, pero las URLs de campaña (`/pack-starter`, `/5-areas`, `/alaya`, `/diagnostico`) se mantienen en `vercel.json`. Al crear una landing nueva, agregar el rewrite correspondiente.
- **Idioma:** español rioplatense (voseo) en todo el copy.
- **Imágenes:** servirse desde `site/activos/` o `site/alaya/`, nunca desde rutas externas no permitidas por la CSP.

## Integraciones e identificadores

- **Google Apps Script (leads):** endpoint `/exec` de Apps Script declarado como `GAS_URL` dentro de `site/landings/FORMULARIO-DIAGNOSTICO-GCD.html`. Envío `POST` con `no-cors`; no hay backend propio.
- **Meta Pixel:** `925391107193038` (init + PageView + `Lead`, `InitiateCheckout`, `purchase`).
- **GA4:** `G-2N5KRY06B3` (`gtag`), eventos `purchase` y personalizados.
- **Whop:** checkout externo `whop.com/sistema-gcd-digital-growth/...`; cada producto retorna a su `site/landings/GRACIAS-*.html`.
- **WhatsApp:** enlaces `wa.me` para soporte y reembolsos.

## Seguridad

- `vercel.json` aplica `nosniff`, `DENY` en frames, `Referrer-Policy`, `Permissions-Policy` y una CSP por allowlist.
- Orígenes permitidos por la CSP: Google Fonts, Calendly, Meta Pixel, GA4, YouTube/Vimeo y Apps Script. **Cualquier integración nueva requiere actualizar la CSP o se bloqueará en producción.**
- No versionar `.env`, `_private/`, tokens ni datos de leads.
- El endpoint de Apps Script es público por diseño: la validación y el antispam viven del lado del script/Sheet.

## Deuda técnica conocida

- **Tipografías inconsistentes.** Conviven tres sistemas:
  - `Space Grotesk` + `Syne Mono` (home, mayoría de landings y gracias)
  - `Syne` + `Inter` + `DM Mono` (`LANDING-PACK-STARTER`, `INDEX-GCD-LINKS`, `LANDING-GCD`, `LANDING-SISTEMA-5-PILARES`)
  - `Fraunces` + `Sora` + `Space Mono` (todo `site/alaya/`)
  El README documenta "Inter + DM Mono", que no refleja la mayoría del sitio.
- **CSS duplicado** en cada página: cambios transversales exigen editar 30+ archivos.
- **Peso de assets:** `site/activos/Foto Perfil Circulo.png` ~2 MB; `hero-alaya-gcd.jpg` y `.png` son el mismo archivo duplicado (~689 KB cada uno).
- **`check:links` solo valida enlaces en HTML**, no que cada rewrite de `vercel.json` apunte a un archivo existente.
- `index.html` concentra ~77 KB de HTML/CSS/JS inline.
- `agent.py` en la raíz es una herramienta local con Ollama, ajena al sitio; no se publica.

## Fuera de alcance

- `_private/`: operación del negocio (estrategia, dashboards, Hotmart, media, entregables). No leer ni modificar salvo pedido explícito.
- `node_modules/`, `.vercel/`, `docs/screenshots/`: artefactos, no fuente.
