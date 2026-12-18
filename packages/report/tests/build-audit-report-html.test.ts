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
  });
});
