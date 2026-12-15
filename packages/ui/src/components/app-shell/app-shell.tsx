import type { ReactNode } from 'react';
import type { AppLocale, AppNavId, AppShellLabels } from './types.js';
import { cn } from '#/utils/cn.js';
import { NavRail } from './nav-rail.js';
import { TopBar } from './top-bar.js';

export interface AppShellProps {
  activeNav: AppNavId;
  onNavigate: (id: AppNavId) => void;
  locale: AppLocale;
  onLocaleChange: (locale: AppLocale) => void;
  labels: AppShellLabels;
  mcpReady?: boolean;
  children: ReactNode;
  className?: string;
}

export function AppShell({
  activeNav,
  onNavigate,
  locale,
  onLocaleChange,
  labels,
  mcpReady = true,
  children,
  className,
}: AppShellProps) {
  return (
    <div className={cn('flex min-h-screen bg-background', className)}>
      <NavRail
        activeNav={activeNav}
        onNavigate={onNavigate}
        brandLabel={labels.brand}
        homeLabel={labels.home}
        historyLabel={labels.history}
        settingsLabel={labels.settings}
        statusLabel={labels.sqliteStatus}
      />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <TopBar
          title={labels.brand}
          mcpStatusLabel={labels.mcpStatus}
          sqliteStatusLabel={labels.sqliteStatus}
          mcpReady={mcpReady}
          locale={locale}
          onLocaleChange={onLocaleChange}
          localeGroupLabel={labels.localeGroup}
        />
        <main className="flex flex-1 flex-col items-center px-8 py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
