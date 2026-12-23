import type { WebLocale } from './locales.js';
import type { LandingMessages } from './types.js';
import { en } from './en.js';
import { es } from './es.js';

const MESSAGES: Record<WebLocale, LandingMessages> = {
  en,
  es,
};

export function getLandingMessages(locale: WebLocale): LandingMessages {
  return MESSAGES[locale];
}
