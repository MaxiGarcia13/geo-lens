import type { AppLocale } from '#/i18n/locales.js';
import { DEFAULT_LOCALE, isAppLocale } from '#/i18n/locales.js';

const PREFERENCES_KEY = 'geo-lens.settings';
export const DEFAULT_MODEL = 'gpt-4.1-mini';

export interface SettingsPreferences {
  locale: AppLocale;
  model: string;
}

export function loadSettingsPreferences(): SettingsPreferences {
  if (typeof localStorage === 'undefined') {
    return { locale: DEFAULT_LOCALE, model: DEFAULT_MODEL };
  }

  try {
    const raw = localStorage.getItem(PREFERENCES_KEY);
    if (!raw) {
      return { locale: DEFAULT_LOCALE, model: DEFAULT_MODEL };
    }

    const parsed = JSON.parse(raw) as Partial<SettingsPreferences>;
    return {
      locale: isAppLocale(parsed.locale)
        ? parsed.locale
        : DEFAULT_LOCALE,
      model: typeof parsed.model === 'string' && parsed.model.trim().length > 0
        ? parsed.model.trim()
        : DEFAULT_MODEL,
    };
  } catch {
    return { locale: DEFAULT_LOCALE, model: DEFAULT_MODEL };
  }
}

export function saveSettingsPreferences(preferences: SettingsPreferences): void {
  if (typeof localStorage === 'undefined') {
    return;
  }

  localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
}
