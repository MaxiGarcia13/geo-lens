'use client';

import type { AuditResult, Finding } from '@geo-lens/shared';
import type { ReactNode } from 'react';
import type { WebLocale } from '#/i18n/locales.js';
import type { AuditMessages } from '#/i18n/types.js';
import { isPassFinding, isSiteGapFinding, scoreBandFromScore } from '@geo-lens/shared';
import {
  Button,
  DimensionBar,
  GapCard,
  PassCard,
  ScoreHero,
} from '@geo-lens/ui';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { AuditBackButton } from '#/components/audit-back-button.js';
import { useStoredAudit } from '#/hooks/use-stored-audit.js';
import {
  auditHomePath,
  auditPlanPath,
} from '#/utils/audit-paths.js';
import { localizeFinding } from '#/utils/localize-finding.js';
import { rankFindingsByImpact } from '#/utils/rank-findings-by-impact.js';

const TOP_GAP_COUNT = 3;

export interface AuditResultScreenProps {
  locale: WebLocale;
  auditId: string;
  messages: AuditMessages;
}

export function AuditResultScreen({
  locale,
  auditId,
  messages,
}: AuditResultScreenProps) {
  const router = useRouter();
  const { stored, status } = useStoredAudit(auditId);

  useEffect(() => {
    if (status === 'missing') {
      router.replace(auditHomePath(locale));
    }
  }, [locale, router, status]);

  if (status !== 'ready' || !stored) {
    return null;
  }

  return (
    <AuditResultBody
      locale={locale}
      messages={messages}
      result={stored.result}
      auditId={stored.id}
    />
  );
}

function AuditResultBody({
  locale,
  messages,
  result,
  auditId,
}: {
  locale: WebLocale;
  messages: AuditMessages;
  result: AuditResult;
  auditId: string;
}) {
  const band = scoreBandFromScore(result.score);
  const siteGaps = rankFindingsByImpact(result.findings.filter(isSiteGapFinding));
  const topGaps = siteGaps.slice(0, TOP_GAP_COUNT);
  const strengths = result.findings.filter(isPassFinding);
  const siteReadiness = result.dimensions.find((dimension) => dimension.id === 'site-readiness');

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-4">
      <AuditBackButton locale={locale} label={messages.shell.back} />
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-2">
          <p className="font-display text-lg font-semibold text-foreground">
            {result.input.brand}
          </p>
          <p className="font-mono text-sm text-muted-foreground">{result.input.url}</p>
        </div>

        <ScoreHero
          score={result.score}
          verdict={messages.verdicts[band]}
          bandLabel={messages.result.bandLabels[band]}
        />

        {siteReadiness
          ? (
              <section className="flex flex-col gap-4">
                <DimensionBar
                  label={messages.result.dimensionLabel}
                  score={siteReadiness.score}
                />
              </section>
            )
          : null}

        <div className="flex flex-wrap items-center gap-4">
          <Button asChild size="lg">
            <Link href={auditPlanPath(locale, auditId)}>
              {messages.result.actionPlanCta}
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={auditHomePath(locale)}>
              {messages.result.newAuditCta}
            </Link>
          </Button>
        </div>

        <FindingSection title={messages.result.gapsTitle} findings={topGaps}>
          {(finding) => {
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
          }}
        </FindingSection>

        <FindingSection title={messages.result.strengthsTitle} findings={strengths}>
          {(finding) => {
            const copy = localizeFinding(finding, messages);
            return (
              <PassCard
                key={finding.id}
                summary={copy.problem}
                detail={copy.whatToDo}
              />
            );
          }}
        </FindingSection>
      </div>
    </div>
  );
}

function FindingSection({
  title,
  findings,
  children,
}: {
  title: string;
  findings: Finding[];
  children: (finding: Finding) => ReactNode;
}) {
  if (findings.length === 0) {
    return null;
  }

  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-display text-lg font-semibold text-foreground">
        {title}
      </h2>
      <div className="flex flex-col gap-4">
        {findings.map((finding) => children(finding))}
      </div>
    </section>
  );
}
