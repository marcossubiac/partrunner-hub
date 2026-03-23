// ===== INTERNATIONALIZATION =====
let currentLang = 'es';

const T = {
  // Nav
  'nav.home': { es: 'Inicio', en: 'Home' },
  'nav.operations': { es: 'Operaciones', en: 'Operations' },
  'nav.casas': { es: 'Las Casas', en: 'The Houses' },
  'nav.clients': { es: 'Clientes', en: 'Clients' },
  'nav.kpis': { es: 'KPIs & Dashboards', en: 'KPIs & Dashboards' },
  'nav.meetings': { es: 'Reuniones & Cadencia', en: 'Meetings & Cadence' },
  'nav.ai': { es: 'AI & Digitalización', en: 'AI & Digitalization' },
  'nav.mandamientos': { es: 'Mandamientos', en: 'Commandments' },
  'nav.prompts': { es: 'Prompts Útiles', en: 'Useful Prompts' },
  'nav.limits': { es: 'Límites & Seguridad', en: 'Limits & Security' },
  'nav.faq': { es: 'FAQ', en: 'FAQ' },
  'nav.learning': { es: 'Aprendizaje', en: 'Learning' },
  'nav.lms': { es: 'Mini-LMS', en: 'Mini-LMS' },
  'nav.hackathons': { es: 'Hackathons', en: 'Hackathons' },
  'nav.resources': { es: 'Recursos', en: 'Resources' },

  // Home
  'home.title': { es: 'Bienvenido al Partrunner Hub', en: 'Welcome to Partrunner Hub' },
  'home.subtitle': { es: 'Tu centro de onboarding, operaciones y aprendizaje de IA', en: 'Your onboarding, operations and AI learning center' },
  'home.intro1': { es: 'Este hub es tu guía para entender cómo funciona Partrunner por dentro: las cuentas, los equipos, los procesos — y cómo la IA y la automatización pueden hacerte más efectivo.', en: 'This hub is your guide to understanding how Partrunner works: accounts, teams, processes — and how AI and automation can make you more effective.' },
  'home.intro2': { es: 'No viene de un área de TI. Viene de la experiencia operativa real.', en: 'This doesn\'t come from an IT department. It comes from real operational experience.' },
  'home.whatYouFind': { es: 'Qué encontrarás aquí', en: 'What you\'ll find here' },
  'home.ops': { es: 'Operaciones', en: 'Operations' },
  'home.opsDesc': { es: 'Las 4 Casas, clientes, KPIs, reuniones', en: 'The 4 Houses, clients, KPIs, meetings' },
  'home.opsDetail': { es: 'Entiende la estructura operativa: quién es quién, qué clientes maneja cada casa, y cómo se mide el éxito.', en: 'Understand the operational structure: who\'s who, which clients each house manages, and how success is measured.' },
  'home.ai': { es: 'AI & Digitalización', en: 'AI & Digitalization' },
  'home.aiDesc': { es: 'Mandamientos, prompts, límites, FAQ', en: 'Commandments, prompts, limits, FAQ' },
  'home.aiDetail': { es: 'Los principios de cómo usamos IA, templates listos para copiar, y las reglas del juego.', en: 'The principles of how we use AI, ready-to-copy templates, and the rules of the game.' },
  'home.learning': { es: 'Aprendizaje', en: 'Learning' },
  'home.learningDesc': { es: 'Mini-LMS, hackathons, recursos', en: 'Mini-LMS, hackathons, resources' },
  'home.learningDetail': { es: 'Curriculum de 4 semanas con cursos gratuitos, ejercicios prácticos y sesiones hands-on.', en: '4-week curriculum with free courses, practical exercises, and hands-on sessions.' },
  'home.hackathons': { es: 'Hackathons', en: 'Hackathons' },
  'home.hackathonsDesc': { es: 'Resolver problemas reales con IA', en: 'Solve real problems with AI' },
  'home.hackathonsDetail': { es: 'Sesiones de 2-3 horas para resolver problemas operativos reales con las herramientas que tenemos.', en: '2-3 hour sessions to solve real operational problems with the tools we have.' },
  'home.livingDoc': { es: 'Documento vivo', en: 'Living document' },
  'home.livingDocText': { es: 'Este hub se actualiza conforme aprendemos. Si encuentras algo que mejorar o quieres agregar contenido, dilo — este recurso es de todos.', en: 'This hub is updated as we learn. If you find something to improve or want to add content, say so — this resource belongs to everyone.' },
  'home.numbers': { es: 'Partrunner en números', en: 'Partrunner in numbers' },

  // Casas
  'casas.title': { es: 'Las Casas de Partrunner', en: 'The Houses of Partrunner' },
  'casas.subtitle': { es: '4 equipos organizados por tipo de cuenta — inspirados en estrategia y lealtad', en: '4 teams organized by account type — inspired by strategy and loyalty' },
  'casas.detail': { es: 'Detalle por casa', en: 'House details' },
  'casas.profile': { es: 'Perfil del equipo', en: 'Team profile' },
  'casas.clients': { es: 'Clientes', en: 'Clients' },

  // Clients
  'clients.title': { es: 'Clientes', en: 'Clients' },
  'clients.subtitle': { es: 'Background operativo por cuenta, organizado por casa', en: 'Operational background by account, organized by house' },
  'clients.keyPoints': { es: 'Puntos clave', en: 'Key points' },
  'clients.challenges': { es: 'Retos operativos', en: 'Operational challenges' },
  'clients.gmv': { es: 'GMV mensual', en: 'Monthly GMV' },
  'clients.routes': { es: 'Rutas/mes', en: 'Routes/month' },
  'clients.perRoute': { es: '$/Ruta', en: '$/Route' },
  'clients.pipeline': { es: 'Pipeline — Nuevos clientes', en: 'Pipeline — New clients' },

  // KPIs
  'kpis.title': { es: 'KPIs & Dashboards', en: 'KPIs & Dashboards' },
  'kpis.subtitle': { es: 'Métricas operativas consolidadas por cuenta', en: 'Consolidated operational metrics by account' },
  'kpis.totalGMV': { es: 'GMV Total Mensual (MXN)', en: 'Total Monthly GMV (MXN)' },
  'kpis.totalRoutes': { es: 'Rutas Totales/Mes', en: 'Total Routes/Month' },
  'kpis.byAccount': { es: 'GMV por cuenta', en: 'GMV by account' },
  'kpis.challenges': { es: 'Retos operativos clave', en: 'Key operational challenges' },

  // Meetings
  'meetings.title': { es: 'Reuniones & Cadencia', en: 'Meetings & Cadence' },
  'meetings.subtitle': { es: 'Estructura de reuniones operativas y su propósito', en: 'Operational meeting structure and purpose' },
  'meetings.improvements': { es: 'Notas de mejora', en: 'Improvement notes' },

  // Mandamientos
  'mand.title': { es: 'Los 10 Mandamientos', en: 'The 10 Commandments' },
  'mand.subtitle': { es: 'Los principios que guían cómo usamos la IA en Partrunner', en: 'The principles that guide how we use AI at Partrunner' },
  'mand.before': { es: 'Antes de empezar', en: 'Before you start' },
  'mand.beforeText': { es: 'Esto aplica a todos — no importa tu rol o tu nivel técnico. Son principios, no reglas rígidas. Úsalos como brújula. Este es un documento vivo que se actualiza conforme aprendemos.', en: 'This applies to everyone — regardless of your role or technical level. These are principles, not rigid rules. Use them as a compass. This is a living document updated as we learn.' },
  'mand.prefix': { es: 'Mandamiento', en: 'Commandment' },

  // Prompts
  'prompts.title': { es: 'Prompts Útiles', en: 'Useful Prompts' },
  'prompts.subtitle': { es: 'Templates listos para copiar y pegar. Úsalos como punto de partida y adáptalos a tu necesidad.', en: 'Ready-to-copy templates. Use them as a starting point and adapt to your needs.' },
  'prompts.copy': { es: 'Copiar', en: 'Copy' },
  'prompts.copied': { es: 'Copiado!', en: 'Copied!' },
  'prompts.tip': { es: 'Los placeholders entre [CORCHETES] son lo que tú llenas con tu información. El resto del prompt déjalo tal cual — está diseñado para obtener respuestas estructuradas y accionables.', en: 'Placeholders in [BRACKETS] are what you fill with your information. Leave the rest of the prompt as-is — it\'s designed to get structured, actionable responses.' },
  'prompts.all': { es: 'Todos', en: 'All' },

  // Limits
  'limits.title': { es: 'Límites y Seguridad', en: 'Limits & Security' },
  'limits.subtitle': { es: 'Lo que debes saber para usar IA de forma responsable', en: 'What you need to know to use AI responsibly' },

  // FAQ
  'faq.title': { es: 'Preguntas Frecuentes', en: 'Frequently Asked Questions' },
  'faq.subtitle': { es: 'Respuestas a las dudas más comunes sobre IA en Partrunner', en: 'Answers to the most common questions about AI at Partrunner' },

  // LMS
  'lms.title': { es: 'Mini-LMS: Curriculum de 4 semanas', en: 'Mini-LMS: 4-Week Curriculum' },
  'lms.subtitle': { es: 'Cursos gratuitos + ejercicios prácticos. ~3-4 horas/semana. Self-paced con checkpoints.', en: 'Free courses + practical exercises. ~3-4 hours/week. Self-paced with checkpoints.' },
  'lms.week': { es: 'Semana', en: 'Week' },
  'lms.courses': { es: 'Cursos', en: 'Courses' },
  'lms.deliverable': { es: 'Entregable', en: 'Deliverable' },

  // Hackathons
  'hack.title': { es: 'Hackathons & Sesiones Prácticas', en: 'Hackathons & Practical Sessions' },
  'hack.subtitle': { es: 'Sesiones de 1.5-3 horas para resolver problemas reales con IA. No de TI — de nosotros, con nuestras herramientas.', en: 'Sessions of 1.5-3 hours to solve real problems with AI. Not from IT — from us, with our tools.' },
  'hack.philosophy': { es: 'La filosofía', en: 'The philosophy' },
  'hack.philosophyText': { es: 'No necesitas un Product Manager o un equipo de TI para usar IA. Estas sesiones están diseñadas para que cualquier persona del equipo operativo resuelva problemas reales con las herramientas que ya tiene. Aprender haciendo, no leyendo.', en: 'You don\'t need a Product Manager or IT team to use AI. These sessions are designed for anyone in the operations team to solve real problems with the tools they already have. Learn by doing, not reading.' },
  'hack.agenda': { es: 'Ver agenda detallada', en: 'View detailed agenda' },
  'hack.materials': { es: 'Materiales necesarios', en: 'Required materials' },
  'hack.steps': { es: 'Paso a paso', en: 'Step by step' },
  'hack.outcome': { es: 'Resultado', en: 'Outcome' },
  'hack.calendar': { es: 'Calendario sugerido', en: 'Suggested calendar' },

  // Resources
  'res.title': { es: 'Recursos', en: 'Resources' },
  'res.subtitle': { es: 'Podcasts, canales, herramientas y contenido para seguir aprendiendo. Todo en español o con subtítulos.', en: 'Podcasts, channels, tools and content to keep learning. All in Spanish or with subtitles.' },
  'res.podcasts': { es: 'Podcasts en español', en: 'Spanish podcasts' },
  'res.youtube': { es: 'Canales de YouTube', en: 'YouTube Channels' },
  'res.tools': { es: 'Herramientas para explorar', en: 'Tools to explore' },
  'res.best': { es: 'El mejor recurso: experimentar', en: 'The best resource: experiment' },
  'res.bestText': { es: 'Dedica 15 minutos al día a probar algo nuevo con IA. Un prompt diferente, una herramienta nueva, una automatización básica. La consistencia gana.', en: 'Spend 15 minutes a day trying something new with AI. A different prompt, a new tool, a basic automation. Consistency wins.' },
  'res.bestText2': { es: 'Y si descubres algo que funciona — compártelo con el equipo. Así crecemos todos.', en: 'And if you discover something that works — share it with the team. That\'s how we all grow.' },

  // Area labels
  'area.general': { es: 'Uso General', en: 'General Use' },
  'area.operaciones': { es: 'Operaciones', en: 'Operations' },
  'area.ventas': { es: 'Ventas', en: 'Sales' },
  'area.liderazgo': { es: 'Liderazgo', en: 'Leadership' },
  'area.tecnologia': { es: 'Tecnología', en: 'Technology' },

  // Roles
  'nav.team': { es: 'Equipo', en: 'Team' },
  'nav.roles': { es: 'Roles & Skills', en: 'Roles & Skills' },
  'nav.equipo': { es: 'Equipo', en: 'Team' },
  'nav.admin': { es: 'Admin', en: 'Admin' },

  // Misc
  'misc.operation': { es: 'Operación', en: 'Operation' },
  'misc.states': { es: '9 estados en México', en: '9 states in Mexico' },
  'misc.units': { es: 'Unidades activas', en: 'Active units' },
  'misc.activeClients': { es: 'Clientes activos', en: 'Active clients' },
  'misc.houses': { es: 'Casas operativas', en: 'Operational houses' },
  'misc.pipelineCount': { es: 'Cuentas en pipeline', en: 'Accounts in pipeline' },
  'misc.inProcess': { es: 'en proceso', en: 'in process' },
};

function t(key) {
  const entry = T[key];
  if (!entry) return key;
  return entry[currentLang] || entry['es'] || key;
}

function setLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  updateNavLabels();
  // Re-render current page
  const active = document.querySelector('.nav-links a.active');
  if (active) renderPage(active.dataset.page);
}

function updateNavLabels() {
  const mapping = {
    'home': 'nav.home',
    'casas': 'nav.casas',
    'clientes': 'nav.clients',
    'kpis': 'nav.kpis',
    'reuniones': 'nav.meetings',
    'mandamientos': 'nav.mandamientos',
    'prompts': 'nav.prompts',
    'limites': 'nav.limits',
    'faq': 'nav.faq',
    'lms': 'nav.lms',
    'hackathons': 'nav.hackathons',
    'recursos': 'nav.resources',
    'roles': 'nav.roles',
    'equipo': 'nav.equipo',
    'admin': 'nav.admin'
  };
  const sectionMapping = {
    'Operaciones': 'nav.operations',
    'AI & Digitalización': 'nav.ai',
    'Aprendizaje': 'nav.learning',
    'Equipo': 'nav.team'
  };
  document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
    const key = mapping[a.dataset.page];
    if (key) a.textContent = t(key);
  });
  document.querySelectorAll('.nav-links li.nav-section').forEach(li => {
    const key = sectionMapping[li.textContent.trim()] || sectionMapping[li.dataset.section];
    if (key) li.textContent = t(key);
    li.dataset.section = li.textContent.trim();
  });
}
