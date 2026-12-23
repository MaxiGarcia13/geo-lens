'use client';

import type { ScoreBand } from '@geo-lens/shared';
import type { AuditorMessages } from '#/copy/types.js';
import type { AuditLinkComponent } from '#/types/audit-link.js';
import type { HistoryItem } from '#/types/history-item.js';
import { scoreBandFromScore } from '@geo-lens/shared';
import { cn, ScoreBandBadge } from '@geo-lens/ui';
import { AuditAnchor } from '#/components/audit-anchor.js';

export interface HistoryViewProps {
  items: HistoryItem[] | null;
  locale: string;
  messages: AuditorMessages;
  description: string;
  resultHref: (id: string) => string;
  onOpen?: (id: string) => void;
  linkComponent?: AuditLinkComponent;
  className?: string;
}

export function HistoryView({
  items,
  locale,
  messages,
  description,
  resultHref,
  onOpen,
  linkComponent: LinkComponent = AuditAnchor,
  className,
}: HistoryViewProps) {
  return (
    <div className={cn('mx-auto flex w-full max-w-3xl flex-col gap-8', className)}>
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
          {messages.history.title}
        </h1>
        <p className="text-base text-muted-foreground">{description}</p>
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
                  const band: ScoreBand = scoreBandFromScore(item.score);
                  const createdAtLabel = new Intl.DateTimeFormat(locale, {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  }).format(new Date(item.createdAt));
                  const rowClassName
                    = 'flex w-full items-center justify-between gap-4 rounded-md border border-border bg-card px-4 py-4 text-left transition-colors duration-100 ease-out hover:bg-muted';
                  const rowBody = (
                    <>
                      <div className="flex min-w-0 flex-col gap-2">
                        <span className="truncate font-medium text-foreground">{item.brand}</span>
                        <span className="truncate font-mono text-xs text-muted-foreground">
                          {item.url}
                        </span>
                        <span className="text-xs text-muted-foreground">{createdAtLabel}</span>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-2">
                        <span className="font-mono text-lg font-medium text-foreground tabular-nums">
                          {item.score}
                        </span>
                        <ScoreBandBadge
                          band={band}
                          label={messages.history.bandLabels[band]}
                        />
                        <span className="sr-only">{messages.history.openLabel}</span>
                      </div>
                    </>
                  );

                  return (
                    <li key={item.id}>
                      {onOpen
                        ? (
                            <button
                              type="button"
                              onClick={() => onOpen(item.id)}
                              className={rowClassName}
                            >
                              {rowBody}
                            </button>
                          )
                        : (
                            <LinkComponent href={resultHref(item.id)} className={rowClassName}>
                              {rowBody}
                            </LinkComponent>
                          )}
                    </li>
                  );
                })}
              </ul>
            )}
    </div>
  );
}
