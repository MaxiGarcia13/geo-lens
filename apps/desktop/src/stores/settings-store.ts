import type { AppLocale } from '#/i18n/locales.js';
import { create } from 'zustand';
import { DEFAULT_LOCALE } from '#/i18n/locales.js';
import { i18n } from '#/i18n/setup.js';

interface SettingsState {
  locale: AppLocale;
  openaiApiKey: string;
  anthropicApiKey: string;
  model: string;
  setLocale: (locale: AppLocale) => void;
  setOpenaiApiKey: (value: string) => void;
  setAnthropicApiKey: (value: string) => void;
  setModel: (value: string) => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  locale: DEFAULT_LOCALE,
  openaiApiKey: '',
  anthropicApiKey: '',
  model: 'gpt-4.1-mini',
  setLocale: (locale) => {
    set({ locale });
    void i18n.changeLanguage(locale);
  },
  setOpenaiApiKey: (openaiApiKey) => set({ openaiApiKey }),
  setAnthropicApiKey: (anthropicApiKey) => set({ anthropicApiKey }),
  setModel: (model) => set({ model }),
}));
