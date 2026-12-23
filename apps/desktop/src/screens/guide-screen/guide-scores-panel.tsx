import { GuideScoresView } from '@geo-lens/auditor';
import { useTranslation } from 'react-i18next';
import { useAuditorMessages } from '#/hooks/use-auditor-messages.js';

export function GuideScoresPanel() {
  const { t } = useTranslation();
  const messages = useAuditorMessages();
  const aiSteps = t('guide.scores.aiVisibility.steps', {
    returnObjects: true,
  }) as string[];

  return (
    <GuideScoresView
      className="mx-0 max-w-none"
      messages={messages}
      overallBody={t('guide.scores.overall.body')}
      extraSections={(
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
      )}
    />
  );
}
