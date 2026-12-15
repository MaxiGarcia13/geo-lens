import type { PageMeta } from './extract-page-meta.js';
import type { FetchedHtml, FetchHtmlOptions } from './fetch-html.js';
import { extractPageMeta } from './extract-page-meta.js';
import { fetchHtml } from './fetch-html.js';

export interface CrawlPageHtmlResult extends FetchedHtml {
  meta: PageMeta;
}

export async function crawlPageHtml(
  url: string,
  options?: FetchHtmlOptions,
): Promise<CrawlPageHtmlResult> {
  const fetched = await fetchHtml(url, options);
  return {
    ...fetched,
    meta: extractPageMeta(fetched.html),
  };
}
