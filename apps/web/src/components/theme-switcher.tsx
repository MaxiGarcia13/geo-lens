'use client';

import type { AppTheme } from '#/utils/theme.js';
import { SegmentedControl, SegmentedControlItem } from '@geo-lens/ui';
import { useEffect, useState } from 'react';
import { loadThemePreference, saveThemePreference } from '#/utils/theme-preferences.js';
import { applyDocumentTheme, DEFAULT_THEME } from '#/utils/theme.js';

export interface ThemeSwitcherProps {
  groupLabel: string;
  lightLabel: string;
  darkLabel: string;
}

export function ThemeSwitcher({
  groupLabel,
  lightLabel,
  darkLabel,
}: ThemeSwitcherProps) {
  const [theme, setTheme] = useState<AppTheme>(DEFAULT_THEME);

  useEffect(() => {
    const stored = loadThemePreference();
    setTheme(stored);
    applyDocumentTheme(stored);
  }, []);

  function selectTheme(nextTheme: AppTheme) {
    setTheme(nextTheme);
    applyDocumentTheme(nextTheme);
    saveThemePreference(nextTheme);
  }

  return (
    <SegmentedControl groupLabel={groupLabel} className="w-fit">
      <SegmentedControlItem
        pressed={theme === 'light'}
        onClick={() => selectTheme('light')}
      >
        {lightLabel}
      </SegmentedControlItem>
      <SegmentedControlItem
        pressed={theme === 'dark'}
        onClick={() => selectTheme('dark')}
      >
        {darkLabel}
      </SegmentedControlItem>
    </SegmentedControl>
  );
}
