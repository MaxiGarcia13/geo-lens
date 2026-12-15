import type { AuditInput, AuditResult } from '@geo-lens/shared';
import type { FetchHtmlOptions } from './crawl/fetch-html.js';
import { collectSiteSignals } from './crawl/collect-site-signals.js';
import { crawlPageHtml } from './crawl/crawl-page-html.js';
import { scoreSiteReadiness } from './score/score-site-readiness.js';

export type AuditProgressStep = 'crawl' | 'score';

export interface RunAuditOptions extends FetchHtmlOptions {
  now?: () => Date;
  onProgress?: (step: AuditProgressStep) => void;
}

export async function runAudit(
  input: AuditInput,
  options: RunAuditOptions = {},
): Promise<AuditResult> {
  const { now = () => new Date(), onProgress, ...fetchOptions } = options;
  const url = normalizeAuditUrl(input.url);

  onProgress?.('crawl');
  const page = await crawlPageHtml(url, fetchOptions);
  const signals = await collectSiteSignals(page.finalUrl, page.html, fetchOptions);

  onProgress?.('score');
  const readiness = scoreSiteReadiness({
    meta: page.meta,
    signals,
  });

  return {
    input: {
      ...input,
      url,
    },
    score: readiness.score,
    verdict: readiness.verdict,
    dimensions: [readiness.dimension],
    findings: readiness.findings,
    createdAt: now().toISOString(),
  };
}

function normalizeAuditUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (trimmed.length === 0) {
    throw new Error('Audit URL is required');
  }

  try {
    const parsed = new URL(trimmed.includes('://')
      ? trimmed
      : `https://${trimmed}`);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      throw new Error('Audit URL must use http or https');
    }
    return parsed.toString();
  } catch (error) {
    if (error instanceof Error && error.message.startsWith('Audit URL')) {
      throw error;
    }
    throw new Error('Audit URL is invalid');
  }
}
