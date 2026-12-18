import type { AuditInput, AuditResult } from '@geo-lens/shared';
import type { FetchHtmlOptions } from './crawl/fetch-html.js';
import type { LlmProbeCredentials } from './llm-probe/types.js';
import { brandFromUrl } from '@geo-lens/shared';
import { collectSiteSignals } from './crawl/collect-site-signals.js';
import { crawlPageHtml } from './crawl/crawl-page-html.js';
import { hasAnyApiKey } from './llm-probe/has-any-api-key.js';
import { runLlmProbes } from './llm-probe/run-llm-probes.js';
import { compositeScore } from './score/composite-score.js';
import { scoreSiteReadiness } from './score/score-site-readiness.js';
import { siteReadinessVerdict } from './score/verdict.js';

export type AuditProgressStep = 'crawl' | 'score' | 'probe';

export interface RunAuditOptions extends FetchHtmlOptions {
  now?: () => Date;
  onProgress?: (step: AuditProgressStep) => void;
  llmCredentials?: LlmProbeCredentials;
}

export async function runAudit(
  input: Omit<AuditInput, 'brand'> & { brand?: string },
  options: RunAuditOptions = {},
): Promise<AuditResult> {
  const {
    now = () => new Date(),
    onProgress,
    llmCredentials,
    ...fetchOptions
  } = options;
  const url = normalizeAuditUrl(input.url);
  const brand = input.brand?.trim() || brandFromUrl(url);
  const region = input.region?.trim() || undefined;

  onProgress?.('crawl');
  const page = await crawlPageHtml(url, fetchOptions);
  const signals = await collectSiteSignals(page.finalUrl, page.html, fetchOptions);

  onProgress?.('score');
  const readiness = scoreSiteReadiness({
    meta: page.meta,
    signals,
  });

  let aiScore: number | null = null;
  let aiEvidence;
  let findings = readiness.findings;
  const dimensions = [readiness.dimension];

  const shouldProbe = input.includeAiVisibility
    && hasAnyApiKey(llmCredentials);

  if (shouldProbe && llmCredentials) {
    onProgress?.('probe');
    const probeResult = await runLlmProbes({
      brand,
      url,
      region,
      credentials: llmCredentials,
      fetchImpl: fetchOptions.fetchImpl,
    });

    if (probeResult) {
      aiScore = probeResult.score;
      aiEvidence = probeResult.evidence;
      dimensions.push({
        id: 'ai-visibility',
        score: probeResult.score,
      });
      findings = [
        ...findings,
        ...probeResult.findings,
      ];
    }
  }

  const score = compositeScore(readiness.score, aiScore);
  const verdict = aiScore == null
    ? readiness.verdict
    : compositeVerdict(readiness.score, aiScore, score);

  return {
    input: {
      url,
      brand,
      includeAiVisibility: input.includeAiVisibility,
      ...(region ? { region } : {}),
    },
    score,
    verdict,
    dimensions,
    findings,
    aiEvidence,
    createdAt: now().toISOString(),
  };
}

function compositeVerdict(
  siteScore: number,
  aiScore: number,
  combinedScore: number,
): string {
  if (combinedScore >= 80) {
    return 'Strong overall GEO readiness and AI visibility';
  }
  if (aiScore < siteScore - 15) {
    return 'Site readiness is ahead of AI visibility — probes show limited brand presence';
  }
  if (siteScore < aiScore - 15) {
    return 'AI mentions outpace on-page readiness — fix crawl and citation signals next';
  }
  return siteReadinessVerdict(combinedScore);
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
