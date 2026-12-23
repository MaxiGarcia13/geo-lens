export type AppLocale = 'en' | 'es';

export const APP_LOCALES = ['en', 'es'] as const satisfies readonly AppLocale[];

export const DEFAULT_LOCALE: AppLocale = 'en';

export function isAppLocale(value: unknown): value is AppLocale {
  return value === 'en' || value === 'es';
}
