import type { AuditListItem } from '@geo-lens/db';
import { cn } from '@geo-lens/ui';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { formatRelativeTime } from '#/utils/format-relative-time.js';

const RECENT_AUDIT_LIMIT = 5;

export interface HomeRecentAuditsProps {
  items: AuditListItem[];
  loaded: boolean;
  onOpen: (id: string) => void;
  className?: string;
}

export function HomeRecentAudits({
  items,
  loaded,
  onOpen,
  className,
}: HomeRecentAuditsProps) {
  const { t, i18n } = useTranslation();
  const recentItems = items.slice(0, RECENT_AUDIT_LIMIT);

  if (!loaded) {
    return null;
  }

  return (
    <section className={cn('flex w-full flex-col gap-4', className)}>
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-lg font-semibold tracking-tight text-foreground">
          {t('home.recentTitle')}
        </h2>
        <Link
          to="/history"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-2 transition-colors duration-100 ease-out hover:text-primary/80 hover:underline"
        >
          {t('home.viewHistory')}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>

      {recentItems.length === 0
        ? (
            <p className="text-sm text-muted-foreground">{t('home.recentEmpty')}</p>
          )
        : (
            <div className="w-full overflow-hidden rounded-md border border-border bg-card">
              <table className="w-full border-collapse text-left">
                <thead className="border-b border-border bg-muted/60">
                  <tr>
                    <th scope="col" className="px-4 py-2 text-xs font-medium text-muted-foreground">
                      {t('home.colBrand')}
                    </th>
                    <th scope="col" className="px-4 py-2 text-xs font-medium text-muted-foreground">
                      {t('home.colScore')}
                    </th>
                    <th scope="col" className="px-4 py-2 text-xs font-medium text-muted-foreground">
                      {t('home.colChecked')}
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-2 text-right text-xs font-medium text-muted-foreground"
                    >
                      {t('home.colAction')}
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
                            {item.brand}
                          </span>
                          <span className="truncate font-mono text-xs text-muted-foreground">
                            {item.url}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className="font-mono text-sm tabular-nums text-primary">
                          {t('home.scoreValue', { score: item.score })}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-sm text-muted-foreground">
                        {formatRelativeTime(item.createdAt, i18n.language)}
                      </td>
                      <td className="px-4 py-4 text-right">
                        <button
                          type="button"
                          className="text-sm font-medium text-primary underline-offset-2 transition-colors duration-100 ease-out hover:text-primary/80 hover:underline"
                          onClick={() => onOpen(item.id)}
                        >
                          {t('home.openLabel')}
                        </button>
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
