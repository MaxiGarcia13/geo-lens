import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it, vi } from 'vitest';
import { collectSiteSignals } from '../src/crawl/collect-site-signals.js';

const fixturesDir = join(dirname(fileURLToPath(import.meta.url)), 'fixtures');
const html = readFileSync(join(fixturesDir, 'sample-json-ld.html'), 'utf8');
const robots = readFileSync(join(fixturesDir, 'sample-robots.txt'), 'utf8');
const llms = readFileSync(join(fixturesDir, 'sample-llms.txt'), 'utf8');

describe('collectSiteSignals', () => {
  it('fetches robots.txt and llms.txt and extracts JSON-LD', async () => {
    const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);

      if (url.endsWith('/robots.txt')) {
        return {
          ok: true,
          status: 200,
          url,
          headers: new Headers({ 'content-type': 'text/plain' }),
          text: async () => robots,
        } as unknown as Response;
      }

      if (url.endsWith('/llms.txt')) {
        return {
          ok: true,
          status: 200,
          url,
          headers: new Headers({ 'content-type': 'text/plain' }),
          text: async () => llms,
        } as unknown as Response;
      }

      throw new Error(`Unexpected URL ${url}`);
    });

    const signals = await collectSiteSignals('https://example.com/about', html, {
      fetchImpl,
    });

    expect(fetchImpl).toHaveBeenCalledTimes(2);
    expect(signals.robots.present).toBe(true);
    expect(signals.robots.parsed?.aiBots.find((bot) => bot.userAgent === 'GPTBot')?.disallowAll).toBe(
      true,
    );
    expect(signals.llmsTxt.present).toBe(true);
    expect(signals.llmsTxt.body).toContain('Acme Analytics');
    expect(signals.llmsTxt.byteLength).toBeGreaterThan(0);
    expect(signals.jsonLd.types).toContain('Organization');
  });

  it('marks missing site files without throwing', async () => {
    const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      return {
        ok: false,
        status: 404,
        url,
        headers: new Headers({ 'content-type': 'text/plain' }),
        text: async () => 'missing',
      } as unknown as Response;
    });

    const signals = await collectSiteSignals('https://example.com/', '<html></html>', {
      fetchImpl,
    });

    expect(signals.robots.present).toBe(false);
    expect(signals.robots.parsed).toBeNull();
    expect(signals.llmsTxt.present).toBe(false);
    expect(signals.llmsTxt.body).toBeNull();
    expect(signals.jsonLd.blockCount).toBe(0);
  });
});
