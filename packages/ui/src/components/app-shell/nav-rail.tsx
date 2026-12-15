import type { AppNavId } from './types.js';
import { Database, Globe, History, KeyRound, Radar } from 'lucide-react';
import { cn } from '#/utils/cn.js';
import { Button } from '../button/index.js';
import { NavItem } from './nav-item.js';

export interface NavRailProps {
  activeNav: AppNavId;
  onNavigate: (id: AppNavId) => void;
  brandLabel: string;
  homeLabel: string;
  historyLabel: string;
  settingsLabel: string;
  statusLabel: string;
  className?: string;
}

export function NavRail({
  activeNav,
  onNavigate,
  brandLabel,
  homeLabel,
  historyLabel,
  settingsLabel,
  statusLabel,
  className,
}: NavRailProps) {
  return (
    <aside
      aria-label="Primary navigation"
      className={cn(
        'flex w-16 shrink-0 flex-col items-center justify-between border-r border-border bg-card py-4',
        className,
      )}
    >
      <div className="flex flex-col items-center gap-6">
        <div
          title={brandLabel}
          aria-label={brandLabel}
          className="flex size-10 items-center justify-center rounded-md border border-border bg-muted text-primary"
        >
          <Globe className="size-5" aria-hidden="true" />
        </div>

        <nav className="flex flex-col items-center gap-2">
          <NavItem
            label={homeLabel}
            active={activeNav === 'home'}
            onClick={() => onNavigate('home')}
            icon={<Radar className="size-5" aria-hidden="true" />}
          />
          <NavItem
            label={historyLabel}
            active={activeNav === 'history'}
            onClick={() => onNavigate('history')}
            icon={<History className="size-5" aria-hidden="true" />}
          />
          <NavItem
            label={settingsLabel}
            active={activeNav === 'settings'}
            onClick={() => onNavigate('settings')}
            icon={<KeyRound className="size-5" aria-hidden="true" />}
          />
        </nav>
      </div>

      <Button
        type="button"
        variant="ghost"
        size="icon"
        title={statusLabel}
        aria-label={statusLabel}
        className="text-primary hover:bg-muted"
      >
        <Database className="size-5" aria-hidden="true" />
      </Button>
    </aside>
  );
}
