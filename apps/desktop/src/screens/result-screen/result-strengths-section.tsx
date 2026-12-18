import type { Finding } from '@geo-lens/shared';
import { PassCard } from '@geo-lens/ui';
import { useTranslation } from 'react-i18next';
import { localizeFinding } from '#/utils/localize-finding.js';
import { ResultSection } from './result-section.js';

export interface ResultStrengthsSectionProps {
  findings: Finding[];
  className?: string;
}

export function ResultStrengthsSection({
  findings,
  className,
}: ResultStrengthsSectionProps) {
  const { t } = useTranslation();

  if (findings.length === 0) {
    return null;
  }

  return (
    <ResultSection title={t('result.strengthsTitle')} className={className}>
      {findings.map((finding) => {
        const copy = localizeFinding(finding, t);
        return (
          <PassCard
            key={finding.id}
            summary={copy.problem}
            detail={copy.whatToDo}
          />
        );
      })}
    </ResultSection>
  );
}
