import type { AuditResult } from '@geo-lens/shared';
import type { ReportLabels } from './report-labels.js';
import { isPassFinding, isSiteGapFinding } from '@geo-lens/shared';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { DEFAULT_REPORT_LABELS } from './report-labels.js';
import { sanitizePdfText } from './sanitize-pdf-text.js';

export interface BuildAuditReportPdfOptions {
  labels?: Partial<ReportLabels>;
}

export async function buildAuditReportPdf(
  result: AuditResult,
  options: BuildAuditReportPdfOptions = {},
): Promise<Uint8Array> {
  const labels: ReportLabels = {
    ...DEFAULT_REPORT_LABELS,
    ...options.labels,
    dimensionLabels: {
      ...DEFAULT_REPORT_LABELS.dimensionLabels,
      ...options.labels?.dimensionLabels,
    },
    impactLabels: {
      ...DEFAULT_REPORT_LABELS.impactLabels,
      ...options.labels?.impactLabels,
    },
  };

  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdf.embedFont(StandardFonts.HelveticaBold);
  let page = pdf.addPage([612, 792]);
  let y = 750;
  const left = 48;
  const width = 516;
  const lineGap = 16;

  const ensureSpace = (needed: number) => {
    if (y - needed < 48) {
      page = pdf.addPage([612, 792]);
      y = 750;
    }
  };

  const drawText = (
    text: string,
    size: number,
    bold = false,
    color = rgb(0.09, 0.11, 0.11),
  ) => {
    const activeFont = bold ? fontBold : font;
    const lines = wrapText(sanitizePdfText(text), activeFont, size, width);
    for (const line of lines) {
      ensureSpace(size + 6);
      page.drawText(line, {
        x: left,
        y,
        size,
        font: activeFont,
        color,
      });
      y -= size + 6;
    }
    y -= 4;
  };

  drawText(labels.title, 11, true, rgb(0, 0.33, 0.33));
  drawText(result.input.brand, 22, true);
  drawText(result.input.url, 10, false, rgb(0.24, 0.29, 0.28));
  drawText(`${labels.scoreLabel}: ${result.score}`, 16, true);
  drawText(result.verdict, 11);
  drawText(result.createdAt, 9, false, rgb(0.24, 0.29, 0.28));
  y -= lineGap;

  drawText(labels.dimensionsTitle, 14, true);
  for (const dimension of result.dimensions) {
    drawText(
      `${labels.dimensionLabels[dimension.id]}: ${dimension.score ?? '—'}`,
      11,
    );
  }
  y -= lineGap;

  const siteGaps = result.findings.filter(isSiteGapFinding);
  drawText(labels.gapsTitle, 14, true);
  if (siteGaps.length === 0) {
    drawText('No gaps recorded.', 11, false, rgb(0.24, 0.29, 0.28));
  } else {
    for (const finding of siteGaps) {
      drawText(labels.impactLabels[finding.impact], 9, true, rgb(0.66, 0.22, 0.09));
      drawText(finding.problem, 11, true);
      drawText(finding.whatToDo, 11);
      y -= 8;
    }
  }

  y -= lineGap;
  const strengths = result.findings.filter(isPassFinding);
  drawText(labels.strengthsTitle, 14, true);
  if (strengths.length === 0) {
    drawText('No passing checks recorded.', 11, false, rgb(0.24, 0.29, 0.28));
  } else {
    for (const finding of strengths) {
      drawText(finding.problem, 11, true);
      drawText(finding.whatToDo, 11);
      y -= 8;
    }
  }

  const evidence = result.aiEvidence ?? [];
  if (evidence.length > 0) {
    y -= lineGap;
    drawText(labels.evidenceTitle, 14, true);
    for (const item of evidence) {
      drawText(item.providerLabel, 10, true, rgb(0, 0.33, 0.33));
      drawText(`Prompt: ${item.prompt}`, 10);
      drawText(`Answer: ${item.answerSnippet}`, 10);
      drawText(
        `${item.brandMentioned ? labels.brandMentioned : labels.brandNotMentioned} · ${item.domainCited ? labels.domainCited : labels.domainNotCited}`,
        9,
        false,
        rgb(0.24, 0.29, 0.28),
      );
      y -= 8;
    }
  }

  return pdf.save();
}

function wrapText(
  text: string,
  font: { widthOfTextAtSize: (text: string, size: number) => number },
  size: number,
  maxWidth: number,
): string[] {
  const words = text.replace(/\s+/g, ' ').trim().split(' ');
  if (words.length === 1 && words[0] === '') {
    return [''];
  }

  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const next = current.length === 0
      ? word
      : `${current} ${word}`;
    if (font.widthOfTextAtSize(next, size) <= maxWidth) {
      current = next;
      continue;
    }
    if (current.length > 0) {
      lines.push(current);
    }
    current = word;
  }

  if (current.length > 0) {
    lines.push(current);
  }

  return lines;
}
