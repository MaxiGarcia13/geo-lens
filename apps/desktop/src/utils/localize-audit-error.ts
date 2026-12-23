import type { TFunction } from 'i18next';
import type { AuditError } from './classify-audit-error.js';

export function localizeAuditError(error: AuditError, t: TFunction): string {
  if (error.code === 'invalid-url') {
    return t('auditErrors.invalidUrl');
  }
  if (error.code === 'unreachable') {
    return t('auditErrors.unreachable');
  }
  if (error.code === 'timeout') {
    return t('auditErrors.timeout');
  }
  if (error.code === 'http') {
    return t('auditErrors.http', { status: error.status ?? '' });
  }
  if (error.code === 'not-html') {
    return t('auditErrors.notHtml');
  }
  if (error.code === 'save-failed') {
    return t('auditErrors.saveFailed');
  }
  return t('auditErrors.generic');
}
