# Contenidos exactos de las 7 sesiones de la Mentoría 5 Pilares.
# Consumido por tools/make-clases.py para generar guion docente, hoja-alumno y presentación.

DETALLE = {
  0: {
    'apertura': '«Antes de arrancar te pido consentimiento para grabar la sesión: es solo para que la tengas de reposición, no se comparte con nadie. Hoy no vamos a ver los cinco temas: vamos a sacar un mapa y elegir UNA sola área por la que arrancamos.»',
    'bloques': [
      ('0-5', 'Consentimiento y elección de modo',
       ['Pedir consentimiento explícito y activar OBS (escena Diagnóstico a pantalla completa).',
        'Explicar los dos modos del Diagnosticador: «Estoy arrancando» y «Ya tengo algo en marcha».',
        'Preguntar: «¿Hoy estás construyendo desde cero o ya tenés algo que factura o intentaste vender?»']),
      ('5-20', 'Preguntas en pantalla compartida',
       ['Abrir site/landings/DIAGNOSTICO-5-AREAS.html y compartir pantalla.',
        'Completar juntos el modo elegido, leyendo cada pregunta en voz alta.',
        'Anotar las respuestas tal como las dice el alumno, sin editarlas ni corregirlas.']),
      ('20-40', 'Lectura del mapa y cadena de las 5 áreas',
       ['Mostrar el resultado por área y explicar la secuencia: Marketing atrae → IA acelera → Crecimiento ordena → Finanzas sostiene → Cripto optimiza (si aplica).',
        'Si arranca: leer el orden de aprendizaje que devuelve el HTML y explicar por qué ese orden.',
        'Si ya opera: señalar el área prioritaria y el factor limitante, y por qué las otras áreas quedan en espera.',
        'Frase clave: «No trabajamos las cinco a la vez: una sola área destraba las demás.»']),
      ('40-55', 'Elección del primer paso',
       ['Completar en la hoja: «Arranco por ___ porque ___».',
        'Elegir UNA tarea de 15 minutos, ejecutable hoy, sin herramientas nuevas ni registro en ningún sitio.',
        'Chequear que la tarea sea verificable: «¿Cómo voy a saber que la hice?»']),
      ('55-60', 'Tarea y cierre',
       ['Repetir la tarea y la fecha en que se traerá el resultado.',
        'Cerrar con el CTA único: Escribime SISTEMA. No ofrecer otra oferta en esta sesión.']),
    ],
    'preguntas': [
      '¿Qué vendés o querés vender hoy, en una frase?',
      '¿A quién se lo vendés o a quién querés dirigirte?',
      '¿Cuánto facturaste el último mes, aunque sea cero?',
      '¿De dónde vinieron esos clientes o contactos?',
      '¿Cuántas horas por semana le dedicás al negocio?',
      '¿Qué probaste en los últimos 6 meses y qué resultado dio?',
      '¿Dónde sentís que se te traba hoy?',
    ],
    'preguntas_modo': {
      'Estoy arrancando': [
        'Marketing · ¿Sabés qué es un embudo de captura?',
        'Marketing · ¿Tenés claro a quién le querés vender?',
        'IA · ¿Usaste alguna herramienta de IA?',
        'IA · ¿Sabés qué es un prompt?',
        'Crecimiento · ¿Tenés una lista de contactos o seguidores?',
        'Crecimiento · ¿Medís de algún modo lo que hacés?',
        'Finanzas · ¿Llevás un registro de ingresos y gastos?',
        'Finanzas · ¿Sabés calcular cuánto te cuesta vender algo?',
        'Cripto · ¿Sabés qué es una stablecoin?',
        'Cripto · ¿Tenés cuenta en un exchange o billetera?',
      ],
      'Ya tengo algo en marcha': [
        'Marketing · ¿Tenés claro a quién le vendés?',
        'Marketing · ¿Alguna vez pautaste en Meta Ads o Google?',
        'IA · ¿Usás herramientas de IA en tu día a día?',
        'IA · ¿Sabés escribir prompts efectivos?',
        'Crecimiento · ¿Tenés lista de emails o comunidad propia?',
        'Crecimiento · ¿Medís resultados de lo que hacés?',
        'Finanzas · ¿Llevás control de tus ingresos y gastos?',
        'Finanzas · ¿Tenés al menos un ingreso digital activo?',
        'Cripto · ¿Alguna vez operaste con criptomonedas?',
        'Cripto · ¿Tenés billetera cripto y sabés usarla?',
      ],
    },
    'pantalla': ['site/landings/DIAGNOSTICO-5-AREAS.html (modo elegido)', 'Mapa de resultado por área', 'Hoja-alumno de la Sesión 0'],
    'ejemplos': [
      'Caso propio de Gonzalo: del mayorista de alimentos al mapa de 5 áreas, sin padrino ni capital inicial.',
      'Yamila: antes de invertir en pauta se ordenó el área que frenaba; después vino el retorno.',
    ],
    'entregable': 'Mapa de las 5 áreas + «Arranco por ___ porque ___» + tarea de 15 minutos con fecha.',
    'criterio': 'Si arranca → orden de aprendizaje. Si ya opera → área prioritaria y factor limitante. Nunca las cinco a la vez.',
    'campos': [
      'Modo elegido (arrancando / ya opera)',
      'Área prioritaria u orden de aprendizaje',
      'Frase: «Arranco por ___ porque ___»',
      'Tarea de 15 minutos (ejecutable hoy)',
      'Cómo verifico que la hice',
      'Fecha en que traigo el resultado',
    ],
  },
  1: {
    'apertura': '«Traeme la tarea de 15 minutos. Hoy no hablamos de redes: vamos a dejar escrita UNA persona concreta y un embudo mínimo que pueda empezar a funcionar esta semana.»',
    'bloques': [
      ('0-10', 'Retomo y objetivo',
       ['Revisar la tarea de la Sesión 0 y confirmar el área elegida.',
        'Decir el resultado tangible de hoy: avatar + lead magnet + headline + enlace trackeado.']),
      ('10-35', 'Ideas clave con ejemplos',
       ['«La gente no compra lo que hacés, compra a quién se lo dirigís»: contrastar «emprendedores 25-45» con «Ana, contadora independiente que factura por hora y no logra subir precios».',
        'Embudo mínimo de 4 pasos: lead magnet de una página → landing → formulario → email de entrega.',
        'Copy base: headline de 12 palabras + antes/después + un solo CTA (Escribime SISTEMA).',
        'Mostrar /muestra y el Diagnosticador como ejemplos de lead magnet propio.']),
      ('35-90', 'Taller en vivo sobre el caso del alumno',
       ['Llenar la ficha de avatar: nombre, dolor en sus palabras, qué ya intentó, resultado medible que busca.',
        'Definir un lead magnet de una página: título, qué resuelve y cuánto tarda en consumirse.',
        'Escribir 3 headlines de 12 palabras y elegir uno en voz alta.',
        'Armar el enlace con UTM utm_campaign=fase-confianza&utm_content=sesion01.']),
      ('90-110', 'Revisión y ajustes',
       ['Leer el headline en voz alta y sacar adjetivos o promesas vagas.',
        'Chequear que el dolor esté escrito con las palabras del cliente, no con jerga de marketing.',
        'Confirmar que el lead magnet no requiera servidor ni cuenta nueva si el alumno está arrancando.']),
      ('110-120', 'Tarea y cierre',
       ['Tarea: publicar una pieza con CTA «Escribime SISTEMA» y registrar comentarios y DMs.',
        'CTA de cierre: Escribime SISTEMA.']),
    ],
    'preguntas': [
      '¿Quién es exactamente esa persona? Ponéle nombre.',
      '¿Qué frase usa ella para describir su problema, no qué frase usás vos?',
      '¿Qué intentó ya y por qué no le funcionó?',
      '¿Qué resultado concreto quiere lograr en 30 días?',
      '¿Cuál es el paso del embudo donde hoy se cae más gente?',
    ],
    'pantalla': ['Hoja-alumno de la Sesión 1', 'site/sample-codigo-de-fuga.html (/muestra) como referencia de lead magnet', 'Enlace con UTM armado en vivo'],
    'ejemplos': [
      'Yamila: $200 de pauta → $600 de retorno en 30 días; no fue la pauta, fue el orden previo (avatar + oferta antes de pautar).',
      'Proyecto propio de 30 cuentas/día: el gancho sale del dolor concreto, no de «5 áreas para emprender».',
    ],
    'entregable': 'Ficha de avatar + lead magnet de una página + headline elegido + enlace con UTM.',
    'criterio': 'Un avatar, un lead magnet, un headline. Si hay dos opciones, se elige una y la otra se descarta.',
    'campos': [
      'Nombre y perfil concreto del avatar',
      'Dolor en sus palabras (frase literal)',
      'Qué ya intentó y por qué no funcionó',
      'Resultado medible que busca',
      'Lead magnet: título + qué resuelve',
      'Headline elegido (máx. 12 palabras)',
      'Enlace con UTM campaign=fase-confianza',
      'Métrica de la semana (comentarios o DMs)',
    ],
  },
  2: {
    'apertura': '«Trayé la pieza publicada y los comentarios. Hoy la idea no es usar más IA: es delegar UNA tarea repetitiva y dejarla funcionando.»',
    'bloques': [
      ('0-10', 'Retomo y objetivo',
       ['Revisar comentarios y DMs de la pieza de la Sesión 1.',
        'Resultado tangible: un prompt guardado y una automatización o flujo con OpenCode andando.']),
      ('10-35', 'Ideas clave y stack',
       ['Diferencia: prompt = respuesta; agente = ejecución de tareas paso a paso.',
        'Stack mínimo y cuándo usar cada uno: ChatGPT (redacción), Gemini (documentos), DeepSeek (lógica), Perplexity (fuentes).',
        'Automatización simple: conectar una tarea repetitiva con n8n o Make, sin programar.',
        'OpenCode: agente que investiga, arma contenido, organiza archivos y deja el trabajo listo.']),
      ('35-90', 'Taller en vivo',
       ['Elegir UNA tarea repetitiva del alumno (responder DMs, armar captions, ordenar leads, redactar emails).',
        'Escribir el prompt maestro: rol + contexto del negocio + formato de salida + tono + restricción «sin humo, sin promesas».',
        'Probarlo en vivo con un caso real y ajustarlo una vez.',
        'Abrir OpenCode y darle una instrucción concreta de ejecución sobre un archivo o lista real del alumno.',
        'Guardar el prompt y el flujo como plantilla reutilizable.']),
      ('90-110', 'Revisión con criterio',
       ['Medir tiempo antes y después de la tarea.',
        'Criterio: «Si no ahorra al menos 30 minutos por semana, todavía no lo automatices».',
        'Verificar que el output sea revisable por el alumno, no contenido publicado sin supervisionar.']),
      ('110-120', 'Tarea y cierre',
       ['Tarea: usar el prompt guardado 3 veces esta semana y anotar minutos ahorrados.',
        'CTA de cierre: Escribime SISTEMA.']),
    ],
    'preguntas': [
      '¿Qué tarea hacés todas las semanas y te consume horas sin generar ingresos directos?',
      '¿Cuánto tiempo te lleva hoy esa tarea?',
      '¿Qué parte podés delegar y qué parte necesita tu criterio sí o sí?',
      '¿Dónde guardás hoy los resultados para reutilizarlos?',
    ],
    'pantalla': ['Prompt maestro escrito en vivo', 'OpenCode ejecutando una tarea concreta', 'Plantilla guardada del alumno'],
    'ejemplos': [
      'Gonzalo armando los reels de la fase confianza: guion, voz, subtítulos del VTT y animación, con OpenCode como apoyo.',
      '30 cuentas/día: IA para sistematizar prospección y CRM, no para inventar promesas.',
    ],
    'entregable': 'Prompt maestro guardado + una automatización o flujo agéntico funcionando + registro de tiempo ahorrado.',
    'criterio': 'Una sola tarea, una sola herramienta al principio. Mínimo 30 min ahorrados por semana para mantenerla.',
    'campos': [
      'Tarea repetitiva elegida',
      'Tiempo que consume hoy (min/semana)',
      'Prompt maestro (rol + contexto + formato + tono)',
      'Instrucción ejecutada en OpenCode',
      'Resultado obtenido y tiempo ahorrado',
      'Dónde se guardó la plantilla',
    ],
  },
  3: {
    'apertura': '«Trayé el registro de minutos ahorrados. Hoy pasamos de publicar a tener un sistema semanal de adquisición con una sola métrica.»',
    'bloques': [
      ('0-10', 'Retomo y objetivo',
       ['Revisar el uso del prompt y los minutos ahorrados.',
        'Resultado tangible: una métrica, una acción diaria de 20 minutos y tabla de 7 días.']),
      ('10-35', 'Ideas clave',
       ['Vender horas vs vender sistema: cada cliente nuevo te saca horas; un sistema se arma una vez y sigue laburando.',
        'Pipeline de ofertas usando la escalera real de GCD como ejemplo: $4 → $14 → $24 → $40 → $150.',
        'Métricas que importan: comentarios con SISTEMA, DMs, llamadas, ventas. Se ignoran likes y seguidores.',
        'Embudo loop semanal: tráfico → captura → conversación → venta → post-venta.']),
      ('35-90', 'Taller en vivo',
       ['Elegir UNA métrica: la más cercana a la venta que el alumno ya pueda medir hoy.',
        'Definir una acción diaria de 20 minutos (publicar, prospectar o dar seguimiento).',
        'Elegir un gancho de dolor concreto, no genérico, reutilizando el avatar de la Sesión 1.',
        'Armar la tabla de seguimiento de 7 días: día / acción / número.',
        'Si ya opera: ubicar en el pipeline la etapa con más pérdida y decidir una sola mejora para esa etapa.']),
      ('90-110', 'Revisión y ajustes',
       ['Chequear que la acción diaria sea sostenible 7 días seguidos, no un sprint de un día.',
       'Confirmar que la métrica se pueda anotar en 10 segundos.',
       'Si la pauta aparece, limitarla a un solo creativo y recién después de ordenar la oferta.']),
      ('110-120', 'Tarea y cierre',
       ['Tarea: registrar la métrica elegida todos los días durante una semana.',
        'CTA de cierre: Escribime SISTEMA.']),
    ],
    'preguntas': [
      '¿De dónde vinieron tus últimos 3 clientes o contactos reales?',
      '¿En qué paso del embudo perdés más gente hoy?',
      '¿Qué acción de 20 minutos podés repetir todos los días aunque tengas un mal día?',
      '¿Qué número te dice que hoy hiciste trabajo comercial y no solo «estar ocupado»?',
    ],
    'pantalla': ['Pipeline de ofertas del alumno', 'Tabla de seguimiento de 7 días llenada en vivo', 'Registro de métricas de la campaña activa como referencia'],
    'ejemplos': [
      'Proyecto propio de 30 cuentas al día: prospección → CRM → speech → cierre, sin agencia.',
      'Dato de la cuenta: «Comentá SISTEMA» rindió 59,3 de alcance vs 38,7 sin CTA; un post por día, 64,8 vs 50,4.',
    ],
    'entregable': 'Una métrica + acción diaria de 20 min + gancho de dolor + tabla de 7 días (y etapa a mejorar si ya opera).',
    'criterio': 'Una sola métrica. Si no se puede anotar en 10 segundos, no sirve.',
    'campos': [
      'Métrica elegida (comentarios / DMs / llamadas)',
      'Acción diaria de 20 minutos',
      'Gancho de dolor concreto',
      'Etapa del pipeline con más pérdida (si ya operás)',
      'Registro día a día (7 filas: día / acción / número)',
    ],
  },
  4: {
    'apertura': '«Trayé la tabla de 7 días. Hoy ponemos números a lo que armamos: sin margen claro, escalar es perder más rápido.»',
    'bloques': [
      ('0-10', 'Retomo y objetivo',
       ['Revisar la tabla de la Sesión 3.',
        'Resultado tangible: margen por oferta + objetivo mensual + cuántas ventas hacen falta.']),
      ('10-35', 'Ideas clave',
       ['Separación total: el sueldo personal ≠ el dinero del negocio.',
        'Precio por valor, no por horas; costos ocultos que comen el margen (comisiones, suscripciones, pauta suelta).',
        'Fórmula simple: ventas necesarias = objetivo mensual ÷ margen unitario.',
        'Cobros en Whop y medios digitales; reinversión con criterio, no por impulso.']),
      ('35-90', 'Taller en vivo',
       ['Volcar ingresos y egresos de los últimos 30 días (si no los tiene, estimar con datos reales).',
        'Calcular margen por producto o servicio (precio − costos directos).',
        'Definir un objetivo mensual concreto y alcanzable.',
        'Calcular cuántas ventas necesita para llegar a ese objetivo con el margen actual.',
        'Abrir la Calculadora de Pérdida por Desorden como espejo de lo que cuesta probar sin orden.']),
      ('90-110', 'Revisión y ajustes',
       ['Comparar el precio actual contra los costos reales: ¿aguanta o hay que subirlo / recortar?',
        'Chequear que el objetivo no dependa de vender más horas.',
        'Definir una sola regla de separación de plata a partir de hoy.']),
      ('110-120', 'Tarea y cierre',
       ['Tarea: completar la planilla de proyección y revisarla con el precio actual.',
        'CTA de cierre: Escribime SISTEMA.']),
    ],
    'preguntas': [
      '¿Cuánto entró y cuánto salió del negocio en los últimos 30 días?',
      '¿Qué costos pagás todos los meses y cuáles no aportan a la venta?',
      '¿Cuál es tu margen real por cada oferta?',
      '¿Cuánto querés ganar al mes sin sumar horas?',
      '¿Mezclás hoy plata personal y del negocio en la misma cuenta?',
    ],
    'pantalla': ['Planilla de ingresos y egresos del alumno', 'Calculadora de Pérdida por Desorden', 'Proyección mensual simple'],
    'ejemplos': [
      'Yamila: $200 de pauta → $600 de retorno en 30 días; el margen se definió antes de pautar, no después.',
      'Calculadora de fuga: curso + herramientas + pauta sin orden acumulados en pocos meses.',
    ],
    'entregable': 'Margen por oferta + objetivo mensual + ventas necesarias + regla de separación de plata.',
    'criterio': 'Si el margen no cubre el objetivo con un volumen razonable, se ajusta precio u oferta antes de sumar tráfico.',
    'campos': [
      'Ingresos últimos 30 días',
      'Egresos últimos 30 días (detalle)',
      'Margen por oferta (precio − costos)',
      'Objetivo mensual',
      'Ventas necesarias = objetivo ÷ margen',
      'Regla de separación personal / negocio',
    ],
  },
  5: {
    'apertura': '«Esta sesión es opcional. Antes de hablar de cripto vamos a decidir si hoy aplica a tu caso; si no aplica, la usamos para ordenar tu entrega.»',
    'bloques': [
      ('0-15', 'Decisión: ¿aplica o no?',
       ['Criterio: ingresos recurrentes + finanzas ordenadas + excedente real.',
        'Si falta alguno: responder «hoy no aplica» y pasar al plan B (sistematizar entrega, checklist, delegación con IA).',
        'Sin presión ni promesas de rendimiento.']),
      ('15-45', 'Si aplica: conceptos y seguridad',
       ['Stablecoins como reserva de valor del excedente, no como apuesta.',
        'Exchanges y seguridad básica: 2FA, verificación, no dejar fondos permanentemente en el exchange.',
        'Regla de distribución 50 / 30 / 20 (vivir / reinvertir / reserva).',
        'Énfasis en «qué NO vas a hacer»: no operar con plata que no podés perder, no seguir señales, no creer en rendimientos garantizados.']),
      ('45-90', 'Taller en vivo',
       ['Escribir la regla de distribución del excedente adaptada a los números de la Sesión 4.',
        'Escribir la lista de exclusiones: qué no se toca todavía.',
        'Si no aplica: armar el checklist de entrega repetible y qué paso delegar con IA.']),
      ('90-110', 'Revisión',
       ['Leer la regla en voz alta y confirmar que no afecta la operación del negocio.',
        'Si hay dudas o plazo incierto, postergar la decisión 30 días y anotarlo.']),
      ('110-120', 'Tarea y cierre',
       ['Tarea: dejar la regla (o el checklist de entrega) por escrito y revisarla en 30 días.',
        'CTA de cierre: Escribime SISTEMA.']),
    ],
    'preguntas': [
      '¿Tenés ingresos recurrentes y finanzas ordenadas hoy?',
      '¿Existe un excedente real después de costos e impuestos?',
      '¿Qué porcentaje podés destinar sin afectar la operación?',
      '¿Qué no vas a hacer con ese dinero?',
      'Si hoy no aplica: ¿qué paso de tu entrega se repite y podés sistematizar?',
    ],
    'pantalla': ['Regla 50/30/20 adaptada a los números del alumno', 'Checklist de entrega (plan B)', 'Lista de exclusiones'],
    'ejemplos': [
      'El propio sistema de Gonzalo: Cripto como vertical dentro del mapa, nunca como reemplazo de la oferta.',
      'Decisión de posicionamiento: Cripto es opcional porque aleja a profesionales que reciénorders su negocio.',
    ],
    'entregable': 'Decisión fundada (aplica / no aplica) + regla de distribución del excedente o checklist de entrega + exclusiones.',
    'criterio': 'Sin ingresos recurrentes, finanzas ordenadas y excedente, la sesión se usa para sistematizar entrega.',
    'campos': [
      '¿Aplica cripto hoy? (sí / no) y motivo',
      'Regla de distribución del excedente (50/30/20 o adaptada)',
      'Qué NO voy a hacer con el dinero',
      'Si no aplica: paso de entrega a sistematizar',
      'Fecha de revisión (30 días)',
    ],
  },
  6: {
    'apertura': '«Llegamos al cierre. No vamos a hablar de todo lo que vimos: vamos a comparar tu mapa de la Sesión 0 con lo que pasó y dejar un plan de 90 días.»',
    'bloques': [
      ('0-15', 'Comparación contra la Sesión 0',
       ['Abrir el mapa de la Sesión 0 y el mapa actual.',
        'Marcar qué área se movió, cuál sigue igual y cuál cambió de prioridad.',
        'Nombrar tres avances concretos con evidencia (pieza publicada, prompt guardado, margen calculado, métrica registrada).']),
      ('15-40', 'Quick wins',
       ['Elegir UNA acción que se puede ejecutar hoy en menos de 30 minutos.',
        'Confirmar que depende del alumno, no de otra persona ni de una herramienta nueva.']),
      ('40-90', 'Roadmap 30 / 60 / 90 días',
       ['30 días: una prioridad + una acción semanal + una métrica.',
        '60 días: consolidar lo que empezó y corregir lo que no funcionó.',
        '90 días: siguiente nivel de la oferta o del sistema, según el caso.',
        'Si arranca: roadmap de aprendizaje y aplicación básica. Si ya opera: roadmap de implementación y escala.']),
      ('90-110', 'Documentación del caso',
       ['Definir cómo registrar el resultado: antes / después / número / plazo / nombre.',
        'Avisar que el soporte por WhatsApp sigue activo 30 días y el horario es L–V 10–18 h.']),
      ('110-120', 'Tarea y cierre',
       ['Tarea: completar el roadmap y enviarlo por WhatsApp para el seguimiento de 30 días.',
        'CTA de cierre: Escribime SISTEMA.']),
    ],
    'preguntas': [
      '¿Qué área del mapa de la Sesión 0 se movió de verdad?',
      '¿Cuál sigue trabada y por qué?',
      '¿Qué acción podés hacer hoy en 30 minutos que deje una huella?',
      '¿Qué número vas a mirar en 30 días para saber si avanzaste?',
      '¿Qué evidencia tenés para contar tu caso con antes y después?',
    ],
    'pantalla': ['Mapa de la Sesión 0 vs mapa actual', 'Roadmap 30-60-90 días completado en vivo', 'Plantilla de documentación de caso'],
    'ejemplos': [
      'Yamila como formato de caso: número antes, número después, qué se ordenó primero.',
      'Proyecto propio de 30 cuentas/día como ejemplo de sistema sostenido sin equipo.',
    ],
    'entregable': 'Roadmap 30-60-90 días por escrito + quick win + plan para documentar el caso.',
    'criterio': 'Una prioridad por etapa y una sola métrica de seguimiento. Nada de listas de 20 tareas.',
    'campos': [
      'Tres avances concretos de las 7 sesiones',
      'Área que se movió / área que sigue trabada',
      'Quick win para hoy (≤ 30 min)',
      'Prioridad 30 días + métrica',
      'Prioridad 60 días + métrica',
      'Prioridad 90 días + métrica',
      'Cómo documento mi caso (antes / después / número / plazo)',
    ],
  },
}

# Guion literal del bloque conceptual (10-35 min) por sesion.
GUION_CONCEPTUAL = {
  0: """**10-20 · Elección de modo**
«Antes de mirar números, elegí por dónde arrancamos. Si hoy estás construyendo desde cero, elegís "Estoy arrancando": acá no se trata de puntuar tu negocio, sino de ordenar por dónde aprender. Si ya tenés algo en marcha —aunque sea un cliente, un emprendimiento o un servicio que ya cobrás— elegís "Ya tengo algo en marcha": ahí buscamos el área que hoy te frena. No hay modo mejor ni peor: hay uno que describe tu situación real.»

**20-35 · La cadena de las 5 áreas**
«Estas cinco áreas no son cinco cursos sueltos. Son engranajes. Marketing atrae: si nadie sabe lo que hacés, no hay nada que ordenar. IA acelera: sirve para producir más rápido lo que ya sabés que funciona, no para inventar un negocio. Crecimiento ordena la oferta y la adquisición. Finanzas sostiene: sin margen, escalar es perder más rápido. Y Cripto optimiza el excedente, si alguna vez llegás a tenerlo. Por eso no trabajamos las cinco a la vez: si una se traba, las demás no arrancan. Hoy vamos a salir con UNA sola área y una tarea de quince minutos.»""",

  1: """**10-22 · Avatar de una persona**
«La mayoría hablale a "emprendedores de 25 a 45 años" y se pregunta por qué no le vende a nadie. Eso no es un avatar: es un público estadístico. Un avatar es una persona con nombre. Ana, contadora independiente, factura por hora, tiene dos clientes y no se anima a subir precios. Cuando escribís para Ana, escribís para alguien. Cuando escribís para "emprendedores", escribís para nadie. Fijate en la diferencia entre decir "querés más clientes" y decir "estás cansada de que cada cliente nuevo te saque una hora y no sepas cómo cobrar más". La segunda frase la escribió Ana, no un libro de marketing.»

**22-35 · Embudo mínimo y copy**
«No necesitás una plataforma compleja. El embudo mínimo tiene cuatro pasos: un lead magnet de una página, una landing que lo ofrece, un formulario y un email que lo entrega. Podés usar /muestra o el Diagnosticador como ejemplo: algo que se resuelve en dos minutos, sin registro innecesario. Y el copy tampoco necesita ser sofisticado: una headline de doce palabras, una historia de antes y después, y un solo CTA. Si ponés tres CTA, no tenés ninguno. Hoy el CTA es siempre el mismo: Escribime SISTEMA.»""",

  2: """**10-22 · Prompt vs agente**
«Hasta acá usamos la IA como un chat: le pedimos algo y nos devuelve una respuesta. Eso ya suma, pero todavía depende de que vos copies, pegues y sigas laburando. La diferencia con un agente es la ejecución. Un agente toma una instrucción, investiga, arma el contenido, organiza archivos y deja el trabajo listo en una carpeta. Yo laburo así con OpenCode: delego lo repetitivo y pongo el criterio en lo que se publica. No es magia ni reemplaza tu mirada: es la forma de que una sola persona opere como un equipo chico.»

**22-35 · Stack y automatización**
«No necesitás diez herramientas. ChatGPT para redacción, Gemini para documentos, DeepSeek para lógica, Perplexity cuando necesitás fuentes verificadas. Y una sola automatización con n8n o Make para conectar la tarea que más se repite. La regla es simple: si no te ahorra al menos treinta minutos por semana, todavía no la automatices. Un prompt guardado que usás tres veces vale más que diez prompts que probaste una.»""",

  3: """**10-22 · Vender horas vs vender sistema**
«Cobrar por hora tiene un techo muy duro: cada cliente nuevo te saca una hora, y llegás a un punto donde no podés agarrar más trabajo sin quemarte. Un sistema funciona al revés: lo armás una vez y sigue produciendo cuando no estás sentado frente al cliente. Mirá la escalera de GCD: entrás con una herramienta de cuatro dólares, pasás a la guía de catorce, después a una sesión, y recién al acompañamiento completo. Cada escalón tiene un resultado cerrado y te deja preparado para el siguiente. Eso es un pipeline, no una lista de productos sueltos.»

**22-35 · Una métrica, una acción**
«De todas las métricas que podés mirar, hoy elegimos UNA. No likes, no seguidores: comentarios con SISTEMA, DMs, llamadas o ventas, la que esté más cerca del dinero y puedas anotar en diez segundos. Y una sola acción diaria de veinte minutos que puedas repetir aunque tengas un mal día. Siete días seguidos de esa acción te dicen más que un mes de estrategia en una planilla.»""",

  4: """**10-22 · Separación y margen**
«Primera regla, no negociable: la plata del negocio no es tu plata personal. Si mezclás, nunca vas a saber si el negocio gana o pierde. Segunda: el precio no sale de cuántas horas te llevó, sale del valor y de los costos que tiene sostenerlo. Comisiones, suscripciones, pauta suelta, herramientas que pagás y no usás: todo eso come margen en silencio. Un negocio con margen claro puede decidir; uno sin margen solo trabaja más.»

**22-35 · La cuenta que manda**
«La proyección es una división simple: objetivo mensual dividido por margen unitario. Si querés ganar mil dólares y tu margen por venta es de cincuenta, necesitás veinte ventas. No veinte clientes nuevos ni veinte horas más: veinte ventas. Y si el precio actual no aguanta ese margen, el problema no es el tráfico: es el precio o la oferta. Antes de invertir más, mirá la Calculadora de Pérdida: lo que ya gastaste probando sin orden probablemente alcanzaba para haber armado esto mucho antes.»""",

  5: """**10-22 · ¿Aplica o no aplica?**
«Antes de hablar de cripto, vamos a decidir si hoy tiene sentido en tu caso. Aplica recién cuando tenés tres cosas: ingresos recurrentes, finanzas ordenadas y un excedente real después de costos e impuestos. Si falta alguna, no es un atraso: es prioridad. En ese caso usamos la sesión para sistematizar tu entrega y delegar lo repetitivo, que es lo que hoy mueve la aguja. Y si aplica, tampoco vamos a hablar de rendimientos: hablamos de proteger el excedente con stablecoins y de una regla de distribución.»

**22-35 · Seguridad y regla**
«La regla 50/30/20 es un punto de partida: cincuenta para vivir y operar, treinta para reinvertir en lo que ya funciona, veinte para reserva. Lo importante no es el porcentaje exacto, es que esté escrito antes de que entre el dinero. Y la lista de exclusiones vale más que cualquier recomendación: no operes con plata que no podés perder, no sigas señales de terceros, no creas en rendimientos garantizados. Anotá qué NO vas a hacer, y volvemos a revisarlo en treinta días.»""",

  6: """**10-22 · Comparar contra el mapa**
«Abrimos el mapa de la Sesión 0 y lo comparamos con el de hoy. No para festejar todo lo que hicimos, sino para ver qué área se movió de verdad y cuál sigue trabada. Marcá tres avances concretos con evidencia: una pieza publicada, un prompt guardado, un margen calculado, una métrica registrada siete días. Si no hay evidencia, no es avance: es intención. Y está bien que un área siga igual: para eso salimos con una sola prioridad, no con cinco.»

**22-35 · Un quick win y el roadmap**
«Elegí UNA acción que podés hacer hoy en menos de treinta minutos, que dependa de vos y no requiera herramienta nueva. Después armamos el roadmap en tres etapas: treinta días para consolidar lo que empezó, sesenta para corregir lo que no funcionó, noventa para el siguiente nivel. Una prioridad y una métrica por etapa. Si estás arrancando, tu roadmap es de aprendizaje y aplicación básica; si ya operás, es de implementación y escala. Y dejamos escrito cómo vas a documentar tu caso: antes, después, número y plazo, para que tu resultado se convierta en prueba.»"""
}
