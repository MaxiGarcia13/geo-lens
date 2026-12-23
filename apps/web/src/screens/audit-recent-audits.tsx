'use client';

import type { WebLocale } from '#/i18n/locales.js';
import type { AuditMessages } from '#/i18n/types.js';
import type { StoredAudit } from '#/utils/audit-history.js';
import { cn } from '@geo-lens/ui';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { auditHistoryPath, auditResultPath } from '#/utils/audit-paths.js';
import { formatMessage } from '#/utils/format-message.js';
import { formatRelativeTime } from '#/utils/format-relative-time.js';

const RECENT_AUDIT_LIMIT = 5;

export interface AuditRecentAuditsProps {
  locale: WebLocale;
  messages: AuditMessages;
  items: StoredAudit[] | null;
  className?: string;
}

export function AuditRecentAudits({
  locale,
  messages,
  items,
  className,
}: AuditRecentAuditsProps) {
  if (items == null) {
    return null;
  }

  const recentItems = items.slice(0, RECENT_AUDIT_LIMIT);

  return (
    <section className={cn('flex w-full flex-col gap-4', className)}>
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-lg font-semibold tracking-tight text-foreground">
          {messages.home.recentTitle}
        </h2>
        <Link
          href={auditHistoryPath(locale)}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-2 transition-colors duration-100 ease-out hover:text-primary/80 hover:underline"
        >
          {messages.home.viewHistory}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      {recentItems.length === 0
        ? (
            <p className="text-sm text-muted-foreground">{messages.home.recentEmpty}</p>
          )
        : (
            <div className="w-full overflow-x-auto rounded-md border border-border bg-card">
              <table className="w-full min-w-160 border-collapse text-left">
                <thead className="border-b border-border bg-muted/60">
                  <tr>
                    <th scope="col" className="px-4 py-2 text-xs font-medium text-muted-foreground">
                      {messages.home.colBrand}
                    </th>
                    <th scope="col" className="px-4 py-2 text-xs font-medium text-muted-foreground">
                      {messages.home.colScore}
                    </th>
                    <th scope="col" className="px-4 py-2 text-xs font-medium text-muted-foreground">
                      {messages.home.colChecked}
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-2 text-right text-xs font-medium text-muted-foreground"
                    >
                      {messages.home.colAction}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {recentItems.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-border last:border-b-0 transition-colors duration-100 ease-out hover:bg-muted/60"
                    >
                      <td className="px-4 py-4">
                        <div className="flex min-w-0 flex-col gap-2">
                          <span className="truncate text-sm font-medium text-foreground">
                            {item.result.input.brand}
                          </span>
                          <span className="truncate font-mono text-xs text-muted-foreground">
                            {item.result.input.url}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className="font-mono text-sm tabular-nums text-primary">
                          {formatMessage(messages.home.scoreValue, {
                            score: item.result.score,
                          })}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-sm text-muted-foreground">
                        {formatRelativeTime(item.result.createdAt, locale)}
                      </td>
                      <td className="px-4 py-4 text-right">
                        <Link
                          href={auditResultPath(locale, item.id)}
                          className="text-sm font-medium text-primary underline-offset-2 transition-colors duration-100 ease-out hover:text-primary/80 hover:underline"
                        >
                          {messages.home.openLabel}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
    </section>
  );
}
