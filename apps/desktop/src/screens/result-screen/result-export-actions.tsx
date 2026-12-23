import type { AuditResult, DimensionId, Impact } from '@geo-lens/shared';
import { Button, cn } from '@geo-lens/ui';
import { FileDown, FileText } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { exportAuditReport } from '#/utils/export-audit-report.js';

export interface ResultExportActionsProps {
  result: AuditResult;
  className?: string;
}

export function ResultExportActions({
  result,
  className,
}: ResultExportActionsProps) {
  const { t } = useTranslation();
  const [exportError, setExportError] = useState(false);
  const [exportingFormat, setExportingFormat] = useState<'html' | 'pdf' | null>(null);

  async function handleExport(format: 'html' | 'pdf') {
    setExportError(false);
    setExportingFormat(format);
    try {
      const dimensionLabels = t('dimensionLabels', {
        returnObjects: true,
      }) as Record<DimensionId, string>;
      const impactLabels = t('result.impactLabels', {
        returnObjects: true,
      }) as Record<Impact, string>;

      await exportAuditReport(result, format, {
        title: t('result.reportTitle'),
        scoreLabel: t('result.reportScoreLabel'),
        dimensionsTitle: t('result.reportDimensionsTitle'),
        gapsTitle: t('result.gapsTitle'),
        strengthsTitle: t('result.strengthsTitle'),
        briefTitle: t('result.brief.title'),
        briefCategoryLabel: t('result.brief.categoryLabel'),
        briefAudienceLabel: t('result.brief.audienceLabel'),
        briefAnswersTitle: t('result.brief.answersTitle'),
        briefMissingTitle: t('result.brief.missingTitle'),
        promptsTitle: t('result.tryYourself.title'),
        promptsMissingCategory: t('result.tryYourself.missingCategoryExport'),
        dimensionLabels,
        impactLabels,
      });
    } catch {
      setExportError(true);
    } finally {
      setExportingFormat(null);
    }
  }

  return (
    <div className={cn('flex flex-col items-end gap-2', className)}>
      <div className="flex flex-wrap justify-end gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={exportingFormat != null}
          onClick={() => {
            void handleExport('html');
          }}
        >
          <FileText aria-hidden="true" />
          {t('result.exportHtmlLabel')}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={exportingFormat != null}
          onClick={() => {
            void handleExport('pdf');
          }}
        >
          <FileDown aria-hidden="true" />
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
  );
}
