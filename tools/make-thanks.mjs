import { writeFile, mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const OUT = join(ROOT, 'site', 'landings');

const WA = '5491161677122';
const WA_LINK = (texto) => `https://wa.me/${WA}?text=${encodeURIComponent(texto)}`;
const EMAIL = 'gonzalocortez1991@gmail.com';

const CSS = `
  :root {
    --neon: #A6FF00; --dark: #0a0a0a; --dark2: #111; --text: #e0e0e0;
    --dim: #888; --muted: #555;
    --font-body: 'Space Grotesk', Arial, sans-serif; --font-mono: 'Syne Mono', monospace;
  }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: var(--font-body); background: var(--dark); color: var(--text);
    line-height: 1.7; font-weight: 300; font-size: 15px; min-height: 100vh;
    display: flex; align-items: center; justify-content: center; padding: 40px 0;
  }
  .container { max-width: 560px; width: 100%; padding: 0 24px; }
  .badge {
    display: inline-block; border: 1px solid var(--neon); color: var(--neon);
    font-family: var(--font-mono); font-size: 10px; letter-spacing: .2em;
    padding: 6px 14px; margin-bottom: 22px; text-transform: uppercase;
  }
  h1 { font-size: 30px; font-weight: 600; line-height: 1.2; margin-bottom: 10px; letter-spacing: -.02em; }
  h1 span { color: var(--neon); }
  .sub { color: var(--dim); font-size: 14px; margin-bottom: 30px; }
  .card { background: var(--dark2); border: 1px solid #1f1f1f; padding: 24px; margin-bottom: 16px; }
  .label {
    font-family: var(--font-mono); font-size: 10px; letter-spacing: .18em; text-transform: uppercase;
    color: var(--neon); margin-bottom: 14px;
  }
  .card ul { list-style: none; }
  .card li { font-size: 13.5px; color: var(--dim); padding-left: 16px; position: relative; margin-bottom: 6px; }
  .card li:last-child { margin-bottom: 0; }
  .card li::before { content: '›'; color: var(--neon); position: absolute; left: 0; }
  .card li strong { color: var(--text); font-weight: 500; }
  .steps { display: grid; gap: 12px; }
  .step { display: flex; gap: 12px; align-items: flex-start; }
  .num {
    font-family: var(--font-mono); font-size: 12px; color: var(--neon);
    border: 1px solid rgba(166,255,0,.35); width: 24px; height: 24px; flex: 0 0 auto;
    display: flex; align-items: center; justify-content: center; margin-top: 1px;
  }
  .step strong { display: block; font-size: 14px; color: var(--text); font-weight: 500; }
  .step span { font-size: 13px; color: var(--dim); }
  .note {
    border-left: 2px solid var(--neon); background: rgba(166,255,0,.04);
    padding: 12px 16px; font-size: 13px; color: #a9a9a9; margin-bottom: 16px;
  }
  .note strong { color: var(--text); font-weight: 500; }
  .support { border: 1px solid #222; padding: 20px 24px; margin-bottom: 16px; }
  .support p { font-size: 13px; color: var(--dim); margin-bottom: 12px; }
  .btn {
    display: inline-block; padding: 12px 26px; background: var(--neon); color: var(--dark);
    font-family: var(--font-mono); font-size: 11px; font-weight: 700; letter-spacing: .14em;
    text-transform: uppercase; text-decoration: none;
  }
  .btn:hover { background: #b8ff2a; }
  .footer-note {
    margin-top: 32px; padding-top: 16px; border-top: 1px solid #1a1a1a;
    display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px;
    font-size: 10.5px; color: var(--muted); font-family: var(--font-mono); letter-spacing: .04em;
  }
  .footer-note a { color: var(--muted); text-decoration: none; }
  .footer-note a:hover { color: var(--dim); }
  @media (max-width: 480px) {
    h1 { font-size: 25px; }
    .card, .support { padding: 20px; }
  }
`;

function page({ title, sub, file, nombre, items, steps, nota, wa, valor, ids }) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>¡Compra exitosa! — ${title} | GCD</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600&family=Syne+Mono&display=swap" rel="stylesheet">
<!-- Meta Pixel -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '925391107193038');
fbq('track', 'PageView');
</script>
<!-- Google tag -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-2N5KRY06B3"></script>
<script>
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());gtag('config','G-2N5KRY06B3');
</script>
<style>${CSS}</style>
</head>
<body>
<div class="container">
  <div class="badge">// Pago confirmado</div>
  <h1>¡Compra <span>exitosa</span>!</h1>
  <p class="sub">${sub}</p>

  <div class="card">
    <div class="label">// Qué recibís</div>
    <ul>
      ${items.map((i) => `<li>${i}</li>`).join('\n      ')}
    </ul>
  </div>

  <div class="card">
    <div class="label">// Próximos pasos</div>
    <div class="steps">
      ${steps.map(([t, d], i) => `<div class="step"><div class="num">${String(i + 1).padStart(2, '0')}</div><div><strong>${t}</strong><span>${d}</span></div></div>`).join('\n      ')}
    </div>
  </div>

  ${nota ? `<div class="note">${nota}</div>` : ''}

  <div class="support">
    <p>Si algo no llega o tenés una duda para arrancar, escribime.</p>
    <a class="btn" href="${WA_LINK(wa)}">Escribir por WhatsApp →</a>
  </div>

  <div class="footer-note">
    <span>Gonzalo Crecimiento Digital</span>
    <a href="mailto:${EMAIL}">${EMAIL}</a>
  </div>
</div>
<script>
(function () {
  // Evita contar dos veces si la página se recarga o se vuelve a abrir en la misma sesión.
  var key = 'gcd-purchase-${ids[0]}';
  var fired;
  try { fired = sessionStorage.getItem(key); } catch (e) {}
  if (fired) return;
  try { sessionStorage.setItem(key, '1'); } catch (e) {}

  // Si Whop devuelve un número de orden en el redirect, lo usamos como ID de transacción.
  var params = new URLSearchParams(window.location.search);
  var order = params.get('oid') || params.get('order_id') || params.get('transaction_id') || params.get('whop_order_id') || params.get('id') || '';
  var tx = order || '${ids[0]}-' + Date.now();

  fbq('track', 'Purchase', {value:${valor}, currency:'USD', content_name:'${nombre}', content_category:'${ids[1]}', content_ids:['${ids[0]}'], content_type:'product'}, {eventID:tx});
  gtag('event', 'purchase', {transaction_id:tx, value:${valor}, currency:'USD', items:[{id:'${ids[0]}', name:'${nombre}', price:${valor}, quantity:1}]});
})();
</script>
</body>
</html>
`;
}

const paginas = [
  {
    file: 'GRACIAS-PACK.html',
    title: 'Pack Starter — Código de Fuga',
    nombre: 'Pack Starter — Código de Fuga',
    valor: 4,
    ids: ['pack-starter', 'infoproducto'],
    sub: 'Tu compra se acreditó. Te enviamos el ZIP con el ebook y los tres bonuses. Si no lo ves en unos minutos, revisá spam o promociones.',
    items: [
      '<strong>Ebook de 16 capítulos</strong> — Código de Fuga completo',
      '<strong>Plan de Acción 30 Días</strong> — qué hacer cada día del primer mes',
      '<strong>Stack de 12 herramientas</strong> — con costo y para qué sirve cada una',
      '<strong>Plantilla de estrategia</strong> — oferta, avatar y precio en una hoja',
      '<strong>Guía de inicio en PDF</strong> — con el orden de lectura',
    ],
    steps: [
      ['Descargá el ZIP', 'Está en el email de la compra. Guardalo en tu compu antes de abrirlo.'],
      ['Descomprimilo', 'No abras los archivos desde adentro del ZIP: los enlaces internos se rompen.'],
      ['Abrí index.html', 'Doble clic y llegás al ebook y a los tres bonuses.'],
    ],
    nota: '<strong>Empezá por el ebook.</strong> Los bonuses se leen después, cuando ya tenés el mapa completo.',
    wa: 'Hola Gonzalo, compré el Pack Starter y quiero confirmar que lo recibí bien.',
  },
  {
    file: 'GRACIAS-DIAGNOSTICO.html',
    title: 'Diagnosticador de 5 Áreas',
    nombre: 'Diagnosticador de 5 Áreas',
    valor: 4,
    ids: ['diagnostico-5-areas', 'tool'],
    sub: 'Tu compra se acreditó. Te enviamos el archivo del diagnosticador y su guía de uso. Si no lo ves en unos minutos, revisá spam o promociones.',
    items: [
      '<strong>10 preguntas guiadas</strong> — una por cada punto clave',
      '<strong>Resultado al instante</strong> — con puntaje por área',
      '<strong>Prioridades ordenadas</strong> — una sola área para arrancar',
      '<strong>Primer paso de cada área</strong> — qué hacer esta semana',
      '<strong>Guía de inicio en PDF</strong>',
    ],
    steps: [
      ['Descargá el archivo', 'Es un HTML. Está en el email de la compra.'],
      ['Abrilo con doble clic', 'Se abre en el navegador, sin instalar nada ni crear cuentas.'],
      ['Respondé y leé tu resultado', 'El avance queda guardado en tu navegador para la próxima.'],
    ],
    nota: '<strong>Se puede rehacer.</strong> Repetilo cada 30 días: el resultado cambia a medida que ejecutás.',
    wa: 'Hola Gonzalo, compré el Diagnosticador de 5 Áreas y quiero confirmar que lo recibí bien.',
  },
  {
    file: 'GRACIAS-CALCULADORA.html',
    title: 'Calculadora de Pérdida por Desorden',
    nombre: 'Calculadora de Pérdida por Desorden',
    valor: 4,
    ids: ['calculadora-perdida', 'tool'],
    sub: 'Tu compra se acreditó. Te enviamos el archivo de la calculadora y su guía de uso. Si no lo ves en unos minutos, revisá spam o promociones.',
    items: [
      '<strong>Cálculo de plata y tiempo</strong> — perdido por probar sin orden',
      '<strong>Comparación por área</strong> — dónde se fue la inversión',
      '<strong>El orden correcto</strong> — qué área va primero',
      '<strong>Plan para arrancar</strong> — el primer movimiento, sin gastar',
      '<strong>Guía de inicio en PDF</strong>',
    ],
    steps: [
      ['Descargá el archivo', 'Es un HTML. Está en el email de la compra.'],
      ['Abrilo con doble clic', 'Se abre en el navegador, sin instalar nada.'],
      ['Cargá tus números reales', 'Herramientas, cursos y pauta. Después mirá la comparación.'],
    ],
    nota: '<strong>Usala antes de comprar otra herramienta.</strong> Es la forma más rápida de frenar la fuga.',
    wa: 'Hola Gonzalo, compré la Calculadora de Pérdida y quiero confirmar que la recibí bien.',
  },
  {
    file: 'GRACIAS-PLAN15.html',
    title: 'Plan 15 Minutos al Día',
    nombre: 'Plan 15 Minutos al Día',
    valor: 4,
    ids: ['plan-15-min', 'tool'],
    sub: 'Tu compra se acreditó. Te enviamos el plan completo y su guía de uso. Si no lo ves en unos minutos, revisá spam o promociones.',
    items: [
      '<strong>12 semanas de tareas</strong> — día por día',
      '<strong>15 minutos por día</strong> — sin jornadas maratónicas',
      '<strong>Guía de herramientas</strong> — qué usar en cada etapa',
      '<strong>Seguimiento de avance</strong> — guardado en tu navegador',
      '<strong>Guía de inicio en PDF</strong>',
    ],
    steps: [
      ['Descargá el archivo', 'Es un HTML. Está en el email de la compra.'],
      ['Abrilo con doble clic', 'Se abre en el navegador, sin instalar nada.'],
      ['Empezá por la semana 1', 'Marcá la tarea del día y volvé mañana donde quedaste.'],
    ],
    nota: '<strong>Si te salteás un día, retomá al siguiente.</strong> No reinicies: el plan está pensado para gente con vida.',
    wa: 'Hola Gonzalo, compré el Plan de 15 Minutos y quiero confirmar que lo recibí bien.',
  },
  {
    file: 'GRACIAS-5AREAS.html',
    title: 'Las 5 Áreas — Sistema Digital Completo',
    nombre: 'Las 5 Áreas — Sistema Digital Completo',
    valor: 14,
    ids: ['las-5-areas', 'infoproducto'],
    sub: 'Tu compra se acreditó. Te enviamos el ZIP con la guía interactiva, el PDF y los tres bonuses. Si no lo ves en unos minutos, revisá spam o promociones.',
    items: [
      '<strong>5 módulos interactivos</strong> — Marketing, IA, Crecimiento, Finanzas y Cripto',
      '<strong>Checklists por área</strong> — con progreso guardado',
      '<strong>Pack de 10 prompts de IA</strong> — dos por área, con botón de copiado',
      '<strong>Plan 21 días</strong> — reto guiado, ~30 min por día',
      '<strong>Plantilla de finanzas</strong> — P&amp;L con utilidad y margen',
      '<strong>Guía completa en PDF</strong> — y una guía de inicio',
    ],
    steps: [
      ['Descargá el ZIP', 'Está en el email de la compra. Guardalo en tu compu antes de abrirlo.'],
      ['Descomprimilo', 'No abras los archivos desde adentro del ZIP: los enlaces internos se rompen.'],
      ['Abrí index.html', 'Es el menú: desde ahí llegás a la guía, al PDF y a los tres bonuses.'],
    ],
    nota: '<strong>El orden importa.</strong> Marketing → IA → Crecimiento → Finanzas → Cripto. Cada módulo apoya al siguiente.',
    wa: 'Hola Gonzalo, compré Las 5 Áreas y quiero confirmar que las recibí bien.',
  },
  {
    file: 'GRACIAS-SESION.html',
    title: 'Sesión Base 1 a 1',
    nombre: 'Sesión Base 1 a 1 (60 min)',
    valor: 24,
    ids: ['sesion-base', 'servicio'],
    sub: 'Tu compra se acreditó. Te enviamos un PDF con los próximos pasos y el link para coordinar día y hora.',
    items: [
      '<strong>Sesión de 60 minutos</strong> — videollamada 1 a 1',
      '<strong>Grabación</strong> — para revisarla cuando quieras',
      '<strong>PDF resumen</strong> — el plan concreto por escrito',
      '<strong>Audio de 35 minutos</strong> — el resumen para escuchar',
    ],
    steps: [
      ['Descargá el PDF', 'Está en el email de la compra y tiene el link de WhatsApp.'],
      ['Escribime por WhatsApp', 'Coordinamos día y hora. Respondo en menos de 24 horas hábiles.'],
      ['Prepará la sesión', 'Tené a mano pauta, ventas del último mes y las herramientas que usás.'],
    ],
    nota: '<strong>Reprogramación:</strong> avisando con 24 horas de anticipación. Si llegás tarde, el tiempo corre igual.',
    wa: 'Hola Gonzalo, compré la Sesión Base 1 a 1. Quiero coordinar día y hora.',
  },
  {
    file: 'GRACIAS-PROGRAMA.html',
    title: 'Programa 2 Sesiones',
    nombre: 'Programa 2 Sesiones',
    valor: 40,
    ids: ['programa-2-sesiones', 'servicio'],
    sub: 'Tu compra se acreditó. Te enviamos un PDF con los próximos pasos y el link para coordinar la primera sesión.',
    items: [
      '<strong>2 sesiones de 60 minutos</strong> — diagnóstico y ajuste',
      '<strong>Plan de tareas</strong> — qué hacer entre una y otra',
      '<strong>Grabaciones</strong> — las dos sesiones',
      '<strong>Resumen escrito</strong> — próximos pasos al cierre',
    ],
    steps: [
      ['Descargá el PDF', 'Está en el email de la compra y tiene el link de WhatsApp.'],
      ['Coordiná la primera', 'Escribime y definimos día y hora. Respondo en menos de 24 horas hábiles.'],
      ['Elegí el área a profundizar', 'De las 5 áreas, la que más te traba. La segunda sesión se arma sobre eso.'],
    ],
    nota: '<strong>La segunda sesión</strong> se agenda al terminar la primera, dentro de los 30 días.',
    wa: 'Hola Gonzalo, compré el Programa de 2 Sesiones. Quiero coordinar la primera.',
  },
  {
    file: 'GRACIAS-FACTOR.html',
    title: 'Diagnóstico de Factor Limitante',
    nombre: 'Diagnóstico de Factor Limitante',
    valor: 90,
    ids: ['diagnostico-factor-limitante', 'servicio'],
    sub: 'Tu compra se acreditó. Te enviamos un PDF con el formulario previo y el link para coordinar la sesión.',
    items: [
      '<strong>Formulario previo</strong> — 10 minutos, para llegar con el diagnóstico armado',
      '<strong>Sesión de 60 a 90 minutos</strong> — videollamada 1 a 1',
      '<strong>Mapa de prioridades</strong> — de las 5 áreas',
      '<strong>Plan de 30 días</strong> — por escrito, semana por semana',
      '<strong>Grabación</strong> — de la sesión completa',
    ],
    steps: [
      ['Descargá el PDF', 'Está en el email de la compra.'],
      ['Completá el formulario previo', 'Son 10 minutos y me permiten preparar tu caso.'],
      ['Agendá la sesión', 'Desde el link de WhatsApp del PDF coordinamos día y hora.'],
    ],
    nota: '<strong>Garantía:</strong> si al terminar la sesión sentís que no encontraste tu factor limitante, te devuelvo el 100%. Cupos: 4 por semana.',
    wa: 'Hola Gonzalo, compré el Diagnóstico de Factor Limitante. Quiero coordinar la sesión.',
  },
  {
    file: 'GRACIAS-MENTORIA.html',
    title: 'Mentoría 5 Pilares',
    nombre: 'Mentoría 5 Pilares',
    valor: 150,
    ids: ['mentoria-5-pilares', 'servicio'],
    sub: 'Tu compra se acreditó. Te enviamos un PDF con el roadmap de las 7 sesiones y el link para coordinar la primera.',
    items: [
      '<strong>Diagnóstico con el HTML de 5 Áreas</strong> — 60 minutos',
      '<strong>6 sesiones de 2 horas</strong> — una por semana',
      '<strong>Soporte 30 días</strong> — por WhatsApp, de lunes a viernes',
      '<strong>Roadmap de 90 días</strong> — prioridades 30-60-90',
      '<strong>Grabaciones y resumen</strong> — de cada sesión',
    ],
    steps: [
      ['Descargá el PDF', 'Está en el email de la compra y tiene el link de WhatsApp.'],
      ['Coordiná la primera sesión', 'Respondo en menos de 24 horas hábiles.'],
      ['Arrancamos por diagnóstico', 'Usamos el Diagnosticador de 5 Áreas en pantalla y salís con una prioridad.'],
    ],
    nota: '<strong>Duración:</strong> 13 horas en total (1 h de diagnóstico + 6 × 2 h). <strong>Reprogramación:</strong> avisando con 24 horas. <strong>Material:</strong> todo queda grabado y con resumen escrito.',
    wa: 'Hola Gonzalo, compré la Mentoría 5 Pilares. Quiero coordinar la primera sesión.',
  },
];

await mkdir(OUT, { recursive: true });
for (const p of paginas) {
  await writeFile(join(OUT, p.file), page(p), 'utf8');
  console.log('Página: site/landings/' + p.file);
}
