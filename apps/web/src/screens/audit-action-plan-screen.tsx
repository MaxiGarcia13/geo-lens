'use client';

import type { WebLocale } from '#/i18n/locales.js';
import type { AuditMessages } from '#/i18n/types.js';
import { ActionPlanView } from '@geo-lens/auditor';
import { Button } from '@geo-lens/ui';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { AuditBackButton } from '#/components/audit-back-button.js';
import { useStoredAudit } from '#/hooks/use-stored-audit.js';
import { auditHomePath, auditResultPath } from '#/utils/audit-paths.js';

export interface AuditActionPlanScreenProps {
  locale: WebLocale;
  auditId: string;
  messages: AuditMessages;
}

export function AuditActionPlanScreen({
  locale,
  auditId,
  messages,
}: AuditActionPlanScreenProps) {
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
    <ActionPlanView
      findings={stored.result.findings}
      messages={messages}
      backButton={(
        <AuditBackButton
          locale={locale}
          label={messages.shell.back}
          href={auditResultPath(locale, auditId)}
        />
      )}
      footer={(
        <Button asChild variant="outline" className="w-fit">
          <Link href={auditResultPath(locale, auditId)}>
            {messages.actionPlan.backToResult}
          </Link>
        </Button>
      )}
    />
  );
}
