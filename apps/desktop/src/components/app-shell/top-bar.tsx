import { BrandLockup } from '@geo-lens/auditor';
import { cn, StatusChip } from '@geo-lens/ui';
import appIconUrl from '@geo-lens/ui/icons/app-icon.png';
import { useTranslation } from 'react-i18next';
import { DesktopAuditLink } from '#/components/desktop-audit-link.js';
import { auditHomePath } from '#/utils/audit-paths.js';
import { Breadcrumbs } from './breadcrumbs.js';

export interface TopBarProps {
  mcpReady?: boolean;
  className?: string;
}

export function TopBar({ mcpReady = true, className }: TopBarProps) {
  const { t } = useTranslation();

  return (
    <header
      className={cn(
        'flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border bg-card pr-6 pl-4 lg:pr-8',
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <BrandLockup
          brand={t('shell.brand')}
          logoSrc={appIconUrl}
          href={auditHomePath()}
          linkComponent={DesktopAuditLink}
        />
        <Breadcrumbs />
      </div>

      <StatusChip
        label={t('shell.mcpStatus')}
        ready={mcpReady}
        className="shrink-0"
      />
    </header>
  );
}
