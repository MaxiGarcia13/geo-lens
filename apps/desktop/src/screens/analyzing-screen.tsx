import type { AuditProgressStep } from '@geo-lens/analysis';
import { cn } from '@geo-lens/ui';
import { useTranslation } from 'react-i18next';
import { Navigate } from 'react-router';
import { ScreenShell } from '#/components/app-shell/screen-shell.js';
import { useAuditStore } from '#/stores/audit-store.js';
import { auditHomePath, auditResultPath } from '#/utils/audit-paths.js';

export interface AnalyzingScreenProps {
  className?: string;
}

export function AnalyzingScreen({ className }: AnalyzingScreenProps) {
  const { t } = useTranslation();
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
  const activeIndex = stepIds.indexOf(activeStepId);

  return (
    <ScreenShell className={cn('max-w-xl', className)}>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
            {t('analyzing.title')}
          </h1>
          <p className="text-base text-muted-foreground">{t('analyzing.description')}</p>
        </div>

        <ol className="flex flex-col gap-4">
          {stepIds.map((stepId, index) => {
            const done = activeIndex > index;
            const active = stepId === activeStepId;

            return (
              <li
                key={stepId}
                className={cn(
                  'flex items-center gap-4 text-sm',
                  active && 'font-medium text-foreground',
                  done && 'text-muted-foreground',
                  !active && !done && 'text-muted-foreground/70',
                )}
              >
                <span
                  className={cn(
                    'flex size-8 shrink-0 items-center justify-center rounded-full border font-mono text-xs tabular-nums',
                    active && 'border-primary bg-primary text-primary-foreground',
                    done && 'border-success bg-success-container text-success-container-foreground',
                    !active && !done && 'border-border bg-muted',
                  )}
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <span>{t(`analyzing.steps.${stepId}`)}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </ScreenShell>
  );
}
