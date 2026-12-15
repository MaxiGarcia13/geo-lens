import type { ScoreBand } from '@geo-lens/shared';
import { scoreBandFromScore } from '@geo-lens/shared';
import { cn, ScoreBandBadge } from '@geo-lens/ui';
import { useTranslation } from 'react-i18next';

export interface HistoryListItem {
  id: string;
  brand: string;
  url: string;
  score: number;
  createdAtLabel: string;
}

export interface HistoryScreenProps {
  items?: HistoryListItem[];
  onSelect?: (id: string) => void;
  className?: string;
}

export function HistoryScreen({
  items = [],
  onSelect,
  className,
}: HistoryScreenProps) {
  const { t } = useTranslation();
  const bandLabels = t('history.bandLabels', { returnObjects: true }) as Record<ScoreBand, string>;

  return (
    <div className={cn('flex w-full max-w-3xl flex-col gap-8', className)}>
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
          {t('history.title')}
        </h1>
        <p className="text-base text-muted-foreground">{t('history.description')}</p>
      </div>

      {items.length === 0
        ? (
            <p className="text-sm text-muted-foreground">{t('history.empty')}</p>
          )
        : (
            <ul className="flex flex-col gap-2">
              {items.map((item) => {
                const band = scoreBandFromScore(item.score);

                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onSelect?.(item.id)}
                      className="flex w-full items-center justify-between gap-4 rounded-md border border-border bg-card px-4 py-4 text-left transition-colors duration-100 ease-out hover:bg-muted"
                    >
                      <div className="flex min-w-0 flex-col gap-2">
                        <span className="truncate font-medium text-foreground">{item.brand}</span>
                        <span className="truncate font-mono text-xs text-muted-foreground">
                          {item.url}
                        </span>
                        <span className="text-xs text-muted-foreground">{item.createdAtLabel}</span>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-2">
                        <span className="font-mono text-lg font-medium tabular-nums text-foreground">
                          {item.score}
                        </span>
                        <ScoreBandBadge band={band} label={bandLabels[band]} />
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
    </div>
  );
}
