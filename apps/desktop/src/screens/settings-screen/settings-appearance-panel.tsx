import { Label } from '@geo-lens/ui';
import { useTranslation } from 'react-i18next';
import { ThemeSwitcher } from '#/components/app-shell/theme-switcher.js';

export function SettingsAppearancePanel() {
  const { t } = useTranslation();

  return (
    <section className="flex max-w-xl flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
          {t('settings.sections.appearance')}
        </h1>
        <p className="text-sm text-muted-foreground">{t('settings.appearanceDescription')}</p>
      </div>

      <div className="flex flex-col items-start gap-2">
        <Label>{t('settings.themeLabel')}</Label>
        <ThemeSwitcher />
      </div>
    </section>
  );
}
