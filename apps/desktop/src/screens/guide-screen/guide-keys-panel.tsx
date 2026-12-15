import { useTranslation } from 'react-i18next';

export function GuideKeysPanel() {
  const { t } = useTranslation();

  return (
    <section className="flex flex-col gap-4">
      <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
        {t('guide.keys.title')}
      </h1>
      <p className="whitespace-pre-line text-sm text-muted-foreground">
        {t('guide.keys.body')}
      </p>
    </section>
  );
}
