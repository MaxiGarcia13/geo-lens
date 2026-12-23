import type { Finding } from '@geo-lens/shared';
import type { TFunction } from 'i18next';

type LocalizedFindingId
  = | 'ai-probe-empty'
    | 'ai-category-missing'
    | 'brand-absent-from-category'
    | 'competitors-outrank-brand'
    | 'domain-not-cited'
    | 'page-text-thin'
    | 'page-brief-missing-info'
    | 'positioning-mismatch'
    | 'positioning-partial'
    | 'missing-title'
    | 'title-too-short'
    | 'title-too-long'
    | 'title'
    | 'missing-meta-description'
    | 'meta-description-too-short'
    | 'meta-description'
    | 'missing-h1'
    | 'multiple-h1'
    | 'h1'
    | 'missing-robots-txt'
    | 'robots-txt'
    | 'ai-bots-unknown'
    | 'ai-bots-blocked'
    | 'ai-bots-partially-blocked'
    | 'ai-bots'
    | 'missing-json-ld'
    | 'json-ld-weak-types'
    | 'json-ld'
    | 'missing-llms-txt'
    | 'llms-txt-too-thin'
    | 'llms-txt';

const LOCALIZED_FINDING_IDS = new Set<string>([
  'ai-probe-empty',
  'ai-category-missing',
  'brand-absent-from-category',
  'competitors-outrank-brand',
  'domain-not-cited',
  'page-text-thin',
  'page-brief-missing-info',
  'positioning-mismatch',
  'positioning-partial',
  'missing-title',
  'title-too-short',
  'title-too-long',
  'title',
  'missing-meta-description',
  'meta-description-too-short',
  'meta-description',
  'missing-h1',
  'multiple-h1',
  'h1',
  'missing-robots-txt',
  'robots-txt',
  'ai-bots-unknown',
  'ai-bots-blocked',
  'ai-bots-partially-blocked',
  'ai-bots',
  'missing-json-ld',
  'json-ld-weak-types',
  'json-ld',
  'missing-llms-txt',
  'llms-txt-too-thin',
  'llms-txt',
]);

// Missing-info findings are numbered (page-brief-missing-info-1, -2, …) to keep ids unique.
const NUMBERED_FINDING_ID_PATTERN = /^(page-brief-missing-info)-\d+$/;

function isLocalizedFindingId(id: string): id is LocalizedFindingId {
  return LOCALIZED_FINDING_IDS.has(id);
}

function catalogFindingId(id: string): string {
  return id.match(NUMBERED_FINDING_ID_PATTERN)?.[1] ?? id;
}

export function localizeFinding(
  finding: Finding,
  t: TFunction,
): Pick<Finding, 'problem' | 'whatToDo'> {
  const catalogId = catalogFindingId(finding.id);
  if (!isLocalizedFindingId(catalogId)) {
    return {
      problem: finding.problem,
      whatToDo: finding.whatToDo,
    };
  }

  if (catalogId === 'ai-bots-blocked' || catalogId === 'ai-bots-partially-blocked') {
    const names = botNamesFromProblem(finding.problem);
    return {
      problem: t(`findings.${catalogId}.problem`, { names }),
      whatToDo: t(`findings.${catalogId}.whatToDo`),
    };
  }

  return {
    problem: t(`findings.${catalogId}.problem`, { detail: finding.detail ?? '' }),
    whatToDo: t(`findings.${catalogId}.whatToDo`),
  };
}

function botNamesFromProblem(problem: string): string {
  const match = problem.match(/\(([^)]+)\)\s*\.?$/);
  return match?.[1]?.trim() ?? '';
}
