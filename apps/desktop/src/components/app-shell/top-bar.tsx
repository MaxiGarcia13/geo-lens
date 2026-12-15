import { cn, StatusChip } from '@geo-lens/ui';
import { useTranslation } from 'react-i18next';
import { Breadcrumbs } from './breadcrumbs.js';

export interface TopBarProps {
  mcpReady?: boolean;
  className?: string;
}

export function TopBar({ mcpReady = true, className }: TopBarProps) {
  const { t } = useTranslation();

  return (
    <header
      className={cn(
        'flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border bg-card px-8',
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-4">
        <span className="shrink-0 font-display text-base font-semibold text-foreground">
          {t('shell.brand')}
        </span>
        <Breadcrumbs />
      </div>

      <StatusChip
        label={t('shell.mcpStatus')}
        ready={mcpReady}
        className="shrink-0"
      />
    </header>
  );
}
