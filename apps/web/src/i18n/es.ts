import type { WebMessages } from './types.js';

export const es: WebMessages = {
  meta: {
    title: 'Geo Lens — auditorías GEO y AEO para citas de IA',
    description:
      'Comprueba qué tan lista está una web para ser citada por la búsqueda con IA, con una puntuación clara, brechas en lenguaje sencillo y un plan de acción.',
  },
  header: {
    localeGroup: 'Idioma',
    themeGroup: 'Tema',
    themeLight: 'Claro',
    themeDark: 'Oscuro',
    navLabel: 'Navegación de la landing',
    navHow: 'Cómo funciona',
    navDesktop: 'Desktop y MCP',
    navWeb: 'App Web',
    openWebCta: 'Abrir App Web',
    downloadCta: 'Descargar Desktop',
  },
  hero: {
    tag: 'Pensado para equipos de marketing y SEO',
    title: 'Descubre cómo la IA lee y cita tu marca',
    description:
      'Pega una marca y una URL. Geo Lens comprueba si los sistemas de IA pueden leer y citar tus páginas, y te da una puntuación clara, brechas en lenguaje sencillo y un plan de acción, sin volcados de rastreo.',
    primaryCta: 'Probar App Web ahora',
    secondaryCta: 'Descargar para Mac y Windows',
    meta: 'El historial del navegador se queda en este dispositivo · El desktop incluye geo-lens-mcp para cualquier agente · Interfaz en inglés y español',
  },
  preview: {
    brand: 'Geo Lens',
    url: 'https://geolens.app',
    status: 'Lista para citar',
    scoreLabel: 'Preparación GEO y AEO',
    maxLabel: '/ 100',
    briefLabel: 'Resumen de página',
    briefValue: 'Opcional, si añades una clave',
    gapsTitle: 'Brechas en lenguaje claro',
    gapReady: 'Los bots de IA pueden leer tus páginas de servicios y precios.',
    gapMissing: 'Falta un resumen de marca de 2 frases en la portada para respuestas de IA.',
    topAction: 'Acción principal: Añadir FAQ y un resumen claro',
    cta: 'Analizar tu web',
  },
  bento: {
    clarityTitle: 'Diseñado para entender, no para volcar rastreos',
    clarityBody:
      'Pega el nombre de tu marca y la URL. Geo Lens comprueba si los sistemas de IA pueden leer y citar tus páginas, y te entrega una lista de mejoras priorizada.',
    readinessTitle: 'Preparación GEO y AEO',
    readinessBody: 'Revisa el acceso de bots, los datos estructurados y los encabezados claros.',
    briefTitle: 'Resumen de página opcional',
    briefBody:
      'En el escritorio, añade tu propia clave API para que un modelo lea la página rastreada e indique qué hace el negocio, a quién sirve y qué falta.',
    desktopTitle: 'Desktop local y MCP',
    desktopBody:
      'Instala la app Tauri para guardar el historial en SQLite local. La misma instalación incluye geo-lens-mcp para que cualquier agente ejecute las mismas auditorías en local.',
    sqliteTitle: 'SQLite local + geo-lens-mcp',
    sqliteBody: 'Privado en tu equipo · Sin dependencia de la nube',
  },
  banner: {
    title: 'La misma comprobación de preparación en tu navegador',
    description:
      '¿Quieres una puntuación rápida sin instalar nada? Abre la App Web de Geo Lens: preparación del sitio, brechas en lenguaje sencillo y plan de acción en inglés o español.',
    cta: 'Abrir App Web',
  },
  footer: {
    tag: '· Preparación GEO/AEO',
    desktop: 'Desktop (Tauri)',
    web: 'App Web',
    mcp: 'geo-lens-mcp',
    github: 'GitHub',
  },
  audit: {
    shell: {
      newAudit: 'Nueva auditoría',
      history: 'Historial',
      guide: 'Guía',
      landing: 'Inicio',
      navLabel: 'Navegación principal',
      back: 'Volver',
    },
    home: {
      title: 'Ejecutar auditoría GEO y AEO',
      description: 'Comprueba qué tan lista está tu web para ser citada por IA.',
      brandLabel: 'Nombre de marca',
      brandPlaceholder: 'p. ej. Geo Lens',
      brandHint: 'Opcional. Se usa como nombre del sitio en el historial.',
      urlLabel: 'URL del sitio',
      urlPlaceholder: 'https://geolens.app',
      urlHint: 'Pega tu página de inicio o una landing importante.',
      submitLabel: 'Ejecutar auditoría GEO y AEO',
      recentTitle: 'Auditorías recientes',
      viewHistory: 'Ver todo el historial',
      recentEmpty: 'Aún no hay auditorías.',
      colBrand: 'Sitio',
      colScore: 'Puntuación GEO',
      colChecked: 'Última revisión',
      colAction: 'Acción',
      scoreValue: '{{score}} / 100',
      openLabel: 'Abrir',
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
      overallBody:
        'El número grande es la preparación del sitio. El auditor web puntúa solo esa comprobación.',
      gapsTitle: 'Brechas y plan de acción',
      gapsBody:
        'Todo lo que resta puntos se convierte en una brecha, ordenada por impacto (alto, medio, bajo). Cada una explica qué falla en lenguaje claro y qué hacer. El plan de acción es esa misma lista por prioridad: arregla primero lo de alto impacto para ganar más puntos.',
    },
    analyzing: {
      title: 'Analizando',
      description: 'Revisando señales de preparación de tu sitio.',
      steps: {
        crawl: 'Leyendo páginas y señales del sitio',
        score: 'Puntuando preparación y listando brechas',
      },
    },
    result: {
      bandLabels: {
        good: 'Fuerte',
        warn: 'Mejorable',
        bad: 'Bloqueado',
      },
      dimensionLabel: 'Preparación del sitio',
      impactLabels: {
        high: 'Alto impacto',
        medium: 'Impacto medio',
        low: 'Bajo impacto',
      },
      gapsTitle: 'Principales brechas',
      strengthsTitle: 'Lo que está bien',
      actionPlanCta: 'Abrir plan de acción',
      newAuditCta: 'Hacer otra auditoría',
      missing: 'Esta auditoría no está guardada en este navegador.',
    },
    actionPlan: {
      title: 'Plan de acción',
      description: 'Aborda estas brechas en orden para ganar más preparación.',
      empty: 'Sin brechas — mantén fuertes las señales del sitio.',
      backToResult: 'Volver al resultado',
      impactLabels: {
        high: 'Alto impacto',
        medium: 'Impacto medio',
        low: 'Bajo impacto',
      },
    },
    history: {
      title: 'Historial',
      description: 'Auditorías guardadas en este navegador.',
      empty: 'Aún no hay auditorías guardadas.',
      openLabel: 'Abrir',
      bandLabels: {
        good: 'Fuerte',
        warn: 'Mejorable',
        bad: 'Bloqueado',
      },
    },
    verdicts: {
      good: 'Buena preparación del sitio para citas de IA',
      warn: 'La preparación del sitio necesita trabajo antes de que la IA pueda citarte con fiabilidad',
      bad: 'La preparación del sitio está bloqueada para el descubrimiento por IA',
    },
    errors: {
      'invalid-url': 'Introduce una URL http o https válida.',
      'blocked-url': 'Esa dirección no se puede auditar desde la app web.',
      'unreachable': 'No se pudo acceder al sitio. Revisa la URL e inténtalo de nuevo.',
      'timeout': 'El sitio tardó demasiado en responder. Inténtalo de nuevo.',
      'http': 'El sitio devolvió un error ({{status}}).',
      'not-html': 'Esa URL no devolvió una página web.',
      'generic': 'No se pudo completar la auditoría. Inténtalo de nuevo.',
    },
    findings: {
      'page-text-thin': {
        problem: 'Los crawlers de IA casi no ven texto en esta página sin ejecutar JavaScript.',
        whatToDo:
          'Renderiza el contenido principal en el HTML (en servidor o estático) para que los asistentes de IA puedan leerlo y citarlo.',
      },
      'missing-title': {
        problem: 'La página no tiene etiqueta title.',
        whatToDo: 'Añade un title claro y único que nombre la marca y el tema de la página.',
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
  },
};
