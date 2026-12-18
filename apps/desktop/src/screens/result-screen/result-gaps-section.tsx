import type { Finding, Impact } from '@geo-lens/shared';
import { GapCard } from '@geo-lens/ui';
import { useTranslation } from 'react-i18next';
import { localizeFinding } from '#/utils/localize-finding.js';
import { ResultSection } from './result-section.js';

export interface ResultGapsSectionProps {
  findings: Finding[];
  impactLabels: Record<Impact, string>;
  className?: string;
}

export function ResultGapsSection({
  findings,
  impactLabels,
  className,
}: ResultGapsSectionProps) {
  const { t } = useTranslation();

  if (findings.length === 0) {
    return null;
  }

  return (
    <ResultSection title={t('result.gapsTitle')} className={className}>
      {findings.map((finding) => {
        const copy = localizeFinding(finding, t);
        return (
          <GapCard
            key={finding.id}
            impact={finding.impact}
            impactLabel={impactLabels[finding.impact]}
            problem={copy.problem}
            whatToDo={copy.whatToDo}
          />
        );
      })}
    </ResultSection>
  );
}
