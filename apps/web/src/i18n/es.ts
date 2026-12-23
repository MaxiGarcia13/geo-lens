import type { LandingMessages } from './types.js';

export const es: LandingMessages = {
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
    downloadCta: 'Descargar Desktop',
  },
  hero: {
    tag: 'Pensado para equipos de marketing y SEO',
    title: 'Descubre cómo la IA lee y cita tu marca',
    description:
      'Pega una marca y una URL. Geo Lens comprueba si los sistemas de IA pueden leer y citar tus páginas, y te da una puntuación clara, brechas en lenguaje sencillo y un plan de acción, sin volcados de rastreo.',
    primaryCta: 'Obtener la app de escritorio',
    secondaryCta: 'Descargar para Mac y Windows',
    meta: 'Historial SQLite local · Incluye geo-lens-mcp para cualquier agente · Interfaz en inglés y español',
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
    cta: 'Obtener la app',
  },
  bento: {
    clarityTitle: 'Diseñado para entender, no para volcar rastreos',
    clarityBody:
      'Pega el nombre de tu marca y la URL. Geo Lens comprueba si los sistemas de IA pueden leer y citar tus páginas, y te entrega una lista de mejoras priorizada.',
    readinessTitle: 'Preparación GEO y AEO',
    readinessBody: 'Revisa el acceso de bots, los datos estructurados y los encabezados claros.',
    briefTitle: 'Resumen de página opcional',
    briefBody:
      'Añade tu propia clave API para que un modelo lea la página rastreada e indique qué hace el negocio, a quién sirve y qué falta.',
    desktopTitle: 'Desktop local y MCP',
    desktopBody:
      'Instala la app Tauri para guardar el historial en SQLite local. La misma instalación incluye geo-lens-mcp para que cualquier agente ejecute las mismas auditorías en local.',
    sqliteTitle: 'SQLite local + geo-lens-mcp',
    sqliteBody: 'Privado en tu equipo · Sin dependencia de la nube',
  },
  banner: {
    title: 'Ejecuta la auditoría completa en tu equipo',
    description:
      'Obtén la app de escritorio de Geo Lens para el flujo completo: puntuación GEO clara, plan de acción, historial local y soporte en inglés y español.',
    cta: 'Descargar Desktop',
  },
  footer: {
    tag: '· Preparación GEO/AEO',
    desktop: 'Desktop (Tauri)',
    mcp: 'geo-lens-mcp',
    github: 'GitHub',
  },
};
