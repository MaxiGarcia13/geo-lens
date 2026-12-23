import type { Finding, PageBrief } from '@geo-lens/shared';

export const MIN_VISIBLE_TEXT_CHARS = 300;
export const MAX_MISSING_INFO_FINDINGS = 3;

export function pageTextFindings(pageText: string): Finding[] {
  if (pageText.length >= MIN_VISIBLE_TEXT_CHARS) {
    return [];
  }

  return [
    {
      id: 'page-text-thin',
      dimensionId: 'site-readiness',
      impact: 'high',
      kind: 'gap',
      problem: 'AI crawlers see almost no text on this page without running JavaScript.',
      whatToDo: 'Render the main content in the HTML (server-side or static) so AI assistants can read and cite it.',
      status: 'pending',
    },
  ];
}

export function briefFindings(brief: PageBrief): Finding[] {
  return [
    ...positioningFindings(brief),
    ...brief.missingInfo.slice(0, MAX_MISSING_INFO_FINDINGS).map(missingInfoFinding),
  ];
}

function positioningFindings(brief: PageBrief): Finding[] {
  if (brief.positioningMatch === 'mismatch') {
    return [
      {
        id: 'positioning-mismatch',
        dimensionId: 'site-readiness',
        impact: 'high',
        kind: 'gap',
        problem: `AI reads this page differently from how you want to be seen: ${brief.positioningGap ?? brief.whatItIs}`,
        whatToDo: 'Rewrite the headline, intro, and meta description so they state your intended positioning in plain words.',
        status: 'pending',
        detail: brief.positioningGap ?? brief.whatItIs,
      },
    ];
  }

  if (brief.positioningMatch === 'partial') {
    return [
      {
        id: 'positioning-partial',
        dimensionId: 'site-readiness',
        impact: 'medium',
        kind: 'gap',
        problem: `AI only partly matches your intended positioning: ${brief.positioningGap ?? brief.whatItIs}`,
        whatToDo: 'Make the missing part of your positioning explicit near the top of the page.',
        status: 'pending',
        detail: brief.positioningGap ?? brief.whatItIs,
      },
    ];
  }

  return [];
}

function missingInfoFinding(item: string, index: number): Finding {
  return {
    id: `page-brief-missing-info-${index + 1}`,
    dimensionId: 'site-readiness',
    impact: 'medium',
    kind: 'gap',
    problem: `AI could not find this on the page: ${item}`,
    whatToDo: 'State it clearly on the page (a short section or FAQ entry) so AI answers can quote it.',
    status: 'pending',
    detail: item,
  };
}
