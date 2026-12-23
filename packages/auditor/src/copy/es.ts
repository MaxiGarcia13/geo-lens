import type { AuditorMessages } from './types.js';

export const es: AuditorMessages = {
  shell: {
    brand: 'Geo Lens',
    back: 'Volver',
    newAudit: 'Nueva auditoría',
    history: 'Historial',
    guide: 'Guía',
    breadcrumbs: {
      navLabel: 'Ruta de navegación',
      result: 'Resultado',
    },
  },
  home: {
    title: 'Ejecutar auditoría GEO y AEO',
    description: 'Comprueba qué tan lista está tu web para ser citada por IA.',
    brandLabel: 'Nombre de la marca',
    brandPlaceholder: 'p. ej. Northstar Legal',
    brandHint: 'Opcional. Se usa como nombre del sitio en el historial.',
    urlLabel: 'URL del sitio',
    urlPlaceholder: 'https://ejemplo.com',
    urlHint: 'Pega tu página de inicio o una landing importante.',
    submitLabel: 'Ejecutar auditoría GEO y AEO',
    viewHistory: 'Ver todo el historial',
    recentEmpty: 'Aún no hay auditorías.',
    colBrand: 'Sitio',
    colScore: 'Puntuación GEO',
    colChecked: 'Última revisión',
    colAction: 'Acción',
    scoreValue: '{{score}} / 100',
    openLabel: 'Abrir',
  },
  analyzing: {
    title: 'Analizando',
    description: 'Revisando señales de preparación de tu sitio.',
    steps: {
      crawl: 'Leyendo páginas y señales del sitio',
      score: 'Puntuando preparación y listando brechas',
      brief: 'Leyendo tu página como lo haría una IA',
    },
  },
  result: {
    bandLabels: {
      good: 'Fuerte',
      warn: 'Mejorable',
      bad: 'Bloqueado',
    },
    dimensionLabel: 'Preparación del sitio',
    dimensionUnmeasured: 'Sin medir',
    impactLabels: {
      high: 'Alto impacto',
      medium: 'Impacto medio',
      low: 'Bajo impacto',
    },
    gapsTitle: 'Principales brechas',
    strengthsTitle: 'Lo que está bien',
  },
  actionPlan: {
    title: 'Plan de acción',
    description: 'Aborda estas brechas en orden para ganar más preparación.',
    empty: 'Sin brechas — mantén fuertes las señales del sitio.',
    impactLabels: {
      high: 'Alto impacto',
      medium: 'Impacto medio',
      low: 'Bajo impacto',
    },
  },
  history: {
    title: 'Historial',
    empty: 'Aún no hay auditorías guardadas.',
    openLabel: 'Abrir',
    bandLabels: {
      good: 'Fuerte',
      warn: 'Mejorable',
      bad: 'Bloqueado',
    },
  },
  verdicts: {
    good: 'Buena preparación del sitio para ser citado por IA',
    warn: 'La preparación del sitio necesita trabajo antes de que la IA te cite con fiabilidad',
    bad: 'La preparación del sitio está bloqueada para el descubrimiento por IA',
  },
  errors: {
    invalidUrl: 'Escribe una URL válida, por ejemplo https://ejemplo.com.',
    unreachable:
      'No se pudo conectar con esta web. Revisa la URL o inténtalo más tarde si el sitio está caído. Algunos servidores usan una configuración HTTPS antigua que Geo Lens no puede abrir.',
    timeout: 'La web tardó demasiado en responder. Inténtalo de nuevo en un momento.',
    http: 'La web devolvió un error ({{status}}). Revisa la URL e inténtalo de nuevo.',
    notHtml: 'Esa URL no devolvió una página web.',
    generic: 'No se pudo completar la auditoría. Inténtalo de nuevo.',
  },
  findings: {
    'ai-probe-empty': {
      problem: 'No se pudo medir la visibilidad en IA.',
      whatToDo:
        'Ninguno de los proveedores de IA configurados devolvió una respuesta. Revisa tus claves API en Ajustes y vuelve a ejecutar la auditoría con la visibilidad en IA activada.',
    },
    'ai-category-missing': {
      problem: 'No se pudo medir la visibilidad en IA porque no se conoce la categoría de mercado.',
      whatToDo:
        'Activa el resumen de la página para que Geo Lens lea una categoría, y vuelve a ejecutar la auditoría.',
    },
    'brand-absent-from-category': {
      problem: 'Las respuestas de IA sobre tu categoría no mencionaron esta marca.',
      whatToDo:
        'Publica páginas que nombren tu categoría, público y región con palabras claras, y consigue menciones en webs de comparativas y reseñas que leen los modelos.',
    },
    'competitors-outrank-brand': {
      problem: 'Tus competidores aparecen en más respuestas de IA que tú: {{detail}}.',
      whatToDo:
        'Estudia las páginas y listados que citan a esos competidores y publica contenido comparativo y de casos de uso que responda a las mismas preguntas.',
    },
    'page-text-thin': {
      problem: 'Los crawlers de IA casi no ven texto en esta página sin ejecutar JavaScript.',
      whatToDo:
        'Renderiza el contenido principal en el HTML (en servidor o estático) para que los asistentes de IA puedan leerlo y citarlo.',
    },
    'page-brief-missing-info': {
      problem: 'La IA no encontró esto en la página: {{detail}}',
      whatToDo:
        'Indícalo con claridad en la página (una sección breve o una entrada de FAQ) para que las respuestas de IA puedan citarlo.',
    },
    'positioning-mismatch': {
      problem: 'La IA lee esta página de forma distinta a como quieres que te vean: {{detail}}',
      whatToDo:
        'Reescribe el titular, la introducción y la meta description para que expresen tu posicionamiento con palabras claras.',
    },
    'positioning-partial': {
      problem: 'La IA solo coincide en parte con tu posicionamiento: {{detail}}',
      whatToDo: 'Haz explícita la parte que falta de tu posicionamiento cerca del inicio de la página.',
    },
    'domain-not-cited': {
      problem: 'Los modelos mencionaron la marca pero no citaron el sitio.',
      whatToDo:
        'Refuerza las señales del dominio oficial (About, schema, llms.txt) para que las respuestas puedan citar tu URL.',
    },
    'missing-title': {
      problem: 'La página no tiene etiqueta title.',
      whatToDo: 'Añade un <title> claro y único que nombre la marca y el tema de la página.',
    },
    'title-too-short': {
      problem: 'El título de la página es demasiado corto para ser útil en citas de IA.',
      whatToDo: 'Amplía el título para describir la marca y la página en lenguaje sencillo.',
    },
    'title-too-long': {
      problem: 'El título de la página es muy largo y puede truncarse en las respuestas.',
      whatToDo: 'Acorta el título a unos 50–60 caracteres manteniendo la marca.',
    },
    'title': {
      problem: 'La página tiene una etiqueta title clara.',
      whatToDo: 'Mantén el título único y descriptivo para que la IA pueda nombrar la página con precisión.',
    },
    'missing-meta-description': {
      problem: 'La página no tiene meta description.',
      whatToDo:
        'Añade una meta description que resuma qué ofrece la página en una o dos frases.',
    },
    'meta-description-too-short': {
      problem: 'La meta description es demasiado corta para explicar la página.',
      whatToDo:
        'Escribe una descripción más completa (unos 120–160 caracteres) que los sistemas de IA puedan citar.',
    },
    'meta-description': {
      problem: 'La página tiene una meta description útil.',
      whatToDo: 'Manténla como un resumen claro que la IA pueda citar al referenciar la página.',
    },
    'missing-h1': {
      problem: 'La página no tiene un encabezado H1.',
      whatToDo: 'Añade un H1 principal que indique el tema central de la página.',
    },
    'multiple-h1': {
      problem: 'La página tiene varios encabezados H1.',
      whatToDo: 'Deja un solo H1 para el tema principal y baja el resto a H2/H3.',
    },
    'h1': {
      problem: 'La página tiene un único H1 claro.',
      whatToDo: 'Mantén un encabezado principal para que el tema quede inequívoco al citar.',
    },
    'missing-robots-txt': {
      problem: 'No se encontró un robots.txt en el origen del sitio.',
      whatToDo:
        'Publica un robots.txt y permite crawlers de IA reputados (GPTBot, ClaudeBot, Google-Extended, PerplexityBot), salvo que quieras bloquearlos a propósito.',
    },
    'robots-txt': {
      problem: 'El robots.txt está publicado en el origen del sitio.',
      whatToDo: 'Manténlo disponible para que los crawlers sepan cómo tratar el acceso de bots de IA.',
    },
    'ai-bots-unknown': {
      problem: 'No se pudo verificar el acceso de crawlers de IA desde robots.txt.',
      whatToDo: 'Añade reglas en robots.txt que permitan explícitamente los bots de IA por los que quieres ser citado.',
    },
    'ai-bots-blocked': {
      problem: 'Hay crawlers de IA importantes bloqueados en robots.txt ({{names}}).',
      whatToDo:
        'Permite GPTBot, ClaudeBot, Google-Extended y PerplexityBot salvo que tengas un motivo deliberado para bloquearlos.',
    },
    'ai-bots-partially-blocked': {
      problem: 'Algunos crawlers de IA están bloqueados en robots.txt ({{names}}).',
      whatToDo:
        'Revisa las reglas Disallow de bots de IA y permite los motores que deberían descubrir tu marca.',
    },
    'ai-bots': {
      problem: 'Los crawlers de IA principales no están bloqueados en robots.txt.',
      whatToDo:
        'Mantén permitidos GPTBot, ClaudeBot, Google-Extended y PerplexityBot salvo que tengas un motivo deliberado para bloquearlos.',
    },
    'missing-json-ld': {
      problem: 'No se encontró JSON-LD estructurado válido en la página.',
      whatToDo:
        'Añade JSON-LD de schema.org (por ejemplo Organization o WebSite) para que la IA entienda la entidad.',
    },
    'json-ld-weak-types': {
      problem: 'Hay JSON-LD, pero faltan tipos de entidad habituales que reconoce la IA.',
      whatToDo: 'Incluye tipos como Organization, WebSite, Article o FAQPage.',
    },
    'json-ld': {
      problem: 'La página incluye JSON-LD estructurado útil.',
      whatToDo:
        'Mantén tipos de entidad como Organization o WebSite para que la IA entienda la marca.',
    },
    'missing-llms-txt': {
      problem: 'No se encontró un archivo llms.txt en el origen del sitio.',
      whatToDo:
        'Añade un /llms.txt que resuma tu marca y dirija a la IA a las páginas clave.',
    },
    'llms-txt-too-thin': {
      problem: 'Existe llms.txt, pero tiene muy poco contenido útil.',
      whatToDo:
        'Amplía llms.txt con un resumen breve de la marca y enlaces a docs o páginas importantes.',
    },
    'llms-txt': {
      problem: 'llms.txt está presente con contenido útil.',
      whatToDo: 'Mantén actualizados el resumen de marca y los enlaces clave para los crawlers de IA.',
    },
  },
  guide: {
    title: 'Cómo funcionan las puntuaciones',
    intro:
      'Geo Lens te da una puntuación general de 0 a 100, con un veredicto corto. Fuerte significa 80 o más — un 70 y pico aún implica brechas claras por corregir. Ese número es qué tan lista está tu web para que la IA la entienda y la cite.',
    siteReadinessTitle: 'Preparación del sitio',
    siteReadinessBody:
      'Geo Lens lee tu página de inicio y algunos archivos públicos del sitio. Cada punto es un aprobado, un aprobado parcial o un fallo, y con eso arma una puntuación de 0 a 100.',
    siteChecks: [
      'Título claro, una descripción breve y un encabezado principal para que la IA sepa de qué trata la página.',
      'Un archivo robots.txt que no bloquee a los rastreadores de IA importantes (por ejemplo GPTBot o ClaudeBot).',
      'Datos estructurados (marcado schema) que nombren tu organización o sitio de forma que las máquinas lo entiendan.',
      'Un archivo llms.txt que resuma tu marca y enlace a páginas importantes.',
    ],
    overallTitle: 'Tu puntuación general',
    gapsTitle: 'Brechas y plan de acción',
    gapsBody:
      'Todo lo que resta puntos se convierte en una brecha, ordenada por impacto (alto, medio, bajo). Cada una explica qué falla en lenguaje claro y qué hacer. El plan de acción es esa misma lista por prioridad: arregla primero lo de alto impacto para ganar más puntos.',
  },
};
