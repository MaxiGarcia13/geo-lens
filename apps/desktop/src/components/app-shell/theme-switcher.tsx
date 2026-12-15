import type { AppTheme } from '#/utils/theme.js';
import { cn, SegmentedControl, SegmentedControlItem } from '@geo-lens/ui';
import { useTranslation } from 'react-i18next';
import { useSettingsStore } from '#/stores/settings-store.js';

export interface ThemeSwitcherProps {
  className?: string;
}

export function ThemeSwitcher({ className }: ThemeSwitcherProps) {
  const { t } = useTranslation();
  const theme = useSettingsStore((state) => state.theme);
  const setTheme = useSettingsStore((state) => state.setTheme);

  return (
    <SegmentedControl
      groupLabel={t('settings.themeGroup')}
      className={cn('w-fit', className)}
    >
      <SegmentedControlItem
        pressed={theme === 'light'}
        onClick={() => setTheme('light' satisfies AppTheme)}
      >
        {t('settings.themeLight')}
      </SegmentedControlItem>
      <SegmentedControlItem
        pressed={theme === 'dark'}
        onClick={() => setTheme('dark' satisfies AppTheme)}
      >
        {t('settings.themeDark')}
      </SegmentedControlItem>
    </SegmentedControl>
  );
}
