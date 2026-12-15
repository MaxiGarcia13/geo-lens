import type { DesktopMessages } from './types.js';

export const es = {
  shell: {
    brand: 'Geo Lens',
    home: 'Nueva auditoría',
    history: 'Historial',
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
    exportLabel: 'Exportar informe',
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
  settings: {
    title: 'Ajustes',
    description: 'Las claves API se guardan en el almacén seguro del SO — nunca en SQLite.',
    languageLabel: 'Idioma',
    languageGroupLabel: 'Idioma',
    openaiKeyLabel: 'Clave API de OpenAI',
    anthropicKeyLabel: 'Clave API de Anthropic',
    openaiKeyPlaceholder: 'sk-…',
    anthropicKeyPlaceholder: 'sk-ant-…',
    modelLabel: 'Modelo por defecto',
    modelPlaceholder: 'gpt-4.1-mini',
    saveLabel: 'Guardar ajustes',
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
