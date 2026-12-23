import { ActionPlanView } from '@geo-lens/auditor';
import { cn } from '@geo-lens/ui';
import { Navigate } from 'react-router';
import { ScreenShell } from '#/components/app-shell/screen-shell.js';
import { useAuditorMessages } from '#/hooks/use-auditor-messages.js';
import { useRoutedAudit } from '#/hooks/use-routed-audit.js';
import { auditHomePath } from '#/utils/audit-paths.js';

export interface ActionPlanScreenProps {
  className?: string;
}

export function ActionPlanScreen({ className }: ActionPlanScreenProps) {
  const messages = useAuditorMessages();
  const { result, status } = useRoutedAudit();

  if (status === 'missing') {
    return <Navigate to={auditHomePath()} replace />;
  }

  if (status === 'loading' || !result) {
    return null;
  }

  return (
    <ScreenShell className={cn('max-w-3xl', className)}>
      <ActionPlanView
        className="mx-0 max-w-none"
        findings={result.findings}
        messages={messages}
      />
    </ScreenShell>
  );
}
