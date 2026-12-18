import type { AuditResult } from '@geo-lens/shared';
import i18n from 'i18next';
import { beforeAll, describe, expect, it } from 'vitest';
import { en } from '../src/i18n/en.js';
import { es } from '../src/i18n/es.js';
import { localizeVerdict } from '../src/utils/localize-verdict.js';

beforeAll(async () => {
  await i18n.init({
    lng: 'es',
    resources: {
      en: { translation: en },
      es: { translation: es },
    },
  });
});

describe('localizeVerdict', () => {
  it('returns Spanish site readiness copy for site-only audits', () => {
    const result: AuditResult = {
      input: {
        url: 'https://example.com/',
        brand: 'Acme',
        includeAiVisibility: false,
      },
      score: 78,
      verdict: 'Strong site readiness for AI citation',
      dimensions: [
        { id: 'site-readiness', score: 78 },
      ],
      findings: [],
      createdAt: '2026-04-15T12:00:00.000Z',
    };

    expect(localizeVerdict(result, i18n.t.bind(i18n))).toBe(
      'Buena preparación del sitio para ser citado por IA',
    );
  });
});
