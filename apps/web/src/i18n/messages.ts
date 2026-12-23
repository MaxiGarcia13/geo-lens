import type { WebLocale } from './locales.js';
import type { LandingMessages, WebMessages } from './types.js';
import { en } from './en.js';
import { es } from './es.js';

const MESSAGES: Record<WebLocale, WebMessages> = {
  en,
  es,
};

export function getWebMessages(locale: WebLocale): WebMessages {
  return MESSAGES[locale];
}

export function getLandingMessages(locale: WebLocale): LandingMessages {
  return MESSAGES[locale];
}
