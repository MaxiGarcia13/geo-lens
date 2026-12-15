import { useTranslation } from 'react-i18next';

export function GuideScoresPanel() {
  const { t } = useTranslation();
  const scoreSteps = t('guide.scores.steps', { returnObjects: true }) as string[];

  return (
    <section className="flex flex-col gap-4">
      <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
        {t('guide.scores.title')}
      </h1>
      <p className="text-sm text-muted-foreground">{t('guide.scores.intro')}</p>
      <ol className="flex list-decimal flex-col gap-2 pl-6 text-sm text-foreground">
        {scoreSteps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <p className="text-sm text-muted-foreground">{t('guide.scores.composite')}</p>
    </section>
  );
}
