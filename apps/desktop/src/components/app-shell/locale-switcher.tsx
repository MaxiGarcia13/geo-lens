import type { AppLocale } from '#/i18n/locales.js';
import { cn, SegmentedControl, SegmentedControlItem } from '@geo-lens/ui';
import { useTranslation } from 'react-i18next';
import { useSettingsStore } from '#/stores/settings-store.js';

export interface LocaleSwitcherProps {
  className?: string;
}

export function LocaleSwitcher({ className }: LocaleSwitcherProps) {
  const { t } = useTranslation();
  const locale = useSettingsStore((state) => state.locale);
  const setLocale = useSettingsStore((state) => state.setLocale);

  return (
    <SegmentedControl
      groupLabel={t('shell.localeGroup')}
      className={cn('w-fit', className)}
    >
      <SegmentedControlItem
        pressed={locale === 'en'}
        onClick={() => setLocale('en' satisfies AppLocale)}
      >
        EN
      </SegmentedControlItem>
      <SegmentedControlItem
        pressed={locale === 'es'}
        onClick={() => setLocale('es' satisfies AppLocale)}
      >
        ES
      </SegmentedControlItem>
    </SegmentedControl>
  );
}
