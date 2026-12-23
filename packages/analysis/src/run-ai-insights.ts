import type { Finding, PageBrief } from '@geo-lens/shared';
import type { PageMeta } from './crawl/extract-page-meta.js';
import type { LlmProbeCredentials, ResponseLanguage } from './llm-probe/types.js';
import { briefFindings } from './llm-probe/brief-findings.js';
import { buildCategoryPrompts } from './llm-probe/build-category-prompts.js';
import { createProbeClients } from './llm-probe/create-probe-clients.js';
import { runPageBrief } from './llm-probe/run-page-brief.js';

export interface AiInsightsRequest {
  url: string;
  region?: string;
  category?: string;
  competitors: string[];
  positioning?: string;
  meta: PageMeta;
  pageText: string;
  language: ResponseLanguage;
  credentials?: LlmProbeCredentials;
  fetchImpl?: typeof fetch;
  onProgress?: (step: 'brief') => void;
}

export interface AiInsights {
  pageBrief?: PageBrief;
  shareablePrompts: string[];
  findings: Finding[];
}

// Without credentials this still returns shareable prompts when the user gave a category.
export async function runAiInsights(request: AiInsightsRequest): Promise<AiInsights> {
  const clients = request.credentials
    ? createProbeClients({ credentials: request.credentials, fetchImpl: request.fetchImpl })
    : [];

  let pageBrief: PageBrief | undefined;
  const findings: Finding[] = [];

  if (clients.length > 0) {
    request.onProgress?.('brief');
    pageBrief = await runPageBrief(clients, {
      url: request.url,
      title: request.meta.title,
      metaDescription: request.meta.metaDescription,
      pageText: request.pageText,
      positioning: request.positioning,
      language: request.language,
    }) ?? undefined;
    if (pageBrief) {
      findings.push(...briefFindings(pageBrief));
    }
  }

  const category = request.category || pageBrief?.category;
  const shareablePrompts = category
    ? buildCategoryPrompts({
        category,
        region: request.region,
        audience: pageBrief?.audience,
        competitors: request.competitors,
        language: request.language,
      })
    : [];

  return {
    pageBrief,
    shareablePrompts,
    findings,
  };
}
