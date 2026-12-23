'use client';

import type { WebLocale } from '#/i18n/locales.js';
import { Button, cn } from '@geo-lens/ui';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { auditHomePath } from '#/utils/audit-paths.js';

export interface AuditBackButtonProps {
  locale: WebLocale;
  label: string;
  className?: string;
}

export function AuditBackButton({
  locale,
  label,
  className,
}: AuditBackButtonProps) {
  const router = useRouter();

  function goBack() {
    if (window.history.length > 1) {
      router.back();
      return;
    }
    router.push(auditHomePath(locale));
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className={cn(
        'h-auto gap-2 self-start px-0 py-0 text-primary hover:bg-transparent hover:text-primary/80',
        className,
      )}
      onClick={goBack}
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      {label}
    </Button>
  );
}
