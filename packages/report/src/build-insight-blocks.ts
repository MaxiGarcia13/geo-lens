import type { AuditResult } from '@geo-lens/shared';
import type { ReportLabels } from './report-labels.js';

export interface ReportListGroup {
  title: string;
  items: string[];
}

export interface ReportInsightBlock {
  title: string;
  lines: string[];
  groups: ReportListGroup[];
}

// Shared by HTML and PDF so both exports show the same marketing insights.
export function buildInsightBlocks(
  result: AuditResult,
  labels: ReportLabels,
): ReportInsightBlock[] {
  const blocks: ReportInsightBlock[] = [];
  const brief = result.pageBrief;
  if (brief) {
    blocks.push({
      title: labels.briefTitle,
      lines: [
        brief.whatItIs,
        `${labels.briefCategoryLabel}: ${brief.category}`,
        ...(brief.audience
          ? [`${labels.briefAudienceLabel}: ${brief.audience}`]
          : []),
        ...(brief.positioningGap
          ? [brief.positioningGap]
          : []),
      ],
      groups: nonEmptyGroups([
        { title: labels.briefAnswersTitle, items: brief.answerableQuestions },
        { title: labels.briefMissingTitle, items: brief.missingInfo },
      ]),
    });
  }

  const prompts = result.shareablePrompts ?? [];
  if (prompts.length > 0) {
    blocks.push({
      title: labels.promptsTitle,
      lines: [],
      groups: [
        { title: '', items: prompts },
      ],
    });
  } else {
    blocks.push({
      title: labels.promptsTitle,
      lines: [labels.promptsMissingCategory],
      groups: [],
    });
  }

  return blocks;
}

function nonEmptyGroups(groups: ReportListGroup[]): ReportListGroup[] {
  return groups.filter((group) => group.items.length > 0);
}
