import type { AppNavId } from './types.js';
import { Button, cn } from '@geo-lens/ui';
import appIconUrl from '@geo-lens/ui/icons/app-icon.png';
import { BookOpen, Database, History, Radar, Settings } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router';
import { auditHomePath } from '#/utils/audit-paths.js';
import { NavItem } from './nav-item.js';

function navIdFromPath(pathname: string): AppNavId {
  if (pathname.startsWith('/history')) {
    return 'history';
  }
  if (pathname.startsWith('/guide')) {
    return 'guide';
  }
  if (pathname.startsWith('/settings')) {
    return 'settings';
  }
  return 'home';
}

function pathForNav(id: AppNavId): string {
  if (id === 'history') {
    return '/history';
  }
  if (id === 'guide') {
    return '/guide/scores';
  }
  if (id === 'settings') {
    return '/settings/general';
  }
  return auditHomePath();
}

export interface NavRailProps {
  className?: string;
}

export function NavRail({ className }: NavRailProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const activeNav = navIdFromPath(location.pathname);

  return (
    <aside
      aria-label="Primary navigation"
      className={cn(
        'flex w-16 shrink-0 flex-col items-center justify-between border-r border-border bg-card py-4',
        className,
      )}
    >
      <div className="flex flex-col items-center gap-6">
        <img
          src={appIconUrl}
          alt={t('shell.brand')}
          title={t('shell.brand')}
          className="size-10 rounded-md"
        />

        <nav className="flex flex-col items-center gap-2">
          <NavItem
            label={t('shell.home')}
            active={activeNav === 'home'}
            onClick={() => navigate(pathForNav('home'))}
            icon={<Radar className="size-5" aria-hidden="true" />}
          />
          <NavItem
            label={t('shell.history')}
            active={activeNav === 'history'}
            onClick={() => navigate(pathForNav('history'))}
            icon={<History className="size-5" aria-hidden="true" />}
          />
          <NavItem
            label={t('shell.guide')}
            active={activeNav === 'guide'}
            onClick={() => navigate(pathForNav('guide'))}
            icon={<BookOpen className="size-5" aria-hidden="true" />}
          />
          <NavItem
            label={t('shell.settings')}
            active={activeNav === 'settings'}
            onClick={() => navigate(pathForNav('settings'))}
            icon={<Settings className="size-5" aria-hidden="true" />}
          />
        </nav>
      </div>

      <Button
        type="button"
        variant="ghost"
        size="icon"
        title={t('shell.sqliteStatus')}
        aria-label={t('shell.sqliteStatus')}
        className="text-primary hover:bg-muted"
      >
        <Database className="size-5" aria-hidden="true" />
      </Button>
    </aside>
  );
}
