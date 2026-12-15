import type { AuditResult, Impact } from '@geo-lens/shared';
import { cn, GapCard } from '@geo-lens/ui';
import { rankFindingsByImpact } from '#/utils/rank-findings-by-impact.js';

export interface ActionPlanScreenLabels {
  title: string;
  description: string;
  empty: string;
  impactLabels: Record<Impact, string>;
}

export interface ActionPlanScreenProps {
  result: AuditResult;
  labels: ActionPlanScreenLabels;
  className?: string;
}

export function ActionPlanScreen({
  result,
  labels,
  className,
}: ActionPlanScreenProps) {
  const findings = rankFindingsByImpact(result.findings);

  return (
    <div className={cn('flex w-full max-w-3xl flex-col gap-8', className)}>
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
          {labels.title}
        </h1>
        <p className="text-base text-muted-foreground">{labels.description}</p>
      </div>

      {findings.length === 0
        ? (
            <p className="text-sm text-muted-foreground">{labels.empty}</p>
          )
        : (
            <ol className="flex flex-col gap-4">
              {findings.map((finding, index) => (
                <li key={finding.id} className="flex gap-4">
                  <span className="mt-4 font-mono text-sm tabular-nums text-muted-foreground">
                    {index + 1}
                  </span>
                  <GapCard
                    className="flex-1"
                    impact={finding.impact}
                    impactLabel={labels.impactLabels[finding.impact]}
                    problem={finding.problem}
                    whatToDo={finding.whatToDo}
                  />
                </li>
              ))}
            </ol>
          )}
    </div>
  );
}
