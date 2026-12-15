import type {
  PageMeta,
  SiteReadinessInput,
  SiteSignals,
} from '../src/index.js';
import { AI_BOT_USER_AGENTS } from '../src/index.js';

export function strongSiteReadinessInput(): SiteReadinessInput {
  return {
    meta: {
      title: 'Acme Analytics — GEO readiness',
      metaDescription:
        'Acme helps teams measure how ready their sites are for AI citation and answers.',
      canonicalHref: 'https://example.com/',
      h1: ['Measure GEO readiness'],
      h2: ['How it works'],
      ogTitle: 'Acme Analytics',
      ogDescription: 'GEO readiness for modern brands',
    },
    signals: {
      robots: {
        url: 'https://example.com/robots.txt',
        present: true,
        status: 200,
        error: null,
        parsed: {
          sitemaps: ['https://example.com/sitemap.xml'],
          wildcardDisallowAll: false,
          aiBots: AI_BOT_USER_AGENTS.map((userAgent) => ({
            userAgent,
            hasExplicitRules: false,
            disallowAll: false,
          })),
        },
      },
      jsonLd: {
        blockCount: 1,
        types: ['Organization', 'WebSite'],
        blocks: [
          {
            types: ['Organization', 'WebSite'],
            raw: {
              '@type': ['Organization', 'WebSite'],
            },
            parseError: null,
          },
        ],
      },
      llmsTxt: {
        url: 'https://example.com/llms.txt',
        present: true,
        status: 200,
        error: null,
        body: '# Acme Analytics\n> Measure GEO readiness for AI citation.\n\n## Docs\n- [Home](https://example.com/)',
        byteLength: 120,
      },
    },
  };
}

export function weakSiteReadinessInput(): SiteReadinessInput {
  const emptyMeta: PageMeta = {
    title: null,
    metaDescription: null,
    canonicalHref: null,
    h1: [],
    h2: [],
    ogTitle: null,
    ogDescription: null,
  };

  const emptySignals: SiteSignals = {
    robots: {
      url: 'https://example.com/robots.txt',
      present: false,
      status: 404,
      error: 'HTTP 404',
      parsed: null,
    },
    jsonLd: {
      blockCount: 0,
      types: [],
      blocks: [],
    },
    llmsTxt: {
      url: 'https://example.com/llms.txt',
      present: false,
      status: 404,
      error: 'HTTP 404',
      body: null,
      byteLength: 0,
    },
  };

  return {
    meta: emptyMeta,
    signals: emptySignals,
  };
}
