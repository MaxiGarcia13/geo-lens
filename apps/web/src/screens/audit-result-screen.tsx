'use client';

import type { WebLocale } from '#/i18n/locales.js';
import type { AuditMessages } from '#/i18n/types.js';
import { ResultView } from '@geo-lens/auditor';
import { Button } from '@geo-lens/ui';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { AuditBackButton } from '#/components/audit-back-button.js';
import { useStoredAudit } from '#/hooks/use-stored-audit.js';
import {
  auditHomePath,
  auditPlanPath,
} from '#/utils/audit-paths.js';

export interface AuditResultScreenProps {
  locale: WebLocale;
  auditId: string;
  messages: AuditMessages;
}

export function AuditResultScreen({
  locale,
  auditId,
  messages,
}: AuditResultScreenProps) {
  const router = useRouter();
  const { stored, status } = useStoredAudit(auditId);

  useEffect(() => {
    if (status === 'missing') {
      router.replace(auditHomePath(locale));
    }
  }, [locale, router, status]);

  if (status !== 'ready' || !stored) {
    return null;
  }

  return (
    <ResultView
      result={stored.result}
      messages={messages}
      showIdentity
      backButton={<AuditBackButton locale={locale} label={messages.shell.back} />}
      actions={(
        <div className="flex flex-wrap items-center gap-4">
          <Button asChild size="lg">
            <Link href={auditPlanPath(locale, auditId)}>
              {messages.result.actionPlanCta}
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={auditHomePath(locale)}>
              {messages.result.newAuditCta}
            </Link>
          </Button>
        </div>
      )}
    />
  );
}
