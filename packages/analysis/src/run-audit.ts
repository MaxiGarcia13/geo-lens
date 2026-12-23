import type { AuditInput, AuditResult } from '@geo-lens/shared';
import type { FetchHtmlOptions } from './crawl/fetch-html.js';
import type { LlmProbeCredentials, ResponseLanguage } from './llm-probe/types.js';
import { brandFromUrl } from '@geo-lens/shared';
import { collectSiteSignals } from './crawl/collect-site-signals.js';
import { crawlPageHtml } from './crawl/crawl-page-html.js';
import { extractPageText } from './crawl/extract-page-text.js';
import { pageTextFindings } from './llm-probe/brief-findings.js';
import { hasAnyApiKey } from './llm-probe/has-any-api-key.js';
import { runAiInsights } from './run-ai-insights.js';
import { scoreSiteReadiness } from './score/score-site-readiness.js';

export type AuditProgressStep = 'crawl' | 'score' | 'brief';

export interface RunAuditOptions extends FetchHtmlOptions {
  now?: () => Date;
  onProgress?: (step: AuditProgressStep) => void;
  llmCredentials?: LlmProbeCredentials;
  responseLanguage?: ResponseLanguage;
}

export async function runAudit(
  input: Omit<AuditInput, 'brand'> & { brand?: string },
  options: RunAuditOptions = {},
): Promise<AuditResult> {
  const {
    now = () => new Date(),
    onProgress,
    llmCredentials,
    responseLanguage = 'en',
    ...fetchOptions
  } = options;
  const url = normalizeAuditUrl(input.url);
  const brand = input.brand?.trim() || brandFromUrl(url);
  const region = input.region?.trim() || undefined;
  const category = input.category?.trim() || undefined;
  const positioning = input.positioning?.trim() || undefined;
  const competitors = normalizeCompetitors(input.competitors);

  onProgress?.('crawl');
  const page = await crawlPageHtml(url, fetchOptions);
  const signals = await collectSiteSignals(page.finalUrl, page.html, fetchOptions);
  const pageText = extractPageText(page.html);

  onProgress?.('score');
  const readiness = scoreSiteReadiness({
    meta: page.meta,
    signals,
  });

  const shouldReadPage = input.includeAiVisibility
    && hasAnyApiKey(llmCredentials);

  const insights = await runAiInsights({
    url,
    region,
    category,
    competitors,
    positioning,
    meta: page.meta,
    pageText,
    language: responseLanguage,
    credentials: shouldReadPage
      ? llmCredentials
      : undefined,
    fetchImpl: fetchOptions.fetchImpl,
    onProgress,
  });

  const findings = [
    ...readiness.findings,
    ...pageTextFindings(pageText),
    ...insights.findings,
  ];

  return {
    input: {
      url,
      brand,
      includeAiVisibility: input.includeAiVisibility,
      ...(region
        ? { region }
        : {}),
      ...(category
        ? { category }
        : {}),
      ...(competitors.length > 0
        ? { competitors }
        : {}),
      ...(positioning
        ? { positioning }
        : {}),
    },
    score: readiness.score,
    verdict: readiness.verdict,
    dimensions: [readiness.dimension],
    findings,
    ...(insights.pageBrief
      ? { pageBrief: insights.pageBrief }
      : {}),
    ...(insights.shareablePrompts.length > 0
      ? { shareablePrompts: insights.shareablePrompts }
      : {}),
    createdAt: now().toISOString(),
  };
}

function normalizeCompetitors(competitors: string[] | undefined): string[] {
  const names = (competitors ?? [])
    .map((name) => name.trim())
    .filter((name) => name.length > 0);
  return [
    ...new Set(names),
  ];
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
