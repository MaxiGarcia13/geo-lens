import type { FetchHtmlOptions } from './fetch-html.js';
import {
  DEFAULT_FETCH_TIMEOUT_MS,
  DEFAULT_USER_AGENT,

} from './fetch-html.js';

export interface FetchedText {
  requestedUrl: string;
  finalUrl: string;
  status: number | null;
  contentType: string | null;
  body: string | null;
  ok: boolean;
  error: string | null;
}

export async function fetchText(
  url: string,
  options: FetchHtmlOptions = {},
): Promise<FetchedText> {
  const timeoutMs = options.timeoutMs ?? DEFAULT_FETCH_TIMEOUT_MS;
  const userAgent = options.userAgent ?? DEFAULT_USER_AGENT;
  const fetchImpl = options.fetchImpl ?? globalThis.fetch;

  if (typeof fetchImpl !== 'function') {
    return {
      requestedUrl: url,
      finalUrl: url,
      status: null,
      contentType: null,
      body: null,
      ok: false,
      error: 'fetch is not available in this runtime',
    };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetchImpl(url, {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'Accept': 'text/plain,text/*;q=0.9,*/*;q=0.8',
        'User-Agent': userAgent,
      },
    });

    const contentType = response.headers.get('content-type');
    const body = await response.text();

    return {
      requestedUrl: url,
      finalUrl: response.url || url,
      status: response.status,
      contentType,
      body: response.ok ? body : null,
      ok: response.ok,
      error: response.ok
        ? null
        : `HTTP ${response.status}`,
    };
  } catch (error) {
    const message
      = error instanceof Error && error.name === 'AbortError'
        ? `Timed out after ${timeoutMs}ms`
        : error instanceof Error
          ? error.message
          : 'Unknown fetch error';

    return {
      requestedUrl: url,
      finalUrl: url,
      status: null,
      contentType: null,
      body: null,
      ok: false,
      error: message,
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
