'use client';

import type { WebLocale } from '#/i18n/locales.js';
import type { AuditMessages } from '#/i18n/types.js';
import type { StoredAudit } from '#/utils/audit-history.js';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AuditHomeForm } from '#/screens/audit-home-form.js';
import { AuditRecentAudits } from '#/screens/audit-recent-audits.js';
import { listStoredAudits } from '#/utils/audit-history.js';
import { auditAnalyzingPath } from '#/utils/audit-paths.js';
import { localizeWebAuditError } from '#/utils/localize-web-audit-error.js';
import { clearLastAuditId, savePendingAudit } from '#/utils/pending-audit.js';

export interface AuditHomeScreenProps {
  locale: WebLocale;
  messages: AuditMessages;
}

export function AuditHomeScreen({ locale, messages }: AuditHomeScreenProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [items, setItems] = useState<StoredAudit[] | null>(null);
  const errorCode = searchParams.get('error');
  const errorStatus = searchParams.get('status');
  const errorMessage = errorCode
    ? localizeWebAuditError(
        {
          code: isErrorCode(errorCode)
            ? errorCode
            : 'generic',
          status: errorStatus
            ? Number(errorStatus)
            : undefined,
        },
        messages,
      )
    : null;

  useEffect(() => {
    setItems(listStoredAudits());
  }, []);

  function handleSubmit(input: { url: string; brand: string }) {
    clearLastAuditId();
    savePendingAudit(input);
    router.push(auditAnalyzingPath(locale));
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
      <div className="flex flex-col gap-2 text-center">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground">
          Geo Lens
        </h1>
        <p className="text-base text-muted-foreground">{messages.home.description}</p>
      </div>
      <AuditHomeForm
        messages={messages}
        errorMessage={errorMessage}
        onSubmit={handleSubmit}
      />
      <AuditRecentAudits
        locale={locale}
        messages={messages}
        items={items}
      />
    </div>
  );
}

function isErrorCode(value: string): value is keyof AuditMessages['errors'] {
  return value === 'invalid-url'
    || value === 'blocked-url'
    || value === 'unreachable'
    || value === 'timeout'
    || value === 'http'
    || value === 'not-html'
    || value === 'generic';
}
