import type { Impact } from '@geo-lens/shared';
import { isSiteGapFinding } from '@geo-lens/shared';
import { cn, GapCard } from '@geo-lens/ui';
import { useTranslation } from 'react-i18next';
import { Navigate } from 'react-router';
import { ScreenShell } from '#/components/app-shell/screen-shell.js';
import { useRoutedAudit } from '#/hooks/use-routed-audit.js';
import { auditHomePath } from '#/utils/audit-paths.js';
import { localizeFinding } from '#/utils/localize-finding.js';
import { rankFindingsByImpact } from '#/utils/rank-findings-by-impact.js';

export interface ActionPlanScreenProps {
  className?: string;
}

export function ActionPlanScreen({ className }: ActionPlanScreenProps) {
  const { t } = useTranslation();
  const { result, status } = useRoutedAudit();

  if (status === 'missing') {
    return <Navigate to={auditHomePath()} replace />;
  }

  if (status === 'loading' || !result) {
    return null;
  }

  const impactLabels = t('actionPlan.impactLabels', { returnObjects: true }) as Record<Impact, string>;
  const findings = rankFindingsByImpact(result.findings.filter(isSiteGapFinding));

  return (
    <ScreenShell className={cn('max-w-3xl', className)}>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
            {t('actionPlan.title')}
          </h1>
          <p className="text-base text-muted-foreground">{t('actionPlan.description')}</p>
        </div>

        {findings.length === 0
          ? (
              <p className="text-sm text-muted-foreground">{t('actionPlan.empty')}</p>
            )
          : (
              <ol className="flex flex-col gap-4">
                {findings.map((finding, index) => {
                  const copy = localizeFinding(finding, t);
                  return (
                    <li key={finding.id} className="flex gap-4">
                      <span className="mt-4 font-mono text-sm tabular-nums text-muted-foreground">
                        {index + 1}
                      </span>
                      <GapCard
                        className="flex-1"
                        impact={finding.impact}
                        impactLabel={impactLabels[finding.impact]}
                        problem={copy.problem}
                        whatToDo={copy.whatToDo}
                      />
                    </li>
                  );
                })}
              </ol>
            )}
      </div>
    </ScreenShell>
  );
}
