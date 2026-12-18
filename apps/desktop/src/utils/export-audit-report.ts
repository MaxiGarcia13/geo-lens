import type { ReportLabels } from '@geo-lens/report';
import type { AuditResult, DimensionId, Impact } from '@geo-lens/shared';
import { buildAuditReportHtml, buildAuditReportPdf } from '@geo-lens/report';
import { isTauri } from '@tauri-apps/api/core';
import { save } from '@tauri-apps/plugin-dialog';
import { writeFile } from '@tauri-apps/plugin-fs';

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

export type ExportAuditReportOutcome = 'saved' | 'cancelled';

export async function exportAuditReport(
  result: AuditResult,
  format: AuditExportFormat,
  labels: ExportAuditReportLabels,
): Promise<ExportAuditReportOutcome> {
  const reportLabels: Partial<ReportLabels> = labels;
  const slug = slugify(result.input.brand || 'audit');
  const defaultName = format === 'html'
    ? `${slug}-geo-lens.html`
    : `${slug}-geo-lens.pdf`;

  const bytes = format === 'html'
    ? new TextEncoder().encode(
      buildAuditReportHtml(result, { labels: reportLabels }),
    )
    : await buildAuditReportPdf(result, { labels: reportLabels });

  if (isTauri()) {
    return saveWithTauriDialog(defaultName, format, bytes);
  }

  const payload = Uint8Array.from(bytes);
  downloadBlob(
    defaultName,
    new Blob(
      [payload],
      {
        type: format === 'html'
          ? 'text/html;charset=utf-8'
          : 'application/pdf',
      },
    ),
  );
  return 'saved';
}

async function saveWithTauriDialog(
  defaultName: string,
  format: AuditExportFormat,
  bytes: Uint8Array,
): Promise<ExportAuditReportOutcome> {
  const path = await save({
    defaultPath: defaultName,
    filters: format === 'html'
      ? [{ name: 'HTML', extensions: ['html'] }]
      : [{ name: 'PDF', extensions: ['pdf'] }],
  });

  if (path == null) {
    return 'cancelled';
  }

  await writeFile(path, bytes);
  return 'saved';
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
