export type WebLocale = 'en' | 'es';

export const WEB_LOCALES = ['en', 'es'] as const satisfies readonly WebLocale[];

export const DEFAULT_LOCALE: WebLocale = 'en';

export function isWebLocale(value: unknown): value is WebLocale {
  return value === 'en' || value === 'es';
}
