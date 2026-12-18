import type { ReportLabels } from '@geo-lens/report';
import type { AuditResult, DimensionId, Impact } from '@geo-lens/shared';
import { buildAuditReportHtml, buildAuditReportPdf } from '@geo-lens/report';

export type AuditExportFormat = 'html' | 'pdf';

export interface ExportAuditReportLabels {
  title: string;
  scoreLabel: string;
  dimensionsTitle: string;
  gapsTitle: string;
  strengthsTitle: string;
  evidenceTitle: string;
  brandMentioned: string;
  brandNotMentioned: string;
  domainCited: string;
  domainNotCited: string;
  dimensionLabels: Record<DimensionId, string>;
  impactLabels: Record<Impact, string>;
}

export async function exportAuditReport(
  result: AuditResult,
  format: AuditExportFormat,
  labels: ExportAuditReportLabels,
): Promise<void> {
  const reportLabels: Partial<ReportLabels> = labels;
  const slug = slugify(result.input.brand || 'audit');

  if (format === 'html') {
    const html = buildAuditReportHtml(result, { labels: reportLabels });
    downloadBlob(`${slug}-geo-lens.html`, new Blob([html], { type: 'text/html;charset=utf-8' }));
    return;
  }

  const pdfBytes = await buildAuditReportPdf(result, { labels: reportLabels });
  const pdfCopy = Uint8Array.from(pdfBytes);
  downloadBlob(
    `${slug}-geo-lens.pdf`,
    new Blob([pdfCopy], { type: 'application/pdf' }),
  );
}

function downloadBlob(filename: string, blob: Blob): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    || 'audit';
}
