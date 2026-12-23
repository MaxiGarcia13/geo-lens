import type { AuditResult } from '@geo-lens/shared';
import { describe, expect, it } from 'vitest';
import { es } from '../src/copy/es.js';
import { localizeVerdict } from '../src/utils/localize-verdict.js';

function siteOnlyResult(score: number): AuditResult {
  return {
    input: {
      url: 'https://example.com/',
      brand: 'Acme',
      includeAiVisibility: false,
    },
    score,
    verdict: 'unused',
    dimensions: [
      { id: 'site-readiness', score },
    ],
    findings: [],
    createdAt: '2026-04-15T12:00:00.000Z',
  };
}

describe('localizeVerdict', () => {
  it('returns Spanish strong copy only for scores at or above 80', () => {
    expect(localizeVerdict(siteOnlyResult(85), es)).toBe(
      'Buena preparación del sitio para ser citado por IA',
    );
  });

  it('returns Spanish needs-work copy for mid-70s site readiness', () => {
    expect(localizeVerdict(siteOnlyResult(78), es)).toBe(
      'La preparación del sitio necesita trabajo antes de que la IA te cite con fiabilidad',
    );
  });
});
