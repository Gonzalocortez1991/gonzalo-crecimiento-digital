from pathlib import Path
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
import html, textwrap, json
from contenidos_clases import DETALLE, GUION_CONCEPTUAL

def sin_prefijo(txt):
    for pfx in ('Arrancás: ', 'Ya operás: '):
        if txt.startswith(pfx):
            txt = txt[len(pfx):]
    return txt

ROOT = Path(r'G:\Gonzalo Crecimiento Digital\_private\activos\clases')
ROOT.mkdir(parents=True, exist_ok=True)

NEON = RGBColor(166, 255, 0)
WHITE = RGBColor(242, 242, 242)
DIM = RGBColor(150, 150, 150)
BG = RGBColor(10, 10, 10)

CLASES = [
  dict(n=0, slug='diagnostico-adaptado', title='Diagnóstico adaptado', mins=60,
    obj='Salir con una ruta clara: orden de aprendizaje si estás arrancando, área prioritaria y factor limitante si ya operás.',
    content=['Elegir el modo del Diagnosticador de 5 Áreas: “Estoy arrancando” o “Ya tengo algo en marcha”.',
      'Recorrer las 10 preguntas y revisar las respuestas en pantalla.',
      'Leer el mapa por área con los labels del modo correspondiente.',
      'Elegir una sola área de inicio. No trabajar las cinco a la vez.',
      'Definir el primer paso concreto para esa área.'],
    exercise=['Abrir el HTML y completar el modo elegido.', 'Marcar el área con puntaje más bajo.',
      'Escribir en la hoja: “Arranco por ___ porque ___”.', 'Elegir una tarea de 15 minutos para esa área.'],
    task='Completar la tarea de 15 minutos del área elegida y traer el resultado a la próxima sesión.',
    beginner='Modo “Estoy arrancando”: el resultado es un orden de aprendizaje, no un score de negocio.',
    business='Modo “Ya tengo algo en marcha”: el resultado es prioridad de área + factor limitante.'),
  dict(n=1, slug='marketing-atraer', title='Marketing: Atraer', mins=120,
    obj='Definir una persona concreta y un embudo mínimo de captura que pueda empezar a funcionar esta semana.',
    content=['Avatar ideal: una persona, no mil.', 'Embudo: lead magnet → landing → formulario → email.',
      'Estrategia de contenido: qué publicar, dónde y con qué frecuencia.', 'Copy básico: headline, storytelling y CTA.',
      'Cómo medir: una métrica simple por semana.'],
    exercise=['Escribir el nombre y el problema concreto de tu avatar.', 'Definir un lead magnet de una página.',
      'Redactar un headline de 12 palabras.', 'Armar el primer enlace con UTM utm_campaign=fase-confianza&utm_content=sesion01.'],
    task='Publicar una pieza con CTA “Escribime SISTEMA” y registrar comentarios y DMs.',
    beginner='Arrancás: elegí a quién querés ayudar y copiá el ejemplo del mapa.',
    business='Ya operás: revisá tu embudo actual y encontrá el paso que pierde gente.'),
  dict(n=2, slug='ia-acelerar', title='IA: Acelerar', mins=120,
    obj='Armar un stack mínimo de IA y dejar funcionando una automatización o un flujo de IA agéntica con OpenCode.',
    content=['Stack: ChatGPT, Gemini, DeepSeek, Perplexity.', 'Casos de uso concretos para tu negocio o proyecto.',
      'Prompts que se repiten y se guardan.', 'Automatizaciones simples con n8n o Make.',
      'IA agéntica con OpenCode: agentes que ejecutan tareas, no solo responden.'],
    exercise=['Elegí una tarea repetitiva.', 'Escribí el prompt maestro para esa tarea.',
      'Probá OpenCode con una instrucción concreta.', 'Guardá el resultado como plantilla reutilizable.'],
    task='Usar el prompt guardado tres veces esta semana y anotar cuánto tiempo ahorrás.',
    beginner='Arrancás: una sola herramienta, una sola tarea, sin pagar nada.',
    business='Ya operás: automatizá el paso que más horas te consume.'),
  dict(n=3, slug='crecimiento-adquisicion', title='Crecimiento: Adquisición', mins=120,
    obj='Dejar definido un sistema semanal de adquisición con una métrica y una acción repetible.',
    content=['Métricas que importan y cuáles ignorar.', 'Pipeline de ofertas: de la primera venta al sistema completo.',
      'Embudo loop semanal: tráfico → captura → conversación → venta.', 'Prospección y pauta mínima con un solo creativo.',
      'Pasar de vender tiempo a vender sistema.'],
    exercise=['Elegí una métrica simple: comentarios, DMs o llamadas.', 'Definí una acción diaria de 20 minutos.',
      'Elegí un gancho de dolor concreto, no genérico.', 'Armá una tabla de seguimiento de 7 días.'],
    task='Registrar la métrica elegida todos los días durante una semana.',
    beginner='Arrancás: una métrica y una acción diaria alcanzan.',
    business='Ya operás: mirá tu pipeline y ubicá la etapa con más pérdida.'),
  dict(n=4, slug='finanzas-ordenar', title='Finanzas: Ordenar', mins=120,
    obj='Tener números claros: precio, margen y cuánto necesitás vender para un objetivo concreto.',
    content=['Precio por valor, no por horas.', 'Costos ocultos que comen el margen.',
      'Proyección simple: cuánto necesitás vender para ganar X.', 'Dónde reinvertir y dónde no.',
      'Pasarelas de pago y cobros en Whop.'],
    exercise=['Anotá ingresos y gastos de los últimos 30 días.', 'Calculá tu margen por producto o servicio.',
      'Definí un objetivo mensual.', 'Escribí cuántas ventas necesitás para alcanzarlo.'],
    task='Completar la planilla de proyección y revisarla con el precio actual.',
    beginner='Arrancás: registrá ingresos y gastos aunque sean pocos.',
    business='Ya operás: revisá precios y margen por oferta.'),
  dict(n=5, slug='cripto-capital', title='Cripto y capital: Optimizar', mins=120,
    obj='Decidir si cripto aplica a tu caso y, si aplica, tener una regla simple para el excedente.',
    content=['Cripto como vertical opcional, no como pilar obligatorio.',
      'Stablecoins para proteger el excedente.', 'Exchanges y seguridad básica.',
      'Regla 50/30/20 para distribuir ingresos.', 'Cuándo no tocar este tema todavía.'],
    exercise=['Definí si tu caso necesita cripto hoy.', 'Si no aplica, usá la sesión para sistematizar la entrega.',
      'Escribí una regla de distribución del excedente.', 'Anotá qué NO vas a hacer con el dinero.'],
    task='Dejar por escrito la regla de distribución y revisarla en 30 días.',
    beginner='Arrancás: entendé el concepto, sin abrir cuentas ni invertir.',
    business='Ya operás: definí qué porcentaje del excedente se reinvierte y cuál se protege.'),
  dict(n=6, slug='cierre-roadmap', title='Cierre + Roadmap 90 días', mins=120,
    obj='Cerrar el programa con un plan de 90 días priorizado y un siguiente paso concreto.',
    content=['Revisión de avances por área.', 'Quick wins que se pueden aplicar hoy.',
      'Prioridades 30-60-90 días.', 'Próximos pasos y acompañamiento.', 'Cómo convertir el resultado en un caso documentado.'],
    exercise=['Marcá tres avances concretos de las 7 sesiones.', 'Elegí un quick win para esta semana.',
      'Escribí una prioridad para 30, 60 y 90 días.', 'Definí cómo vas a documentar tu caso.'],
    task='Completar el roadmap y enviarlo por WhatsApp para el seguimiento de 30 días.',
    beginner='Arrancás: tu roadmap es de aprendizaje y aplicación básica.',
    business='Ya operás: tu roadmap es de implementación y escala.'),
]


def add_slide(prs, title, bullets, subtitle=None):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    slide.background.fill.solid()
    slide.background.fill.fore_color.rgb = BG
    box = slide.shapes.add_textbox(Inches(0.8), Inches(0.6), Inches(11.7), Inches(1.1))
    tf = box.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = title
    p.font.size = Pt(30)
    p.font.bold = True
    p.font.color.rgb = NEON
    if subtitle:
        p2 = tf.add_paragraph()
        p2.text = subtitle
        p2.font.size = Pt(14)
        p2.font.color.rgb = DIM
    body = slide.shapes.add_textbox(Inches(0.8), Inches(2.0), Inches(11.7), Inches(4.8))
    tf2 = body.text_frame
    tf2.word_wrap = True
    for i, b in enumerate(bullets):
        p = tf2.paragraphs[0] if i == 0 else tf2.add_paragraph()
        p.text = '• ' + b
        p.font.size = Pt(16)
        p.font.color.rgb = WHITE
        p.space_after = Pt(10)
    return slide


for c in CLASES:
    d = ROOT / f"sesion-{c['n']:02d}-{c['slug']}"
    d.mkdir(parents=True, exist_ok=True)

    # Guion docente (contenido exacto)
    det = DETALLE[c['n']]
    timing = det['bloques']
    guion = f"""# Guion docente — Sesión {c['n']} · {c['title']}

**Duración:** {c['mins']} minutos · **Formato:** 1 a 1 · **Grabación:** con consentimiento, vía OBS.

## Objetivo
{c['obj']}

## Apertura literal
{det['apertura']}

## Bloque a bloque (minuto a minuto)
| Minutos | Bloque | Qué hacer y qué decir |
| --- | --- | --- |
""" + '\n'.join(f"| {a} | {b} | {' '.join(x)} |" for a, b, x in timing) + f"""

## Preguntas exactas del docente
""" + '\n'.join(f"- {q}" for q in det['preguntas']) + f"""

## Qué se muestra en pantalla
""" + '\n'.join(f"- {p}" for p in det['pantalla']) + f"""

## Ejemplos reales
""" + '\n'.join(f"- {e}" for e in det['ejemplos']) + f"""

## Contenidos
""" + '\n'.join(f"- {x}" for x in c['content']) + f"""

## Guion literal · bloque conceptual (10-35 min)
{GUION_CONCEPTUAL[c['n']]}
""" + ("""
## Preguntas exactas por modo (Diagnosticador de 5 Áreas)
""" + '\n'.join(
  f"### {modo}\n" + '\n'.join(f"{i+1}. {q}" for i, q in enumerate(qs))
  for modo, qs in det['preguntas_modo'].items()
) if 'preguntas_modo' in det else '') + f"""

## Ejercicio en clase
""" + '\n'.join(f"{i+1}. {x}" for i,x in enumerate(c['exercise'])) + f"""

## Entregable
{det['entregable']}

## Criterio de decisión
{det['criterio']}

## Adaptación por caso
- **Quien arranca:** {sin_prefijo(c['beginner'])}
- **Quien ya opera:** {sin_prefijo(c['business'])}

## Hoja-alumno · campos a completar
""" + '\n'.join(f"- [ ] {f}" for f in det['campos']) + f"""

## Cierre
Decí siempre el mismo CTA: **Escribime SISTEMA**. No ofrezcas otra oferta en esta sesión.

## Tarea y entrega post-sesión
{c['task']} La grabación y la hoja completada se envían en un plazo máximo de 24 horas hábiles.
"""
    (d / 'guion-docente.md').write_text(guion, encoding='utf8')

    # Presentación
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    add_slide(prs, f"Sesión {c['n']} · {c['title']}", [c['obj']], f"Mentoría 5 Pilares · {c['mins']} minutos")
    add_slide(prs, 'Apertura', [det['apertura']])
    add_slide(prs, 'Contenidos', c['content'])
    add_slide(prs, 'Bloque a bloque', [f"{a} · {b}: {' '.join(x)}" for a, b, x in timing])
    add_slide(prs, 'Preguntas exactas', det['preguntas'])
    add_slide(prs, 'Entregable y criterio', [det['entregable'], det['criterio'], c['task'], 'CTA fijo: Escribime SISTEMA'])
    prs.save(str(d / 'presentacion.pptx'))

    # Hoja del alumno
    pdf_path = d / 'hoja-alumno.pdf'
    cv = canvas.Canvas(str(pdf_path), pagesize=A4)
    w, h = A4
    cv.setFillColorRGB(0.04, 0.04, 0.04); cv.rect(0, 0, w, h, fill=1)
    cv.setFillColorRGB(0.65, 1, 0); cv.setFont('Helvetica-Bold', 20)
    cv.drawString(50, h-70, f"Sesion {c['n']} - {c['title']}")
    cv.setFillColorRGB(0.6, 0.6, 0.6); cv.setFont('Helvetica', 10)
    cv.drawString(50, h-92, 'Mentoria 5 Pilares - hoja de trabajo')
    cv.setFillColorRGB(0.95, 0.95, 0.95); cv.setFont('Helvetica-Bold', 12)
    cv.drawString(50, h-130, 'Objetivo')
    cv.setFont('Helvetica', 11)
    text = cv.beginText(50, h-152)
    text.textLines('\n'.join(textwrap.wrap(c['obj'], 95)))
    cv.drawText(text)
    y = h - 210
    cv.setFillColorRGB(0.65, 1, 0); cv.setFont('Helvetica-Bold', 12)
    cv.drawString(50, y, 'Campos para completar en la sesion')
    y -= 26
    cv.setFillColorRGB(0.95, 0.95, 0.95); cv.setFont('Helvetica', 10.5)
    for i, campo in enumerate(det['campos']):
        cv.drawString(50, y, f'{i+1}. {campo}')
        cv.setFillColorRGB(0.25, 0.25, 0.25)
        cv.line(50, y-7, w-50, y-7)
        cv.line(50, y-23, w-50, y-23)
        cv.setFillColorRGB(0.95, 0.95, 0.95)
        y -= 42
    y -= 10
    cv.setFillColorRGB(0.65, 1, 0); cv.setFont('Helvetica-Bold', 12)
    cv.drawString(50, y, 'Tu caso')
    y -= 22
    cv.setFillColorRGB(0.95, 0.95, 0.95); cv.setFont('Helvetica', 10.5)
    for j, txt in enumerate(textwrap.wrap('- Quien arranca: ' + sin_prefijo(c['beginner']), 95)[:2]):
        cv.drawString(50, y - j*15, txt)
    for j, txt in enumerate(textwrap.wrap('- Quien ya opera: ' + sin_prefijo(c['business']), 95)[:2]):
        cv.drawString(50, y - 32 - j*15, txt)
    y -= 74
    cv.setFillColorRGB(0.65, 1, 0); cv.setFont('Helvetica-Bold', 12)
    cv.drawString(50, y, 'Notas')
    cv.setFillColorRGB(0.25, 0.25, 0.25)
    notas = max(2, int((y - 70) // 28))
    for i in range(notas):
        cv.line(50, y-24-i*28, w-50, y-24-i*28)
    cv.setFillColorRGB(0.6, 0.6, 0.6); cv.setFont('Helvetica', 9)
    cv.drawString(50, 40, 'Gonzalo Crecimiento Digital - Mentoría 5 Pilares')
    cv.save()

    # Hoja-alumno editable (autocontenida, guarda en localStorage)
    campos_html = '\n'.join(
        f'<label><span>{i+1}. {html.escape(campo)}</span><textarea rows="2" data-k="c{i}" placeholder="Escribí acá..."></textarea></label>'
        for i, campo in enumerate(det['campos'])
    )
    hoja = f"""<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Hoja-alumno · Sesión {c['n']} · {html.escape(c['title'])}</title>
<style>
*{{margin:0;padding:0;box-sizing:border-box}}body{{background:#0b0b0b;color:#f2f2f2;font-family:Segoe UI,Arial,sans-serif;padding:36px;line-height:1.55}}
.wrap{{max-width:820px;margin:0 auto}}h1{{color:#A6FF00;font-size:30px;margin-bottom:4px}}.sub{{color:#888;font-size:13px;font-family:Consolas,monospace;letter-spacing:.1em}}
h2{{color:#A6FF00;font-size:16px;margin:30px 0 12px;text-transform:uppercase;letter-spacing:.12em}}
.obj{{background:#151515;border:1px solid #2a2a2a;border-radius:6px;padding:16px;margin-top:18px;color:#ddd}}
label{{display:block;margin:16px 0}}label span{{display:block;font-size:15px;font-weight:600;margin-bottom:6px}}
textarea{{width:100%;background:#151515;border:1px solid #333;color:#fff;padding:10px 12px;border-radius:5px;font-family:inherit;font-size:14px;resize:vertical}}
textarea:focus{{outline:none;border-color:#A6FF00}}
.caso,.tarea{{background:#151515;border:1px solid #2a2a2a;border-radius:6px;padding:14px 16px;margin:14px 0;color:#ccc;font-size:14px}}
.caso b,.tarea b{{color:#A6FF00}}
.bar{{display:flex;gap:10px;margin-top:26px;flex-wrap:wrap}}
button{{font-family:Consolas,monospace;font-size:12px;letter-spacing:.1em;text-transform:uppercase;padding:10px 16px;border:1px solid #A6FF00;background:transparent;color:#A6FF00;border-radius:5px;cursor:pointer}}
button:hover{{background:#A6FF00;color:#000}}.gray{{border-color:#444;color:#999}}
.status{{font-family:Consolas,monospace;font-size:11px;color:#666;margin-top:12px}}
@media print{{body{{background:#fff;color:#111}}h1,h2,.caso b,.tarea b{{color:#000}}.obj,.caso,.tarea{{background:#fff;border-color:#bbb}}textarea{{background:#fff;color:#111;border:1px solid #999}}.bar,.status{{display:none}}}}
</style></head><body><div class="wrap">
<div class="sub">// GCD · MENTORÍA 5 PILARES</div>
<h1>Sesión {c['n']} · {html.escape(c['title'])}</h1>
<div class="obj"><b>Objetivo:</b> {html.escape(c['obj'])}</div>
<h2>Campos para completar en la sesión</h2>
{campos_html}
<h2>Tu caso</h2>
<div class="caso"><b>Quien arranca:</b> {html.escape(sin_prefijo(c['beginner']))}<br><br><b>Quien ya opera:</b> {html.escape(sin_prefijo(c['business']))}</div>
<h2>Entregable y tarea</h2>
<div class="tarea"><b>Entregable:</b> {html.escape(det['entregable'])}<br><br><b>Tarea:</b> {html.escape(c['task'])}</div>
<div class="bar"><button onclick="window.print()">Imprimir / Guardar PDF</button><button class="gray" onclick="limpiar()">Limpiar</button></div>
<div class="status" id="st">Guardado automático en este navegador</div>
</div><script>
const KEY='gcd-clase-{c['n']}';
document.querySelectorAll('textarea').forEach(el=>{{el.value=localStorage.getItem(KEY+'-'+el.dataset.k)||'';el.addEventListener('input',()=>localStorage.setItem(KEY+'-'+el.dataset.k,el.value))}});
function limpiar(){{
  if(!confirm('¿Borrar lo escrito en esta hoja?')) return;
  document.querySelectorAll('textarea').forEach(function(el){{
    el.value='';
    localStorage.removeItem(KEY+'-'+el.dataset.k);
  }});
}}
</script></body></html>"""
    (d / 'hoja-alumno-editable.html').write_text(hoja, encoding='utf8')

    # Demo interactivo
    demo = f"""<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Demo · Sesión {c['n']}</title><style>
body{{background:#0a0a0a;color:#f2f2f2;font-family:Arial,sans-serif;padding:40px;max-width:900px;margin:auto}}
h1{{color:#A6FF00;font-size:30px}}p{{color:#999}}textarea,input{{width:100%;background:#171717;border:1px solid #333;color:#fff;padding:12px;margin:12px 0;font-family:Arial}}
button{{background:#A6FF00;color:#000;border:0;padding:12px 20px;font-weight:bold;cursor:pointer}}
pre{{white-space:pre-wrap;background:#171717;border:1px solid #333;padding:20px;margin-top:20px;color:#f2f2f2}}
</style></head><body>
<h1>Sesión {c['n']} · {html.escape(c['title'])}</h1>
<p>{html.escape(c['obj'])}</p>
<label><b>Ejercicio guiado</b></label>
<textarea id="a" rows="4" placeholder="Escribí tu respuesta..."></textarea>
<button onclick="go()">Ver resultado</button>
<pre id="out"></pre>
<script>
function go(){{const v=document.getElementById('a').value.trim();
document.getElementById('out').textContent=v?'Tu punto de partida: '+v.split(' ').slice(0,6).join(' ')+'.\\n\\nSiguiente paso: '+{json.dumps(c['task'], ensure_ascii=False)}: ''
}}
</script></body></html>"""
    (d / 'demo.html').write_text(demo, encoding='utf8')

(ROOT / 'INDICE.md').write_text('# Clases de la Mentoría 5 Pilares\n\n' + '\n'.join(
    f"- **Sesión {c['n']} · {c['title']}** ({c['mins']} min) → `sesion-{c['n']:02d}-{c['slug']}/`"
    for c in CLASES) + '\n\nCada carpeta tiene: `presentacion.pptx`, `guion-docente.md`, `hoja-alumno.pdf` y `demo.html`.\n', encoding='utf8')
print('clases generadas:', len(CLASES))
