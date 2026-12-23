import type { PageBrief } from '@geo-lens/shared';
import { describe, expect, it } from 'vitest';
import { briefFindings, pageTextFindings } from '../src/llm-probe/brief-findings.js';

const BASE_BRIEF: PageBrief = {
  providerLabel: 'OpenAI',
  category: 'analytics software',
  whatItIs: 'Analytics dashboards.',
  audience: 'online shops',
  offerings: [],
  location: null,
  keyClaims: [],
  answerableQuestions: [],
  missingInfo: [],
  positioningMatch: null,
  positioningGap: null,
};

describe('pageTextFindings', () => {
  it('flags pages with almost no visible text', () => {
    expect(pageTextFindings('Loading…').map((finding) => finding.id)).toEqual(['page-text-thin']);
    expect(pageTextFindings('word '.repeat(100))).toEqual([]);
  });
});

describe('briefFindings', () => {
  it('turns missing info into capped findings with detail', () => {
    const findings = briefFindings({
      ...BASE_BRIEF,
      missingInfo: [
        'Pricing',
        'Service area',
        'Contact',
        'Refund policy',
      ],
    });

    expect(findings.map((finding) => finding.detail)).toEqual([
      'Pricing',
      'Service area',
      'Contact',
    ]);
    expect(new Set(findings.map((finding) => finding.id)).size).toBe(3);
  });

  it('flags positioning mismatches by severity', () => {
    const mismatch = briefFindings({
      ...BASE_BRIEF,
      positioningMatch: 'mismatch',
      positioningGap: 'Reads as a consultancy, not software.',
    });
    const partial = briefFindings({
      ...BASE_BRIEF,
      positioningMatch: 'partial',
      positioningGap: 'Enterprise focus is missing.',
    });

    expect(mismatch[0]).toMatchObject({
      id: 'positioning-mismatch',
      impact: 'high',
      detail: 'Reads as a consultancy, not software.',
    });
    expect(partial[0]).toMatchObject({ id: 'positioning-partial', impact: 'medium' });
    expect(briefFindings({ ...BASE_BRIEF, positioningMatch: 'match' })).toEqual([]);
  });
});
