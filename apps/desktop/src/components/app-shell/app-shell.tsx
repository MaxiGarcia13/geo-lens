import type { ReactNode } from 'react';
import { cn } from '@geo-lens/ui';
import { NavRail } from './nav-rail.js';
import { TopBar } from './top-bar.js';

export interface AppShellProps {
  mcpReady?: boolean;
  children: ReactNode;
  className?: string;
}

export function AppShell({
  mcpReady = true,
  children,
  className,
}: AppShellProps) {
  return (
    <div className={cn('flex h-dvh flex-col overflow-hidden bg-background', className)}>
      <TopBar mcpReady={mcpReady} />

      <div className="flex min-h-0 min-w-0 flex-1">
        <NavRail />
        <main className="flex min-h-0 flex-1 flex-col items-center overflow-y-auto px-8 py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
