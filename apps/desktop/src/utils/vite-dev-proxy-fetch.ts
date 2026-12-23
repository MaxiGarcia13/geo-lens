const GEO_LENS_FETCH_PROXY_PATH = '/__geo-lens-proxy';

export function createViteDevProxyFetch(): typeof fetch {
  return async (input, init) => {
    const request = new Request(input, init);
    const proxyUrl = `${GEO_LENS_FETCH_PROXY_PATH}?url=${encodeURIComponent(request.url)}`;
    const method = request.method.toUpperCase();
    const hasBody = method !== 'GET' && method !== 'HEAD';

    const headers = new Headers(request.headers);
    headers.delete('host');

    const response = await globalThis.fetch(proxyUrl, {
      method,
      headers,
      body: hasBody
        ? await request.arrayBuffer()
        : undefined,
    });
    const finalUrl = response.headers.get('x-geo-lens-final-url');
    if (!finalUrl) {
      const message = (await response.text()).trim();
      throw new Error(message || `Proxy fetch failed (${response.status})`);
    }

    // Native Response getters throw if `this` is a Proxy — always bind to the real response.
    return new Proxy(response, {
      get(target, property) {
        if (property === 'url') {
          return finalUrl;
        }

        const value = Reflect.get(target, property, target);
        if (typeof value === 'function') {
          return value.bind(target);
        }
        return value;
      },
    });
  };
}
