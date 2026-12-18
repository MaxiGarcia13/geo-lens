import type { DimensionId, Impact, ScoreBand } from '@geo-lens/shared';
import { isPassFinding, isSiteGapFinding, scoreBandFromScore } from '@geo-lens/shared';
import {
  Button,
  cn,
  DimensionBar,
  GapCard,
  PassCard,
  ScoreHero,
} from '@geo-lens/ui';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, Navigate, useNavigate } from 'react-router';
import { ScreenShell } from '#/components/app-shell/screen-shell.js';
import { useRoutedAudit } from '#/hooks/use-routed-audit.js';
import { auditActionPlanPath, auditHomePath } from '#/utils/audit-paths.js';
import { exportAuditReport } from '#/utils/export-audit-report.js';
import { localizeFinding } from '#/utils/localize-finding.js';
import { localizeVerdict } from '#/utils/localize-verdict.js';
import { rankFindingsByImpact } from '#/utils/rank-findings-by-impact.js';
import { AiEvidenceCard } from './ai-evidence-card.js';
import { AiProbeNotice } from './ai-probe-notice.js';

const TOP_GAP_COUNT = 3;

export interface ResultScreenProps {
  className?: string;
}

export function ResultScreen({ className }: ResultScreenProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { auditId, result, status } = useRoutedAudit();
  const [exportError, setExportError] = useState(false);
  const [exportingFormat, setExportingFormat] = useState<'html' | 'pdf' | null>(null);

  if (status === 'missing' || !auditId) {
    return <Navigate to={auditHomePath()} replace />;
  }

  if (status === 'loading' || !result) {
    return null;
  }

  const auditResult = result;
  const band = scoreBandFromScore(auditResult.score);
  const bandLabels = t('result.bandLabels', { returnObjects: true }) as Record<ScoreBand, string>;
  const dimensionLabels = t('dimensionLabels', { returnObjects: true }) as Record<DimensionId, string>;
  const impactLabels = t('result.impactLabels', { returnObjects: true }) as Record<Impact, string>;
  const siteGaps = rankFindingsByImpact(auditResult.findings.filter(isSiteGapFinding));
  const topGaps = siteGaps.slice(0, TOP_GAP_COUNT);
  const strengths = auditResult.findings.filter(isPassFinding);
  const evidence = auditResult.aiEvidence ?? [];
  const aiProbeFailed = auditResult.findings.some((finding) => finding.id === 'ai-probe-empty');
  const verdict = localizeVerdict(auditResult, t);
  const localizedFindings = auditResult.findings.map((finding) => {
    const copy = localizeFinding(finding, t);
    return {
      ...finding,
      problem: copy.problem,
      whatToDo: copy.whatToDo,
    };
  });

  async function handleExport(format: 'html' | 'pdf') {
    setExportError(false);
    setExportingFormat(format);
    try {
      await exportAuditReport(
        {
          ...auditResult,
          verdict,
          findings: localizedFindings,
        },
        format,
        {
          title: t('result.reportTitle'),
          scoreLabel: t('result.reportScoreLabel'),
          dimensionsTitle: t('result.reportDimensionsTitle'),
          gapsTitle: t('result.gapsTitle'),
          strengthsTitle: t('result.strengthsTitle'),
          evidenceTitle: t('result.evidenceTitle'),
          brandMentioned: t('result.evidence.brandMentioned'),
          brandNotMentioned: t('result.evidence.brandNotMentioned'),
          domainCited: t('result.evidence.domainCited'),
          domainNotCited: t('result.evidence.domainNotCited'),
          dimensionLabels,
          impactLabels,
        },
      );
    } catch {
      setExportError(true);
    } finally {
      setExportingFormat(null);
    }
  }

  return (
    <ScreenShell className={cn('max-w-5xl', className)}>
      <div className="flex flex-col gap-10">
        <ScoreHero
          score={auditResult.score}
          verdict={verdict}
          bandLabel={bandLabels[band]}
        >
          <Link
            to="/guide/scores"
            state={{ fromResult: true }}
            className="w-fit text-sm font-medium text-primary underline underline-offset-2 transition-colors duration-100 ease-out hover:text-primary/80"
          >
            {t('result.howScoresLink')}
          </Link>
        </ScoreHero>

        <section className="flex flex-col gap-4">
          {auditResult.dimensions.map((dimension) => (
            <DimensionBar
              key={dimension.id}
              label={dimensionLabels[dimension.id]}
              score={dimension.score}
              valueLabel={dimension.score == null
                ? t('result.dimensionUnmeasured')
                : undefined}
            />
          ))}
          {aiProbeFailed
            ? <AiProbeNotice />
            : null}
        </section>

        {topGaps.length > 0
          ? (
              <section className="flex flex-col gap-4">
                <h2 className="font-display text-lg font-semibold text-foreground">
                  {t('result.gapsTitle')}
                </h2>
                <div className="flex flex-col gap-4">
                  {topGaps.map((finding) => {
                    const copy = localizeFinding(finding, t);
                    return (
                      <GapCard
                        key={finding.id}
                        impact={finding.impact}
                        impactLabel={impactLabels[finding.impact]}
                        problem={copy.problem}
                        whatToDo={copy.whatToDo}
                      />
                    );
                  })}
                </div>
              </section>
            )
          : null}

        {strengths.length > 0
          ? (
              <section className="flex flex-col gap-4">
                <h2 className="font-display text-lg font-semibold text-foreground">
                  {t('result.strengthsTitle')}
                </h2>
                <div className="flex flex-col gap-4">
                  {strengths.map((finding) => {
                    const copy = localizeFinding(finding, t);
                    return (
                      <PassCard
                        key={finding.id}
                        summary={copy.problem}
                        detail={copy.whatToDo}
                      />
                    );
                  })}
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

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-4">
            <Button
              type="button"
              onClick={() => void navigate(auditActionPlanPath(auditId))}
            >
              {t('result.actionPlanLabel')}
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={exportingFormat != null}
              onClick={() => {
                void handleExport('html');
              }}
            >
              {t('result.exportHtmlLabel')}
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={exportingFormat != null}
              onClick={() => {
                void handleExport('pdf');
              }}
            >
              {t('result.exportPdfLabel')}
            </Button>
          </div>
          {exportError
            ? (
                <p className="text-sm text-destructive" role="alert">
                  {t('result.exportErrorLabel')}
                </p>
              )
            : null}
        </div>
      </div>
    </ScreenShell>
  );
}
