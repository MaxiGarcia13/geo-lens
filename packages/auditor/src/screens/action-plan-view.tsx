import type { Finding } from '@geo-lens/shared';
import type { ReactNode } from 'react';
import type { AuditorMessages } from '#/copy/types.js';
import { isSiteGapFinding } from '@geo-lens/shared';
import { cn, GapCard } from '@geo-lens/ui';
import { localizeFinding } from '#/utils/localize-finding.js';
import { rankFindingsByImpact } from '#/utils/rank-findings-by-impact.js';

export interface ActionPlanViewProps {
  findings: Finding[];
  messages: AuditorMessages;
  backButton?: ReactNode;
  footer?: ReactNode;
  className?: string;
}

export function ActionPlanView({
  findings,
  messages,
  backButton,
  footer,
  className,
}: ActionPlanViewProps) {
  const rankedFindings = rankFindingsByImpact(findings.filter(isSiteGapFinding));

  return (
    <div className={cn('mx-auto flex w-full max-w-3xl flex-col gap-4', className)}>
      {backButton}
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
            {messages.actionPlan.title}
          </h1>
          <p className="text-base text-muted-foreground">{messages.actionPlan.description}</p>
        </div>

        {rankedFindings.length === 0
          ? (
              <p className="text-sm text-muted-foreground">{messages.actionPlan.empty}</p>
            )
          : (
              <ol className="flex flex-col gap-4">
                {rankedFindings.map((finding, index) => {
                  const copy = localizeFinding(finding, messages);
                  return (
                    <li key={finding.id} className="flex gap-4">
                      <span className="mt-4 font-mono text-sm text-muted-foreground tabular-nums">
                        {index + 1}
                      </span>
                      <GapCard
                        className="flex-1"
                        impact={finding.impact}
                        impactLabel={messages.actionPlan.impactLabels[finding.impact]}
                        problem={copy.problem}
                        whatToDo={copy.whatToDo}
                      />
                    </li>
                  );
                })}
              </ol>
            )}

        {footer}
      </div>
    </div>
  );
}
