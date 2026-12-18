import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { extractPageMeta } from '../src/crawl/extract-page-meta.js';

const fixtureHtml = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), 'fixtures/sample-page.html'),
  'utf8',
);

describe('extractPageMeta', () => {
  it('reads title, description, canonical, og, and headings', () => {
    const meta = extractPageMeta(fixtureHtml);

    expect(meta).toEqual({
      title: 'Acme Analytics',
      metaDescription: 'Plain-English site readiness for AI citation.',
      canonicalHref: 'https://example.com/',
      h1: ['Welcome to Acme'],
      h2: ['What we measure', 'How it works'],
      ogTitle: 'Acme Analytics — GEO ready',
      ogDescription: 'See how AI engines read your brand.',
    });
  });

  it('returns nulls and empty lists for sparse HTML', () => {
    const meta = extractPageMeta('<html><body><p>No structure</p></body></html>');

    expect(meta).toEqual({
      title: null,
      metaDescription: null,
      canonicalHref: null,
      h1: [],
      h2: [],
      ogTitle: null,
      ogDescription: null,
    });
  });

  it('reads title even when the parser relocates it outside head', () => {
    const meta = extractPageMeta(`
      <html>
        <head>
          <meta name="title" content="Meta name title only" />
          <link rel="stylesheet" href="/broken.css"
        </head>
        <body>
          <title>Universidad Europea del Atlántico | UNEATLANTICO</title>
        </body>
      </html>
    `);

    expect(meta.title).toBe('Universidad Europea del Atlántico | UNEATLANTICO');
  });
});
