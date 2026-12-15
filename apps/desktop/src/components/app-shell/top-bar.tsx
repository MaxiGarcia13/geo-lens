import { cn, StatusChip } from '@geo-lens/ui';
import { useTranslation } from 'react-i18next';
import { LocaleSwitcher } from './locale-switcher.js';

export interface TopBarProps {
  mcpReady?: boolean;
  className?: string;
}

export function TopBar({ mcpReady = true, className }: TopBarProps) {
  const { t } = useTranslation();

  return (
    <header
      className={cn(
        'flex h-14 shrink-0 items-center justify-between border-b border-border bg-card px-8',
        className,
      )}
    >
      <div className="flex items-center gap-4">
        <span className="font-display text-base font-semibold text-foreground">
          {t('shell.brand')}
        </span>
        <StatusChip
          label={t('shell.mcpStatus')}
          ready={mcpReady}
          className="hidden sm:inline-flex"
        />
      </div>

      <div className="flex items-center gap-4">
        <span className="hidden font-mono text-xs text-muted-foreground md:inline">
          {t('shell.sqliteStatus')}
        </span>
        <LocaleSwitcher />
      </div>
    </header>
  );
}
