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
    <div className={cn('flex min-h-screen bg-background', className)}>
      <NavRail />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <TopBar mcpReady={mcpReady} />
        <main className="flex flex-1 flex-col items-center px-8 py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
