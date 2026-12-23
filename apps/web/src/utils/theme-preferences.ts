import type { AppTheme } from './theme.js';
import { DEFAULT_THEME, isAppTheme, THEME_STORAGE_KEY } from './theme.js';

export function loadThemePreference(): AppTheme {
  if (typeof localStorage === 'undefined') {
    return DEFAULT_THEME;
  }

  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return isAppTheme(stored)
      ? stored
      : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

export function saveThemePreference(theme: AppTheme): void {
  if (typeof localStorage === 'undefined') {
    return;
  }

  localStorage.setItem(THEME_STORAGE_KEY, theme);
}
