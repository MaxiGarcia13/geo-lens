import type { ChatCompletionClient } from '../src/llm-probe/types.js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { runAiInsights } from '../src/run-ai-insights.js';

const stubClients: ChatCompletionClient[] = [];

vi.mock('../src/llm-probe/create-probe-clients.js', () => ({
  createProbeClients: () => stubClients,
}));

const BRIEF_JSON = JSON.stringify({
  category: 'analytics software',
  whatItIs: 'Analytics dashboards for shops.',
  audience: 'online shops',
  offerings: ['Dashboards'],
  location: null,
  keyClaims: [],
  answerableQuestions: [],
  missingInfo: ['Pricing'],
  positioningMatch: null,
  positioningGap: null,
});

const BASE_REQUEST = {
  url: 'https://acme.example/',
  competitors: ['Mixpanel'],
  meta: {
    title: 'Acme',
    metaDescription: null,
    canonicalHref: null,
    h1: [],
    h2: [],
    ogTitle: null,
    ogDescription: null,
  },
  pageText: 'Acme analytics for shops.',
  language: 'en' as const,
};

describe('runAiInsights', () => {
  beforeEach(() => {
    stubClients.length = 0;
  });

  it('builds shareable prompts from the user category without credentials', async () => {
    const insights = await runAiInsights({ ...BASE_REQUEST, category: 'analytics software' });

    expect(insights.shareablePrompts.length).toBeGreaterThan(0);
    expect(insights.pageBrief).toBeUndefined();
  });

  it('returns no prompts without a category or credentials', async () => {
    const insights = await runAiInsights(BASE_REQUEST);

    expect(insights.shareablePrompts).toEqual([]);
  });

  it('runs the brief and builds prompts from the inferred category', async () => {
    stubClients.push({
      providerLabel: 'OpenAI',
      complete: async () => BRIEF_JSON,
    });
    const steps: string[] = [];

    const insights = await runAiInsights({
      ...BASE_REQUEST,
      credentials: { openaiApiKey: 'sk' },
      onProgress: (step) => steps.push(step),
    });

    expect(steps).toEqual(['brief']);
    expect(insights.pageBrief?.category).toBe('analytics software');
    expect(insights.shareablePrompts[0]).toContain('analytics software for online shops');
    expect(insights.findings.some((finding) => finding.detail === 'Pricing')).toBe(true);
  });

  it('keeps user-entered prompts when the page brief cannot be parsed', async () => {
    stubClients.push({
      providerLabel: 'OpenAI',
      complete: async () => 'not json',
    });

    const insights = await runAiInsights({
      ...BASE_REQUEST,
      category: 'analytics software',
      credentials: { openaiApiKey: 'sk' },
    });

    expect(insights.pageBrief).toBeUndefined();
    expect(insights.shareablePrompts.length).toBeGreaterThan(0);
  });
});
