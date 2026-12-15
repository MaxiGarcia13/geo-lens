import { cn } from '@geo-lens/ui';
import { Outlet } from 'react-router';
import { GuideNav } from './guide-nav.js';

export interface GuideScreenProps {
  className?: string;
}

export function GuideScreen({ className }: GuideScreenProps) {
  return (
    <div className={cn('flex w-full max-w-5xl gap-8', className)}>
      <GuideNav />
      <div className="min-w-0 flex-1">
        <Outlet />
      </div>
    </div>
  );
}
