import type { ReactNode } from 'react';
import { cn } from '@geo-lens/ui';
import { BackButton } from './back-button.js';

export interface ScreenShellProps {
  children: ReactNode;
  className?: string;
}

export function ScreenShell({ children, className }: ScreenShellProps) {
  return (
    <div className={cn('flex w-full flex-col gap-4', className)}>
      <BackButton className="self-start" />
      {children}
    </div>
  );
}
