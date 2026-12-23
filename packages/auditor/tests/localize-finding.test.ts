import type { Finding } from '@geo-lens/shared';
import { describe, expect, it } from 'vitest';
import { es } from '../src/copy/es.js';
import { localizeFinding } from '../src/utils/localize-finding.js';

function finding(overrides: Partial<Finding>): Finding {
  return {
    id: 'missing-title',
    dimensionId: 'site-readiness',
    impact: 'medium',
    kind: 'gap',
    problem: 'English problem',
    whatToDo: 'English fix',
    status: 'pending',
    ...overrides,
  };
}

describe('localizeFinding', () => {
  it('maps numbered missing-info ids to one catalog entry with detail', () => {
    const copy = localizeFinding(
      finding({ id: 'page-brief-missing-info-2', detail: 'Precios' }),
      es,
    );

    expect(copy.problem).toBe('La IA no encontró esto en la página: Precios');
  });

  it('interpolates competitor names', () => {
    const copy = localizeFinding(
      finding({ id: 'competitors-outrank-brand', detail: 'Holded, Quaderno' }),
      es,
    );

    expect(copy.problem).toContain('Holded, Quaderno');
  });

  it('keeps stored copy for retired ids from older audits', () => {
    const copy = localizeFinding(finding({ id: 'brand-not-mentioned' }), es);

    expect(copy).toEqual({ problem: 'English problem', whatToDo: 'English fix' });
  });
});
