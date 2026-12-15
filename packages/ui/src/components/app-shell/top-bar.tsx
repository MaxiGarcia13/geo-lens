import type { AppLocale } from './types.js';
import { cn } from '#/utils/cn.js';
import { LocaleSwitcher } from './locale-switcher.js';
import { StatusChip } from './status-chip.js';

export interface TopBarProps {
  title: string;
  mcpStatusLabel: string;
  sqliteStatusLabel: string;
  mcpReady?: boolean;
  locale: AppLocale;
  onLocaleChange: (locale: AppLocale) => void;
  localeGroupLabel: string;
  className?: string;
}

export function TopBar({
  title,
  mcpStatusLabel,
  sqliteStatusLabel,
  mcpReady = true,
  locale,
  onLocaleChange,
  localeGroupLabel,
  className,
}: TopBarProps) {
  return (
    <header
      className={cn(
        'flex h-14 shrink-0 items-center justify-between border-b border-border bg-card px-8',
        className,
      )}
    >
      <div className="flex items-center gap-4">
        <span className="font-display text-base font-semibold text-foreground">{title}</span>
        <StatusChip label={mcpStatusLabel} ready={mcpReady} className="hidden sm:inline-flex" />
      </div>

      <div className="flex items-center gap-4">
        <span className="hidden font-mono text-xs text-muted-foreground md:inline">
          {sqliteStatusLabel}
        </span>
        <LocaleSwitcher
          locale={locale}
          onLocaleChange={onLocaleChange}
          groupLabel={localeGroupLabel}
        />
      </div>
    </header>
  );
}
