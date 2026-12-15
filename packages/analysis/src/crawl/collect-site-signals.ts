import type { JsonLdSignal } from './extract-json-ld.js';
import type { FetchHtmlOptions } from './fetch-html.js';
import type { ParsedRobots } from './parse-robots.js';
import { extractJsonLd } from './extract-json-ld.js';
import { fetchText } from './fetch-text.js';
import { parseRobots } from './parse-robots.js';
import { llmsTxtUrl, robotsTxtUrl } from './site-file-urls.js';

export interface RobotsSignal {
  url: string;
  present: boolean;
  status: number | null;
  error: string | null;
  parsed: ParsedRobots | null;
}

export interface LlmsTxtSignal {
  url: string;
  present: boolean;
  status: number | null;
  error: string | null;
  body: string | null;
  byteLength: number;
}

export interface SiteSignals {
  robots: RobotsSignal;
  jsonLd: JsonLdSignal;
  llmsTxt: LlmsTxtSignal;
}

export async function collectSiteSignals(
  pageUrl: string,
  html: string,
  options?: FetchHtmlOptions,
): Promise<SiteSignals> {
  const [robotsFetch, llmsFetch] = await Promise.all([
    fetchText(robotsTxtUrl(pageUrl), options),
    fetchText(llmsTxtUrl(pageUrl), options),
  ]);

  return {
    robots: {
      url: robotsFetch.finalUrl,
      present: robotsFetch.ok && robotsFetch.body != null,
      status: robotsFetch.status,
      error: robotsFetch.error,
      parsed:
        robotsFetch.ok && robotsFetch.body != null
          ? parseRobots(robotsFetch.body)
          : null,
    },
    jsonLd: extractJsonLd(html),
    llmsTxt: {
      url: llmsFetch.finalUrl,
      present: llmsFetch.ok && llmsFetch.body != null,
      status: llmsFetch.status,
      error: llmsFetch.error,
      body: llmsFetch.body,
      byteLength: textByteLength(llmsFetch.body),
    },
  };
}

function textByteLength(body: string | null): number {
  if (body == null) {
    return 0;
  }

  return new TextEncoder().encode(body).length;
}
