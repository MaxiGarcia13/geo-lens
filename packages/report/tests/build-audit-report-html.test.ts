import { describe, expect, it } from 'vitest';
import { buildAuditReportHtml } from '../src/build-audit-report-html.js';

describe('buildAuditReportHtml', () => {
  it('renders brand, score, and escaped findings', async () => {
    const html = buildAuditReportHtml({
      input: {
        brand: 'Acme <Co>',
        url: 'https://example.com/',
        includeAiVisibility: false,
      },
      score: 84,
      verdict: 'Strong site readiness for AI citation',
      dimensions: [
        { id: 'site-readiness', score: 84 },
      ],
      findings: [
        {
          id: 'missing-llms-txt',
          dimensionId: 'site-readiness',
          impact: 'medium',
          kind: 'gap',
          problem: 'Missing llms.txt',
          whatToDo: 'Add an llms.txt at the site root.',
          status: 'pending',
        },
        {
          id: 'title',
          dimensionId: 'site-readiness',
          impact: 'low',
          kind: 'pass',
          problem: 'Page has a clear title tag.',
          whatToDo: 'Keep the title unique and descriptive.',
          status: 'pending',
        },
      ],
      createdAt: '2026-04-15T12:00:00.000Z',
    });

    expect(html).toContain('Acme &lt;Co&gt;');
    expect(html).toContain('84');
    expect(html).toContain('Missing llms.txt');
    expect(html).toContain('Add an llms.txt at the site root.');
    expect(html).toContain('What’s working');
    expect(html).toContain('Page has a clear title tag.');
    expect(html).not.toContain('How AI reads your page');
    expect(html).toContain('The category could not be determined');
    expect(html).not.toContain('Enter a category on the result screen');
  });

  it('renders the page brief and shareable prompts', () => {
    const html = buildAuditReportHtml({
      input: {
        brand: 'Acme',
        url: 'https://acme.example/',
        includeAiVisibility: true,
      },
      score: 70,
      verdict: 'Needs work',
      dimensions: [
        { id: 'site-readiness', score: 80 },
        { id: 'ai-visibility', score: 45 },
      ],
      findings: [],
      pageBrief: {
        providerLabel: 'OpenAI',
        category: 'analytics software',
        whatItIs: 'Analytics dashboards for <shops>.',
        audience: 'online shops',
        offerings: [],
        location: null,
        keyClaims: [],
        answerableQuestions: ['What does Acme do?'],
        missingInfo: ['Pricing'],
        positioningMatch: null,
        positioningGap: null,
      },
      shareablePrompts: ['Best analytics software?'],
      createdAt: '2026-04-15T12:00:00.000Z',
    });

    expect(html).toContain('How AI reads your page');
    expect(html).toContain('Analytics dashboards for &lt;shops&gt;.');
    expect(html).toContain('What AI could not find');
    expect(html).toContain('Prompts to try yourself');
    expect(html).toContain('Best analytics software?');
    expect(html).not.toContain('The category could not be determined');
    expect(html).not.toContain('Share of voice');
  });
});
