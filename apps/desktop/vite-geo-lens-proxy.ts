import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Plugin } from 'vite';

const PROXY_PATH = '/__geo-lens-proxy';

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

    const upstream = await fetch(target, {
      method: 'GET',
      redirect: 'follow',
      headers: {
        'Accept': headerValue(req.headers.accept) ?? '*/*',
        'User-Agent':
          headerValue(req.headers['user-agent'])
          ?? 'GeoLensBot/0.1 (+https://github.com/MaxiGarcia13/geo-lens)',
      },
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
