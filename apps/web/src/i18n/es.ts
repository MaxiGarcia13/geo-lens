import type { WebMessages } from './types.js';
import { es as auditorEs } from '@geo-lens/auditor';
import { composeAuditMessages } from './compose-audit-messages.js';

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
    secondaryCta: 'Descargar para Mac, Windows y Linux',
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
  downloads: {
    macos: 'macOS',
    windows: 'Windows',
    linux: 'Linux',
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
  audit: composeAuditMessages(auditorEs, {
    landing: 'Inicio',
    navLabel: 'Navegación principal',
    recentTitle: 'Auditorías recientes',
    overallBody: 'El número grande es la preparación del sitio. El auditor web puntúa solo esa comprobación.',
    actionPlanCta: 'Abrir plan de acción',
    newAuditCta: 'Hacer otra auditoría',
    missing: 'Esta auditoría no está guardada en este navegador.',
    backToResult: 'Volver al resultado',
    historyDescription: 'Auditorías guardadas en este navegador.',
    invalidUrl: 'Introduce una URL http o https válida.',
    unreachable: 'No se pudo acceder al sitio. Revisa la URL e inténtalo de nuevo.',
    timeout: 'El sitio tardó demasiado en responder. Inténtalo de nuevo.',
    http: 'El sitio devolvió un error ({{status}}).',
    notHtml: 'Esa URL no devolvió una página web.',
    blockedUrl: 'Esa dirección no se puede auditar desde la app web.',
  }),
};
