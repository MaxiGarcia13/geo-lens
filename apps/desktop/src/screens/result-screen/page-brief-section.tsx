import type { PageBrief } from '@geo-lens/shared';
import { StatusChip } from '@geo-lens/ui';
import { useTranslation } from 'react-i18next';
import { PageBriefList } from './page-brief-list.js';
import { ResultSection } from './result-section.js';

export interface PageBriefSectionProps {
  brief: PageBrief;
  className?: string;
}

export function PageBriefSection({ brief, className }: PageBriefSectionProps) {
  const { t } = useTranslation();

  return (
    <ResultSection title={t('result.brief.title')} className={className}>
      <div className="flex flex-col gap-2">
        <p className="text-sm text-muted-foreground">
          {t('result.brief.description', { provider: brief.providerLabel })}
        </p>
        <p className="text-base text-foreground">{brief.whatItIs}</p>
        <dl className="grid gap-2 text-sm sm:grid-cols-[auto_1fr] sm:gap-x-4">
          <dt className="font-medium text-foreground">{t('result.brief.categoryLabel')}</dt>
          <dd className="text-muted-foreground">{brief.category}</dd>
          {brief.audience
            ? (
                <>
                  <dt className="font-medium text-foreground">{t('result.brief.audienceLabel')}</dt>
                  <dd className="text-muted-foreground">{brief.audience}</dd>
                </>
              )
            : null}
          <dt className="font-medium text-foreground">{t('result.brief.locationLabel')}</dt>
          <dd className="text-muted-foreground">{brief.location ?? t('result.brief.locationUnknown')}</dd>
        </dl>
      </div>

      {brief.positioningMatch
        ? (
            <div className="flex flex-col gap-2">
              <StatusChip
                className="w-fit"
                label={t(`result.brief.positioning.${brief.positioningMatch}`)}
                ready={brief.positioningMatch === 'match'}
              />
              {brief.positioningGap
                ? <p className="text-sm text-muted-foreground">{brief.positioningGap}</p>
                : null}
            </div>
          )
        : null}

      <div className="grid gap-6 md:grid-cols-2">
        <PageBriefList title={t('result.brief.offeringsTitle')} items={brief.offerings} />
        <PageBriefList title={t('result.brief.claimsTitle')} items={brief.keyClaims} />
        <PageBriefList title={t('result.brief.answersTitle')} items={brief.answerableQuestions} />
        <PageBriefList title={t('result.brief.missingTitle')} items={brief.missingInfo} />
      </div>
    </ResultSection>
  );
}
