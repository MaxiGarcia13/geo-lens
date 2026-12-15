import { Button, cn } from '@geo-lens/ui';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router';
import { parseAuditIdFromPath } from '#/utils/audit-paths.js';

export interface BackButtonProps {
  className?: string;
}

interface LocationState {
  fromResult?: boolean;
}

export function shouldShowBackButton(
  pathname: string,
  state: LocationState | null,
): boolean {
  if (pathname.startsWith('/audit/analyzing')) {
    return true;
  }

  if (parseAuditIdFromPath(pathname)) {
    return true;
  }

  if (pathname.startsWith('/guide') && state?.fromResult === true) {
    return true;
  }

  return false;
}

export function BackButton({ className }: BackButtonProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState | null;

  if (!shouldShowBackButton(location.pathname, state)) {
    return null;
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className={cn(
        'h-auto gap-2 self-start px-0 py-0 text-primary hover:bg-transparent hover:text-primary/80',
        className,
      )}
      onClick={() => navigate(-1)}
    >
      <ArrowLeft className="size-4" aria-hidden />
      {t('shell.back')}
    </Button>
  );
}
