import type { AuditResult, DimensionId, Impact, ScoreBand } from '@geo-lens/shared';
import type { AiEvidenceCardLabels } from './ai-evidence-card.js';
import { scoreBandFromScore } from '@geo-lens/shared';
import {
  Button,
  cn,
  DimensionBar,
  GapCard,
  ScoreHero,
} from '@geo-lens/ui';
import { rankFindingsByImpact } from '#/utils/rank-findings-by-impact.js';
import { AiEvidenceCard } from './ai-evidence-card.js';

const TOP_GAP_COUNT = 3;

export interface ResultScreenLabels {
  bandLabels: Record<ScoreBand, string>;
  dimensionLabels: Record<DimensionId, string>;
  impactLabels: Record<Impact, string>;
  gapsTitle: string;
  evidenceTitle: string;
  actionPlanLabel: string;
  exportLabel: string;
  evidence: AiEvidenceCardLabels;
}

export interface ResultScreenProps {
  result: AuditResult;
  labels: ResultScreenLabels;
  onOpenActionPlan: () => void;
  onExport?: () => void;
  className?: string;
}

export function ResultScreen({
  result,
  labels,
  onOpenActionPlan,
  onExport,
  className,
}: ResultScreenProps) {
  const band = scoreBandFromScore(result.score);
  const topGaps = rankFindingsByImpact(result.findings).slice(0, TOP_GAP_COUNT);
  const evidence = result.aiEvidence ?? [];

  return (
    <div className={cn('flex w-full max-w-5xl flex-col gap-10', className)}>
      <ScoreHero
        score={result.score}
        verdict={result.verdict}
        bandLabel={labels.bandLabels[band]}
      />

      <section className="flex flex-col gap-4">
        {result.dimensions.map((dimension) => (
          <DimensionBar
            key={dimension.id}
            label={labels.dimensionLabels[dimension.id]}
            score={dimension.score}
          />
        ))}
      </section>

      {topGaps.length > 0
        ? (
            <section className="flex flex-col gap-4">
              <h2 className="font-display text-lg font-semibold text-foreground">
                {labels.gapsTitle}
              </h2>
              <div className="flex flex-col gap-4">
                {topGaps.map((finding) => (
                  <GapCard
                    key={finding.id}
                    impact={finding.impact}
                    impactLabel={labels.impactLabels[finding.impact]}
                    problem={finding.problem}
                    whatToDo={finding.whatToDo}
                  />
                ))}
              </div>
            </section>
          )
        : null}

      {evidence.length > 0
        ? (
            <section className="flex flex-col gap-4">
              <h2 className="font-display text-lg font-semibold text-foreground">
                {labels.evidenceTitle}
              </h2>
              <div className="flex flex-col gap-4">
                {evidence.map((item) => (
                  <AiEvidenceCard
                    key={`${item.providerLabel}-${item.prompt}`}
                    evidence={item}
                    labels={labels.evidence}
                  />
                ))}
              </div>
            </section>
          )
        : null}

      <div className="flex flex-wrap gap-4">
        <Button type="button" onClick={onOpenActionPlan}>
          {labels.actionPlanLabel}
        </Button>
        {onExport
          ? (
              <Button type="button" variant="outline" onClick={onExport}>
                {labels.exportLabel}
              </Button>
            )
          : null}
      </div>
    </div>
  );
}
