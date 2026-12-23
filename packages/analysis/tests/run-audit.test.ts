import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it, vi } from 'vitest';
import { runAudit } from '../src/run-audit.js';

const fixturesDir = join(dirname(fileURLToPath(import.meta.url)), 'fixtures');
const pageHtml = readFileSync(join(fixturesDir, 'sample-page.html'), 'utf8');
const robots = readFileSync(join(fixturesDir, 'sample-robots.txt'), 'utf8');
const llms = readFileSync(join(fixturesDir, 'sample-llms.txt'), 'utf8');

describe('runAudit', () => {
  it('crawls, scores site readiness, and skips AI evidence', async () => {
    const steps: string[] = [];
    const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);

      if (url.endsWith('/robots.txt')) {
        return textResponse(url, robots);
      }
      if (url.endsWith('/llms.txt')) {
        return textResponse(url, llms);
      }

      return htmlResponse('https://example.com/', pageHtml);
    });

    const result = await runAudit(
      {
        url: 'example.com',
        brand: 'Acme Analytics',
        includeAiVisibility: true,
      },
      {
        fetchImpl,
        now: () => new Date('2026-03-15T12:00:00.000Z'),
        onProgress: (step) => steps.push(step),
      },
    );

    expect(steps).toEqual(['crawl', 'score']);
    expect(result.input.url).toBe('https://example.com/');
    expect(result.createdAt).toBe('2026-03-15T12:00:00.000Z');
    expect(result.dimensions).toEqual([
      { id: 'site-readiness', score: result.score },
    ]);
    expect(result.aiEvidence).toBeUndefined();
    expect(result.score).toBeGreaterThan(0);
    expect(
      result.findings.some((finding) =>
        finding.id === 'ai-bots-blocked' || finding.id === 'ai-bots-partially-blocked',
      ),
    ).toBe(true);
    expect(fetchImpl).toHaveBeenCalled();
  });

  it('derives brand from the URL when omitted', async () => {
    const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.endsWith('/robots.txt')) {
        return textResponse(url, robots);
      }
      if (url.endsWith('/llms.txt')) {
        return textResponse(url, llms);
      }
      return htmlResponse('https://www.acme.com/', pageHtml);
    });

    const result = await runAudit(
      {
        url: 'https://www.acme.com/',
        includeAiVisibility: false,
      },
      { fetchImpl },
    );

    expect(result.input.brand).toBe('Acme');
  });

  it('keeps market inputs and shareable prompts without API keys', async () => {
    const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.endsWith('/robots.txt')) {
        return textResponse(url, robots);
      }
      if (url.endsWith('/llms.txt')) {
        return textResponse(url, llms);
      }
      return htmlResponse('https://example.com/', pageHtml);
    });

    const result = await runAudit(
      {
        url: 'example.com',
        brand: 'Acme',
        includeAiVisibility: false,
        category: ' analytics software ',
        competitors: ['Mixpanel', ' ', 'Mixpanel'],
        positioning: 'Analytics for shops',
      },
      { fetchImpl, responseLanguage: 'es' },
    );

    expect(result.input).toMatchObject({
      category: 'analytics software',
      competitors: ['Mixpanel'],
      positioning: 'Analytics for shops',
    });
    expect(result.shareablePrompts?.[0]).toContain('mejores analytics software');
    expect(result.pageBrief).toBeUndefined();
    expect(result.aiEvidence).toBeUndefined();
    expect(result.score).toBe(result.dimensions[0]?.score);
    expect(result.dimensions.map((dimension) => dimension.id)).toEqual(['site-readiness']);
  });

  it('rejects empty and non-http URLs', async () => {
    await expect(
      runAudit({ url: '   ', brand: 'Acme', includeAiVisibility: false }),
    ).rejects.toThrow('Audit URL is required');

    await expect(
      runAudit({ url: 'ftp://example.com', brand: 'Acme', includeAiVisibility: false }),
    ).rejects.toThrow('Audit URL must use http or https');
  });
});

function htmlResponse(url: string, html: string): Response {
  return {
    ok: true,
    status: 200,
    url,
    headers: new Headers({ 'content-type': 'text/html' }),
    text: async () => html,
  } as unknown as Response;
}

function textResponse(url: string, body: string): Response {
  return {
    ok: true,
    status: 200,
    url,
    headers: new Headers({ 'content-type': 'text/plain' }),
    text: async () => body,
  } as unknown as Response;
}
