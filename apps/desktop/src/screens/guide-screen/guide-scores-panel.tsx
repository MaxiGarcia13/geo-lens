import { useTranslation } from 'react-i18next';

export function GuideScoresPanel() {
  const { t } = useTranslation();
  const siteChecks = t('guide.scores.siteReadiness.checks', {
    returnObjects: true,
  }) as string[];
  const aiSteps = t('guide.scores.aiVisibility.steps', {
    returnObjects: true,
  }) as string[];

  return (
    <section className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
          {t('guide.scores.title')}
        </h1>
        <p className="text-sm text-muted-foreground">{t('guide.scores.intro')}</p>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="font-display text-lg font-semibold text-foreground">
          {t('guide.scores.siteReadiness.title')}
        </h2>
        <p className="text-sm text-muted-foreground">
          {t('guide.scores.siteReadiness.body')}
        </p>
        <ul className="flex list-disc flex-col gap-2 pl-6 text-sm text-foreground">
          {siteChecks.map((check) => (
            <li key={check}>{check}</li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="font-display text-lg font-semibold text-foreground">
          {t('guide.scores.aiVisibility.title')}
        </h2>
        <p className="text-sm text-muted-foreground">
          {t('guide.scores.aiVisibility.body')}
        </p>
        <ol className="flex list-decimal flex-col gap-2 pl-6 text-sm text-foreground">
          {aiSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="font-display text-lg font-semibold text-foreground">
          {t('guide.scores.overall.title')}
        </h2>
        <p className="text-sm text-muted-foreground">{t('guide.scores.overall.body')}</p>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="font-display text-lg font-semibold text-foreground">
          {t('guide.scores.gaps.title')}
        </h2>
        <p className="text-sm text-muted-foreground">{t('guide.scores.gaps.body')}</p>
      </div>
    </section>
  );
}
