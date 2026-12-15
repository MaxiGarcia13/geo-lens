export const APP_NAV_IDS = ['home', 'history', 'settings'] as const;

export type AppNavId = (typeof APP_NAV_IDS)[number];

export type AppLocale = 'en' | 'es';

export interface AppShellLabels {
  brand: string;
  home: string;
  history: string;
  settings: string;
  mcpStatus: string;
  sqliteStatus: string;
  localeGroup: string;
}
