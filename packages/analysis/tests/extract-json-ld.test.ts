import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { extractJsonLd } from '../src/crawl/extract-json-ld.js';

const fixtureHtml = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), 'fixtures/sample-json-ld.html'),
  'utf8',
);

describe('extractJsonLd', () => {
  it('collects types from objects, graphs, and arrays', () => {
    const signal = extractJsonLd(fixtureHtml);

    expect(signal.blockCount).toBe(3);
    expect(signal.types.sort()).toEqual(
      [
        'FAQPage',
        'Organization',
        'WebPage',
        'WebSite',
      ].sort(),
    );
    expect(signal.blocks.filter((block) => block.parseError != null)).toHaveLength(1);
  });

  it('returns an empty signal when no JSON-LD is present', () => {
    expect(extractJsonLd('<html><body></body></html>')).toEqual({
      blockCount: 0,
      types: [],
      blocks: [],
    });
  });
});
