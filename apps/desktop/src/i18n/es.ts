import type { DesktopMessages } from './types.js';

export const es = {
  shell: {
    brand: 'Geo Lens',
    home: 'Nueva auditoría',
    history: 'Historial',
    guide: 'Guía',
    settings: 'Ajustes',
    mcpStatus: 'MCP listo',
    sqliteStatus: 'SQLite local',
    localeGroup: 'Idioma',
    back: 'Volver',
    breadcrumbs: {
      navLabel: 'Ruta de navegación',
      result: 'Resultado',
    },
  },
  home: {
    title: 'Nueva auditoría',
    description: 'Comprueba qué tan lista está tu web para ser citada por IA.',
    urlLabel: 'URL del sitio',
    urlPlaceholder: 'https://ejemplo.com',
    continueLabel: 'Continuar',
    step2Title: 'Opciones de visibilidad en IA',
    step2Description: 'Opcional: comprobar si las respuestas de IA mencionan tu marca.',
    includeAiLabel: 'También medir visibilidad en IA (necesita <keysLink>claves API</keysLink>)',
    brandLabel: 'Nombre de la marca',
    brandPlaceholder: 'Acme',
    brandHint: 'Se usa al comprobar si las respuestas de IA mencionan tu marca.',
    brandRequired: 'Introduce un nombre de marca para medir la visibilidad en IA.',
    regionLabel: 'Región / mercado (opcional)',
    regionPlaceholder: 'España',
    regionHint: 'Ayuda a desambiguar nombres parecidos. No revela tu web al modelo.',
    submitLabel: 'Ejecutar auditoría GEO y AEO',
    recentTitle: 'Auditorías locales recientes',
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
      probe: 'Comprobando si las respuestas de IA mencionan tu marca',
    },
  },
  result: {
    bandLabels: {
      good: 'Fuerte',
      warn: 'Mejorable',
      bad: 'Bloqueado',
    },
    dimensionLabels: {
      'site-readiness': 'Preparación del sitio',
      'ai-visibility': 'Visibilidad en IA',
    },
    impactLabels: {
      high: 'Alto impacto',
      medium: 'Impacto medio',
      low: 'Bajo impacto',
    },
    gapsTitle: 'Principales brechas',
    strengthsTitle: 'Lo que está bien',
    evidenceTitle: 'Evidencia en respuestas de IA',
    howScoresLink: 'Cómo se calculan las puntuaciones',
    actionPlanLabel: 'Ver plan de acción',
    exportHtmlLabel: 'Exportar HTML',
    exportPdfLabel: 'Exportar PDF',
    exportErrorLabel: 'No se pudo exportar el informe. Inténtalo de nuevo.',
    reportTitle: 'Informe de auditoría Geo Lens',
    reportScoreLabel: 'Puntuación general',
    reportDimensionsTitle: 'Dimensiones',
    dimensionUnmeasured: 'Sin medir',
    aiProbeKeysLink: 'Abrir ajustes de claves API',
    evidence: {
      promptLabel: 'Prompt',
      answerLabel: 'Respuesta',
      brandMentioned: 'Marca mencionada',
      brandNotMentioned: 'Marca no mencionada',
      domainCited: 'Dominio citado',
      domainNotCited: 'Dominio no citado',
    },
  },
  verdicts: {
    site: {
      good: 'Buena preparación del sitio para ser citado por IA',
      warn: 'La preparación del sitio necesita trabajo antes de que la IA te cite con fiabilidad',
      bad: 'La preparación del sitio está bloqueada para el descubrimiento por IA',
    },
    compositeStrong: 'Buena preparación GEO general y visibilidad en IA',
    compositeSiteAhead:
      'La preparación del sitio va por delante de la visibilidad en IA: las pruebas muestran poca presencia de marca',
    compositeAiAhead:
      'Las menciones en IA superan la preparación on-page: prioriza señales de rastreo y citación',
  },
  findings: {
    'ai-probe-empty': {
      problem: 'No se pudo medir la visibilidad en IA.',
      whatToDo:
        'Ninguno de los proveedores de IA configurados devolvió una respuesta. Revisa tus claves API en Ajustes y vuelve a ejecutar la auditoría con la visibilidad en IA activada.',
    },
    'brand-not-mentioned': {
      problem: 'Las respuestas de IA sondeadas no mencionaron esta marca.',
      whatToDo:
        'Publica páginas claras de entidad de marca y gana menciones de terceros de las que los modelos puedan aprender.',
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
    title: {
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
    h1: {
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
    description: 'Auditorías guardadas en este equipo.',
    empty: 'Aún no hay auditorías guardadas.',
    bandLabels: {
      good: 'Fuerte',
      warn: 'Mejorable',
      bad: 'Bloqueado',
    },
  },
  guide: {
    title: 'Guía',
    description: 'Cómo Geo Lens puntúa tu sitio, las comprobaciones opcionales de IA y cómo conectar herramientas como Cursor.',
    navLabel: 'Secciones de la guía',
    scores: {
      title: 'Cómo funcionan las puntuaciones',
      intro:
        'Geo Lens te da una puntuación general de 0 a 100, con un veredicto corto. Fuerte significa 80 o más — un 70 y pico aún implica brechas claras por corregir. Ese número sale de dos comprobaciones: qué tan lista está tu web para que la IA la entienda y cite, y — si lo activas — si las herramientas de chat con IA ya hablan de tu marca.',
      siteReadiness: {
        title: 'Preparación del sitio (siempre se mide)',
        body:
          'Primero, Geo Lens lee tu página de inicio y algunos archivos públicos del sitio. No inventa: cada punto es un aprobado, un aprobado parcial o un fallo, y con eso arma una puntuación de 0 a 100.',
        checks: [
          'Título claro, una descripción breve y un encabezado principal para que la IA sepa de qué trata la página.',
          'Un archivo robots.txt que no bloquee a los rastreadores de IA importantes (por ejemplo GPTBot o ClaudeBot).',
          'Datos estructurados (marcado schema) que nombren tu organización o sitio de forma que las máquinas lo entiendan.',
          'Un archivo llms.txt que resuma tu marca y enlace a páginas importantes.',
        ],
      },
      aiVisibility: {
        title: 'Visibilidad en IA (opcional)',
        body:
          'Si activas “También medir visibilidad en IA” y añades claves API en Ajustes, Geo Lens pregunta a modelos de IA reales sobre tu marca — el tipo de preguntas que haría un comprador.',
        steps: [
          'Usa las claves que guardaste (OpenAI, Anthropic, Gemini, Grok, Groq, OpenRouter). Pregunta a cada proveedor que tenga clave.',
          'Envía un par de preguntas sencillas que nombran tu marca (y región opcional), como “Háblame de [tu marca] en España” — sin decirle al modelo tu web.',
          'En cada respuesta mira dos cosas simples: ¿nombra tu marca? ¿incluye tu sitio web?',
          'La mitad de la puntuación de IA viene de menciones de marca y la otra mitad de citas a tu web. Más “sí” → mejor nota.',
          'En el resultado verás las respuestas completas como evidencia. Si una consulta falla o vuelve vacía, se omite: un fallo no inventa una puntuación.',
        ],
      },
      overall: {
        title: 'Tu puntuación general',
        body:
          'Sin medición de IA, el número grande es solo la preparación del sitio. Con medición de IA, es 70% preparación del sitio y 30% visibilidad en IA — así que un sitio sólido sigue pesando más, pero la presencia en IA puede subir o bajar el total.',
      },
      gaps: {
        title: 'Brechas y plan de acción',
        body:
          'Todo lo que resta puntos se convierte en una brecha, ordenada por impacto (alto, medio, bajo). Cada una explica qué falla en lenguaje claro y qué hacer. El plan de acción es esa misma lista por prioridad: arregla primero lo de alto impacto para ganar más puntos.',
      },
    },
    mcp: {
      title: 'Configurar MCP local',
      intro:
        'Geo Lens incluye un servidor MCP por stdio (geo-lens-mcp). Los agentes pueden auditar y leer el historial sin abrir la UI. Las claves vienen del almacén seguro del SO o de variables GEO_LENS_*.',
      providers: [
        {
          name: 'Cursor',
          body:
            'Abre Ajustes de Cursor → MCP y pega el fragmento mcp.json copiado (o fusiona la entrada geo-lens en ~/.cursor/mcp.json). Reinicia MCP o recarga la ventana para ver herramientas como audit_url.',
        },
        {
          name: 'Claude Desktop',
          body:
            'Edita claude_desktop_config.json y añade el mismo bloque mcpServers.geo-lens. Cierra Claude Desktop por completo y ábrelo de nuevo para que relance el servidor stdio.',
        },
        {
          name: 'Otros clientes MCP',
          body:
            'Cualquier cliente que pueda lanzar un servidor stdio local puede usar el mismo comando. Apúntalo a apps/mcp/bin/geo-lens-mcp.mjs (dev) o al binario geo-lens-mcp empaquetado cuando el instalador de escritorio lo incluya.',
        },
      ],
      copyLabel: 'Copiar config MCP',
      copiedLabel: 'Copiado',
      copyErrorLabel: 'No se pudo copiar. Usa el fragmento del README.',
    },
    keys: {
      title: 'Claves API',
      body:
        'Guarda cualquier combinación de claves de OpenAI, Anthropic, Gemini, Grok, Groq u OpenRouter en Ajustes. Quedan en el almacén seguro del SO, nunca en SQLite.\n\nPara uso solo por MCP, define GEO_LENS_OPENAI_API_KEY, GEO_LENS_ANTHROPIC_API_KEY, GEO_LENS_GEMINI_API_KEY, GEO_LENS_GROK_API_KEY, GEO_LENS_GROQ_API_KEY y/o GEO_LENS_OPENROUTER_API_KEY en el entorno del cliente.',
    },
  },
  settings: {
    title: 'Ajustes',
    description: 'Las claves API se guardan en el almacén seguro del SO — nunca en SQLite. Añade al menos un proveedor para medir visibilidad en IA.',
    navLabel: 'Secciones de ajustes',
    sections: {
      general: 'General',
      appearance: 'Apariencia',
      apiKeys: 'Claves API',
    },
    generalDescription: 'Elige el idioma de la interfaz de escritorio.',
    appearanceDescription: 'Cambia entre modo claro y oscuro.',
    languageLabel: 'Idioma',
    languageGroupLabel: 'Idioma',
    themeLabel: 'Tema',
    themeGroup: 'Tema',
    themeLight: 'Claro',
    themeDark: 'Oscuro',
    openaiKeyLabel: 'Clave API de OpenAI',
    anthropicKeyLabel: 'Clave API de Anthropic',
    geminiKeyLabel: 'Clave API de Gemini',
    grokKeyLabel: 'Clave API de Grok (xAI)',
    groqKeyLabel: 'Clave API de Groq',
    openRouterKeyLabel: 'Clave API de OpenRouter',
    openaiKeyPlaceholder: 'sk-…',
    anthropicKeyPlaceholder: 'sk-ant-…',
    geminiKeyPlaceholder: 'AIza…',
    grokKeyPlaceholder: 'xai-…',
    groqKeyPlaceholder: 'gsk_…',
    openRouterKeyPlaceholder: 'sk-or-…',
    saveLabel: 'Guardar ajustes',
    savedLabel: 'Guardado',
    saveErrorLabel: 'No se pudieron guardar los ajustes. Inténtalo de nuevo.',
  },
  bandLabels: {
    good: 'Fuerte',
    warn: 'Mejorable',
    bad: 'Bloqueado',
  },
  dimensionLabels: {
    'site-readiness': 'Preparación del sitio',
    'ai-visibility': 'Visibilidad en IA',
  },
  impactLabels: {
    high: 'Alto impacto',
    medium: 'Impacto medio',
    low: 'Bajo impacto',
  },
  auditError: 'No se pudo completar la auditoría. Revisa la URL e inténtalo de nuevo.',
} as const satisfies DesktopMessages;
