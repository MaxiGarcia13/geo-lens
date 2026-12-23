import type { WebLocale } from '#/i18n/locales.js';

export function landingPath(locale: WebLocale): string {
  return `/${locale}`;
}

export function auditHomePath(locale: WebLocale): string {
  return `/${locale}/audit`;
}

export function auditAnalyzingPath(locale: WebLocale): string {
  return `/${locale}/audit/analyzing`;
}

export function auditResultPath(locale: WebLocale, auditId: string): string {
  return `/${locale}/audit/${auditId}`;
}

export function auditPlanPath(locale: WebLocale, auditId: string): string {
  return `/${locale}/audit/${auditId}/plan`;
}

export function auditHistoryPath(locale: WebLocale): string {
  return `/${locale}/history`;
}

export function auditGuidePath(locale: WebLocale): string {
  return `/${locale}/guide`;
}
