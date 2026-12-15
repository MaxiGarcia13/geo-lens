export const DEFAULT_FETCH_TIMEOUT_MS = 15_000;

export const DEFAULT_USER_AGENT
  = 'GeoLensBot/0.1 (+https://github.com/MaxiGarcia13/geo-lens)';

export interface FetchHtmlOptions {
  timeoutMs?: number;
  userAgent?: string;
  fetchImpl?: typeof fetch;
}

export interface FetchedHtml {
  requestedUrl: string;
  finalUrl: string;
  status: number;
  contentType: string | null;
  html: string;
}

export class FetchHtmlError extends Error {
  readonly url: string;
  readonly status: number | null;

  constructor(message: string, url: string, status: number | null = null) {
    super(message);
    this.name = 'FetchHtmlError';
    this.url = url;
    this.status = status;
  }
}

export async function fetchHtml(
  url: string,
  options: FetchHtmlOptions = {},
): Promise<FetchedHtml> {
  const timeoutMs = options.timeoutMs ?? DEFAULT_FETCH_TIMEOUT_MS;
  const userAgent = options.userAgent ?? DEFAULT_USER_AGENT;
  const fetchImpl = options.fetchImpl ?? globalThis.fetch;

  if (typeof fetchImpl !== 'function') {
    throw new FetchHtmlError('fetch is not available in this runtime', url);
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetchImpl(url, {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'Accept': 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8',
        'User-Agent': userAgent,
      },
    });

    const contentType = response.headers.get('content-type');
    if (!response.ok) {
      throw new FetchHtmlError(
        `Failed to fetch HTML (${response.status})`,
        url,
        response.status,
      );
    }

    if (contentType && !isHtmlContentType(contentType)) {
      throw new FetchHtmlError(
        `Expected HTML content type, got ${contentType}`,
        url,
        response.status,
      );
    }

    const html = await response.text();

    return {
      requestedUrl: url,
      finalUrl: response.url || url,
      status: response.status,
      contentType,
      html,
    };
  } catch (error) {
    if (error instanceof FetchHtmlError) {
      throw error;
    }

    if (error instanceof Error && error.name === 'AbortError') {
      throw new FetchHtmlError(`Timed out after ${timeoutMs}ms`, url);
    }

    const message = error instanceof Error
      ? error.message
      : 'Unknown fetch error';
    throw new FetchHtmlError(message, url);
  } finally {
    clearTimeout(timeoutId);
  }
}

function isHtmlContentType(contentType: string): boolean {
  const mediaType = contentType.split(';', 1)[0]?.trim().toLowerCase() ?? '';
  return mediaType === 'text/html' || mediaType === 'application/xhtml+xml';
}
