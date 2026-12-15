import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Plugin } from 'vite';

const PROXY_PATH = '/__geo-lens-proxy';

const FORWARDED_REQUEST_HEADERS = [
  'accept',
  'authorization',
  'content-type',
  'user-agent',
  'http-referer',
  'x-title',
] as const;

export function geoLensFetchProxy(): Plugin {
  return {
    name: 'geo-lens-fetch-proxy',
    configureServer(server) {
      server.middlewares.use(PROXY_PATH, (req, res) => {
        void handleProxy(req, res);
      });
    },
  };
}

async function handleProxy(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  try {
    const requestUrl = new URL(req.url ?? '', 'http://localhost');
    const target = requestUrl.searchParams.get('url');

    if (!target || !isHttpUrl(target)) {
      res.statusCode = 400;
      res.end('Missing or invalid url query parameter');
      return;
    }

    const method = (req.method ?? 'GET').toUpperCase();
    const requestBody = method === 'GET' || method === 'HEAD'
      ? undefined
      : await readRequestBody(req);

    const upstream = await fetch(target, {
      method,
      redirect: 'follow',
      headers: buildUpstreamHeaders(req),
      body: requestBody as BodyInit | undefined,
    });

    res.statusCode = upstream.status;
    const contentType = upstream.headers.get('content-type');
    if (contentType) {
      res.setHeader('content-type', contentType);
    }
    res.setHeader('x-geo-lens-final-url', upstream.url);
    res.setHeader('access-control-expose-headers', 'x-geo-lens-final-url');

    const body = new Uint8Array(await upstream.arrayBuffer());
    res.end(body);
  } catch (error) {
    res.statusCode = 502;
    res.end(
      error instanceof Error
        ? error.message
        : 'Proxy fetch failed',
    );
    console.error(error);
  }
}

function buildUpstreamHeaders(req: IncomingMessage): Record<string, string> {
  const headers: Record<string, string> = {
    'User-Agent':
      headerValue(req.headers['user-agent'])
      ?? 'GeoLensBot/0.1 (+https://github.com/MaxiGarcia13/geo-lens)',
    'Accept': headerValue(req.headers.accept) ?? '*/*',
  };

  for (const name of FORWARDED_REQUEST_HEADERS) {
    if (name === 'accept' || name === 'user-agent') {
      continue;
    }
    const value = headerValue(req.headers[name]);
    if (value) {
      headers[headerName(name)] = value;
    }
  }

  return headers;
}

function headerName(name: string): string {
  if (name === 'http-referer') {
    return 'HTTP-Referer';
  }
  if (name === 'x-title') {
    return 'X-Title';
  }
  if (name === 'content-type') {
    return 'Content-Type';
  }
  if (name === 'authorization') {
    return 'Authorization';
  }
  return name;
}

async function readRequestBody(req: IncomingMessage): Promise<Uint8Array | undefined> {
  const chunks: Uint8Array[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string'
      ? new TextEncoder().encode(chunk)
      : new Uint8Array(chunk));
  }

  if (chunks.length === 0) {
    return undefined;
  }

  const totalLength = chunks.reduce((sum, chunk) => sum + chunk.byteLength, 0);
  const merged = new Uint8Array(totalLength);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return merged;
}

function isHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function headerValue(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) {
    return value[0];
  }
  return value;
}
