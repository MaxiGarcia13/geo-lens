import type { Finding } from '@geo-lens/shared';
import i18n from 'i18next';
import { beforeAll, describe, expect, it } from 'vitest';
import { en } from '../src/i18n/en.js';
import { es } from '../src/i18n/es.js';
import { localizeFinding } from '../src/utils/localize-finding.js';

beforeAll(async () => {
  await i18n.init({
    lng: 'es',
    interpolation: { escapeValue: false },
    resources: {
      en: { translation: en },
      es: { translation: es },
    },
  });
});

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
      i18n.t.bind(i18n),
    );

    expect(copy.problem).toBe('La IA no encontró esto en la página: Precios');
  });

  it('interpolates competitor names', () => {
    const copy = localizeFinding(
      finding({ id: 'competitors-outrank-brand', detail: 'Holded, Quaderno' }),
      i18n.t.bind(i18n),
    );

    expect(copy.problem).toContain('Holded, Quaderno');
  });

  it('keeps stored copy for retired ids from older audits', () => {
    const copy = localizeFinding(finding({ id: 'brand-not-mentioned' }), i18n.t.bind(i18n));

    expect(copy).toEqual({ problem: 'English problem', whatToDo: 'English fix' });
  });
});
