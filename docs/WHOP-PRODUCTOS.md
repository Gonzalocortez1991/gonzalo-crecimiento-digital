# Catálogo para Whop

Fichas listas para copiar y pegar al crear cada producto en Whop.
Base de URLs: `https://landing-gcd.vercel.app`

Escalera: **gratis → 4 → 14 → 90 → 150**.

| # | Nombre interno | Título | Precio | Redirect post-compra | Imagen | URL pública |
| --- | --- | --- | ---: | --- | --- | --- |
| 1 | `pack-starter` | Código de Fuga — Pack Starter | USD 4 | `/GRACIAS-PACK.html` | `pack-starter.jpg` | `/codigo-de-fuga-pack-starter/` |
| 2 | `herramienta-diagnostico` | Diagnosticador de 5 Áreas | USD 4 | `/GRACIAS-DIAGNOSTICO.html` | `herramienta-diagnostico.jpg` | `/diagnosticador-de-5-areas/` |
| 3 | `herramienta-calculadora` | Calculadora de Pérdida por Desorden | USD 4 | `/GRACIAS-CALCULADORA.html` | `herramienta-calculadora.jpg` | `/calculadora-de-perdida-por-desorden/` |
| 4 | `herramienta-plan15` | Plan 15 Minutos al Día | USD 4 | `/GRACIAS-PLAN15.html` | `herramienta-plan15.jpg` | `/plan-15-minutos-al-dia/` |
| 5 | `las-5-areas` | Las 5 Áreas — Sistema Digital Completo | USD 14 | `/GRACIAS-5AREAS.html` | `las-5-areas.jpg` | `/las-5-areas-sistema-digital-completo/` |
| 6 | `sesion-base` | Sesión Base 1 a 1 (60 min) | USD 24 | `/GRACIAS-SESION.html` | `sesion-base.jpg` | `/sesion-base-1-a-1-60-min/` |
| 7 | `programa-2-sesiones` | Programa 2 Sesiones | USD 40 | `/GRACIAS-PROGRAMA.html` | `programa-2-sesiones.jpg` | `/programa-2-sesiones/` |
| 8 | `diagnostico-factor-limitante` | Diagnóstico de Factor Limitante | USD 90 | `/GRACIAS-FACTOR.html` | `diagnostico-factor-limitante.jpg` | `/diagnostico-de-factor-limitante/` |
| 9 | `mentoria-5-pilares` | Mentoría 5 Pilares | USD 150 (o 2 × 80) | `/GRACIAS-MENTORIA.html` | `mentoria-5-pilares.jpg` | `/mentoria-5-pilares/` |

Las URLs públicas se resuelven contra la base de la tienda: **`https://whop.com/sistema-gcd-digital-growth/`**. Los 5 productos digitales se venden con el checkout propio de Whop.

## Links públicos

Estos son los 9 links de venta. Se usan en el sitio y son los mismos que se comparten en redes y emails:

| Producto | Link |
| --- | --- |
| Pack Starter | https://whop.com/sistema-gcd-digital-growth/codigo-de-fuga-pack-starter/ |
| Diagnosticador de 5 Áreas | https://whop.com/sistema-gcd-digital-growth/diagnosticador-de-5-areas/ |
| Calculadora de Pérdida | https://whop.com/sistema-gcd-digital-growth/calculadora-de-perdida-por-desorden/ |
| Plan 15 Minutos al Día | https://whop.com/sistema-gcd-digital-growth/plan-15-minutos-al-dia/ |
| Las 5 Áreas | https://whop.com/sistema-gcd-digital-growth/las-5-areas-sistema-digital-completo/ |
| Sesión Base 1 a 1 | https://whop.com/sistema-gcd-digital-growth/sesion-base-1-a-1-60-min/ |
| Programa 2 Sesiones | https://whop.com/sistema-gcd-digital-growth/programa-2-sesiones/ |
| Diagnóstico de Factor Limitante | https://whop.com/sistema-gcd-digital-growth/diagnostico-de-factor-limitante/ |
| Mentoría 5 Pilares | https://whop.com/sistema-gcd-digital-growth/mentoria-5-pilares/ |

### Dónde está cada link en el sitio

- **Home** (`site/index.html`): los 4 CTA de servicios y el bloque del Pack Starter.
- **Landing de marca** (`site/LANDING-GCD.html`): sección de productos digitales y sección "Servicios 1 a 1" con los cuatro servicios.
- **Linktree** (`site/INDEX-GCD-LINKS.html`): los 7 productos y servicios.
- **Referidos** (`site/LINKS-REFERIDOS-GCD.html`): los 5 productos digitales, con link visible para copiar.
- **Landings de venta**: cada una compra en su producto (`LANDING-PACK-STARTER`, `LANDING-5-AREAS`, `LANDING-DIAGNOSTICO`, `LANDING-CALCULADORA`, `LANDING-PLAN-15`, `DIAGNOSTICO-FACTOR-LIMITANTE`, `LANDING-SISTEMA-5-PILARES`).
- **Herramientas públicas**: la Calculadora y el Plan 15 cierran con un botón de compra directo a Whop.
- **Webinar 5 Áreas, muestra del ebook y toolkit de prompts**: CTA al producto correspondiente.

## Imágenes de presentación

Se generan con `npm run covers` (`tools/make-covers.mjs`) y quedan en **`_private/activos/covers/`**, en 800 × 800 px JPG (~35–40 KB).

> Uso interno. No se commitean ni se publican: `_private/` está ignorado por git y queda fuera de `site/`, así que no se sube a Vercel. Se suben a mano a Whop.

| Producto | Archivo |
| --- | --- |
| Pack Starter | `pack-starter.jpg` |
| Diagnosticador | `herramienta-diagnostico.jpg` |
| Calculadora | `herramienta-calculadora.jpg` |
| Plan 15 Min | `herramienta-plan15.jpg` |
| Las 5 Áreas | `las-5-areas.jpg` |
| Sesión Base | `sesion-base.jpg` |
| Programa 2 Sesiones | `programa-2-sesiones.jpg` |
| Diagnóstico Factor Limitante | `diagnostico-factor-limitante.jpg` |
| Mentoría 5 Pilares | `mentoria-5-pilares.jpg` |

---

## 1. Código de Fuga — Pack Starter

- **Nombre interno:** `pack-starter`
- **Título:** Código de Fuga — Pack Starter
- **URL Whop:** `https://whop.com/sistema-gcd-digital-growth/codigo-de-fuga-pack-starter/`
- **Precio:** USD 4 · pago único
- **Redirect:** `https://landing-gcd.vercel.app/GRACIAS-PACK.html`
- **Entrega:** `CODIGO-DE-FUGA.zip` — ebook, plan de 30 días, stack de herramientas y plantilla · `GUIA-PACK-STARTER.pdf`
- **Descripción:**

> El ebook completo: 16 capítulos + 3 bonuses. Cómo ordenar marketing, IA, crecimiento, finanzas y cripto desde cero. Incluye plan de 30 días, stack de herramientas y plantilla de estrategia personal. Acceso inmediato y vitalicio.

---

## 2. Diagnosticador de 5 Áreas

- **Nombre interno:** `herramienta-diagnostico`
- **Título:** Diagnosticador de 5 Áreas
- **URL Whop:** `https://whop.com/sistema-gcd-digital-growth/diagnosticador-de-5-areas/`
- **Precio:** USD 4 · pago único
- **Redirect:** `https://landing-gcd.vercel.app/GRACIAS-DIAGNOSTICO.html`
- **Entrega:** `DIAGNOSTICO-5-AREAS.html` — archivo interactivo · `GUIA-DIAGNOSTICO-5-AREAS.pdf`
- **Descripción:**

> 10 preguntas para saber exactamente en qué área estás flojo y por dónde empezar. Resultado al instante, con tus prioridades ordenadas y el primer paso de cada una.

---

## 3. Calculadora de Pérdida por Desorden

- **Nombre interno:** `herramienta-calculadora`
- **Título:** Calculadora de Pérdida por Desorden
- **URL Whop:** `https://whop.com/sistema-gcd-digital-growth/calculadora-de-perdida-por-desorden/`
- **Precio:** USD 4 · pago único
- **Redirect:** `https://landing-gcd.vercel.app/GRACIAS-CALCULADORA.html`
- **Entrega:** `CALCULADORA-PERDIDA-DESORDEN.html` — archivo interactivo · `GUIA-CALCULADORA.pdf`
- **Descripción:**

> En 2 minutos calculás cuánta plata y tiempo perdiste probando cosas sueltas, y ves el orden exacto de las 5 áreas para dejar de perder.

---

## 4. Plan 15 Minutos al Día

- **Nombre interno:** `herramienta-plan15`
- **Título:** Plan 15 Minutos al Día
- **URL Whop:** `https://whop.com/sistema-gcd-digital-growth/plan-15-minutos-al-dia/`
- **Precio:** USD 4 · pago único
- **Redirect:** `https://landing-gcd.vercel.app/GRACIAS-PLAN15.html`
- **Entrega:** `PLAN-15-MIN-DIA.html` — archivo interactivo · `GUIA-PLAN-15.pdf`
- **Descripción:**

> 12 semanas con tareas día por día para construir tu sistema digital con 15 minutos diarios. Incluye guía de herramientas y seguimiento de avance.

---

## 5. Las 5 Áreas — Sistema Digital Completo

- **Nombre interno:** `las-5-areas`
- **Título:** Las 5 Áreas — Sistema Digital Completo
- **URL Whop:** `https://whop.com/sistema-gcd-digital-growth/las-5-areas-sistema-digital-completo/`
- **Precio:** USD 14 · pago único
- **Redirect:** `https://landing-gcd.vercel.app/GRACIAS-5AREAS.html`
- **Entrega:** `LAS-5-AREAS.zip` — guía interactiva, PDF y 3 bonuses · `GUIA-LAS-5-AREAS.pdf`
- **Descripción:**

> Los 5 módulos interactivos con checklists, herramientas y prompts de IA: Marketing, IA, Crecimiento, Finanzas y Cripto, en orden. Incluye reto guiado de 30 días.

---

## 6. Sesión Base 1 a 1 (60 min)

- **Nombre interno:** `sesion-base`
- **Título:** Sesión Base 1 a 1 (60 min)
- **URL Whop:** `https://whop.com/sistema-gcd-digital-growth/sesion-base-1-a-1-60-min/`
- **Precio:** USD 24 · pago único
- **Redirect:** `https://landing-gcd.vercel.app/GRACIAS-SESION.html`
- **Entrega:** `SESION-BASE.pdf`
- **Descripción:**

> Una hora con Gonzalo para ordenar tus 5 áreas y salir con un plan concreto. Incluye grabación de la sesión, PDF resumen y audio de 35 minutos.

---

## 7. Programa 2 Sesiones

- **Nombre interno:** `programa-2-sesiones`
- **Título:** Programa 2 Sesiones
- **URL Whop:** `https://whop.com/sistema-gcd-digital-growth/programa-2-sesiones/`
- **Precio:** USD 40 · pago único
- **Redirect:** `https://landing-gcd.vercel.app/GRACIAS-PROGRAMA.html`
- **Entrega:** `PROGRAMA-2-SESIONES.pdf`
- **Descripción:**

> Dos sesiones de 60 minutos para profundizar en el área que más te traba, con tareas y plan entre una sesión y la otra. Incluye grabaciones y resumen escrito.

---

## 8. Diagnóstico de Factor Limitante

- **Nombre interno:** `diagnostico-factor-limitante`
- **Título:** Diagnóstico de Factor Limitante
- **URL Whop:** `https://whop.com/sistema-gcd-digital-growth/diagnostico-de-factor-limitante/`
- **Precio:** USD 90 · pago único
- **Redirect:** `https://landing-gcd.vercel.app/GRACIAS-FACTOR.html`
- **Entrega:** `DIAGNOSTICO-FACTOR-LIMITANTE.pdf`
- **Descripción:**

> Formulario previo + sesión de 60–90 min. Detectamos el único cuello de botella que frena tu crecimiento y salís con un plan de 30 días por escrito, más la grabación. Cupos limitados: 4 por semana. Si no encontrás tu factor limitante, te devuelvo el 100%.

---

## 9. Mentoría 5 Pilares

- **Nombre interno:** `mentoria-5-pilares`
- **Título:** Mentoría 5 Pilares
- **URL Whop:** `https://whop.com/sistema-gcd-digital-growth/mentoria-5-pilares/`
- **Precio:** USD 150 pago único · o plan de 2 × USD 80
- **Redirect:** `https://landing-gcd.vercel.app/GRACIAS-MENTORIA.html`
- **Entrega:** `MENTORIA-5-PILARES.pdf`
- **Descripción:**

> Mentoría 1 a 1 para profesionales independientes que ya facturan pero dependen de sus horas. 7 sesiones (13 horas): 1 de diagnóstico con el Diagnosticador de 5 Áreas y 6 de 2 horas para ordenar marketing, IA, crecimiento, finanzas y capital. Soporte WhatsApp 30 días, grabaciones y roadmap de 90 días.

---

## Archivos de entrega

Todos se suben **como archivo** dentro de Whop, no como enlace. Están en `_private/whop-upload/<nn-producto>/entrega/`.

| # | Producto | Archivos de entrega | Peso |
| --- | --- | --- | ---: |
| 1 | Pack Starter | `CODIGO-DE-FUGA.zip` + `GUIA-PACK-STARTER.pdf` | 231 KB |
| 2 | Diagnosticador | `DIAGNOSTICO-5-AREAS.html` + `GUIA-DIAGNOSTICO-5-AREAS.pdf` | 205 KB |
| 3 | Calculadora | `CALCULADORA-PERDIDA-DESORDEN.html` + `GUIA-CALCULADORA.pdf` | 189 KB |
| 4 | Plan 15 Min | `PLAN-15-MIN-DIA.html` + `GUIA-PLAN-15.pdf` | 191 KB |
| 5 | Las 5 Áreas | `LAS-5-AREAS.zip` + `GUIA-LAS-5-AREAS.pdf` | 786 KB |
| 6 | Sesión Base | `SESION-BASE.pdf` | 176 KB |
| 7 | Programa 2 Sesiones | `PROGRAMA-2-SESIONES.pdf` | 176 KB |
| 8 | Diagnóstico Factor Limitante | `DIAGNOSTICO-FACTOR-LIMITANTE.pdf` | 193 KB |
| 9 | Mentoría 5 Pilares | `MENTORIA-5-PILARES.pdf` | 187 KB |

Las herramientas y Las 5 Áreas incluyen un `LEEME.txt` que explica cómo abrirlas. Las versiones que se entregan ya no tienen el botón de compra ni el formulario de captación: el comprador ve la herramienta completa y un bloque de "producto adquirido".

## Guías de inicio (PDF)

Cada producto digital incluye un PDF de una página con instrucciones. Se generan con `npm run pdf` y quedan en `_private/activos/guias/`:

| Producto | PDF |
| --- | --- |
| Pack Starter | `GUIA-PACK-STARTER.pdf` |
| Diagnosticador | `GUIA-DIAGNOSTICO-5-AREAS.pdf` |
| Calculadora | `GUIA-CALCULADORA.pdf` |
| Plan 15 Min | `GUIA-PLAN-15.pdf` |
| Las 5 Áreas | `GUIA-LAS-5-AREAS.pdf` |

Cada una trae: qué compró el cliente, los 3 pasos para abrirlo, qué incluye, cómo aprovecharlo y el link de WhatsApp. Las de servicios (06–09) son los PDFs de la sección anterior: ya cumplen esa función.

## Páginas de gracias

Se generan con `npm run thanks` (`tools/make-thanks.mjs`) y viven en `site/landings/`. Las 9 tienen la misma estructura: qué recibís, 3 próximos pasos, un aviso y soporte por WhatsApp. No mencionan ninguna plataforma de pago y llevan `noindex`.

| # | Producto | URL |
| --- | --- | --- |
| 1 | Pack Starter | `/GRACIAS-PACK.html` |
| 2 | Diagnosticador | `/GRACIAS-DIAGNOSTICO.html` |
| 3 | Calculadora | `/GRACIAS-CALCULADORA.html` |
| 4 | Plan 15 Min | `/GRACIAS-PLAN15.html` |
| 5 | Las 5 Áreas | `/GRACIAS-5AREAS.html` |
| 6 | Sesión Base | `/GRACIAS-SESION.html` |
| 7 | Programa 2 Sesiones | `/GRACIAS-PROGRAMA.html` |
| 8 | Diagnóstico Factor Limitante | `/GRACIAS-FACTOR.html` |
| 9 | Mentoría 5 Pilares | `/GRACIAS-MENTORIA.html` |

## Notas de carga en Whop

- **Todo se entrega como archivo.** Los 9 productos tienen su archivo en `entrega/`; la página de gracias solo informa el envío.
- **Guías de inicio:** los 5 productos digitales suman un PDF de una página con los pasos para abrir el archivo. Se suben al producto junto con el ZIP/HTML.
- **Herramientas y Las 5 Áreas:** son HTML autocontenidos. Se abren con doble clic en Chrome, Edge o Firefox; el progreso se guarda en `localStorage` del navegador, sin servidor.
- **Servicios 1 a 1:** se envía **solo un PDF** con los próximos pasos y el link de WhatsApp para agendar. No hay que entregar archivos extra ni accesos.
- **Páginas de gracias:** no mencionan ninguna plataforma de pago, solo el envío del producto.
- **Mentoría:** crear dos planes dentro del mismo producto (pago único USD 150 y plan 2 × USD 80).
- **Tracking:** cada página de gracias ya dispara `Purchase` de Meta y `purchase` de GA4 con el valor correcto; el checkout no necesita parámetros extra.
- **Pendiente de producto:** las herramientas y Las 5 Áreas siguen públicas en el sitio, así que se pueden abrir sin pagar. Empaquetarlas cierra la entrega, pero para cerrar el acceso hay que sacarlas del sitio o protegerlas.

## PDFs de servicios

Se generan con `npm run pdf` y quedan en `site/assets/`:

| Servicio | PDF | Página de gracias |
| --- | --- | --- |
| Sesión Base 1 a 1 | `SESION-BASE.pdf` | `/GRACIAS-SESION.html` |
| Programa 2 Sesiones | `PROGRAMA-2-SESIONES.pdf` | `/GRACIAS-PROGRAMA.html` |
| Diagnóstico de Factor Limitante | `DIAGNOSTICO-FACTOR-LIMITANTE.pdf` | `/GRACIAS-FACTOR.html` |
| Mentoría 5 Pilares | `MENTORIA-5-PILARES.pdf` | `/GRACIAS-MENTORIA.html` |

Cada PDF incluye: la foto de perfil de Gonzalo como marca en el encabezado, qué compró el cliente, los 3 pasos siguientes, el link de WhatsApp para agendar, qué incluye el servicio y las reglas (reprogramación 24 h, cupos, garantía).
