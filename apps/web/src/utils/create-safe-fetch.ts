import { assertPublicAuditUrl } from './assert-public-audit-url.js';

const MAX_REDIRECTS = 5;

export function createSafeFetch(fetchImpl: typeof fetch = globalThis.fetch): typeof fetch {
  return (async (input, init) => {
    let currentUrl = requestUrl(input);
    let currentInit = init;

    for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
      await assertPublicAuditUrl(currentUrl);
      const response = await fetchImpl(currentUrl, {
        ...currentInit,
        redirect: 'manual',
      });

      if (!isRedirect(response.status)) {
        return response;
      }

      const location = response.headers.get('location');
      if (!location) {
        return response;
      }

      currentUrl = new URL(location, currentUrl).toString();
      currentInit = redirectInit(currentInit, response.status);
    }

    throw new Error('Audit URL redirected too many times');
  }) as typeof fetch;
}

function requestUrl(input: RequestInfo | URL): string {
  if (typeof input === 'string') {
    return input;
  }
  if (input instanceof URL) {
    return input.toString();
  }
  return input.url;
}

function isRedirect(status: number): boolean {
  return status === 301 || status === 302 || status === 303 || status === 307 || status === 308;
}

function redirectInit(init: RequestInit | undefined, status: number): RequestInit | undefined {
  if (status !== 303 || !init) {
    return init;
  }

  return {
    ...init,
    method: 'GET',
    body: undefined,
  };
}
