'use client';

import type { WebLocale } from '#/i18n/locales.js';
import { BackButton } from '@geo-lens/auditor';
import { useRouter } from 'next/navigation';
import { WebAuditLink } from '#/components/web-audit-link.js';
import { auditHomePath } from '#/utils/audit-paths.js';

export interface AuditBackButtonProps {
  locale: WebLocale;
  label: string;
  href?: string;
  className?: string;
}

export function AuditBackButton({
  locale,
  label,
  href,
  className,
}: AuditBackButtonProps) {
  const router = useRouter();

  if (href) {
    return (
      <BackButton
        className={className}
        label={label}
        variant="link"
        href={href}
        linkComponent={WebAuditLink}
      />
    );
  }

  function goBack() {
    if (window.history.length > 1) {
      router.back();
      return;
    }
    router.push(auditHomePath(locale));
  }

  return (
    <BackButton
      className={className}
      label={label}
      variant="back"
      onClick={goBack}
    />
  );
}
