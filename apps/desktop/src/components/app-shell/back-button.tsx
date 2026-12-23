import { BackButton as SharedBackButton } from '@geo-lens/auditor';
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
    <SharedBackButton
      className={className}
      label={t('shell.back')}
      variant="back"
      onClick={() => navigate(-1)}
    />
  );
}
