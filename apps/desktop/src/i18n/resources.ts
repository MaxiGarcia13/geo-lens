import { en } from './en.js';
import { es } from './es.js';

export const resources = {
  en: { translation: en },
  es: { translation: es },
} as const;

export type TranslationResources = typeof resources;
