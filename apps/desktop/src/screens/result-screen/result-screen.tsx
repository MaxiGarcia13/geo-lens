import type { Finding } from '@geo-lens/shared';
import type { AiMeasurementFindingId } from './ai-probe-notice.js';
import {
  localizeFinding,
  localizeVerdict,
  ResultView,
} from '@geo-lens/auditor';
import { cn } from '@geo-lens/ui';
import { useTranslation } from 'react-i18next';
import { Link, Navigate } from 'react-router';
import { ScreenShell } from '#/components/app-shell/screen-shell.js';
import { useAuditorMessages } from '#/hooks/use-auditor-messages.js';
import { useRoutedAudit } from '#/hooks/use-routed-audit.js';
import { auditHomePath } from '#/utils/audit-paths.js';
import { AiProbeNotice } from './ai-probe-notice.js';
import { PageBriefSection } from './page-brief-section.js';
import { ResultExportActions } from './result-export-actions.js';
import { TryItYourselfSection } from './try-it-yourself-section.js';

export interface ResultScreenProps {
  className?: string;
}

export function ResultScreen({ className }: ResultScreenProps) {
  const { t } = useTranslation();
  const messages = useAuditorMessages();
  const { auditId, result, status } = useRoutedAudit();

  if (status === 'missing' || !auditId) {
    return <Navigate to={auditHomePath()} replace />;
  }

  if (status === 'loading' || !result) {
    return null;
  }

  const auditResult = result;
  const aiMeasurementFindingId = findAiMeasurementFindingId(auditResult.findings);
  const verdict = localizeVerdict(auditResult, messages);
  const localizedFindings = auditResult.findings.map((finding) => {
    const copy = localizeFinding(finding, messages);
    return {
      ...finding,
      problem: copy.problem,
      whatToDo: copy.whatToDo,
    };
  });

  return (
    <ScreenShell className={cn('max-w-5xl', className)}>
      <ResultView
        className="mx-0 max-w-none"
        result={auditResult}
        messages={messages}
        scoreHeroExtra={(
          <Link
            to="/guide/scores"
            state={{ fromResult: true }}
            className="w-fit text-sm font-medium text-primary underline underline-offset-2 transition-colors duration-100 ease-out hover:text-primary/80"
          >
            {t('result.howScoresLink')}
          </Link>
        )}
        afterDimensions={aiMeasurementFindingId
          ? <AiProbeNotice findingId={aiMeasurementFindingId} />
          : null}
        actions={(
          <ResultExportActions
            result={{
              ...auditResult,
              verdict,
              findings: localizedFindings,
            }}
          />
        )}
        extraSections={(
          <>
            {auditResult.pageBrief
              ? <PageBriefSection brief={auditResult.pageBrief} />
              : null}
            <TryItYourselfSection result={auditResult} />
          </>
        )}
      />
    </ScreenShell>
  );
}

function findAiMeasurementFindingId(findings: Finding[]): AiMeasurementFindingId | null {
  for (const finding of findings) {
    if (finding.id === 'ai-probe-empty' || finding.id === 'ai-category-missing') {
      return finding.id;
    }
  }
  return null;
}
