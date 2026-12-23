import type { AppLocale } from './locales.js';
import type { AuditorMessages } from './types.js';
import { en } from './en.js';
import { es } from './es.js';

const MESSAGES: Record<AppLocale, AuditorMessages> = {
  en,
  es,
};

export function getAuditorMessages(locale: AppLocale): AuditorMessages {
  return MESSAGES[locale];
}
