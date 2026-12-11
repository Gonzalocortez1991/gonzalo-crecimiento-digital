import { mkdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const SRC_DIR = join(ROOT, 'docs', 'cover-src');
// Uso interno: fuera de site/ para que no se publique y dentro de _private para que no se versione.
const OUT_DIR = join(ROOT, '_private', 'activos', 'covers');

const SIZE = 800;
const DESIGN = 1200;

const CSS = `
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { width: ${DESIGN}px; height: ${DESIGN}px; overflow: hidden; }
body {
  background: #090909; color: #fff; font-family: 'Space Grotesk', Arial, sans-serif;
  position: relative;
}
.glow {
  position: absolute; inset: 0;
  background:
    radial-gradient(circle at 78% 12%, rgba(166,255,0,0.16), transparent 46%),
    radial-gradient(circle at 8% 92%, rgba(166,255,0,0.07), transparent 52%);
}
.grid {
  position: absolute; inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px);
  background-size: 60px 60px;
  mask-image: radial-gradient(circle at 50% 45%, black, transparent 78%);
  -webkit-mask-image: radial-gradient(circle at 50% 45%, black, transparent 78%);
}
.vignette {
  position: absolute; inset: 0;
  background: radial-gradient(circle at 50% 50%, transparent 35%, rgba(0,0,0,0.75) 100%);
}
.ghost {
  position: absolute; right: -34px; top: -96px;
  font-size: 520px; font-weight: 800; line-height: 1;
  color: transparent; -webkit-text-stroke: 2px rgba(166,255,0,0.10);
  letter-spacing: -0.05em; user-select: none;
}
.frame {
  position: absolute; inset: 28px;
  border: 1px solid rgba(166,255,0,0.18);
  border-radius: 10px;
}
.content {
  position: absolute; inset: 0; padding: 78px 76px 160px;
  display: flex; flex-direction: column;
}
.brand {
  font-family: 'Syne Mono', monospace; font-size: 15px; letter-spacing: 7px;
  color: #A6FF00; text-transform: uppercase;
}
.top { display: flex; align-items: center; gap: 18px; }
.avatar { width: 78px; height: 78px; border-radius: 50%; object-fit: cover; border: 1px solid rgba(166,255,0,0.45); flex: 0 0 auto; }
.owner { font-family: 'Syne Mono', monospace; font-size: 12px; letter-spacing: 3px; color: #6E6E6E; text-transform: uppercase; margin-top: 4px; }
.spacer { flex: 1; }
.titleblock { border-left: 3px solid #A6FF00; padding-left: 30px; }
.eyebrow {
  font-family: 'Syne Mono', monospace; font-size: 14px; letter-spacing: 4px;
  text-transform: uppercase; color: #7C7C7C; margin-bottom: 16px;
}
h1 {
  font-size: 84px; font-weight: 800; line-height: 1.04; letter-spacing: -0.035em;
  max-width: 880px; text-wrap: balance;
}
h1 .hl { color: #A6FF00; }
h1.small { font-size: 72px; }
.sub {
  margin-top: 22px; font-size: 24px; line-height: 1.4; color: #9C9C9C;
  max-width: 760px; font-weight: 400;
}
.tags { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 30px; }
.tags span {
  font-family: 'Syne Mono', monospace; font-size: 14px; letter-spacing: 1.5px;
  text-transform: uppercase; color: #D6D6D6;
  border: 1px solid rgba(255,255,255,0.16); border-radius: 999px; padding: 8px 18px;
}
.tags span:first-child { border-color: rgba(166,255,0,0.45); color: #A6FF00; }
.foot {
  position: absolute; left: 76px; right: 76px; bottom: 58px;
  display: flex; justify-content: space-between; align-items: center;
  font-family: 'Syne Mono', monospace; font-size: 13px; letter-spacing: 3px;
  color: #5E5E5E; text-transform: uppercase;
}
.foot b { color: #A6FF00; font-weight: 400; }
`;

function cover({ ghost, eyebrow, title, small, sub, tags }) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Syne+Mono&display=swap" rel="stylesheet">
<style>${CSS}</style>
</head>
<body>
  <div class="glow"></div>
  <div class="grid"></div>
  <div class="ghost">${ghost}</div>
  <div class="vignette"></div>
  <div class="frame"></div>
  <div class="content">
    <div class="top">
      <img class="avatar" src="__AVATAR__" alt="Gonzalo Cortez">
      <div>
        <div class="brand">// GCD · Sistema 5 Pilares</div>
        <div class="owner">Gonzalo Cortez · Crecimiento Digital</div>
      </div>
    </div>
    <div class="spacer"></div>
    <div class="titleblock">
      <div class="eyebrow">${eyebrow}</div>
      <h1${small ? ' class="small"' : ''}>${title}</h1>
      <p class="sub">${sub}</p>
      <div class="tags">${tags.map((t) => `<span>${t}</span>`).join('')}</div>
    </div>
  </div>
  <div class="foot"><span>Gonzalo Crecimiento Digital</span><b>landing-gcd.vercel.app</b></div>
</body>
</html>
`;
}

const covers = [
  {
    file: 'pack-starter',
    ghost: 'CF',
    eyebrow: 'Pack Starter · Ebook',
    title: 'Código de <span class="hl">Fuga</span>',
    sub: 'El mapa completo para ordenar tu negocio digital desde cero.',
    tags: ['Pack Starter', '16 capítulos', '3 bonuses'],
  },
  {
    file: 'herramienta-diagnostico',
    ghost: '5',
    eyebrow: 'Herramienta 01 · Diagnóstico',
    title: 'Diagnosticador de <span class="hl">5 Áreas</span>',
    sub: '10 preguntas para saber exactamente por dónde empezar.',
    tags: ['Herramienta', '10 preguntas', 'Resultado inmediato'],
  },
  {
    file: 'herramienta-calculadora',
    ghost: '$',
    eyebrow: 'Herramienta 02 · Cálculo',
    title: 'Calculadora de <span class="hl">Pérdida</span>',
    sub: 'Cuánto te cuesta tener todo desordenado. En 2 minutos.',
    tags: ['Herramienta', '2 minutos', 'Plan de orden'],
  },
  {
    file: 'herramienta-plan15',
    ghost: '15',
    eyebrow: 'Herramienta 03 · Plan',
    title: 'Plan <span class="hl">15 minutos</span> al día',
    sub: '3 meses de tareas diarias para construir tu sistema.',
    tags: ['Herramienta', '12 semanas', '15 min por día'],
  },
  {
    file: 'las-5-areas',
    ghost: '5A',
    eyebrow: 'Sistema completo · 5 módulos',
    title: 'Las <span class="hl">5 Áreas</span>',
    sub: 'Marketing · IA · Crecimiento · Finanzas · Cripto, en orden.',
    tags: ['Sistema completo', '5 módulos', 'Reto 30 días'],
  },
  {
    file: 'sesion-base',
    ghost: '60',
    eyebrow: 'Servicio 1 a 1 · Sesión',
    title: 'Sesión Base <span class="hl">1 a 1</span>',
    sub: 'Una hora para ordenar tus 5 áreas y salir con un plan.',
    tags: ['60 minutos', 'Grabación', 'Resumen escrito'],
  },
  {
    file: 'programa-2-sesiones',
    ghost: '02',
    eyebrow: 'Servicio 1 a 1 · Programa',
    title: 'Programa <span class="hl">2 sesiones</span>',
    sub: 'Dos horas de trabajo, con tareas entre medio.',
    tags: ['2 × 60 min', 'Tareas', 'Grabaciones'],
  },
  {
    file: 'diagnostico-factor-limitante',
    ghost: 'FL',
    eyebrow: 'Servicio 1 a 1 · Diagnóstico',
    small: true,
    title: 'Diagnóstico de <span class="hl">Factor Limitante</span>',
    sub: 'Encontrá el único cuello de botella que frena tu crecimiento.',
    tags: ['60–90 min', 'Plan 30 días', 'Garantía 100%'],
  },
  {
    file: 'mentoria-5-pilares',
    ghost: '07',
    eyebrow: 'Acompañamiento · 7 sesiones',
    title: 'Mentoría <span class="hl">5 Pilares</span>',
    sub: '7 sesiones, soporte de 30 días y roadmap de 90 días.',
    tags: ['7 sesiones', 'Soporte 30 días', 'Roadmap 90 días'],
  },
];

await mkdir(SRC_DIR, { recursive: true });
await mkdir(OUT_DIR, { recursive: true });

const browser = await chromium.launch();
try {
  // Copia chica de la foto de perfil para no inflar el peso de la imagen.
  const AVATAR_SRC = join(ROOT, 'site', 'activos', 'Foto Perfil Circulo.png');
  const AVATAR_TMP = join(SRC_DIR, '_avatar.jpg');
  const avatarPage = await browser.newPage({ viewport: { width: 240, height: 240 }, deviceScaleFactor: 1 });
  await writeFile(
    join(SRC_DIR, '_avatar.html'),
    `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>*{margin:0;padding:0}img{width:240px;height:240px;object-fit:cover;display:block}</style></head><body><img src="${pathToFileURL(AVATAR_SRC).href}" alt=""></body></html>`,
    'utf8'
  );
  await avatarPage.goto(pathToFileURL(join(SRC_DIR, '_avatar.html')).href, { waitUntil: 'networkidle' });
  await avatarPage.screenshot({ path: AVATAR_TMP, type: 'jpeg', quality: 88 });
  await avatarPage.close();
  const AVATAR = pathToFileURL(AVATAR_TMP).href;

  for (const c of covers) {
    const srcPath = join(SRC_DIR, c.file + '.html');
    await writeFile(srcPath, cover(c).split('__AVATAR__').join(AVATAR), 'utf8');
    const page = await browser.newPage({ viewport: { width: DESIGN, height: DESIGN }, deviceScaleFactor: SIZE / DESIGN });
    await page.goto(pathToFileURL(srcPath).href, { waitUntil: 'networkidle' });
    await page.screenshot({ path: join(OUT_DIR, c.file + '.jpg'), type: 'jpeg', quality: 82 });
    await page.close();
    console.log('Imagen: _private/activos/covers/' + c.file + '.jpg');
  }
} finally {
  await browser.close();
}
