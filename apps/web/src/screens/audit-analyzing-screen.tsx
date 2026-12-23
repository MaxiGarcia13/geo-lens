'use client';

import type { WebLocale } from '#/i18n/locales.js';
import type { AuditMessages } from '#/i18n/types.js';
import { cn } from '@geo-lens/ui';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AuditAnalyzingStepBadge } from '#/components/audit-analyzing-step-badge.js';
import { AuditBackButton } from '#/components/audit-back-button.js';
import { saveStoredAudit } from '#/utils/audit-history.js';
import { auditHomePath, auditResultPath } from '#/utils/audit-paths.js';
import {
  clearPendingAudit,
  readLastAuditId,
  readPendingAudit,
  saveLastAuditId,
} from '#/utils/pending-audit.js';
import { runWebAudit, WebAuditRequestError } from '#/utils/run-web-audit.js';

const STEP_IDS = ['crawl', 'score'] as const;

export interface AuditAnalyzingScreenProps {
  locale: WebLocale;
  messages: AuditMessages;
}

let analyzingAudit: Promise<{ auditId: string }> | null = null;

export function AuditAnalyzingScreen({
  locale,
  messages,
}: AuditAnalyzingScreenProps) {
  const router = useRouter();
  const [activeStepId, setActiveStepId] = useState<(typeof STEP_IDS)[number]>('crawl');

  useEffect(() => {
    const pending = readPendingAudit();
    if (!pending) {
      const lastAuditId = readLastAuditId();
      router.replace(
        lastAuditId
          ? auditResultPath(locale, lastAuditId)
          : auditHomePath(locale),
      );
      return;
    }

    const scoreTimer = window.setTimeout(() => {
      setActiveStepId('score');
    }, 1200);

    const pendingUrl = pending.url;
    const pendingBrand = pending.brand;
    let cancelled = false;

    async function run() {
      try {
        if (!analyzingAudit) {
          analyzingAudit = runWebAudit({
            url: pendingUrl,
            brand: pendingBrand,
          }).then((result) => {
            const stored = saveStoredAudit(result);
            saveLastAuditId(stored.id);
            clearPendingAudit();
            return { auditId: stored.id };
          }).finally(() => {
            analyzingAudit = null;
          });
        }

        const { auditId } = await analyzingAudit;
        if (!cancelled) {
          router.replace(auditResultPath(locale, auditId));
        }
      } catch (error) {
        analyzingAudit = null;
        clearPendingAudit();
        if (cancelled) {
          return;
        }
        const auditError = error instanceof WebAuditRequestError
          ? error.auditError
          : { code: 'generic' as const };
        const params = new URLSearchParams({ error: auditError.code });
        if (auditError.status != null) {
          params.set('status', String(auditError.status));
        }
        router.replace(`${auditHomePath(locale)}?${params.toString()}`);
      }
    }

    void run();

    return () => {
      cancelled = true;
      window.clearTimeout(scoreTimer);
    };
  }, [locale, router]);

  const activeIndex = STEP_IDS.indexOf(activeStepId);

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-4">
      <AuditBackButton locale={locale} label={messages.shell.back} />
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
            {messages.analyzing.title}
          </h1>
          <p className="text-base text-muted-foreground">{messages.analyzing.description}</p>
        </div>

        <ol className="flex flex-col gap-4">
          {STEP_IDS.map((stepId, index) => {
            const done = activeIndex > index;
            const active = stepId === activeStepId;

            return (
              <li
                key={stepId}
                className={cn(
                  'flex items-center gap-4 text-sm',
                  active && 'font-medium text-foreground',
                  done && 'text-muted-foreground',
                  !active && !done && 'text-muted-foreground/70',
                )}
              >
                <AuditAnalyzingStepBadge
                  index={index}
                  active={active}
                  done={done}
                />
                <span>{messages.analyzing.steps[stepId]}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
