import type { DimensionId, Impact, ScoreBand } from '@geo-lens/shared';
import { isPassFinding, isSiteGapFinding, scoreBandFromScore } from '@geo-lens/shared';
import {
  cn,
  DimensionBar,
  ScoreHero,
} from '@geo-lens/ui';
import { useTranslation } from 'react-i18next';
import { Link, Navigate } from 'react-router';
import { ScreenShell } from '#/components/app-shell/screen-shell.js';
import { useRoutedAudit } from '#/hooks/use-routed-audit.js';
import { auditHomePath } from '#/utils/audit-paths.js';
import { localizeFinding } from '#/utils/localize-finding.js';
import { localizeVerdict } from '#/utils/localize-verdict.js';
import { rankFindingsByImpact } from '#/utils/rank-findings-by-impact.js';
import { AiEvidenceCard } from './ai-evidence-card.js';
import { AiProbeNotice } from './ai-probe-notice.js';
import { ResultExportActions } from './result-export-actions.js';
import { ResultGapsSection } from './result-gaps-section.js';
import { ResultSection } from './result-section.js';
import { ResultStrengthsSection } from './result-strengths-section.js';

const TOP_GAP_COUNT = 3;

export interface ResultScreenProps {
  className?: string;
}

export function ResultScreen({ className }: ResultScreenProps) {
  const { t } = useTranslation();
  const { auditId, result, status } = useRoutedAudit();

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

        <ResultExportActions
          result={{
            ...auditResult,
            verdict,
            findings: localizedFindings,
          }}
        />

        <ResultGapsSection
          findings={topGaps}
          impactLabels={impactLabels}
        />

        <ResultStrengthsSection findings={strengths} />

        {evidence.length > 0
          ? (
              <ResultSection title={t('result.evidenceTitle')}>
                {evidence.map((item) => (
                  <AiEvidenceCard
                    key={`${item.providerLabel}-${item.prompt}`}
                    evidence={item}
                  />
                ))}
              </ResultSection>
            )
          : null}
      </div>
    </ScreenShell>
  );
}
