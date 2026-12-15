import { describe, expect, it, vi } from 'vitest';
import {
  DEFAULT_USER_AGENT,
  fetchHtml,
  FetchHtmlError,
} from '../src/crawl/fetch-html.js';

describe('fetchHtml', () => {
  it('returns HTML and follows the final URL from the response', async () => {
    const fetchImpl = vi.fn(async () => ({
      ok: true,
      status: 200,
      url: 'https://example.com/final',
      headers: new Headers({ 'content-type': 'text/html; charset=utf-8' }),
      text: async () => '<html><title>Ok</title></html>',
    }) as unknown as Response);

    const result = await fetchHtml('https://example.com/', { fetchImpl });

    expect(fetchImpl).toHaveBeenCalledOnce();
    expect(fetchImpl.mock.calls[0]?.[1]).toMatchObject({
      method: 'GET',
      redirect: 'follow',
      headers: {
        'Accept': 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8',
        'User-Agent': DEFAULT_USER_AGENT,
      },
    });
    expect(result).toEqual({
      requestedUrl: 'https://example.com/',
      finalUrl: 'https://example.com/final',
      status: 200,
      contentType: 'text/html; charset=utf-8',
      html: '<html><title>Ok</title></html>',
    });
  });

  it('rejects non-HTML content types', async () => {
    const fetchImpl = vi.fn(async () => ({
      ok: true,
      status: 200,
      url: 'https://example.com/data.json',
      headers: new Headers({ 'content-type': 'application/json' }),
      text: async () => '{"ok":true}',
    }) as unknown as Response);

    await expect(
      fetchHtml('https://example.com/data.json', { fetchImpl }),
    ).rejects.toBeInstanceOf(FetchHtmlError);
  });

  it('rejects non-OK HTTP status', async () => {
    const fetchImpl = vi.fn(async () => ({
      ok: false,
      status: 404,
      url: 'https://example.com/missing',
      headers: new Headers({ 'content-type': 'text/html' }),
      text: async () => 'missing',
    }) as unknown as Response);

    await expect(
      fetchHtml('https://example.com/missing', { fetchImpl }),
    ).rejects.toMatchObject({
      name: 'FetchHtmlError',
      status: 404,
    });
  });
});
