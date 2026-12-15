import type { AppLocale } from '#/i18n/locales.js';
import type { AppTheme } from '#/utils/theme.js';
import { DEFAULT_LOCALE, isAppLocale } from '#/i18n/locales.js';
import { DEFAULT_THEME, isAppTheme } from '#/utils/theme.js';

const PREFERENCES_KEY = 'geo-lens.settings';

export interface SettingsPreferences {
  locale: AppLocale;
  theme: AppTheme;
}

export function loadSettingsPreferences(): SettingsPreferences {
  if (typeof localStorage === 'undefined') {
    return { locale: DEFAULT_LOCALE, theme: DEFAULT_THEME };
  }

  try {
    const raw = localStorage.getItem(PREFERENCES_KEY);
    if (!raw) {
      return { locale: DEFAULT_LOCALE, theme: DEFAULT_THEME };
    }

    const parsed = JSON.parse(raw) as Partial<SettingsPreferences>;
    return {
      locale: isAppLocale(parsed.locale)
        ? parsed.locale
        : DEFAULT_LOCALE,
      theme: isAppTheme(parsed.theme)
        ? parsed.theme
        : DEFAULT_THEME,
    };
  } catch {
    return { locale: DEFAULT_LOCALE, theme: DEFAULT_THEME };
  }
}

export function saveSettingsPreferences(preferences: SettingsPreferences): void {
  if (typeof localStorage === 'undefined') {
    return;
  }

  localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
}
