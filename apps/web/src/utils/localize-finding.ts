import type { Finding } from '@geo-lens/shared';
import type { AuditMessages } from '#/i18n/types.js';
import { formatMessage } from '#/utils/format-message.js';

export function localizeFinding(
  finding: Finding,
  messages: AuditMessages,
): Pick<Finding, 'problem' | 'whatToDo'> {
  const copy = messages.findings[finding.id];
  if (!copy) {
    return {
      problem: finding.problem,
      whatToDo: finding.whatToDo,
    };
  }

  if (finding.id === 'ai-bots-blocked' || finding.id === 'ai-bots-partially-blocked') {
    return {
      problem: formatMessage(copy.problem, {
        names: botNamesFromProblem(finding.problem),
      }),
      whatToDo: copy.whatToDo,
    };
  }

  return {
    problem: formatMessage(copy.problem, { detail: finding.detail ?? '' }),
    whatToDo: copy.whatToDo,
  };
}

function botNamesFromProblem(problem: string): string {
  const match = problem.match(/\(([^)]+)\)\s*\.?$/);
  return match?.[1]?.trim() ?? '';
}
