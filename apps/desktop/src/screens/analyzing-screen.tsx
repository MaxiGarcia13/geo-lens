import type { AuditProgressStep } from '@geo-lens/analysis';
import { AnalyzingView } from '@geo-lens/auditor';
import { cn } from '@geo-lens/ui';
import { Navigate } from 'react-router';
import { ScreenShell } from '#/components/app-shell/screen-shell.js';
import { useAuditorMessages } from '#/hooks/use-auditor-messages.js';
import { useAuditStore } from '#/stores/audit-store.js';
import { auditHomePath, auditResultPath } from '#/utils/audit-paths.js';

export interface AnalyzingScreenProps {
  className?: string;
}

export function AnalyzingScreen({ className }: AnalyzingScreenProps) {
  const messages = useAuditorMessages();
  const isRunning = useAuditStore((state) => state.isRunning);
  const activeStepId = useAuditStore((state) => state.activeStepId);
  const result = useAuditStore((state) => state.result);
  const includeAiVisibility = useAuditStore((state) => state.includeAiVisibility);

  if (!isRunning && result?.id) {
    return <Navigate to={auditResultPath(result.id)} replace />;
  }

  if (!isRunning && !result) {
    return <Navigate to={auditHomePath()} replace />;
  }

  const stepIds: AuditProgressStep[] = includeAiVisibility
    ? ['crawl', 'score', 'brief']
    : ['crawl', 'score'];

  return (
    <ScreenShell className={cn('max-w-xl', className)}>
      <AnalyzingView
        className="mx-0 max-w-none"
        messages={messages}
        stepIds={stepIds}
        activeStepId={activeStepId}
      />
    </ScreenShell>
  );
}
