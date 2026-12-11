# Tracking

Inventario y convenciones de medición del sitio. Última revisión: 11/12/2026.

## Identificadores

| Plataforma | ID | Dónde |
| --- | --- | --- |
| GA4 | `G-2N5KRY06B3` | Todas las páginas del sitio, incluidas `LANDING-GCD.html` y `LANDING-PACK-STARTER.html` |
| Meta Pixel | `925391107193038` | Init + `PageView` en las páginas con tracking |

El ID `G-T8Y7G3YX50` quedó en desuso. Ya no debe aparecer en ningún HTML de `site/`.

> `G-DIAGNOSTICO` y `G-CALCULADORA` no son IDs: son fragmentos de las URLs `LANDING-DIAGNOSTICO.html` y `LANDING-CALCULADORA.html`.

## Flujo de conversión

```
Anuncio / red / linktree
   │
   ├── Landing con formulario ──► Google Apps Script ──► Sheet + email
   │                                   │
   │                                   └── Meta: Lead · GA4: generate_lead
   │
   └── CTA de compra ──► Whop (checkout externo)
                              │
                              └── redirect a /GRACIAS-*.html ──► Meta: Purchase · GA4: purchase
```

Whop **no** está integrado por API: la conversión se mide en la página de gracias.

## Eventos

| Evento | Plataforma | Cuándo |
| --- | --- | --- |
| `PageView` | Meta | Carga de cada página con pixel |
| `page_view` | GA4 | Automático con `gtag('config', ...)` |
| `Lead` | Meta | Envío del formulario de muestra |
| `generate_lead` | GA4 | Envío del formulario de muestra (`event_category: form`, `event_label: muestra_gratis`) |
| `InitiateCheckout` | Meta | Clic en cualquier CTA de compra |
| `Purchase` | Meta | Carga de una página de gracias |
| `purchase` | GA4 | Carga de una página de gracias |
| `DiagnosticoInteres` | Meta | Interés en el diagnóstico de factor limitante |
| `click_cta` | GA4 | Clics en CTA internos y de servicios |

Hoy **no** hay `begin_checkout` en GA4. Si se agrega, no debe duplicar a `InitiateCheckout` de Meta.

## Páginas de gracias

Las 9 se generan con `npm run thanks` desde `tools/make-thanks.mjs`.

| Producto | Página | Valor |
| --- | --- | ---: |
| Pack Starter | `/GRACIAS-PACK.html` | 4 |
| Diagnosticador | `/GRACIAS-DIAGNOSTICO.html` | 4 |
| Calculadora | `/GRACIAS-CALCULADORA.html` | 4 |
| Plan 15 Min | `/GRACIAS-PLAN15.html` | 4 |
| Las 5 Áreas | `/GRACIAS-5AREAS.html` | 14 |
| Sesión Base | `/GRACIAS-SESION.html` | 24 |
| Programa 2 Sesiones | `/GRACIAS-PROGRAMA.html` | 40 |
| Diagnóstico Factor Limitante | `/GRACIAS-FACTOR.html` | 90 |
| Mentoría 5 Pilares | `/GRACIAS-MENTORIA.html` | 150 |

### Protección contra duplicados

Cada página guarda una clave `gcd-purchase-<producto>` en `sessionStorage` y dispara el evento **una sola vez por sesión**. Un refresh o una segunda visita en la misma pestaña no cuenta otra venta.

Si Whop devuelve un parámetro de orden en el redirect (`oid`, `order_id`, `transaction_id`, `whop_order_id` o `id`), se usa como `transaction_id` y como `eventID` de Meta. Si no, se genera `<producto>-<timestamp>`.

`GRACIAS-COMPRA.html` es la página genérica heredada, no la generan las gracias nuevas. No está en el flujo actual de Whop.

## UTMs y atribución

Usar siempreUTMs estándar en los links de campaña:

```
?utm_source=meta&utm_medium=cpc&utm_campaign=reel-numero&utm_content=creativo-a
```

`LANDING-GCD.html` lee únicamente `campaign`, `adset` y `ad` de la URL y los guarda como `source` en el formulario. Otros parámetros (`utm_*`, `fbclid`, `gclid`) hoy **no** se capturan.

Consecuencia: sin UTMs, GA4 atribuye el tráfico a `direct` o `referral`.

## Limitaciones conocidas

- **Cross-domain:** el checkout ocurre en `whop.com` y el retorno es en `landing-gcd.vercel.app`. No hay `linker` configurado en GA4, así que la sesión se rompe y la conversión puede atribuirse a direct. Tampoco se propagan `fbclid` / `gclid`.
- **Sin Consent Mode v2:** no hay banner ni `gtag('consent', ...)`.
- **Sin CAPI de Meta:** el tracking depende del browser; bloqueadores y iOS reducen la medición.
- **Purchase client-side:** se mide al abrir la página de gracias, no contra la base de Whop.

## Verificación

### GA4

1. **Admin → Informes → Tiempo real**: abrir la landing y recargar. Debe aparecer `page_view` con `/LANDING-GCD.html`.
2. Enviar el formulario: debe aparecer `generate_lead`.
3. Abrir una página de gracias: debe aparecer `purchase`. Recargar: **no** debe aparecer un segundo `purchase`.
4. **DebugView** con la extensión Google Analytics Debugger para ver los parámetros.

### Meta

1. **Events Manager → Test Events** con el browser de pruebas.
2. Confirmar `PageView`, `Lead`, `InitiateCheckout` y `Purchase` con `value`, `currency` y `content_name` correctos.

### Verificación rápida por consola

```js
dataLayer.filter((e) => e[0] === 'event').map((e) => e[1])
```

## Conciliación semanal

Comparar tres fuentes:

1. Ventas reales de Whop.
2. Leads en la Sheet `Leads-CodigoDeFuga`.
3. `purchase` en GA4 y Meta.

Si GA4/Meta marca más ventas que Whop, lo más probable es una página de gracias abierta sin compra (el guard de `sessionStorage` ya evita los refresh, pero no una sesión nueva sin orden). Si marca menos, sospechar de bloqueadores o de la ruptura de sesión con Whop.

## Cómo se regenera

- Páginas de gracias: `npm run thanks` → `site/landings/GRACIAS-*.html`.
- Cualquier cambio en el tracking de gracias debe hacerse en `tools/make-thanks.mjs` y luego regenerar. Editar los HTML directamente se pierde en la próxima generación.
