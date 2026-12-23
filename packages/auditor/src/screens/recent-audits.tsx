'use client';

import type { AuditorMessages } from '#/copy/types.js';
import type { AuditLinkComponent } from '#/types/audit-link.js';
import type { HistoryItem } from '#/types/history-item.js';
import { cn } from '@geo-lens/ui';
import { ArrowRight } from 'lucide-react';
import { AuditAnchor } from '#/components/audit-anchor.js';
import { formatMessage } from '#/utils/format-message.js';
import { formatRelativeTime } from '#/utils/format-relative-time.js';

const RECENT_AUDIT_LIMIT = 5;

export interface RecentAuditsProps {
  items: HistoryItem[] | null;
  locale: string;
  messages: AuditorMessages;
  recentTitle: string;
  historyHref: string;
  resultHref: (id: string) => string;
  onOpen?: (id: string) => void;
  linkComponent?: AuditLinkComponent;
  className?: string;
}

export function RecentAudits({
  items,
  locale,
  messages,
  recentTitle,
  historyHref,
  resultHref,
  onOpen,
  linkComponent: LinkComponent = AuditAnchor,
  className,
}: RecentAuditsProps) {
  if (items == null) {
    return null;
  }

  const recentItems = items.slice(0, RECENT_AUDIT_LIMIT);

  return (
    <section className={cn('flex w-full flex-col gap-4', className)}>
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-lg font-semibold tracking-tight text-foreground">
          {recentTitle}
        </h2>
        <LinkComponent
          href={historyHref}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-2 transition-colors duration-100 ease-out hover:text-primary/80 hover:underline"
        >
          {messages.home.viewHistory}
          <ArrowRight className="size-4" aria-hidden="true" />
        </LinkComponent>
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
                      className="border-b border-border transition-colors duration-100 ease-out last:border-b-0 hover:bg-muted/60"
                    >
                      <td className="p-4">
                        <div className="flex min-w-0 flex-col gap-2">
                          <span className="truncate text-sm font-medium text-foreground">
                            {item.brand}
                          </span>
                          <span className="truncate font-mono text-xs text-muted-foreground">
                            {item.url}
                          </span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="font-mono text-sm text-primary tabular-nums">
                          {formatMessage(messages.home.scoreValue, { score: item.score })}
                        </span>
                      </td>
                      <td className="p-4 text-sm text-muted-foreground">
                        {formatRelativeTime(item.createdAt, locale)}
                      </td>
                      <td className="p-4 text-right">
                        {onOpen
                          ? (
                              <button
                                type="button"
                                className="text-sm font-medium text-primary underline-offset-2 transition-colors duration-100 ease-out hover:text-primary/80 hover:underline"
                                onClick={() => onOpen(item.id)}
                              >
                                {messages.home.openLabel}
                              </button>
                            )
                          : (
                              <LinkComponent
                                href={resultHref(item.id)}
                                className="text-sm font-medium text-primary underline-offset-2 transition-colors duration-100 ease-out hover:text-primary/80 hover:underline"
                              >
                                {messages.home.openLabel}
                              </LinkComponent>
                            )}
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
