import { describe, expect, it, vi } from 'vitest';
import { crawlPageHtml } from '../src/crawl/crawl-page-html.js';

describe('crawlPageHtml', () => {
  it('fetches HTML and attaches extracted meta', async () => {
    const html = `
      <html>
        <head>
          <title>Northstar</title>
          <meta name="description" content="Legal clarity" />
        </head>
        <body><h1>Home</h1></body>
      </html>
    `;

    const fetchImpl = vi.fn(async () => ({
      ok: true,
      status: 200,
      url: 'https://northstar.example/',
      headers: new Headers({ 'content-type': 'text/html' }),
      text: async () => html,
    }) as unknown as Response);

    const result = await crawlPageHtml('https://northstar.example/', {
      fetchImpl,
    });

    expect(result.finalUrl).toBe('https://northstar.example/');
    expect(result.meta.title).toBe('Northstar');
    expect(result.meta.metaDescription).toBe('Legal clarity');
    expect(result.meta.h1).toEqual(['Home']);
  });
});
