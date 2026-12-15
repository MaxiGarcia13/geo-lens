import { cn } from '@geo-lens/ui';
import { Outlet } from 'react-router';
import { SettingsNav } from './settings-nav.js';

export interface SettingsScreenProps {
  className?: string;
}

export function SettingsScreen({ className }: SettingsScreenProps) {
  return (
    <div className={cn('flex w-full max-w-5xl gap-8', className)}>
      <SettingsNav />
      <div className="min-w-0 flex-1">
        <Outlet />
      </div>
    </div>
  );
}
