import type { AppLocale } from '#/i18n/locales.js';
import type { AppTheme } from '#/utils/theme.js';
import { create } from 'zustand';
import { i18n } from '#/i18n/setup.js';
import {
  getSecret,
  SECRET_ACCOUNTS,
  setSecret,
} from '#/utils/secure-secrets.js';
import {
  loadSettingsPreferences,
  saveSettingsPreferences,
} from '#/utils/settings-preferences.js';
import { applyDocumentTheme } from '#/utils/theme.js';

interface SettingsState {
  locale: AppLocale;
  theme: AppTheme;
  openaiApiKey: string;
  anthropicApiKey: string;
  hydrated: boolean;
  saveStatus: 'idle' | 'saving' | 'saved' | 'error';
  setLocale: (locale: AppLocale) => void;
  setTheme: (theme: AppTheme) => void;
  setOpenaiApiKey: (value: string) => void;
  setAnthropicApiKey: (value: string) => void;
  hydrate: () => Promise<void>;
  save: () => Promise<boolean>;
}

const initialPreferences = loadSettingsPreferences();

export const useSettingsStore = create<SettingsState>((set, get) => ({
  locale: initialPreferences.locale,
  theme: initialPreferences.theme,
  openaiApiKey: '',
  anthropicApiKey: '',
  hydrated: false,
  saveStatus: 'idle',
  setLocale: (locale) => {
    set({ locale });
    void i18n.changeLanguage(locale);
    const { theme } = get();
    saveSettingsPreferences({ locale, theme });
  },
  setTheme: (theme) => {
    applyDocumentTheme(theme);
    set({ theme });
    const { locale } = get();
    saveSettingsPreferences({ locale, theme });
  },
  setOpenaiApiKey: (openaiApiKey) => set({ openaiApiKey, saveStatus: 'idle' }),
  setAnthropicApiKey: (anthropicApiKey) => set({ anthropicApiKey, saveStatus: 'idle' }),
  hydrate: async () => {
    if (get().hydrated) {
      return;
    }

    const preferences = loadSettingsPreferences();
    applyDocumentTheme(preferences.theme);

    const [openaiApiKey, anthropicApiKey] = await Promise.all([
      getSecret(SECRET_ACCOUNTS.openaiApiKey),
      getSecret(SECRET_ACCOUNTS.anthropicApiKey),
    ]);

    set({
      locale: preferences.locale,
      theme: preferences.theme,
      openaiApiKey: openaiApiKey ?? '',
      anthropicApiKey: anthropicApiKey ?? '',
      hydrated: true,
    });
    void i18n.changeLanguage(preferences.locale);
  },
  save: async () => {
    const { locale, theme, openaiApiKey, anthropicApiKey } = get();
    set({ saveStatus: 'saving' });

    try {
      await Promise.all([
        setSecret(SECRET_ACCOUNTS.openaiApiKey, openaiApiKey),
        setSecret(SECRET_ACCOUNTS.anthropicApiKey, anthropicApiKey),
      ]);
      saveSettingsPreferences({ locale, theme });
      set({ saveStatus: 'saved' });
      return true;
    } catch {
      set({ saveStatus: 'error' });
      return false;
    }
  },
}));
