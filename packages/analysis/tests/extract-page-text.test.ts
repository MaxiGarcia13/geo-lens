import { describe, expect, it } from 'vitest';
import { extractPageText } from '../src/crawl/extract-page-text.js';

describe('extractPageText', () => {
  it('keeps visible text and separates block elements', () => {
    const text = extractPageText(`
      <html>
        <head><title>Ignored title</title><style>.a{color:red}</style></head>
        <body>
          <h1>Acme</h1><p>Analytics for <strong>shops</strong>.</p>
          <ul><li>Reports</li><li>Alerts</li></ul>
          <script>window.secret = 1;</script>
          <noscript>Enable JS</noscript>
        </body>
      </html>
    `);

    expect(text).toBe('Acme Analytics for shops. Reports Alerts');
  });

  it('returns an empty string for script-only pages', () => {
    const text = extractPageText('<html><body><div id="root"></div><script src="/app.js"></script></body></html>');

    expect(text).toBe('');
  });

  it('caps long text', () => {
    const text = extractPageText(`<p>${'word '.repeat(100)}</p>`, 20);

    expect(text.length).toBeLessThanOrEqual(20);
    expect(text.startsWith('word word')).toBe(true);
  });
});
