import type { DimensionId, Impact, ScoreBand } from '@geo-lens/shared';
import { scoreBandFromScore } from '@geo-lens/shared';
import {
  Button,
  cn,
  DimensionBar,
  GapCard,
  ScoreHero,
} from '@geo-lens/ui';
import { useTranslation } from 'react-i18next';
import { Navigate, useNavigate } from 'react-router';
import { useAuditStore } from '#/stores/audit-store.js';
import { exportAuditReport } from '#/utils/export-audit-report.js';
import { rankFindingsByImpact } from '#/utils/rank-findings-by-impact.js';
import { AiEvidenceCard } from './ai-evidence-card.js';

const TOP_GAP_COUNT = 3;

export interface ResultScreenProps {
  className?: string;
}

export function ResultScreen({ className }: ResultScreenProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const result = useAuditStore((state) => state.result);

  if (!result) {
    return <Navigate to="/" replace />;
  }

  const band = scoreBandFromScore(result.score);
  const bandLabels = t('result.bandLabels', { returnObjects: true }) as Record<ScoreBand, string>;
  const dimensionLabels = t('dimensionLabels', { returnObjects: true }) as Record<DimensionId, string>;
  const impactLabels = t('result.impactLabels', { returnObjects: true }) as Record<Impact, string>;
  const topGaps = rankFindingsByImpact(result.findings).slice(0, TOP_GAP_COUNT);
  const evidence = result.aiEvidence ?? [];

  async function handleExport(format: 'html' | 'pdf') {
    await exportAuditReport(result!, format, {
      title: t('result.reportTitle'),
      scoreLabel: t('result.reportScoreLabel'),
      dimensionsTitle: t('result.reportDimensionsTitle'),
      gapsTitle: t('result.gapsTitle'),
      evidenceTitle: t('result.evidenceTitle'),
      brandMentioned: t('result.evidence.brandMentioned'),
      brandNotMentioned: t('result.evidence.brandNotMentioned'),
      domainCited: t('result.evidence.domainCited'),
      domainNotCited: t('result.evidence.domainNotCited'),
      dimensionLabels,
      impactLabels,
    });
  }

  return (
    <div className={cn('flex w-full max-w-5xl flex-col gap-10', className)}>
      <ScoreHero
        score={result.score}
        verdict={result.verdict}
        bandLabel={bandLabels[band]}
      />

      <section className="flex flex-col gap-4">
        {result.dimensions.map((dimension) => (
          <DimensionBar
            key={dimension.id}
            label={dimensionLabels[dimension.id]}
            score={dimension.score}
          />
        ))}
      </section>

      {topGaps.length > 0
        ? (
            <section className="flex flex-col gap-4">
              <h2 className="font-display text-lg font-semibold text-foreground">
                {t('result.gapsTitle')}
              </h2>
              <div className="flex flex-col gap-4">
                {topGaps.map((finding) => (
                  <GapCard
                    key={finding.id}
                    impact={finding.impact}
                    impactLabel={impactLabels[finding.impact]}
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
                {t('result.evidenceTitle')}
              </h2>
              <div className="flex flex-col gap-4">
                {evidence.map((item) => (
                  <AiEvidenceCard
                    key={`${item.providerLabel}-${item.prompt}`}
                    evidence={item}
                  />
                ))}
              </div>
            </section>
          )
        : null}

      <div className="flex flex-wrap gap-4">
        <Button type="button" onClick={() => void navigate('/action-plan')}>
          {t('result.actionPlanLabel')}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            void handleExport('html');
          }}
        >
          {t('result.exportHtmlLabel')}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            void handleExport('pdf');
          }}
        >
          {t('result.exportPdfLabel')}
        </Button>
      </div>
    </div>
  );
}
