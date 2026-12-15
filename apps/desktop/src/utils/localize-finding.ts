import type { Finding } from '@geo-lens/shared';
import type { TFunction } from 'i18next';

type LocalizedFindingId
  = | 'ai-probe-empty'
    | 'brand-not-mentioned'
    | 'domain-not-cited';

function isLocalizedFindingId(id: string): id is LocalizedFindingId {
  return id === 'ai-probe-empty'
    || id === 'brand-not-mentioned'
    || id === 'domain-not-cited';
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

  return {
    problem: t(`findings.${finding.id}.problem`),
    whatToDo: t(`findings.${finding.id}.whatToDo`),
  };
}
