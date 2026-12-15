import { cn } from '@geo-lens/ui';
import { Outlet, useLocation } from 'react-router';
import { BackButton } from '#/components/app-shell/back-button.js';
import { GuideNav } from './guide-nav.js';

export interface GuideScreenProps {
  className?: string;
}

interface LocationState {
  fromResult?: boolean;
}

export function GuideScreen({ className }: GuideScreenProps) {
  const location = useLocation();
  const fromResult = (location.state as LocationState | null)?.fromResult === true;

  return (
    <div className={cn('flex w-full max-w-5xl flex-col gap-4', className)}>
      {fromResult
        ? <BackButton />
        : null}
      <div className="flex w-full gap-8">
        <GuideNav />
        <div className="min-w-0 flex-1">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
