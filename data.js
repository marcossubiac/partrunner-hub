// ===== CASAS =====
const HOUSES = [
  {
    id: 'halcon',
    name: 'La Legión de los Halcones',
    emoji: '🦅',
    lema: 'Precisión sobre todas las cosas',
    quadrant: 'Diamante — Alto Valor / Bajo Volumen',
    color: 'halcon',
    description: 'Manejan clientes Diamante. Son la élite que no puede permitirse un solo error. Su recurso más valioso es la calidad, no la cantidad.',
    profile: ['Precisión Letal: enfoque en 100% de cumplimiento', 'Visión de Altura: anticipar riesgos en cuentas de alto margen', 'Guardianes del Valor: calidad sobre cantidad'],
    clients: ['Elektra', 'Walmart', 'Sams', 'Office Depot', 'Carso T1', 'Speediance', 'Dinámica Fílmica', 'Decathlon', 'Luuna', 'Logisfashion']
  },
  {
    id: 'dragon',
    name: 'El Clan de los Dragones',
    emoji: '🐉',
    lema: 'Poder en cada movimiento',
    quadrant: 'Estrella — Alto Volumen / Alto Valor',
    color: 'dragon',
    description: 'Lideran el cuadrante Estrella. Es donde reside el poder, el crecimiento y la dominación del mercado. Su éxito define el éxito de la compañía.',
    profile: ['Fuerza Dominante: motor de crecimiento sostenido', 'Resiliencia de Fuego: soportan presión de clientes más exigentes', 'Liderazgo: referente estratégico del negocio'],
    clients: ['Amazon', 'Sodimac']
  },
  {
    id: 'lobo',
    name: 'La Manada de los Lobos',
    emoji: '🐺',
    lema: 'La fuerza es la unión',
    quadrant: 'Motor — Alto Volumen / Valor Moderado',
    color: 'lobo',
    description: 'Gestionan el Motor operativo. Son la base que mantiene la maquinaria en movimiento constante. Su fuerza está en la manada, no en el individuo.',
    profile: ['Eficiencia Colectiva: la clave es la escala', 'Resistencia: los más trabajadores y constantes', 'Sincronía: operan como un reloj para que el flujo nunca se detenga'],
    clients: ['Mercado Libre']
  },
  {
    id: 'zorro',
    name: 'La Estirpe de los Zorros',
    emoji: '🦊',
    lema: 'Astucia para la victoria',
    quadrant: 'Optimización — Bajo Valor / Bajo Volumen',
    color: 'zorro',
    description: 'El equipo de los estrategas. Expertos en "hacer más con menos". Tienen el reto más intelectual: convertir lo incierto en rentable.',
    profile: ['Maestros de la Optimización: convertir lo incierto en rentable', 'Ingenio Estratégico: consolidación de rutas y negociación inteligente', 'Transformadores: analizar si una cuenta debe evolucionar'],
    clients: ['Rappi Turbo', 'Coppel', 'APYMSA', '99 Minutos']
  }
];

// ===== CLIENTES =====
const CLIENTS = [
  // ===== DRAGONES =====
  {
    name: 'Amazon',
    house: 'dragon',
    kam: 'Humberto',
    gmv: '$5,425,913',
    routes: 1700,
    summary: 'Cuenta más grande. Tendencia $5.4M/mes. ~78 rutas/día. Cuenta X-Grande. KAM: Humberto.',
    keyPoints: [
      'Tendencia mensual: $5.4M (vs $8M mes más alto — -33%)',
      '~78 rutas/día promedio (Mar 2026)',
      'Revenue -9% vs último mes',
      'Forecast: $6.5M — cumplimiento 19%',
      'Product review pendiente'
    ],
    challenges: ['Facturación compleja con múltiples Project IDs', 'Revenue -33% vs máximo histórico', 'Coordinación multi-almacén']
  },
  {
    name: 'Sodimac',
    house: 'dragon',
    kam: 'Jorge',
    gmv: '$991,760',
    routes: 154,
    summary: 'Cuenta Grande. Tendencia $991K/mes. ~7 rutas/día. Alto valor por ruta. KAM: Jorge.',
    keyPoints: [
      'Tendencia mensual: $991K (vs $1.17M máximo — -16%)',
      '~7 rutas/día promedio',
      'Revenue +25% vs último mes',
      'Forecast: $1.1M — cumplimiento 20%',
      'Contacto para Product Review 11 Mar — sin respuesta'
    ],
    challenges: ['Logística de productos pesados/voluminosos', 'Cero margen de error', 'Product Review sin agendar']
  },
  // ===== LOBOS =====
  {
    name: 'Mercado Libre',
    house: 'lobo',
    kam: 'Diego',
    gmv: '$5,496,568',
    routes: 1826,
    summary: 'Segunda cuenta por volumen. Tendencia $5.5M/mes. ~83 rutas/día. X-Grande. KAM: Diego.',
    keyPoints: [
      'Tendencia mensual: $5.5M (vs $6.7M máximo — -18%)',
      '~83 rutas/día promedio (Mar 2026)',
      'Revenue +9% vs último mes — creciendo',
      'Forecast: $5.6M — cumplimiento 22%',
      'Product Review pendiente'
    ],
    challenges: ['Alta rotación de conductores', 'Volumen constante exige eficiencia operativa', 'Product Review sin agendar']
  },
  // ===== ZORROS =====
  {
    name: 'Rappi Turbo',
    house: 'zorro',
    kam: 'Humberto',
    gmv: '$925,628',
    routes: 138,
    summary: 'Cuenta Grande. Tendencia $925K/mes. ~6 rutas/día. Entregas express. KAM: Humberto.',
    keyPoints: [
      'Tendencia mensual: $925K (vs $3.3M máximo — -72%)',
      '~6 rutas/día promedio — caída significativa de volumen',
      'Revenue -10% vs último mes',
      'Forecast: $525K — cumplimiento 40% (sobrecumple)',
      'Product Review pendiente'
    ],
    challenges: ['Caída masiva vs máximo histórico (-72%)', 'Velocidad de entrega como KPI crítico']
  },
  {
    name: 'Coppel',
    house: 'zorro',
    kam: 'Jorge',
    gmv: '$326,537',
    routes: 127,
    summary: 'Cuenta Mediana. Tendencia $326K/mes. ~6 rutas/día. KAM: Jorge.',
    keyPoints: [
      'Tendencia mensual: $326K (vs $573K máximo — -43%)',
      '~6 rutas/día promedio',
      'Revenue +4% vs último mes — estable',
      'Forecast: $380K — cumplimiento 20%',
      'Contacto para Product Review 9 Mar — sin respuesta'
    ],
    challenges: ['Rentabilidad por ruta a optimizar', 'Revenue significativamente debajo de máximo']
  },
  {
    name: 'APYMSA',
    house: 'zorro',
    kam: 'Jorge',
    gmv: '$113,520',
    routes: 22,
    summary: 'Cuenta Chica. Tendencia $113K/mes. Autopartes. KAM: Jorge.',
    keyPoints: [
      'Tendencia mensual: $113K (vs $233K máximo — -51%)',
      'Revenue +13% vs último mes',
      'Forecast: $125K — cumplimiento 21%',
      'Product Review agendada: 17 Mar 10am'
    ],
    challenges: ['Productos especializados (autopartes)', 'Revenue -51% vs máximo histórico']
  },
  {
    name: '99 Minutos',
    house: 'zorro',
    kam: 'Diego',
    gmv: '$0',
    routes: 1,
    summary: 'Cuenta Chica. Sin revenue actual. ~1 ruta esporádica. KAM: Diego.',
    keyPoints: [
      'Sin revenue en marzo (vs $554K mes más alto — caída total)',
      'Volumen prácticamente nulo',
      'Último mes: $42K',
      'Product Review pendiente'
    ],
    challenges: ['Cuenta con operación casi detenida', 'Evaluar continuidad']
  },
  // ===== HALCONES =====
  {
    name: 'Elektra',
    house: 'halcon',
    kam: 'Humberto',
    gmv: '$427,064',
    routes: 83,
    summary: 'Cuenta Mediana. Tendencia $427K/mes. ~4 rutas/día. Alto valor por ruta. KAM: Humberto.',
    keyPoints: [
      'Tendencia mensual: $427K (vs $2.4M máximo — -82%)',
      '~4 rutas/día promedio',
      'Revenue +45% vs último mes — crecimiento fuerte',
      'Forecast: $300K — cumplimiento 32% (sobrecumple)',
      'Product Review pendiente'
    ],
    challenges: ['Diversidad de productos (electrónicos, muebles)', 'Revenue muy debajo de máximo histórico']
  },
  {
    name: 'Walmart',
    house: 'halcon',
    kam: 'Diego',
    gmv: '$602,448',
    routes: 116,
    summary: 'Cuenta Mediana. Tendencia $602K/mes. ~5 rutas/día. KAM: Diego.',
    keyPoints: [
      'Tendencia mensual: $602K (vs $700K máximo — -14%)',
      '~5 rutas/día promedio',
      'Revenue +34% vs último mes — recuperando',
      'Forecast: $636K — cumplimiento 22%',
      'Product Review pendiente'
    ],
    challenges: ['Matching de conductores', 'Coordinación con múltiples CEDIs']
  },
  {
    name: 'Sams',
    house: 'halcon',
    kam: 'Diego',
    gmv: '$88,000',
    routes: 44,
    summary: 'Cuenta Chica. Tendencia $88K/mes. ~2 rutas/día. KAM: Diego.',
    keyPoints: [
      'Tendencia mensual: $88K (vs $78K máximo — +12% nuevo récord)',
      '~2 rutas/día promedio',
      'Revenue +26% vs último mes',
      'Forecast: $100K — cumplimiento 20%'
    ],
    challenges: ['Volumen bajo', 'Consolidación de rutas con otras cuentas Halcones']
  },
  {
    name: 'Office Depot',
    house: 'halcon',
    kam: 'Humberto',
    gmv: '$47,520',
    routes: 0,
    summary: 'Cuenta Chica. Tendencia $47K/mes. Sin rutas activas en marzo. KAM: Humberto.',
    keyPoints: [
      'Tendencia mensual: $47K (vs $261K máximo — -82%)',
      'Sin rutas en Ops Update de marzo',
      'Revenue -64% vs último mes',
      'Forecast: $50K — cumplimiento 22%'
    ],
    challenges: ['Caída masiva de volumen', 'Sin operación activa en marzo']
  },
  {
    name: 'Carso T1',
    house: 'halcon',
    kam: 'Jorge',
    gmv: '$154,440',
    routes: 83,
    summary: 'Cuenta Chica. Tendencia $154K/mes. ~4 rutas/día. KAM: Jorge.',
    keyPoints: [
      'Tendencia mensual: $154K (vs $223K máximo — -31%)',
      '~4 rutas/día promedio',
      'Revenue +94% vs último mes — crecimiento explosivo',
      'Forecast: $155K — cumplimiento 23%',
      'Contacto para Product Review 11 Mar — sin respuesta'
    ],
    challenges: ['Cuenta en crecimiento — aprovechar momentum']
  },
  {
    name: 'Dinámica Fílmica',
    house: 'halcon',
    kam: 'Diego',
    gmv: '$127,160',
    routes: 11,
    summary: 'Cuenta Chica. Tendencia $127K/mes. Operación esporádica. KAM: Diego.',
    keyPoints: [
      'Tendencia mensual: $127K (vs $272K máximo — -53%)',
      'Revenue +11% vs último mes',
      'Forecast: $165K — cumplimiento 18%',
      'Product Review: buscando espacio para reunión'
    ],
    challenges: ['Operación intermitente', 'Revenue -53% vs máximo']
  },
  {
    name: 'Speediance',
    house: 'halcon',
    kam: 'Jorge',
    gmv: '$28,160',
    routes: 39,
    summary: 'Cuenta Chica. Tendencia $28K/mes. ~2 rutas/día. KAM: Jorge.',
    keyPoints: [
      'Tendencia mensual: $28K (vs $55K máximo — -49%)',
      '~2 rutas/día promedio (creciendo)',
      'Revenue -31% vs último mes',
      'Forecast: $50K — cumplimiento 13%',
      'Cliente de vacaciones hasta abril — Product Review postergada'
    ],
    challenges: ['Cumplimiento más bajo del portafolio (13%)', 'Bajo volumen']
  },
  {
    name: 'Decathlon',
    house: 'halcon',
    kam: 'Laura',
    gmv: '$106,480',
    routes: 11,
    summary: 'Cuenta Chica nueva. Tendencia $106K/mes. Crecimiento explosivo. KAM: Laura.',
    keyPoints: [
      'Tendencia mensual: $106K — cuenta nueva sin historial',
      'Revenue +792% vs último mes — ramping up',
      'Forecast: $90K — cumplimiento 27% (sobrecumple)',
      'Product Review pendiente'
    ],
    challenges: ['Onboarding operativo', 'Estabilizar volumen']
  },
  {
    name: 'Luuna',
    house: 'halcon',
    kam: 'Laura',
    gmv: '$0',
    routes: 6,
    summary: 'Cuenta Chica nueva. Sin revenue tendencia. Operación en arranque. KAM: Laura.',
    keyPoints: [
      'Último mes: $17.5K — operación muy temprana',
      '~1 ruta esporádica en marzo',
      'Forecast: $75.5K',
      'Product Review pendiente'
    ],
    challenges: ['Cuenta en arranque', 'Pendiente estabilizar operación']
  },
  {
    name: 'Logisfashion',
    house: 'halcon',
    kam: 'Laura',
    gmv: '$0',
    routes: 0,
    summary: 'Cuenta Chica nueva. Sin operación activa en marzo. KAM: Laura.',
    keyPoints: [
      'Último mes: $6K — operación muy incipiente',
      'Sin rutas en Ops Update de marzo',
      'Forecast: $54K',
      'Sin Product Review agendada'
    ],
    challenges: ['Cuenta sin operación activa', 'Pendiente arranque real']
  }
];

// ===== PIPELINE (nuevos clientes) =====
const PIPELINE = [
  { name: 'Palacio de Hierro', status: 'Contrato firmado', detail: 'KAM: Laura. Inicio Mar 23. Forecast $75K→$1.26M. Potencial top account.', days: null },
  { name: 'Flekk', status: 'En proceso de inicio', detail: 'KAM: Laura. Inicio Mar 16. Forecast $23K→$70K.', days: null },
  { name: 'Sony', status: 'Contrato firmado', detail: 'KAM: Laura. Firmado por PR, espera legal US. Inicio Apr. Forecast $49K→$98K.', days: null },
  { name: 'Estafeta', status: 'En proceso de alta', detail: 'En proceso avanzado. Inicio estimado Apr.', days: null },
  { name: 'UPS', status: 'En pipeline', detail: 'Etapa inicial.', days: null },
  { name: 'FedEx', status: 'Etapa contractual', detail: 'Pruebas piloto pendientes.', days: null },
  { name: 'Home Depot', status: 'Etapa contractual', detail: 'En proceso contractual.', days: null },
  { name: 'Samsung', status: 'Pausa', detail: 'Onboarding pendiente reanudación.', days: null }
];

// ===== REUNIONES =====
const MEETINGS = [
  { name: 'Ops Leadership — Inicio de Semana', who: 'Líderes de cada Casa', lead: 'Dirección Ops', freq: '1/semana (Lun)', active: true, desc: 'Líderes de cada casa elevan temas operativos clave, prioridades y bloqueos de la semana' },
  { name: 'Ops Leadership — Cierre de Semana', who: 'Líderes de cada Casa', lead: 'Dirección Ops', freq: '1/semana (Vie)', active: true, desc: 'Review de la semana, resolución de temas pendientes, prep para la siguiente' },
  { name: 'Weekly Leadership', who: 'Leaders (All Teams)', lead: 'Dirección & Leaders', freq: '1/semana (Mié)', active: true, desc: 'Cada líder presenta KPIs semanales y mensuales (Target vs Actual)' },
  { name: 'OPS:Sales MX', who: 'Ops, Supply, Commercial', lead: 'Commercial/Ops Leader', freq: '1/semana (Lun)', active: true, desc: 'Resumen general de todas las cuentas entre equipos' },
  { name: 'KAM Sessions (1 por KAM)', who: 'KAM individual + Ops', lead: 'KAM', freq: '1/semana c/u', active: true, desc: 'Sesión dedicada por KAM donde se revisan temas operativos de sus cuentas específicas' },
  { name: 'Análisis de Oportunidad', who: 'Ops, Supply, Commercial, Pricing', lead: 'Commercial/Pricing', freq: 'As needed', active: true, desc: 'Evaluar con data si se continúa con una oportunidad nueva o existente' },
  { name: 'Product Liveops', who: 'Liveops, Product', lead: 'Product/Ops', freq: '1/semana (Mié)', active: true, desc: 'Updates de producto para equipo de operaciones en vivo' },
  { name: 'Product Supply', who: 'Supply, Product', lead: 'Product/Supply', freq: '1/semana (Mié)', active: true, desc: 'Updates de producto para equipo de supply' },
  { name: 'All Hands', who: 'Todos', lead: 'Dirección & Leaders', freq: '1/mes', active: true, desc: 'Recap del mes, KPIs y próximos pasos' }
];

// ===== MANDAMIENTOS =====
const MANDAMIENTOS = [
  {
    num: 'I',
    title: 'La velocidad es tu nueva ventaja',
    content: 'Lo que antes tomaba una semana, ahora se puede hacer en horas. No es exageración — es el nuevo estándar. Si un reporte, un análisis o un borrador te toma más de lo necesario, pregúntate: ¿puedo usar IA para esto?',
    callout: { type: 'info', text: 'Ejemplo real: un análisis de KPIs por cuenta que tomaba medio día, con el prompt correcto se hace en 15 minutos.' }
  },
  {
    num: 'II',
    title: 'Tu curiosidad es tu superpoder',
    content: 'No necesitas ser experto en tecnología. Las preguntas correctas valen más que el conocimiento de memoria. La IA es tan buena como las preguntas que le hagas. Experimenta, prueba, equivócate — así se aprende.'
  },
  {
    num: 'III',
    title: 'Eres dueño de tu área',
    content: 'La IA es tu equipo de apoyo, no tu reemplazo. Tú tienes el contexto, la relación con el cliente, el conocimiento del terreno. La IA amplifica tu capacidad, pero las decisiones son tuyas.',
  },
  {
    num: 'IV',
    title: 'Nunca te conformes con el primer resultado',
    content: 'La IA mejora cuando le das feedback. Si el primer resultado no es perfecto, no lo aceptes — dile qué cambiar. "Hazlo más corto", "Agrega números", "Cambia el tono". Iterar es parte del proceso.',
    callout: { type: 'warning', text: 'La IA evoluciona cada semana. Lo que no podía hacer ayer, quizás hoy sí puede. Mantente actualizado.' }
  },
  {
    num: 'V',
    title: 'No inventarás datos',
    content: 'La IA puede inventar números, nombres y hechos que suenan reales. Se llaman "alucinaciones". SIEMPRE verifica datos críticos antes de compartirlos. Si un número es importante, confirma con la fuente real.',
    callout: { type: 'danger', text: 'Regla de oro: si un dato va a un cliente, a Yosh, o a un reporte oficial — verifícalo. Siempre.' }
  },
  {
    num: 'VI',
    title: 'La IA es tu herramienta diaria',
    content: 'No es para usar "de vez en cuando" o "cuando tenga tiempo". Es como tu email o tu teléfono — úsala todos los días. Para resumir, analizar, redactar, investigar. Entre más la uses, más valor le sacas.'
  },
  {
    num: 'VII',
    title: 'Primero lo simple, después lo complejo',
    content: 'No intentes automatizar todo el primer día. Empieza con lo básico: resumir un correo, analizar una tabla, redactar un mensaje. Una vez que domines lo simple, pasa a lo avanzado.',
    callout: { type: 'info', text: 'Tip para principiantes: empieza con "Resúmeme este texto en 5 bullets". Así de simple.' }
  },
  {
    num: 'VIII',
    title: 'Protege la información sensible',
    content: 'No todo se puede compartir con cualquier herramienta de IA. Datos de clientes, información financiera, contratos — solo en herramientas internas o aprobadas. Si tienes duda, pregunta antes de pegar.',
    callout: { type: 'danger', text: 'Test rápido: ¿le enviarías ese dato por WhatsApp a un desconocido? Si la respuesta es no, no lo pegues en una IA externa.' }
  },
  {
    num: 'IX',
    title: 'Comparte lo que descubras',
    content: 'Si encuentras un prompt que te ahorra tiempo, un truco que funciona, una forma nueva de resolver algo — compártelo con el equipo. El conocimiento compartido multiplica el impacto.',
  },
  {
    num: 'X',
    title: 'Lidera con el ejemplo',
    content: 'No esperes a que alguien te diga qué hacer con IA. Úsala, propón, mejora. La adopción tecnológica en Partrunner no viene de un área de TI — viene de cada persona que decide hacer las cosas mejor.'
  }
];

// ===== PROMPTS =====
const PROMPTS = [
  {
    title: 'Resumir un reporte semanal de operaciones',
    area: 'general',
    description: 'Cuando recibes un reporte largo de KPIs o un update operativo y necesitas el resumen ejecutivo.',
    prompt: `Analiza el siguiente reporte operativo semanal de Partrunner y genera un resumen ejecutivo con:

1. **Top 3 métricas clave** con su valor actual vs objetivo
2. **Alertas** — cualquier métrica por debajo del objetivo o con tendencia negativa
3. **Wins de la semana** — logros o métricas que mejoraron
4. **Decisiones pendientes** — temas que requieren acción inmediata
5. **Recomendaciones** — 2-3 acciones concretas para la próxima semana

Formato: bullets concisos, máximo 1 página. Incluye números exactos.

REPORTE:
[PEGA EL REPORTE AQUÍ]`
  },
  {
    title: 'Analizar KPIs de una cuenta por casa',
    area: 'operaciones',
    description: 'Para preparar revisiones por cuenta o QBRs internos.',
    prompt: `Eres un analista de operaciones de logística. Analiza los siguientes datos de la cuenta [NOMBRE DEL CLIENTE] de Partrunner:

Contexto:
- Casa: [HALCONES/DRAGONES/LOBOS/ZORROS]
- Cuadrante: [Alto Valor-Bajo Volumen / Alto Valor-Alto Volumen / etc.]

Datos:
[PEGA DATOS AQUÍ: rutas, GMV, incidencias, cumplimiento, etc.]

Genera:
1. **Health Score** de la cuenta (1-10) con justificación
2. **Tendencias** — qué está mejorando y qué está empeorando
3. **Riesgos** — qué podría salir mal en los próximos 30 días
4. **Oportunidades** — dónde hay espacio para crecer o mejorar
5. **Próximos pasos** — 3 acciones concretas

IMPORTANTE: Si no tienes datos exactos, indica claramente que son estimaciones.`
  },
  {
    title: 'Redactar email a cliente',
    area: 'ventas',
    description: 'Para comunicaciones profesionales con clientes de cualquier casa.',
    prompt: `Redacta un email profesional para un cliente de logística con las siguientes características:

- Cliente: [NOMBRE]
- Contexto: [CONTEXTO — ej: "seguimiento después de incidente operativo"]
- Tono: [profesional/cercano/formal]
- Objetivo: [qué quieres lograr con este email]
- Datos relevantes: [números, fechas, hechos a incluir]

El email debe:
- Ser conciso (máximo 150 palabras)
- Ir directo al punto en la primera oración
- Incluir próximos pasos claros
- Cerrar con una pregunta o call-to-action

Idioma: español profesional, sin ser excesivamente formal.`
  },
  {
    title: 'Preparar daily de líderes',
    area: 'liderazgo',
    description: 'Para estructurar la sesión de liderazgo operativo con temas claros.',
    prompt: `Soy líder de operaciones en Partrunner (logística última milla). Necesito preparar el daily de líderes de mañana.

Información del día anterior:
[PEGA: incidencias, métricas, temas pendientes, updates de cuentas]

Genera una agenda de 15 minutos con:
1. **Métricas flash** — 3 números clave del día anterior (1 min)
2. **Alertas rojas** — temas que requieren decisión inmediata (3 min)
3. **Updates por casa** — 1 bullet por casa si hay algo relevante (5 min)
4. **Bloqueos** — qué necesito de otros equipos (3 min)
5. **Foco del día** — 1 prioridad para hoy (1 min)

Formato: bullets cortos, accionables, sin relleno.`
  },
  {
    title: 'Analizar un problema operativo',
    area: 'operaciones',
    description: 'Cuando hay una falla o incidente y necesitas entender la causa raíz.',
    prompt: `Actúa como consultor de operaciones logísticas. Analiza el siguiente problema operativo en Partrunner:

**Problema:** [DESCRIBE EL PROBLEMA]
**Cuándo ocurrió:** [FECHA/PERIODO]
**Cuenta afectada:** [CLIENTE]
**Impacto:** [ENTREGAS FALLIDAS, COSTO, REPUTACIÓN, ETC.]

Datos adicionales:
[PEGA DATOS RELEVANTES]

Genera:
1. **Causa raíz probable** — usando los 5 Porqués
2. **Factores contribuyentes** — qué más pudo influir
3. **Impacto cuantificado** — en rutas, dinero, y satisfacción
4. **Plan de acción inmediato** — qué hacer HOY
5. **Prevención** — qué cambiar para que no vuelva a pasar

Referencia: el caso Walmart Iztapalapa (22 conductores asignados para 9 necesarios, solo 2 operaron) es un ejemplo de falla de matching.`
  },
  {
    title: 'Crear propuesta de automatización',
    area: 'tecnologia',
    description: 'Para identificar y proponer automatizaciones en procesos operativos.',
    prompt: `Soy líder operativo en una empresa de logística última milla (Partrunner). Necesito proponer una automatización para el siguiente proceso:

**Proceso actual:** [DESCRIBE EL PROCESO MANUAL]
**Frecuencia:** [diario/semanal/por evento]
**Tiempo actual:** [cuánto toma hacerlo manualmente]
**Personas involucradas:** [quién lo hace hoy]
**Herramientas disponibles:** Google Suite, Slack, Make, n8n, Claude, WhatsApp

Genera una propuesta de 1 página con:
1. **Problema** — por qué automatizar (tiempo, errores, costo)
2. **Solución** — qué herramienta usar y flujo propuesto
3. **Diagrama simple** — paso a paso del flujo automatizado
4. **Tiempo de implementación** — cuánto toma construirlo
5. **ROI esperado** — horas/semana ahorradas
6. **Riesgos** — qué puede salir mal y cómo mitigarlo`
  }
];

// ===== LIMITES =====
const LIMITS = {
  mistakes: {
    title: 'La IA puede equivocarse',
    content: 'Las herramientas de IA generan respuestas que suenan convincentes, pero pueden contener errores factuales (alucinaciones). Esto es especialmente riesgoso con números, fechas y datos de clientes. Siempre verifica antes de usar información generada por IA en comunicaciones oficiales.'
  },
  donts: [
    { dont: 'Pegar contratos o información legal de clientes', why: 'Datos confidenciales pueden quedar almacenados en servidores externos' },
    { dont: 'Compartir datos financieros detallados (P&L, pricing, márgenes)', why: 'Información competitivamente sensible' },
    { dont: 'Usar datos generados por IA sin verificar en reportes oficiales', why: 'La IA puede inventar números que suenan reales' },
    { dont: 'Automatizar comunicaciones a clientes sin revisión humana', why: 'Un error de IA en un email a Amazon o Walmart tiene consecuencias reales' },
    { dont: 'Compartir información de conductores (INE, datos bancarios, etc.)', why: 'Datos personales protegidos por ley (LFPDPPP)' }
  ],
  tools: {
    safe: ['Google Workspace (docs internos)', 'Slack', 'Herramientas internas de Partrunner', 'Claude (con precaución en datos sensibles)'],
    caution: ['ChatGPT', 'Gemini', 'Copilot gratuito', 'Cualquier IA que no sea cuenta empresarial']
  }
};

// ===== FAQ =====
const FAQ_DATA = [
  {
    q: '¿Necesito saber programar para usar IA?',
    a: 'No. La mayoría de herramientas de IA funcionan con lenguaje natural — le hablas como a una persona. Los prompts de esta página están listos para copiar y pegar. El equipo de tech usa cosas más avanzadas, pero para operaciones no necesitas código.'
  },
  {
    q: '¿Qué pasa si la IA me da información incorrecta?',
    a: 'Verifica siempre. Cruza los datos con la fuente real (dashboard, reporte, sistema). Si ya enviaste información incorrecta, corrige rápido y con transparencia. La IA es una herramienta, la responsabilidad es tuya.'
  },
  {
    q: '¿Puedo usar ChatGPT o solo herramientas internas?',
    a: 'Sí, puedes usar ChatGPT para tareas generales (redactar, resumir, investigar). No para datos sensibles de la empresa o de clientes. Regla fácil: si no lo publicarías en LinkedIn, no lo pegues en una IA externa.'
  },
  {
    q: '¿Cómo empiezo si nunca he usado IA?',
    a: '5 pasos:\n1. Pídele a la IA que resuma un correo largo que recibiste hoy\n2. Usa uno de los Prompts Útiles de esta página para una tarea real\n3. Experimenta: cambia el prompt, pide más detalle, otro formato\n4. Pregunta a tus compañeros qué usan ellos\n5. Dedica 15 minutos al día a explorar'
  },
  {
    q: '¿La IA va a reemplazar mi trabajo?',
    a: 'No. La IA reemplaza tareas, no personas. Lo que cambia es CÓMO haces tu trabajo, no SI lo haces. Las habilidades humanas — relación con clientes, toma de decisiones en campo, liderazgo de equipo — son insustituibles. La IA te libera tiempo para enfocarte en lo que realmente importa.'
  },
  {
    q: '¿A quién le pregunto si tengo dudas sobre IA?',
    a: 'Opciones:\n1. Tu líder directo\n2. Equipo de tecnología/producto\n3. Canal de Slack (comparte tu duda — seguro alguien más la tiene)\n4. Esta página — revisa la sección de recursos y prompts'
  }
];

// ===== LMS =====
const LMS_WEEKS = [
  {
    num: 1,
    icon: '🧠',
    title: '¿Qué es IA y por qué me importa?',
    objective: 'Entender qué es IA, qué puede hacer, qué no puede hacer.',
    courses: [
      { name: 'AI for Everyone (Andrew Ng)', platform: 'Coursera', duration: '6 hrs', url: 'https://www.coursera.org/learn/ai-for-everyone' },
      { name: 'Google AI Essentials', platform: 'Coursera (Google)', duration: '10 hrs', url: 'https://www.coursera.org/specializations/ai-essentials-google' }
    ],
    deliverable: 'Google Form: ¿Qué tarea de tu trabajo crees que se podría hacer con IA? ¿Qué te preocupa?'
  },
  {
    num: 2,
    icon: '✨',
    title: 'Gemini y Google Workspace en tu día a día',
    objective: 'Dominar Gemini, Google Sheets, y NotebookLM para tareas reales de trabajo.',
    courses: [
      { name: 'Gemini for Google Workspace', platform: 'Coursera (Google)', duration: '2 hrs', url: 'https://www.coursera.org/specializations/gemini-for-google-workspace' },
      { name: 'Google Sheets — Advanced Topics', platform: 'Coursera (Google)', duration: '4-6 hrs', url: 'https://www.coursera.org/learn/google-sheets---advanced-topics' },
      { name: 'NotebookLM Essentials', platform: 'Great Learning', duration: '2-3 hrs', url: 'https://www.mygreatlearning.com/academy/learn-for-free/courses/notebooklm-essentials' }
    ],
    deliverable: 'Screenshot de 3 tareas reales resueltas con Gemini/Sheets/NotebookLM + qué resultado obtuviste.'
  },
  {
    num: 3,
    icon: '💬',
    title: 'Prompt Engineering con Gemini',
    objective: 'Aprender a escribir prompts efectivos para obtener mejores resultados.',
    courses: [
      { name: 'Google Prompting Essentials', platform: 'Coursera (Google)', duration: '10 hrs', url: 'https://www.coursera.org/specializations/prompting-essentials-google' }
    ],
    deliverable: 'Crear 5 prompts operativos para tu rol + documentar resultados (antes/después).'
  },
  {
    num: 4,
    icon: '⚡',
    title: 'Automatización con Make y n8n',
    objective: 'Entender automatizaciones y construir una básica.',
    courses: [
      { name: 'Make Academy — Foundation', platform: 'Make.com', duration: 'Self-paced', url: 'https://academy.make.com/' },
      { name: 'n8n Beginner Course (Level 1)', platform: 'n8n Docs', duration: '2 hrs', url: 'https://docs.n8n.io/courses/level-one/' },
      { name: 'Automation to AI Agents: Foundation', platform: 'Make Academy', duration: 'Self-paced', url: 'https://academy.make.com/bundles/automation-to-ai-agents-foundation' }
    ],
    deliverable: 'Documento con 3 propuestas de automatización para Partrunner (1 página c/u): problema → solución → herramienta → impacto.'
  }
];

// ===== HACKATHONS =====
const HACKATHONS = [
  {
    title: 'Email Blitz: Resumir y Responder',
    duration: '2 horas',
    difficulty: 'easy',
    description: 'Cada participante trae 10 correos reales de la semana. Usando IA, el reto es: resumir todos en 15 minutos, clasificarlos por urgencia, y generar borradores de respuesta para los 3 más importantes.',
    materials: ['10 correos reales (anonimizar datos sensibles)', 'Acceso a ChatGPT/Claude', 'Template de clasificación'],
    outcome: 'Cada participante sale con un workflow personal para gestionar email con IA.',
    steps: [
      'Intro: por qué la IA es buena resumiendo (10 min)',
      'Reto 1: Resumir 10 correos en bullets — el más rápido gana (20 min)',
      'Reto 2: Clasificar por urgencia usando un prompt (15 min)',
      'Reto 3: Generar 3 borradores de respuesta — votación del mejor (30 min)',
      'Debrief: qué aprendimos, qué funciona, qué no (15 min)',
      'Cierre: cada quien crea su "prompt de email" personalizado (20 min)'
    ]
  },
  {
    title: 'Operaciones al Microscopio',
    duration: '3 horas',
    difficulty: 'medium',
    description: 'Tomar un problema operativo real de la semana (incidencia, falla de matching, ruta fallida) y resolverlo usando IA. Análisis de causa raíz, plan de acción, y presentación de solución.',
    materials: ['Datos del problema real (anonimizado)', 'Acceso a IA', 'Template de análisis 5 Porqués'],
    outcome: 'Solución documentada para un problema real + metodología replicable.',
    steps: [
      'Presentación del caso real — sin revelar la solución conocida (15 min)',
      'Equipos de 2-3: analizar datos con IA, identificar causa raíz (40 min)',
      'Reto: usar IA para generar 3 propuestas de solución por equipo (30 min)',
      'Presentaciones: cada equipo presenta su análisis (30 min)',
      'Votación: mejor análisis + mejor solución (10 min)',
      'Debrief: comparar con lo que realmente pasó (20 min)',
      'Documentar: guardar la mejor solución como SOP (15 min)'
    ]
  },
  {
    title: 'Automatiza tu Lunes',
    duration: '3 horas',
    difficulty: 'medium',
    description: 'Cada participante identifica una tarea que hace TODOS los lunes (reporte, email, revisión de datos) y construye una automatización real usando Make o n8n para eliminarla.',
    materials: ['Cuenta gratuita de Make.com', 'Lista de tareas repetitivas del lunes', 'Acceso a Google Suite'],
    outcome: 'Cada participante tiene 1 automatización funcional que le ahorra tiempo real cada semana.',
    steps: [
      'Mapeo: cada quien lista sus tareas del lunes (15 min)',
      'Priorización: votar cuál automatizar (impacto vs dificultad) (10 min)',
      'Tutorial express: Make.com en 20 minutos (20 min)',
      'Build: construir la automatización en equipos de 2 (60 min)',
      'Demo: cada equipo muestra su automatización funcionando (30 min)',
      'Iteración: mejorar con feedback del grupo (15 min)',
      'Cierre: comprometerse a usarla la próxima semana (10 min)'
    ]
  },
  {
    title: 'El Reto del Dashboard',
    duration: '2.5 horas',
    difficulty: 'hard',
    description: 'Usando datos reales (anonimizados) de operaciones, cada equipo construye un mini-dashboard con IA: desde limpiar datos, hasta generar visualizaciones y un resumen ejecutivo.',
    materials: ['Dataset CSV de operaciones (anonimizado)', 'Acceso a IA + Google Sheets', 'Template de dashboard'],
    outcome: 'Dashboard funcional + habilidad de analizar datos con IA.',
    steps: [
      'Entrega del dataset "sucio" — con errores, vacíos, inconsistencias (5 min)',
      'Reto 1: Limpiar datos usando IA — el equipo con menos errores gana (25 min)',
      'Reto 2: Generar 5 KPIs relevantes a partir de los datos (20 min)',
      'Reto 3: Crear visualización en Sheets con fórmulas generadas por IA (30 min)',
      'Reto 4: Resumen ejecutivo de 1 párrafo con insights (15 min)',
      'Presentaciones y votación (25 min)',
      'Debrief: cómo aplicar esto al reporting semanal real (15 min)'
    ]
  },
  {
    title: 'Prompt Battle: Duelo de Prompts',
    duration: '1.5 horas',
    difficulty: 'easy',
    description: 'Competencia directa: dos personas reciben el mismo reto, gana el que escriba el mejor prompt. Rondas eliminatorias. El ganador se lleva el título de "Prompt Champion" de Partrunner.',
    materials: ['5 retos preparados (resumir, analizar, redactar, proponer, automatizar)', 'Pantalla compartida', 'Jueces: 2-3 líderes'],
    outcome: 'El equipo aprende qué hace un buen prompt viendo a otros competir.',
    steps: [
      'Reglas: mismo reto, 3 minutos por prompt, jueces deciden ganador (5 min)',
      'Ronda 1: Resumir un documento de 2 páginas — eliminatoria (10 min)',
      'Ronda 2: Analizar una tabla de KPIs y encontrar el problema (10 min)',
      'Ronda 3: Redactar un email difícil a un cliente (10 min)',
      'Semifinal: Proponer solución a un problema operativo (15 min)',
      'Final: Crear una automatización conceptual completa (15 min)',
      'Coronación del Prompt Champion + tips del ganador (10 min)'
    ]
  }
];

// ===== RECURSOS =====
const RESOURCES = {
  podcasts: [
    { name: 'Dot CSV', desc: 'IA explicada en español', audience: 'Todos' },
    { name: 'Platzi Podcast', desc: 'Tecnología y emprendimiento LATAM', audience: 'Todos' },
    { name: 'IA Podcast', desc: 'Tendencias y aplicaciones prácticas', audience: 'Intermedio' },
    { name: 'Lo que AI', desc: 'Novedades semanales de IA', audience: 'Todos' }
  ],
  youtube: [
    { name: 'Dot CSV', desc: 'IA general explicada en español — tendencias, noticias, tutoriales', level: 'Todos', url: 'https://www.youtube.com/@DotCSV' },
    { name: 'Platzi', desc: 'Cursos cortos de tecnología, startups y emprendimiento LATAM', level: 'Todos', url: 'https://www.youtube.com/@Platzi' },
    { name: 'IA con Manu', desc: 'Tutoriales prácticos paso a paso de herramientas IA', level: 'Principiante', url: 'https://www.youtube.com/@iaconmanu' },
    { name: 'Two Minute Papers', desc: 'Papers de IA explicados en formato corto y visual', level: 'Intermedio', url: 'https://www.youtube.com/@TwoMinutePapers' },
    { name: 'Matt Wolfe', desc: 'Reviews de herramientas IA nuevas cada semana — muy práctico', level: 'Todos', url: 'https://www.youtube.com/@maboroshi' },
    { name: 'Fireship', desc: 'Tecnología explicada rápido — formato "X in 100 seconds"', level: 'Intermedio', url: 'https://www.youtube.com/@Fireship' },
    { name: 'All About AI', desc: 'Tutoriales de agentes, automatización y herramientas IA', level: 'Intermedio', url: 'https://www.youtube.com/@AllAboutAI' },
    { name: 'Ringa Tech', desc: 'IA y programación en español — tutoriales claros', level: 'Principiante', url: 'https://www.youtube.com/@RingaTech' },
    { name: 'The AI Advantage', desc: 'Workflows productivos con IA para equipos de negocio', level: 'Todos', url: 'https://www.youtube.com/@aiadvantage' },
    { name: 'Loom (Zapier/Make tutorials)', desc: 'Automatización no-code, integraciones, workflows', level: 'Principiante', url: 'https://www.youtube.com/@zapier' }
  ],
  tools: [
    { name: 'Claude', use: 'Análisis, redacción, código, estrategia', cost: 'Gratis / $20/mes Pro' },
    { name: 'ChatGPT', use: 'Conversación, análisis, DALL-E', cost: 'Gratis / $20/mes Plus' },
    { name: 'Gemini', use: 'Búsqueda + IA, integración Google', cost: 'Gratis' },
    { name: 'Perplexity', use: 'Research con fuentes citadas', cost: 'Gratis / $20/mes Pro' },
    { name: 'Make', use: 'Automatización visual (no-code)', cost: 'Gratis (1,000 ops/mes)' },
    { name: 'n8n', use: 'Automatización (self-hosted/cloud)', cost: 'Gratis (self-hosted)' },
    { name: 'Fathom', use: 'Transcripción reuniones + AI summary', cost: 'Gratis (básico)' },
    { name: 'Gamma', use: 'Presentaciones con IA', cost: 'Gratis (limitado)' },
    { name: 'NotebookLM', use: 'Investigación con fuentes propias, resúmenes inteligentes, podcasts AI', cost: 'Gratis (Google)' }
  ]
};

// ===== ROLES FRAMEWORK =====
const ROLES_FRAMEWORK = [
  {
    id: 'analista',
    title: 'Analista de Operaciones',
    level: 'N1',
    emoji: '📊',
    description: 'Primer nivel operativo. Responsable del seguimiento diario de métricas, generación de reportes y soporte al coordinador.',
    hardSkills: [
      { name: 'Excel / Google Sheets', level: 'Intermedio', plan: 'Curso Google Sheets Advanced (Semana 2 LMS)' },
      { name: 'Lectura de dashboards', level: 'Básico', plan: 'Sesiones con Ana Luisa (Calypso expert)' },
      { name: 'Manejo de datos operativos', level: 'Básico', plan: 'Práctica diaria con reportes de rutas' },
      { name: 'Herramientas AI básicas', level: 'Básico', plan: 'Semanas 1-2 del Mini-LMS' }
    ],
    softSkills: [
      { name: 'Atención al detalle', level: 'Alto' },
      { name: 'Comunicación escrita', level: 'Intermedio' },
      { name: 'Organización', level: 'Alto' },
      { name: 'Proactividad', level: 'Intermedio' }
    ],
    developmentPlan: {
      '70': 'Reportes diarios de KPIs, seguimiento de incidencias, actualización de trackers',
      '20': 'Shadowing con coordinador, feedback semanal 1:1',
      '10': 'Cursos LMS Semanas 1-2, hackathon Email Blitz'
    }
  },
  {
    id: 'coordinador',
    title: 'Coordinador de Operaciones',
    level: 'N2',
    emoji: '🎯',
    description: 'Segundo nivel. Gestiona la operación diaria de una o más cuentas. Toma decisiones tácticas y coordina con clientes y conductores.',
    hardSkills: [
      { name: 'Gestión de cuentas', level: 'Intermedio', plan: 'Rotación entre casas (cada 2 meses)' },
      { name: 'Análisis de KPIs', level: 'Intermedio', plan: 'Weekly Leadership prep + dashboard review' },
      { name: 'Prompt Engineering', level: 'Básico-Intermedio', plan: 'Semana 3 del LMS + Prompt Battle' },
      { name: 'Automatización básica', level: 'Básico', plan: 'Semana 4 del LMS + hackathon Automatiza tu Lunes' },
      { name: 'Manejo de incidencias', level: 'Intermedio', plan: 'Casos reales + hackathon Operaciones al Microscopio' }
    ],
    softSkills: [
      { name: 'Liderazgo de equipo', level: 'Intermedio' },
      { name: 'Resolución de problemas', level: 'Alto' },
      { name: 'Comunicación con clientes', level: 'Intermedio' },
      { name: 'Gestión del tiempo', level: 'Alto' },
      { name: 'Toma de decisiones bajo presión', level: 'Intermedio' }
    ],
    developmentPlan: {
      '70': 'Gestión diaria de cuentas, resolución de incidencias, coordinación con KAMs',
      '20': 'Mentoring de analistas, sesiones 1:1 con líder de casa, peer review',
      '10': 'Cursos LMS completos (4 semanas), hackathons Intermedio'
    }
  },
  {
    id: 'lider-casa',
    title: 'Líder de Casa',
    level: 'N3',
    emoji: '🏰',
    description: 'Tercer nivel. Responsable de toda una casa (portafolio de cuentas). Participa en Ops Leadership, define prioridades y desarrolla al equipo.',
    hardSkills: [
      { name: 'P&L por cuenta', level: 'Intermedio-Avanzado', plan: 'Sesiones con Finance, análisis de márgenes' },
      { name: 'Análisis estratégico', level: 'Intermedio', plan: 'QBRs internos, prep con IA' },
      { name: 'AI avanzada + automatización', level: 'Intermedio', plan: 'LMS completo + Make/n8n en producción' },
      { name: 'Presentaciones ejecutivas', level: 'Intermedio', plan: 'Weekly Leadership, All Hands' },
      { name: 'Gestión de pipeline', level: 'Básico', plan: 'Shadowing con equipo comercial' }
    ],
    softSkills: [
      { name: 'Liderazgo estratégico', level: 'Alto' },
      { name: 'Coaching de equipo', level: 'Intermedio' },
      { name: 'Negociación', level: 'Intermedio' },
      { name: 'Pensamiento sistémico', level: 'Alto' },
      { name: 'Influencia sin autoridad', level: 'Intermedio' }
    ],
    developmentPlan: {
      '70': 'Ops Leadership, gestión de portafolio, decisiones de staffing y priorización',
      '20': 'Coaching de coordinadores, cross-training entre casas, mentoring CEO/COO',
      '10': 'Certificaciones avanzadas, conferencias de logística, benchmark externo'
    }
  },
  {
    id: 'director-ops',
    title: 'Director de Operaciones',
    level: 'N4',
    emoji: '🚀',
    description: 'Nivel ejecutivo. Define la estrategia operativa, lidera a los líderes de casa, y representa operaciones ante el C-suite y clientes clave.',
    hardSkills: [
      { name: 'Estrategia operativa', level: 'Avanzado', plan: 'Board prep, strategic planning cycles' },
      { name: 'P&L completo', level: 'Avanzado', plan: 'Monthly financials, contribution margin analysis' },
      { name: 'Transformación digital', level: 'Avanzado', plan: 'AI adoption roadmap, tech-ops integration' },
      { name: 'Relación con C-suite', level: 'Avanzado', plan: 'Weekly CEO sync, board reporting' },
      { name: 'Escalación de clientes clave', level: 'Avanzado', plan: 'QBRs ejecutivos, crisis management' }
    ],
    softSkills: [
      { name: 'Visión estratégica', level: 'Alto' },
      { name: 'Desarrollo de talento', level: 'Alto' },
      { name: 'Comunicación ejecutiva', level: 'Alto' },
      { name: 'Gestión del cambio', level: 'Alto' },
      { name: 'Resiliencia', level: 'Alto' }
    ],
    developmentPlan: {
      '70': 'Dirección estratégica, P&L ownership, representación ante clientes y C-suite',
      '20': 'Mentoring de líderes de casa, cross-functional alignment, peer CEO network',
      '10': 'Executive education, industry conferences, external advisory'
    }
  }
];

// ===== MBTI NAMES =====
const MBTI_NAMES = {
  'INTJ': 'Arquitecto', 'INTP': 'Lógico', 'ENTJ': 'Comandante', 'ENTP': 'Innovador',
  'INFJ': 'Abogado', 'INFP': 'Mediador', 'ENFJ': 'Protagonista', 'ENFP': 'Activista',
  'ISTJ': 'Logístico', 'ISFJ': 'Defensor', 'ESTJ': 'Ejecutivo', 'ESFJ': 'Cónsul',
  'ISTP': 'Virtuoso', 'ISFP': 'Aventurero', 'ESTP': 'Emprendedor', 'ESFP': 'Animador'
};

// ===== TEAM ROSTER =====
const TEAM_ROSTER = [
  // === KAMs (sin casa — gestión transversal de cuentas) ===
  { name: 'Humberto Gomez', group: 'kam', house: null, role: 'KAM', level: 'N2', mbti: null, strengths: ['Gestión de cuentas grandes', 'Amazon expertise', 'Relación con clientes'], areas: [], email: 'h.gomez@partrunner.com', accounts: ['Amazon', 'Rappi Turbo', 'Elektra', 'Office Depot'] },
  { name: 'Diego Mesta Cano', group: 'kam', house: null, role: 'KAM', level: 'N2', mbti: null, strengths: ['Gestión de cuentas X-Grande', 'Mercado Libre expertise'], areas: [], email: 'd.mesta@partrunner.com', accounts: ['Mercado Libre', 'Walmart', 'Sams', '99 Minutos', 'Dinámica Fílmica'] },
  { name: 'Jorge Alberto Rodriguez Waller', group: 'kam', house: null, role: 'KAM', level: 'N2', mbti: null, strengths: ['Gestión multi-cuenta', 'Product Review coordination'], areas: [], email: 'j.waller@partrunner.com', accounts: ['Coppel', 'Sodimac', 'Carso T1', 'APYMSA', 'Speediance'] },
  { name: 'Laura Denisse Díaz Castro', group: 'kam', house: null, role: 'KAM', level: 'N2', mbti: null, strengths: ['Cuentas nuevas', 'Onboarding', 'Pipeline development'], areas: [], email: 'l.diaz@partrunner.com', accounts: ['Logisfashion', 'Luuna', 'Decathlon', 'Flekk', 'Palacio de Hierro'] },

  // === Equipo Ops — Dragones (Amazon, Sodimac) ===
  // === Equipo Ops — Dragones (Amazon, Sodimac) ===
  { name: 'Giovanni Esteban Guzman', group: 'dragon', house: 'dragon', position: 'Supervisor', level: 'S1', mbti: 'INTJ', strengths: ['Estratégico', 'Independiente', 'Visionario'], areas: [], email: 'g.esteban@partrunner.com' },
  { name: 'Martín David Torres Ayala', group: 'dragon', house: 'dragon', position: 'Analista', level: 'A4', mbti: 'ENTJ', strengths: ['Líder nato', 'Decisivo', 'Eficiente'], areas: [], email: 'm.torres@partrunner.com', startDate: '2022-07-26' },
  { name: 'Janet Gutierrez Hernandez', group: 'dragon', house: 'dragon', position: 'Analista', level: 'A1', mbti: 'ENTJ', strengths: ['Líder nato', 'Decisivo', 'Eficiente'], areas: [], email: 'janet@partrunner.com', startDate: '2025-01-04' },
  { name: 'Thelma Natalia Vazquez Leal', group: 'dragon', house: 'dragon', position: 'Analista', level: 'A1', mbti: 'ENTJ', strengths: ['Líder nato', 'Decisivo', 'Eficiente'], areas: [], email: 'natalia@partrunner.com' },
  { name: 'Tania Guadalupe Rangel Morales', group: 'dragon', house: 'dragon', position: 'Analista', level: 'A1', mbti: 'ENFJ', strengths: ['Carismático', 'Empático', 'Inspirador'], areas: [], email: 'tania@partrunner.com' },

  // === Equipo Ops — Lobos (Mercado Libre) ===
  { name: 'Diana Yiret Rodriguez Leon', group: 'lobo', house: 'lobo', position: 'Supervisor', level: 'S1', mbti: 'INTJ', strengths: ['Estratégico', 'Independiente', 'Visionario'], areas: [], email: 'd.rodriguez@partrunner.com' },
  { name: 'Alejandro Coca Frausto', group: 'lobo', house: 'lobo', position: 'Analista', level: 'A1', mbti: 'ENTJ', strengths: ['Líder nato', 'Decisivo', 'Eficiente'], areas: [], email: 'alejandro.coca@partrunner.com', startDate: '2025-03-11' },
  { name: 'Luis Enrique Lopez', group: 'lobo', house: 'lobo', position: 'Analista', level: 'A1', mbti: null, strengths: [], areas: [], email: 'luis@partrunner.com' },

  // === Equipo Ops — Zorros (Rappi, 99min, Coppel, APYMSA) ===
  { name: 'Ana Belem Ortega Mendoza', group: 'zorro', house: 'zorro', position: 'Especialista', level: 'E1', mbti: 'INFJ', strengths: ['Perspicaz', 'Idealista', 'Compasivo'], areas: [], email: 'a.mendoza@partrunner.com' },
  { name: 'Arturo de Jesus Mendez Sainz', group: 'zorro', house: 'zorro', position: 'Analista', level: 'A1', mbti: 'ENTJ', strengths: ['Líder nato', 'Decisivo', 'Eficiente'], areas: [], email: 'arturo.mendez@partrunner.com' },
  { name: 'Brayan Misael Bautista Bautista', group: 'zorro', house: 'zorro', position: 'Analista', level: 'A1', mbti: 'ENFJ', strengths: ['Carismático', 'Empático', 'Inspirador'], areas: [], email: 'brayan.bautista@partrunner.com', startDate: '2025-11-11' },
  { name: 'Valentina Sanchez Celedon', group: 'zorro', house: 'zorro', position: 'Analista', level: 'A1', mbti: 'ISFP', strengths: ['Sensible', 'Creativo', 'Adaptable'], areas: [], email: 'valentina@partrunner.com' },

  // === Equipo Ops — Halcones (Elektra, Walmart, Sams, Office Depot, Carso, etc.) ===
  { name: 'David Martinez Dueñas', group: 'halcon', house: 'halcon', position: 'Coordinador', level: 'C1', mbti: 'ENFJ', strengths: ['Carismático', 'Empático', 'Inspirador'], areas: [], email: 'd.martinez@partrunner.com' },
  { name: 'Hector Adrian Rubio Tapia', group: 'halcon', house: 'halcon', position: 'Especialista', level: 'E1', mbti: 'INFP', strengths: ['Idealista', 'Creativo', 'Empático'], areas: [], email: 'adrian.rubio@partrunner.com', startDate: '2024-04-11' },
  { name: 'Mauricio Morales Evaristo', group: 'halcon', house: 'halcon', position: 'Analista', level: 'A1', mbti: 'ENTJ', strengths: ['Líder nato', 'Decisivo', 'Eficiente'], areas: [], email: 'mauricio.morales@partrunner.com', startDate: '2025-08-09' },

  // === Liderazgo ===
  { name: 'Yosh Rozen', group: 'leadership', house: null, position: 'CEO / Founder', level: null, role: 'CEO', mbti: null, strengths: [], areas: [], email: 'y.rozen@partrunner.com' },
  { name: 'Marcos Subia', group: 'leadership', house: null, position: 'Head of Ops (Advisor)', level: null, role: 'Advisor', mbti: null, strengths: ['Operaciones', 'Expansión', 'Tecnología'], areas: [], email: 'm.subia@partrunner.com' },
  { name: 'Cristian Chavez Crisostomo', group: 'leadership', house: null, position: 'Ops Leadership', level: 'N3', role: 'Ops Leadership', mbti: null, strengths: ['Liderazgo operativo', 'Transición de Marcos'], areas: [], email: 'c.chavez@partrunner.com' },

  // === Soporte ===
  { name: 'Ulalume Hernandez Garnica', group: 'support', house: null, role: 'Equipo Ops', level: 'N2', mbti: null, strengths: ['Nuevo miembro del equipo'], areas: [], email: 'ulalume@partrunner.com' },
  { name: 'Armando Morales', group: 'support', house: null, role: 'Operations Admin', level: null, mbti: null, strengths: [], areas: [], email: 'a.morales@partrunner.com' },
  { name: 'Gerardo Sanchez', group: 'support', house: null, role: 'Product Manager', level: 'N3', mbti: null, strengths: ['Product/Tech', 'Friday AI assistant creator', 'Client Product Reviews'], areas: [], email: 'g.sanchez@partrunner.com' },
  { name: 'Tarun Aleti', group: 'support', house: null, role: 'Founder / CTO', level: null, mbti: null, strengths: [], areas: [], email: 't.aleti@partrunner.com' },
  { name: 'Abril Arlenn San German Trujillo', group: 'support', house: null, role: 'Finance/Admin', level: null, mbti: null, strengths: [], areas: [], email: 'a.sangerman@partrunner.com' },
  { name: 'Aira Paulina Celedon Rosales', group: 'support', house: null, role: 'RRHH', level: null, mbti: null, strengths: [], areas: [], email: 'p.celedon@partrunner.com' },
  { name: 'Angelica Romero', group: 'support', house: null, role: 'Supply Coordinator', level: null, mbti: null, strengths: [], areas: [], email: 'a.romero@partrunner.com' },
  { name: 'Itzel Negrete', group: 'support', house: null, role: 'Admin', level: null, mbti: null, strengths: [], areas: [], email: 'i.negrete@partrunner.com' }
];

// ===== BADGES — INDIVIDUALES =====
const BADGES = [
  // Épica individual — inspirados en las casas
  { id: 'first-flight', name: 'Primer Vuelo', emoji: '🦅', description: 'Iniciaste tu primer curso — el primer despegue', condition: 'first_start', points: 10, type: 'individual' },
  { id: 'first-hunt', name: 'Primera Caza', emoji: '🎯', description: 'Subiste tu primera evidencia validada por AI', condition: 'first_certificate', points: 25, type: 'individual' },
  { id: 'fire-starter', name: 'Encendedor de Fuego', emoji: '🔥', description: 'Completaste la Semana 1 — despertaste el fuego interior', condition: 'all_week_1', points: 50, type: 'individual' },
  { id: 'pack-runner', name: 'Corredor de Manada', emoji: '🐺', description: 'Completaste la Semana 2 — corriste con el equipo', condition: 'all_week_2', points: 50, type: 'individual' },
  { id: 'prompt-hunter', name: 'Cazador de Prompts', emoji: '💬', description: 'Completaste la Semana 3 — la astucia del Zorro aplicada a AI', condition: 'all_week_3', points: 50, type: 'individual' },
  { id: 'automator', name: 'Automatizador', emoji: '⚡', description: 'Completaste la Semana 4 — el poder del Dragón automatiza lo repetitivo', condition: 'all_week_4', points: 50, type: 'individual' },
  { id: 'night-owl', name: 'Búho Nocturno', emoji: '🦉', description: 'Subiste evidencia fuera de horario (antes 7am o después 9pm)', condition: 'night_upload', points: 15, type: 'individual' },
  { id: 'speed-demon', name: 'Demonio de Velocidad', emoji: '🏎️', description: 'Completaste un curso en menos de 3 días desde inicio', condition: 'speed_complete', points: 20, type: 'individual' },
  { id: 'evidence-master', name: 'Maestro de Evidencia', emoji: '📸', description: 'Subiste 5+ certificados validados por AI', condition: 'five_certificates', points: 30, type: 'individual' },
  { id: 'full-armor', name: 'Armadura Completa', emoji: '🛡️', description: 'Completaste todo el programa de 4 semanas — listo para la batalla', condition: 'all_completed', points: 200, type: 'individual' },
  { id: 'trailblazer', name: 'Pionero', emoji: '🌟', description: 'Fuiste el primero en completar un curso', condition: 'first_completer', points: 50, type: 'individual' }
];

// ===== BADGES — EQUIPO (por casa) =====
const TEAM_BADGES = [
  { id: 'house-ignition', name: 'Casa Encendida', emoji: '🏠', description: '100% de la casa inició al menos 1 curso', condition: 'house_all_started', points: 100 },
  { id: 'house-week1', name: 'Fortaleza Semana 1', emoji: '🏰', description: '100% de la casa completó Semana 1', condition: 'house_all_week1', points: 200 },
  { id: 'house-graduated', name: 'Casa Graduada', emoji: '👑', description: '100% de la casa completó las 4 semanas', condition: 'house_all_graduated', points: 500 },
  { id: 'house-certified', name: 'Casa Certificada', emoji: '🏆', description: '100% de la casa subió al menos 1 evidencia AI-validada', condition: 'house_all_certified', points: 300 },
  { id: 'first-house', name: 'Primera Casa', emoji: '⚔️', description: 'Primera casa en completar Semana 1 al 100%', condition: 'first_house_week1', points: 150 },
  { id: 'dragon-fire', name: 'Fuego Cruzado', emoji: '🐉', description: 'Dragones: todos los cursos completados antes que cualquier otra casa', condition: 'dragon_first_all', points: 300 },
  { id: 'wolf-pack', name: 'Manada Unida', emoji: '🐺', description: 'Lobos: máx 2 días de diferencia entre primero y último en completar una semana', condition: 'wolf_pack_sync', points: 200 },
  { id: 'fox-efficiency', name: 'Eficiencia Zorro', emoji: '🦊', description: 'Zorros: promedio de días por curso más bajo de todas las casas', condition: 'fox_fastest_avg', points: 200 },
  { id: 'hawk-precision', name: 'Precisión Halcón', emoji: '🦅', description: 'Halcones: 100% de evidencias validadas por AI al primer intento', condition: 'hawk_first_try', points: 250 }
];

// ===== POINTS =====
const POINTS = {
  startCourse: 10,
  completeCourse: 25,
  uploadCertificate: 50,
  completeWeek: 50,
  completeAll: 200
};
