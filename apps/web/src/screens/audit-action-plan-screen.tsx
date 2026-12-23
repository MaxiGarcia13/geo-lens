'use client';

import type { WebLocale } from '#/i18n/locales.js';
import type { AuditMessages } from '#/i18n/types.js';
import { isSiteGapFinding } from '@geo-lens/shared';
import { Button, GapCard } from '@geo-lens/ui';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { AuditBackButton } from '#/components/audit-back-button.js';
import { useStoredAudit } from '#/hooks/use-stored-audit.js';
import { auditHomePath, auditResultPath } from '#/utils/audit-paths.js';
import { localizeFinding } from '#/utils/localize-finding.js';
import { rankFindingsByImpact } from '#/utils/rank-findings-by-impact.js';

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

  const findings = rankFindingsByImpact(
    stored.result.findings.filter(isSiteGapFinding),
  );

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
      <AuditBackButton locale={locale} label={messages.shell.back} />
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
            {messages.actionPlan.title}
          </h1>
          <p className="text-base text-muted-foreground">{messages.actionPlan.description}</p>
        </div>

        {findings.length === 0
          ? (
              <p className="text-sm text-muted-foreground">{messages.actionPlan.empty}</p>
            )
          : (
              <ol className="flex flex-col gap-4">
                {findings.map((finding, index) => {
                  const copy = localizeFinding(finding, messages);
                  return (
                    <li key={finding.id} className="flex gap-4">
                      <span className="mt-4 font-mono text-sm tabular-nums text-muted-foreground">
                        {index + 1}
                      </span>
                      <GapCard
                        className="flex-1"
                        impact={finding.impact}
                        impactLabel={messages.actionPlan.impactLabels[finding.impact]}
                        problem={copy.problem}
                        whatToDo={copy.whatToDo}
                      />
                    </li>
                  );
                })}
              </ol>
            )}

        <Button asChild variant="outline" className="w-fit">
          <Link href={auditResultPath(locale, auditId)}>
            {messages.actionPlan.backToResult}
          </Link>
        </Button>
      </div>
    </div>
  );
}
