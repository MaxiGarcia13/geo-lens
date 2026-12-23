import type { WebMessages } from './types.js';
import { en as auditorEn } from '@geo-lens/auditor';
import { composeAuditMessages } from './compose-audit-messages.js';

export const en: WebMessages = {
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
    navWeb: 'Web App',
    openWebCta: 'Open Web App',
    downloadCta: 'Download Desktop',
  },
  hero: {
    tag: 'Built for marketing & SEO leads',
    title: 'Know how AI engines read and cite your brand',
    description:
      'Paste a brand and URL. Geo Lens checks whether AI systems can read and cite your pages, then gives your team a big score, plain-language gaps, and a clear action plan instead of technical crawl dumps.',
    primaryCta: 'Try Web App now',
    secondaryCta: 'Download for Mac, Windows, and Linux',
    meta: 'Browser history stays on this device · Desktop ships geo-lens-mcp for any agent · English & Spanish UI',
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
    cta: 'Run your site',
  },
  bento: {
    clarityTitle: 'Built for clarity, not crawl dumps',
    clarityBody:
      'Paste a brand name and website URL. Geo Lens checks whether AI systems can read and cite your pages, then hands you a prioritized fix list.',
    readinessTitle: 'GEO & AEO Readiness',
    readinessBody: 'Checks bot access, structured facts, and answer-ready headings.',
    briefTitle: 'Optional page brief',
    briefBody:
      'On desktop, add your own API key so a model can read the crawled page and report what the business is, who it serves, and what is missing.',
    desktopTitle: 'Local-first Desktop & MCP',
    desktopBody:
      'Install the Tauri desktop app to keep audit history in local SQLite. The same install ships geo-lens-mcp so any agent can run the same audits locally.',
    sqliteTitle: 'Local SQLite + geo-lens-mcp',
    sqliteBody: 'Private to your machine · Zero cloud lock-in',
  },
  downloads: {
    macos: 'macOS',
    windows: 'Windows',
    linux: 'Linux',
  },
  banner: {
    title: 'Same readiness check right in your browser',
    description:
      'Need a quick score without installing anything? Open the Geo Lens Web App for site readiness, plain-language gaps, and an action plan in English or Spanish.',
    cta: 'Launch Web App',
  },
  footer: {
    tag: '· GEO/AEO readiness',
    desktop: 'Desktop (Tauri)',
    web: 'Web App',
    mcp: 'geo-lens-mcp',
    github: 'GitHub',
  },
  audit: composeAuditMessages(auditorEn, {
    landing: 'Home',
    navLabel: 'Primary navigation',
    recentTitle: 'Recent audits',
    overallBody: 'The big number is site readiness. The web auditor scores that check only.',
    actionPlanCta: 'Open action plan',
    newAuditCta: 'Run another audit',
    missing: 'This audit is not saved in this browser.',
    backToResult: 'Back to result',
    historyDescription: 'Saved audits in this browser.',
    invalidUrl: 'Enter a valid http or https URL.',
    unreachable: 'The site could not be reached. Check the URL and try again.',
    timeout: 'The site took too long to respond. Try again.',
    http: 'The site returned an error ({{status}}).',
    notHtml: 'That URL did not return a web page.',
    blockedUrl: 'That address cannot be audited from the web app.',
  }),
};
