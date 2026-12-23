export const APP_THEMES = ['light', 'dark'] as const;

export type AppTheme = (typeof APP_THEMES)[number];

export const DEFAULT_THEME: AppTheme = 'light';

export const THEME_STORAGE_KEY = 'geo-lens.web.theme';

export function isAppTheme(value: unknown): value is AppTheme {
  return value === 'light' || value === 'dark';
}

export function applyDocumentTheme(theme: AppTheme): void {
  document.documentElement.classList.toggle('dark', theme === 'dark');
}
