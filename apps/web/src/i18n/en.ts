import type { LandingMessages } from './types.js';

export const en: LandingMessages = {
  meta: {
    title: 'Geo Lens — GEO and AEO audits for AI citation',
    description:
      'See how ready a site is to be cited by AI search, with a clear score, plain-language gaps, and an action plan.',
  },
  header: {
    localeGroup: 'Language',
    themeGroup: 'Theme',
    themeLight: 'Light',
    themeDark: 'Dark',
    navLabel: 'Landing navigation',
    navHow: 'How it works',
    navDesktop: 'Desktop & MCP',
    downloadCta: 'Download Desktop',
  },
  hero: {
    tag: 'Built for marketing & SEO leads',
    title: 'Know how AI engines read and cite your brand',
    description:
      'Paste a brand and URL. Geo Lens checks whether AI systems can read and cite your pages, then gives your team a big score, plain-language gaps, and a clear action plan instead of technical crawl dumps.',
    primaryCta: 'Get the desktop app',
    secondaryCta: 'Download for Mac & Windows',
    meta: 'Local SQLite history · Ships geo-lens-mcp for any agent · English & Spanish UI',
  },
  preview: {
    brand: 'Geo Lens',
    url: 'https://geolens.app',
    status: 'Ready to cite',
    scoreLabel: 'GEO & AEO Readiness',
    maxLabel: '/ 100',
    briefLabel: 'Page brief',
    briefValue: 'Optional, when you add a key',
    gapsTitle: 'Plain-language gaps',
    gapReady: 'AI crawlers can read your core service and pricing pages.',
    gapMissing: 'Homepage lacks a 2-sentence brand summary for direct AI answers.',
    topAction: 'Top action: Add a clear FAQ and brand summary',
    cta: 'Get the app',
  },
  bento: {
    clarityTitle: 'Built for clarity, not crawl dumps',
    clarityBody:
      'Paste a brand name and website URL. Geo Lens checks whether AI systems can read and cite your pages, then hands you a prioritized fix list.',
    readinessTitle: 'GEO & AEO Readiness',
    readinessBody: 'Checks bot access, structured facts, and answer-ready headings.',
    briefTitle: 'Optional page brief',
    briefBody:
      'Add your own API key so a model can read the crawled page and report what the business is, who it serves, and what is missing.',
    desktopTitle: 'Local-first Desktop & MCP',
    desktopBody:
      'Install the Tauri desktop app to keep audit history in local SQLite. The same install ships geo-lens-mcp so any agent can run the same audits locally.',
    sqliteTitle: 'Local SQLite + geo-lens-mcp',
    sqliteBody: 'Private to your machine · Zero cloud lock-in',
  },
  banner: {
    title: 'Run the full audit on your machine',
    description:
      'Get the Geo Lens desktop app for the complete workflow: a clear GEO score, an action plan, local history, and English plus Spanish support.',
    cta: 'Download Desktop',
  },
  footer: {
    tag: '· GEO/AEO readiness',
    desktop: 'Desktop (Tauri)',
    mcp: 'geo-lens-mcp',
    github: 'GitHub',
  },
};
