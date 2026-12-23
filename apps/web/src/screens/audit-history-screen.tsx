'use client';

import type { ScoreBand } from '@geo-lens/shared';
import type { WebLocale } from '#/i18n/locales.js';
import type { AuditMessages } from '#/i18n/types.js';
import type { StoredAudit } from '#/utils/audit-history.js';
import { scoreBandFromScore } from '@geo-lens/shared';
import { ScoreBandBadge } from '@geo-lens/ui';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { listStoredAudits } from '#/utils/audit-history.js';
import { auditResultPath } from '#/utils/audit-paths.js';

export interface AuditHistoryScreenProps {
  locale: WebLocale;
  messages: AuditMessages;
}

export function AuditHistoryScreen({
  locale,
  messages,
}: AuditHistoryScreenProps) {
  const [items, setItems] = useState<StoredAudit[] | null>(null);

  useEffect(() => {
    setItems(listStoredAudits());
  }, []);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
          {messages.history.title}
        </h1>
        <p className="text-base text-muted-foreground">{messages.history.description}</p>
      </div>

      {items == null
        ? null
        : items.length === 0
          ? (
              <p className="text-sm text-muted-foreground">{messages.history.empty}</p>
            )
          : (
              <ul className="flex flex-col gap-2">
                {items.map((item) => {
                  const band: ScoreBand = scoreBandFromScore(item.result.score);
                  const createdAtLabel = new Intl.DateTimeFormat(locale, {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  }).format(new Date(item.result.createdAt));

                  return (
                    <li key={item.id}>
                      <Link
                        href={auditResultPath(locale, item.id)}
                        className="flex w-full items-center justify-between gap-4 rounded-md border border-border bg-card px-4 py-4 text-left transition-colors duration-100 ease-out hover:bg-muted"
                      >
                        <div className="flex min-w-0 flex-col gap-2">
                          <span className="truncate font-medium text-foreground">
                            {item.result.input.brand}
                          </span>
                          <span className="truncate font-mono text-xs text-muted-foreground">
                            {item.result.input.url}
                          </span>
                          <span className="text-xs text-muted-foreground">{createdAtLabel}</span>
                        </div>
                        <div className="flex shrink-0 flex-col items-end gap-2">
                          <span className="font-mono text-lg font-medium tabular-nums text-foreground">
                            {item.result.score}
                          </span>
                          <ScoreBandBadge
                            band={band}
                            label={messages.history.bandLabels[band]}
                          />
                          <span className="sr-only">{messages.history.openLabel}</span>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
    </div>
  );
}
