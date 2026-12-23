import type { AuditResult } from '@geo-lens/shared';
import type { ReactNode } from 'react';
import type { AuditorMessages } from '#/copy/types.js';
import { isPassFinding, isSiteGapFinding, scoreBandFromScore } from '@geo-lens/shared';
import {
  cn,
  DimensionBar,
  GapCard,
  PassCard,
  ScoreHero,
} from '@geo-lens/ui';
import { ResultSection } from '#/components/result-section.js';
import { localizeFinding } from '#/utils/localize-finding.js';
import { localizeVerdict } from '#/utils/localize-verdict.js';
import { rankFindingsByImpact } from '#/utils/rank-findings-by-impact.js';

const TOP_GAP_COUNT = 3;

export interface ResultViewProps {
  result: AuditResult;
  messages: AuditorMessages;
  showIdentity?: boolean;
  scoreHeroExtra?: ReactNode;
  afterDimensions?: ReactNode;
  actions?: ReactNode;
  extraSections?: ReactNode;
  backButton?: ReactNode;
  className?: string;
}

export function ResultView({
  result,
  messages,
  showIdentity = false,
  scoreHeroExtra,
  afterDimensions,
  actions,
  extraSections,
  backButton,
  className,
}: ResultViewProps) {
  const band = scoreBandFromScore(result.score);
  const siteGaps = rankFindingsByImpact(result.findings.filter(isSiteGapFinding));
  const topGaps = siteGaps.slice(0, TOP_GAP_COUNT);
  const strengths = result.findings.filter(isPassFinding);
  const siteReadiness = result.dimensions.find((dimension) => dimension.id === 'site-readiness');
  const verdict = localizeVerdict(result, messages);

  return (
    <div className={cn('mx-auto flex w-full max-w-5xl flex-col gap-4', className)}>
      {backButton}
      <div className="flex flex-col gap-10">
        {showIdentity
          ? (
              <div className="flex flex-col gap-2">
                <p className="font-display text-lg font-semibold text-foreground">
                  {result.input.brand}
                </p>
                <p className="font-mono text-sm text-muted-foreground">{result.input.url}</p>
              </div>
            )
          : null}

        <ScoreHero
          score={result.score}
          verdict={verdict}
          bandLabel={messages.result.bandLabels[band]}
        >
          {scoreHeroExtra}
        </ScoreHero>

        {siteReadiness
          ? (
              <section className="flex flex-col gap-4">
                <DimensionBar
                  label={messages.result.dimensionLabel}
                  score={siteReadiness.score}
                  valueLabel={siteReadiness.score == null
                    ? messages.result.dimensionUnmeasured
                    : undefined}
                />
                {afterDimensions}
              </section>
            )
          : afterDimensions}

        {actions}

        {topGaps.length > 0
          ? (
              <ResultSection title={messages.result.gapsTitle}>
                {topGaps.map((finding) => {
                  const copy = localizeFinding(finding, messages);
                  return (
                    <GapCard
                      key={finding.id}
                      impact={finding.impact}
                      impactLabel={messages.result.impactLabels[finding.impact]}
                      problem={copy.problem}
                      whatToDo={copy.whatToDo}
                    />
                  );
                })}
              </ResultSection>
            )
          : null}

        {extraSections}

        {strengths.length > 0
          ? (
              <ResultSection title={messages.result.strengthsTitle}>
                {strengths.map((finding) => {
                  const copy = localizeFinding(finding, messages);
                  return (
                    <PassCard
                      key={finding.id}
                      summary={copy.problem}
                      detail={copy.whatToDo}
                    />
                  );
                })}
              </ResultSection>
            )
          : null}
      </div>
    </div>
  );
}
