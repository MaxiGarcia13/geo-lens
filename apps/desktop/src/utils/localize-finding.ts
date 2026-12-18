import type { Finding } from '@geo-lens/shared';
import type { TFunction } from 'i18next';

type LocalizedFindingId
  = | 'ai-probe-empty'
    | 'brand-not-mentioned'
    | 'domain-not-cited'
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
  'brand-not-mentioned',
  'domain-not-cited',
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

function isLocalizedFindingId(id: string): id is LocalizedFindingId {
  return LOCALIZED_FINDING_IDS.has(id);
}

export function localizeFinding(
  finding: Finding,
  t: TFunction,
): Pick<Finding, 'problem' | 'whatToDo'> {
  if (!isLocalizedFindingId(finding.id)) {
    return {
      problem: finding.problem,
      whatToDo: finding.whatToDo,
    };
  }

  if (finding.id === 'ai-bots-blocked' || finding.id === 'ai-bots-partially-blocked') {
    const names = botNamesFromProblem(finding.problem);
    return {
      problem: t(`findings.${finding.id}.problem`, { names }),
      whatToDo: t(`findings.${finding.id}.whatToDo`),
    };
  }

  return {
    problem: t(`findings.${finding.id}.problem`),
    whatToDo: t(`findings.${finding.id}.whatToDo`),
  };
}

function botNamesFromProblem(problem: string): string {
  const match = problem.match(/\(([^)]+)\)\s*\.?$/);
  return match?.[1]?.trim() ?? '';
}
