import { mkdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const SRC_DIR = join(ROOT, 'docs', 'pdf-src');
const OUT_DIR = join(ROOT, 'site', 'assets');
// Guías de productos digitales: uso interno, se suben a mano a la tienda.
const OUT_GUIAS = join(ROOT, '_private', 'activos', 'guias');

const WA = '5491161677122';
const AVATAR_SRC = join(ROOT, 'site', 'activos', 'Foto Perfil Circulo.png');
const AVATAR_TMP = join(ROOT, 'docs', 'pdf-src', '_avatar.jpg');
let AVATAR = pathToFileURL(AVATAR_SRC).href;

const CSS = `
* { margin: 0; padding: 0; box-sizing: border-box; }
@page { size: A4; margin: 0; }
html, body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body {
  background: #0D0D0D; color: #FFFFFF; font-family: 'Space Grotesk', Arial, sans-serif;
  font-size: 12px; line-height: 1.55;
}
.page { width: 210mm; min-height: 297mm; padding: 18mm 16mm 14mm; margin: 0 auto; position: relative; }
.page + .page { page-break-before: always; }
.head { border-bottom: 1px solid rgba(166,255,0,0.18); padding-bottom: 14px; margin-bottom: 20px; }
.top { display: flex; align-items: center; gap: 14px; margin-bottom: 12px; }
.avatar { width: 66px; height: 66px; border-radius: 50%; object-fit: cover; border: 1px solid rgba(166,255,0,0.45); flex: 0 0 auto; }
.top-text .brand { margin-bottom: 2px; }
.top-text .owner { font-size: 10px; color: #8A8A8A; }
.brand { font-family: 'Syne Mono', monospace; font-size: 9px; letter-spacing: 4px; color: #A6FF00; text-transform: uppercase; margin-bottom: 10px; }
h1 { font-size: 24px; font-weight: 700; line-height: 1.2; margin-bottom: 6px; }
.lead { font-size: 12px; color: #9A9A9A; }
.meta { display: flex; gap: 26px; margin-top: 14px; flex-wrap: wrap; }
.meta div span { display: block; font-family: 'Syne Mono', monospace; font-size: 8px; letter-spacing: 2px; color: #A6FF00; text-transform: uppercase; }
.meta div strong { font-weight: 500; font-size: 11px; color: #fff; }
.tag { font-family: 'Syne Mono', monospace; font-size: 9px; letter-spacing: 3px; text-transform: uppercase; color: #A6FF00; margin: 22px 0 10px; }
.tag:first-of-type { margin-top: 0; }
p { color: #C9C9C9; margin-bottom: 8px; }
.steps { display: grid; gap: 10px; }
.step { display: flex; gap: 12px; border: 1px solid rgba(166,255,0,0.12); background: rgba(166,255,0,0.03); padding: 12px 14px; border-radius: 6px; }
.step-num { font-family: 'Syne Mono', monospace; font-size: 18px; font-weight: 700; color: #A6FF00; line-height: 1; }
.step-body strong { display: block; font-size: 12px; color: #fff; margin-bottom: 2px; }
.step-body span { font-size: 11px; color: #9A9A9A; }
.wa {
  display: block; margin: 14px 0 6px; padding: 12px 16px; border: 1px solid #25D366;
  border-radius: 6px; color: #25D366; text-decoration: none; font-size: 11px; word-break: break-all;
}
.wa strong { display: block; font-family: 'Syne Mono', monospace; font-size: 9px; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 3px; }
ul { list-style: none; }
ul li { position: relative; padding-left: 16px; margin-bottom: 5px; color: #C9C9C9; font-size: 11px; }
ul li::before { content: '›'; position: absolute; left: 0; color: #A6FF00; }
.cols { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 18px; }
.card { border: 1px solid #222; background: #111; border-radius: 6px; padding: 12px 14px; }
.card h3 { font-size: 11px; font-weight: 600; color: #fff; margin-bottom: 6px; }
.card p { font-size: 10.5px; color: #8f8f8f; margin: 0; }
.note { border-left: 2px solid #A6FF00; background: rgba(166,255,0,0.04); padding: 10px 14px; font-size: 10.5px; color: #A9A9A9; }
.note strong { color: #fff; font-weight: 500; }
.foot { position: absolute; left: 16mm; right: 16mm; bottom: 10mm; border-top: 1px solid #1c1c1c; padding-top: 8px; display: flex; justify-content: space-between; font-family: 'Syne Mono', monospace; font-size: 8px; letter-spacing: 1.5px; color: #555; text-transform: uppercase; }
`;

function waLink(text) {
  return `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
}

function doc({ title, lead, meta, body, footerNote = 'Guardá este PDF. Si tenés dudas, respondé el email de la compra.' }) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>${title} — GCD</title>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Syne+Mono&display=swap" rel="stylesheet">
<style>${CSS}</style>
</head>
<body>
<div class="page">
  <div class="head">
    <div class="top">
      <img class="avatar" src="__AVATAR__" alt="Gonzalo Cortez">
      <div class="top-text">
        <div class="brand">// GCD · Sistema 5 Pilares</div>
        <div class="owner">Gonzalo Cortez · Crecimiento Digital</div>
      </div>
    </div>
    <h1>${title}</h1>
    <p class="lead">${lead}</p>
    <div class="meta">${meta.map((m) => `<div><span>${m[0]}</span><strong>${m[1]}</strong></div>`).join('')}</div>
  </div>
  ${body}
  <div class="foot"><span>Gonzalo Crecimiento Digital</span><span>${footerNote}</span></div>
</div>
</body>
</html>
`;
}

const step = (n, title, text) => `<div class="step"><div class="step-num">0${n}</div><div class="step-body"><strong>${title}</strong><span>${text}</span></div></div>`;

const docs = [
  {
    file: 'GUIA-PACK-STARTER',
    out: 'guias',
    html: doc({
      title: 'Tu Pack Starter — Código de Fuga',
      lead: 'Compraste el ebook y sus tres bonuses. Así los abrís y en qué orden leerlos.',
      meta: [['Formato', 'ZIP · 6 archivos'], ['Lectura', 'Offline'], ['Incluye', '3 bonuses']],
      body: `
  <div class="tag">// Paso a paso</div>
  <div class="steps">
    ${step(1, 'Descomprimí el ZIP', 'Guardá la carpeta en tu compu. No abras los archivos desde adentro del ZIP: los enlaces internos se rompen.')}
    ${step(2, 'Abrí index.html', 'Doble clic. Se abre en el navegador y desde ahí llegás a todo el material.')}
    ${step(3, 'Empezá por el ebook', 'CODIGO-DE-FUGA.html es el libro. Los bonuses se leen después, cuando ya tenés el mapa completo.')}
  </div>
  <a class="wa" href="${waLink('Hola Gonzalo, compré el Pack Starter y tengo una duda para abrirlo.')}"><strong>Soporte por WhatsApp</strong>https://wa.me/${WA}</a>

  <div class="tag">// Qué incluye</div>
  <div class="cols">
    <div class="card"><h3>Ebook · 16 capítulos</h3><p>La historia completa: de la fuga al sistema, sin teoría de manual.</p></div>
    <div class="card"><h3>Plan de 30 días</h3><p>Qué hacer cada día del primer mes, con tiempo estimado.</p></div>
    <div class="card"><h3>Stack de herramientas</h3><p>12 herramientas con costo y para qué sirve cada una.</p></div>
    <div class="card"><h3>Plantilla de estrategia</h3><p>Tu oferta, tu avatar y tu precio en una sola hoja.</p></div>
  </div>

  <div class="tag">// Cómo aprovecharlo</div>
  <ul>
    <li>Leé el ebook una vez sin tomar notas. La segunda vuelta, con el plan de 30 días al lado.</li>
    <li>No compres ninguna herramienta nueva hasta terminar el capítulo de finanzas.</li>
    <li>Guardá el ZIP: los archivos son tuyos para siempre y funcionan sin conexión.</li>
  </ul>

  <div class="tag">// Importante</div>
  <div class="note"><strong>Descomprimí primero.</strong> Si abrís los archivos sin descomprimir, los enlaces entre el ebook y los bonuses no funcionan.</div>`,
    }),
  },
  {
    file: 'GUIA-DIAGNOSTICO-5-AREAS',
    out: 'guias',
    html: doc({
      title: 'Tu Diagnosticador de 5 Áreas',
      lead: 'Diez preguntas para saber dónde estás flojo y por dónde arrancar. Así se usa.',
      meta: [['Formato', 'HTML'], ['Tiempo', '3 minutos'], ['Resultado', 'Inmediato']],
      body: `
  <div class="tag">// Paso a paso</div>
  <div class="steps">
    ${step(1, 'Abrí el archivo', 'Doble clic en DIAGNOSTICO-5-AREAS.html. Se abre en el navegador, sin instalar nada.')}
    ${step(2, 'Respondé las 10 preguntas', 'Sin pensarlo de más: la primera respuesta suele ser la real.')}
    ${step(3, 'Leé tu resultado', 'Te dice tu área prioritaria y el primer paso concreto de cada área.')}
  </div>
  <a class="wa" href="${waLink('Hola Gonzalo, compré el Diagnosticador de 5 Áreas y tengo una duda.')}"><strong>Soporte por WhatsApp</strong>https://wa.me/${WA}</a>

  <div class="tag">// Qué te da</div>
  <div class="cols">
    <div class="card"><h3>Diagnóstico por área</h3><p>Marketing, IA, Crecimiento, Finanzas y Cripto, con puntaje.</p></div>
    <div class="card"><h3>Una prioridad</h3><p>El área que más te frena. Una sola, no cinco.</p></div>
    <div class="card"><h3>Primer paso</h3><p>Qué hacer esta semana en cada área.</p></div>
    <div class="card"><h3>Tu progreso</h3><p>Se guarda en el navegador: podés volver y rehacerlo.</p></div>
  </div>

  <div class="tag">// Cómo aprovecharlo</div>
  <ul>
    <li>Repetilo cada 30 días: el resultado cambia a medida que ejecutás.</li>
    <li>No intentes arreglar las cinco áreas a la vez. Empezá por la prioritaria.</li>
    <li>Guardá el archivo en un lugar fijo: si lo movés, el navegador puede no encontrar tu progreso.</li>
  </ul>

  <div class="tag">// Importante</div>
  <div class="note"><strong>Todo se calcula en tu navegador.</strong> El diagnóstico no se envía a ningún servidor y no necesitás crear una cuenta.</div>`,
    }),
  },
  {
    file: 'GUIA-CALCULADORA',
    out: 'guias',
    html: doc({
      title: 'Tu Calculadora de Pérdida',
      lead: 'En dos minutos vas a ver cuánta plata y tiempo te costó probar sin orden.',
      meta: [['Formato', 'HTML'], ['Tiempo', '2 minutos'], ['Resultado', 'Comparativo']],
      body: `
  <div class="tag">// Paso a paso</div>
  <div class="steps">
    ${step(1, 'Abrí el archivo', 'Doble clic en CALCULADORA-PERDIDA-DESORDEN.html. Se abre en el navegador, sin instalar nada.')}
    ${step(2, 'Marcá lo que probaste', 'Herramientas, cursos, pauta. Poné el número real, no el que te gustaría.')}
    ${step(3, 'Mirá la comparación', 'Cuánto hubieras ahorrado siguiendo el orden de las 5 áreas.')}
  </div>
  <a class="wa" href="${waLink('Hola Gonzalo, compré la Calculadora de Pérdida y tengo una duda.')}"><strong>Soporte por WhatsApp</strong>https://wa.me/${WA}</a>

  <div class="tag">// Qué te da</div>
  <div class="cols">
    <div class="card"><h3>Plata perdida</h3><p>Lo que invertiste en cosas sueltas, en un número.</p></div>
    <div class="card"><h3>Tiempo perdido</h3><p>Meses de prueba y error que se podían evitar.</p></div>
    <div class="card"><h3>El orden correcto</h3><p>Qué área va primero y por qué las demás esperan.</p></div>
    <div class="card"><h3>Plan para arrancar</h3><p>El primer movimiento, sin gastar un peso.</p></div>
  </div>

  <div class="tag">// Cómo aprovecharla</div>
  <ul>
    <li>Usala antes de comprar otra herramienta: es la forma más rápida de frenar la fuga.</li>
    <li>Si el número te incomoda, ese es exactamente el punto de partida.</li>
    <li>Repetila en tres meses: la pérdida debería bajar, no subir.</li>
  </ul>

  <div class="tag">// Importante</div>
  <div class="note"><strong>Los cálculos son tuyos.</strong> Todo corre en tu navegador y no se envía a ningún servidor.</div>`,
    }),
  },
  {
    file: 'GUIA-PLAN-15',
    out: 'guias',
    html: doc({
      title: 'Tu Plan de 15 Minutos al Día',
      lead: 'Doce semanas de tareas cortas para construir tu sistema sin frenar tu vida.',
      meta: [['Formato', 'HTML'], ['Duración', '12 semanas'], ['Ritmo', '15 min por día']],
      body: `
  <div class="tag">// Paso a paso</div>
  <div class="steps">
    ${step(1, 'Abrí el archivo', 'Doble clic en PLAN-15-MIN-DIA.html. Se abre en el navegador, sin instalar nada.')}
    ${step(2, 'Empezá por la semana 1', 'Cada mes del plan agrupa cuatro semanas con tareas de 15 minutos.')}
    ${step(3, 'Marcá la tarea del día', 'El avance se guarda en el navegador. Volvés mañana y seguís donde quedaste.')}
  </div>
  <a class="wa" href="${waLink('Hola Gonzalo, compré el Plan de 15 Minutos y tengo una duda.')}"><strong>Soporte por WhatsApp</strong>https://wa.me/${WA}</a>

  <div class="tag">// Qué incluye</div>
  <div class="cols">
    <div class="card"><h3>12 semanas de tareas</h3><p>Día por día, con el objetivo de cada una.</p></div>
    <div class="card"><h3>15 minutos</h3><p>Pensado para gente que trabaja: no hay jornadas maratónicas.</p></div>
    <div class="card"><h3>Guía de herramientas</h3><p>Qué usar en cada etapa, sin pagar de más.</p></div>
    <div class="card"><h3>Seguimiento</h3><p>Progreso guardado en tu navegador.</p></div>
  </div>

  <div class="tag">// Cómo aprovecharlo</div>
  <ul>
    <li>Elegí un horario fijo. Quince minutos a la misma hora valen más que una hora un domingo.</li>
    <li>Si te salteás un día, retomá al siguiente. No reinicies el plan.</li>
    <li>No adelantes semanas: cada tarea supone la anterior hecha.</li>
  </ul>

  <div class="tag">// Importante</div>
  <div class="note"><strong>El progreso vive en tu navegador.</strong> Abrí siempre el archivo desde la misma carpeta y con el mismo navegador.</div>`,
    }),
  },
  {
    file: 'GUIA-LAS-5-AREAS',
    out: 'guias',
    html: doc({
      title: 'Tu sistema Las 5 Áreas',
      lead: 'Cinco módulos interactivos, la guía en PDF y tres bonuses. Acá empieza todo.',
      meta: [['Formato', 'ZIP · 6 archivos'], ['Módulos', '5'], ['Bonuses', '3']],
      body: `
  <div class="tag">// Paso a paso</div>
  <div class="steps">
    ${step(1, 'Descomprimí el ZIP', 'Guardá la carpeta en tu compu. No abras los archivos desde adentro del ZIP.')}
    ${step(2, 'Abrí index.html', 'Es el menú: desde ahí llegás a la guía, al PDF y a los tres bonuses.')}
    ${step(3, 'Recorré los módulos en orden', 'Marketing, IA, Crecimiento, Finanzas y Cripto. Ese orden no es capricho: cada uno apoya al siguiente.')}
  </div>
  <a class="wa" href="${waLink('Hola Gonzalo, compré Las 5 Áreas y tengo una duda.')}"><strong>Soporte por WhatsApp</strong>https://wa.me/${WA}</a>

  <div class="tag">// Qué incluye</div>
  <div class="cols">
    <div class="card"><h3>Guía interactiva</h3><p>Los 5 módulos con checklists que se guardan en tu navegador.</p></div>
    <div class="card"><h3>Versión en PDF</h3><p>La guía completa para leer sin conexión o imprimir.</p></div>
    <div class="card"><h3>Pack de 10 prompts</h3><p>Dos por área, con botón de copiado listo para pegar.</p></div>
    <div class="card"><h3>Plan 21 días + finanzas</h3><p>Reto guiado y plantilla de P&amp;L con margen automático.</p></div>
  </div>

  <div class="tag">// El orden importa</div>
  <ul>
    <li>Empezá por Marketing aunque ya vendas: ahí se define todo lo demás.</li>
    <li>IA después: sirve para producir más rápido lo que ya sabés que funciona.</li>
    <li>Crecimiento, Finanzas y Cripto al final, en ese orden.</li>
    <li>Si te trabás, repetí el módulo 1 antes de saltar al siguiente.</li>
  </ul>

  <div class="tag">// Importante</div>
  <div class="note"><strong>Checklists, P&amp;L y plan de 21 días</strong> se guardan en el navegador. Abrí siempre los archivos desde la misma carpeta para no perder el avance.</div>`,
    }),
  },
  {
    file: 'SESION-BASE',
    html: doc({
      title: 'Tu Sesión Base 1 a 1',
      lead: 'Compraste una hora de trabajo conmigo. Esto es lo que sigue, en orden.',
      meta: [['Duración', '60 minutos'], ['Modalidad', 'Videollamada'], ['Incluye', 'Grabación + resumen']],
      body: `
  <div class="tag">// Paso a paso</div>
  <div class="steps">
    ${step(1, 'Coordiná día y hora', 'Escribime por WhatsApp con el link de abajo. Respondo en menos de 24 horas hábiles.')}
    ${step(2, 'Contame tu situación', 'Respondé estas tres líneas: qué estás haciendo hoy, qué te traba y qué querés resolver en la sesión.')}
    ${step(3, 'Prepará los números', 'Tené a mano inversión en pauta, ventas del último mes y las herramientas que usás.')}
  </div>
  <a class="wa" href="${waLink('Hola Gonzalo, compré la Sesión Base 1 a 1. Quiero coordinar día y hora.')}"><strong>Agendar por WhatsApp</strong>https://wa.me/${WA}</a>

  <div class="tag">// Qué te llevás</div>
  <div class="cols">
    <div class="card"><h3>Grabación</h3><p>La sesión queda grabada y te la envío para que la revises cuando quieras.</p></div>
    <div class="card"><h3>PDF resumen</h3><p>El plan concreto que definimos, escrito, con prioridades y próximos pasos.</p></div>
    <div class="card"><h3>Audio de 35 min</h3><p>Un resumen para escuchar mientras hacés otra cosa.</p></div>
    <div class="card"><h3>Orden de las 5 áreas</h3><p>Marketing, IA, crecimiento, finanzas y cripto, en el orden que te conviene a vos.</p></div>
  </div>

  <div class="tag">// Cómo funciona</div>
  <ul>
    <li>La sesión es por videollamada. Te envío el link al confirmar el horario.</li>
    <li>Podés reprogramar avisando con 24 horas de anticipación.</li>
    <li>Si llegás tarde, el tiempo corre igual: arrancamos cuando te conectás.</li>
    <li>Después de la sesión te llega la grabación y el resumen por email.</li>
  </ul>`,
    }),
  },
  {
    file: 'PROGRAMA-2-SESIONES',
    html: doc({
      title: 'Tu Programa de 2 Sesiones',
      lead: 'Dos horas de trabajo, con tareas entre medio. Esto es lo que sigue.',
      meta: [['Duración', '2 × 60 minutos'], ['Modalidad', 'Videollamada'], ['Incluye', 'Grabaciones + tareas']],
      body: `
  <div class="tag">// Paso a paso</div>
  <div class="steps">
    ${step(1, 'Coordiná la primera', 'Escribime por WhatsApp con el link de abajo. Respondo en menos de 24 horas hábiles.')}
    ${step(2, 'Elegí el área a profundizar', 'De las 5 áreas, definimos juntos cuál te destraba más rápido. La segunda sesión se arma sobre lo que pase ahí.')}
    ${step(3, 'Hacé las tareas intermedias', 'Entre sesión y sesión te dejo 2 o 3 tareas concretas. Llegar con eso hecho duplica el resultado.')}
  </div>
  <a class="wa" href="${waLink('Hola Gonzalo, compré el Programa de 2 sesiones. Quiero coordinar la primera.')}"><strong>Agendar por WhatsApp</strong>https://wa.me/${WA}</a>

  <div class="tag">// Qué te llevás</div>
  <div class="cols">
    <div class="card"><h3>2 sesiones de 60 min</h3><p>Una para diagnosticar y ordenar, otra para ajustar sobre resultados reales.</p></div>
    <div class="card"><h3>Plan de tareas</h3><p>Qué hacer entre una sesión y la otra, con prioridad y plazo.</p></div>
    <div class="card"><h3>Grabaciones</h3><p>Las dos sesiones quedan grabadas y te las envío por email.</p></div>
    <div class="card"><h3>Resumen escrito</h3><p>Próximos pasos concretos al cierre de cada encuentro.</p></div>
  </div>

  <div class="tag">// Cómo funciona</div>
  <ul>
    <li>La segunda sesión se agenda al terminar la primera, dentro de los 30 días.</li>
    <li>Podés reprogramar avisando con 24 horas de anticipación.</li>
    <li>El foco de la segunda sesión lo definís vos, con lo aprendido en la primera.</li>
    <li>Si entre medio te trabás, podés escribirme por WhatsApp.</li>
  </ul>`,
    }),
  },
  {
    file: 'DIAGNOSTICO-FACTOR-LIMITANTE',
    html: doc({
      title: 'Tu Diagnóstico de Factor Limitante',
      lead: 'Una sesión para encontrar el único cuello de botella que frena tu crecimiento. Esto es lo que sigue.',
      meta: [['Duración', '60 a 90 minutos'], ['Modalidad', 'Videollamada'], ['Incluye', 'Plan de 30 días']],
      body: `
  <div class="tag">// Paso a paso</div>
  <div class="steps">
    ${step(1, 'Escribime por WhatsApp', 'Con el link de abajo coordinamos día y hora. Respondo en menos de 24 horas hábiles.')}
    ${step(2, 'Completá el formulario previo', 'Te lo envío yo. Son 10 minutos y me permite llegar con el diagnóstico medio armado.')}
    ${step(3, 'Hacemos la sesión', 'Repasamos tus números, aislamos el factor limitante y definimos el plan de 30 días.')}
  </div>
  <a class="wa" href="${waLink('Hola Gonzalo, compré el Diagnóstico de Factor Limitante. Quiero coordinar la sesión y recibir el formulario previo.')}"><strong>Agendar por WhatsApp</strong>https://wa.me/${WA}</a>

  <div class="tag">// Qué te llevás</div>
  <div class="cols">
    <div class="card"><h3>Tu factor limitante</h3><p>El único punto que, si lo destrabás, mueve todo lo demás. No diez problemas: uno.</p></div>
    <div class="card"><h3>Plan de 30 días</h3><p>Qué hacer semana por semana, con prioridad y criterio de corte.</p></div>
    <div class="card"><h3>Mapa de las 5 áreas</h3><p>Dónde estás fuerte, dónde estás flojo y qué no tocar todavía.</p></div>
    <div class="card"><h3>Grabación</h3><p>La sesión completa, para volver a escucharla cuando la ejecutes.</p></div>
  </div>

  <div class="tag">// Importante</div>
  <div class="note"><strong>Garantía:</strong> si al terminar la sesión sentís que no encontraste tu factor limitante, te devuelvo el 100%.<br><strong>Cupos:</strong> hago 4 diagnósticos por semana para poder prepararlos bien.<br><strong>Reprogramación:</strong> avisando con 24 horas de anticipación.</div>`,
    }),
  },
  {
    file: 'MENTORIA-5-PILARES',
    html: doc({
      title: 'Tu Mentoría 5 Pilares',
      lead: '7 sesiones, 30 días de soporte y un roadmap de 90 días. Esto es lo que sigue.',
      meta: [['Sesiones', '7 × 60 minutos'], ['Soporte', '30 días'], ['Roadmap', '90 días']],
      body: `
  <div class="tag">// Paso a paso</div>
  <div class="steps">
    ${step(1, 'Coordiná la primera sesión', 'Escribime por WhatsApp con el link de abajo. Respondo en menos de 24 horas hábiles.')}
    ${step(2, 'Arrancamos por diagnóstico', 'En la sesión 1 hacemos el mapa completo: dónde estás, qué te traba y cuál es el orden.')}
    ${step(3, 'Ejecutás con acompañamiento', 'Cada sesión cierra con tareas. El soporte por WhatsApp es para destrabar la ejecución, no para charlar.')}
  </div>
  <a class="wa" href="${waLink('Hola Gonzalo, compré la Mentoría 5 Pilares. Quiero coordinar la primera sesión.')}"><strong>Agendar por WhatsApp</strong>https://wa.me/${WA}</a>

  <div class="tag">// Las 7 sesiones</div>
  <ul>
    <li><strong>01 · Diagnóstico y orden</strong> — mapa de las 5 áreas, prioridades y qué no tocar.</li>
    <li><strong>02 · Oferta y precio</strong> — qué vendés, a quién y a cuánto.</li>
    <li><strong>03 · Adquisición</strong> — contenido, pauta y prospección con un solo sistema.</li>
    <li><strong>04 · IA aplicada</strong> — automatizar lo repetible sin perder criterio.</li>
    <li><strong>05 · Finanzas</strong> — números claros, margen y reinversión.</li>
    <li><strong>06 · Cripto y capital</strong> — qué hacer con el excedente, sin apostar el negocio.</li>
    <li><strong>07 · Cierre y roadmap</strong> — revisión, quick wins y prioridades 30-60-90 días.</li>
  </ul>

  <div class="tag">// Cómo funciona</div>
  <div class="note"><strong>Frecuencia:</strong> una sesión por semana, para que puedas ejecutar entre medio.<br><strong>Soporte:</strong> 30 días por WhatsApp, de lunes a viernes.<br><strong>Reprogramación:</strong> avisando con 24 horas de anticipación.<br><strong>Material:</strong> todas las sesiones quedan grabadas y con resumen escrito.</div>`,
    }),
  },
];

await mkdir(SRC_DIR, { recursive: true });
await mkdir(OUT_DIR, { recursive: true });
await mkdir(OUT_GUIAS, { recursive: true });

const browser = await chromium.launch();
try {
  // El original pesa ~2 MB: se genera una copia de 240 px para que el PDF no pese de más.
  const resized = await browser.newPage({ viewport: { width: 240, height: 240 }, deviceScaleFactor: 1 });
  await writeFile(
    join(SRC_DIR, '_avatar.html'),
    `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>*{margin:0;padding:0}img{width:240px;height:240px;object-fit:cover;display:block}</style></head><body><img src="${pathToFileURL(AVATAR_SRC).href}" alt=""></body></html>`,
    'utf8'
  );
  await resized.goto(pathToFileURL(join(SRC_DIR, '_avatar.html')).href, { waitUntil: 'networkidle' });
  await resized.screenshot({ path: AVATAR_TMP, type: 'jpeg', quality: 88 });
  await resized.close();
  AVATAR = pathToFileURL(AVATAR_TMP).href;

  for (const d of docs) {
    const srcPath = join(SRC_DIR, d.file + '.html');
    const outDir = d.out === 'guias' ? OUT_GUIAS : OUT_DIR;
    await writeFile(srcPath, d.html.split('__AVATAR__').join(AVATAR), 'utf8');
    const page = await browser.newPage();
    await page.goto(pathToFileURL(srcPath).href, { waitUntil: 'networkidle' });
    await page.pdf({
      path: join(outDir, d.file + '.pdf'),
      format: 'A4',
      printBackground: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
    });
    await page.close();
    console.log('PDF: ' + (d.out === 'guias' ? '_private/activos/guias/' : 'site/assets/') + d.file + '.pdf');
  }
} finally {
  await browser.close();
}
