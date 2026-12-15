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
  },
  home: {
    title: 'Nueva auditoría',
    description: 'Comprueba qué tan lista está tu web para ser citada por IA.',
    brandLabel: 'Marca',
    brandPlaceholder: 'Acme',
    urlLabel: 'URL del sitio',
    urlPlaceholder: 'https://ejemplo.com',
    includeAiLabel: 'También medir visibilidad en IA (necesita claves API)',
    submitLabel: 'Ejecutar auditoría GEO y AEO',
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
    evidenceTitle: 'Evidencia en respuestas de IA',
    actionPlanLabel: 'Ver plan de acción',
    exportHtmlLabel: 'Exportar HTML',
    exportPdfLabel: 'Exportar PDF',
    reportTitle: 'Informe de auditoría Geo Lens',
    reportScoreLabel: 'Puntuación general',
    reportDimensionsTitle: 'Dimensiones',
    evidence: {
      promptLabel: 'Prompt',
      answerLabel: 'Fragmento de respuesta',
      brandMentioned: 'Marca mencionada',
      brandNotMentioned: 'Marca no mencionada',
      domainCited: 'Dominio citado',
      domainNotCited: 'Dominio no citado',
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
    description: 'Cómo Geo Lens puntúa sitios y cómo conectar el servidor MCP local.',
    navLabel: 'Secciones de la guía',
    scores: {
      title: 'Cómo funcionan las puntuaciones',
      intro:
        'Cada auditoría empieza con un análisis determinista de preparación del sitio. La visibilidad en IA es opcional y solo corre si la activas y hay claves API.',
      steps: [
        'El crawl recoge HTML más robots.txt, llms.txt y señales de datos estructurados.',
        'La preparación del sitio puntúa esas señales en una rúbrica 0–100 y convierte fallos en brechas accionables.',
        'Si activas visibilidad en IA, Geo Lens consulta 1–2 modelos sobre mención de marca y cita del dominio.',
        'La visibilidad en IA se puntúa según tasas de mención y cita en las respuestas útiles de la sonda.',
      ],
      composite:
        'Cuando corren sondas de IA, la puntuación hero es 70% preparación del sitio + 30% visibilidad en IA. Sin sondas, la puntuación hero es solo preparación del sitio.',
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
        'Guarda claves de OpenAI y/o Anthropic en Ajustes. Quedan en el almacén seguro del SO, nunca en SQLite.\n\nPara uso solo por MCP, también puedes definir GEO_LENS_OPENAI_API_KEY y GEO_LENS_ANTHROPIC_API_KEY en el entorno del cliente.',
    },
  },
  settings: {
    title: 'Ajustes',
    description: 'Las claves API se guardan en el almacén seguro del SO — nunca en SQLite.',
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
    openaiKeyPlaceholder: 'sk-…',
    anthropicKeyPlaceholder: 'sk-ant-…',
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
