import type { AuditResult } from '@geo-lens/shared';
import type { ReportLabels } from './report-labels.js';
import { isPassFinding, isSiteGapFinding } from '@geo-lens/shared';
import { escapeHtml } from './escape-html.js';
import { DEFAULT_REPORT_LABELS } from './report-labels.js';

export interface BuildAuditReportHtmlOptions {
  labels?: Partial<ReportLabels>;
}

export function buildAuditReportHtml(
  result: AuditResult,
  options: BuildAuditReportHtmlOptions = {},
): string {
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

  const evidence = result.aiEvidence ?? [];
  const siteGaps = result.findings.filter(isSiteGapFinding);
  const strengths = result.findings.filter(isPassFinding);
  const findingsHtml = siteGaps.map((finding) => `
    <article class="gap">
      <p class="impact">${escapeHtml(labels.impactLabels[finding.impact])}</p>
      <h3>${escapeHtml(finding.problem)}</h3>
      <p>${escapeHtml(finding.whatToDo)}</p>
    </article>
  `).join('\n');
  const strengthsHtml = strengths.map((finding) => `
    <article class="pass">
      <h3>${escapeHtml(finding.problem)}</h3>
      <p>${escapeHtml(finding.whatToDo)}</p>
    </article>
  `).join('\n');

  const dimensionsHtml = result.dimensions.map((dimension) => `
    <li>
      <span>${escapeHtml(labels.dimensionLabels[dimension.id])}</span>
      <strong>${dimension.score ?? '—'}</strong>
    </li>
  `).join('\n');

  const evidenceHtml = evidence.length === 0
    ? ''
    : `
      <section>
        <h2>${escapeHtml(labels.evidenceTitle)}</h2>
        ${evidence.map((item) => `
          <article class="evidence">
            <p class="meta">${escapeHtml(item.providerLabel)}</p>
            <p><strong>Prompt:</strong> ${escapeHtml(item.prompt)}</p>
            <p class="answer"><strong>Answer:</strong> ${escapeHtml(item.answerSnippet)}</p>
            <p>${escapeHtml(item.brandMentioned ? labels.brandMentioned : labels.brandNotMentioned)} · ${escapeHtml(item.domainCited ? labels.domainCited : labels.domainNotCited)}</p>
          </article>
        `).join('\n')}
      </section>
    `;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(labels.title)} — ${escapeHtml(result.input.brand)}</title>
  <style>
    :root {
      color-scheme: light;
      --bg: #f7faf9;
      --fg: #181c1c;
      --muted: #3e4948;
      --card: #ffffff;
      --border: #bec9c8;
      --primary: #005454;
      --accent: #a73918;
      --font-display: Manrope, "Segoe UI", sans-serif;
      --font-body: "Work Sans", "Segoe UI", sans-serif;
      --font-mono: "Roboto Mono", ui-monospace, monospace;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 32px;
      background: var(--bg);
      color: var(--fg);
      font-family: var(--font-body);
      line-height: 1.5;
    }
    main { max-width: 720px; margin: 0 auto; display: grid; gap: 32px; }
    h1, h2, h3 { font-family: var(--font-display); margin: 0; }
    h1 { font-size: 2rem; }
    h2 { font-size: 1.25rem; }
    p { margin: 0; }
    .hero {
      display: grid;
      gap: 12px;
      padding: 24px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 8px;
    }
    .score {
      font-family: var(--font-mono);
      font-size: 3rem;
      color: var(--primary);
    }
    .meta, .muted { color: var(--muted); font-size: 0.875rem; }
    ul.dimensions { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }
    ul.dimensions li {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      padding: 12px 16px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 8px;
    }
    .gap, .pass, .evidence {
      display: grid;
      gap: 8px;
      padding: 16px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 8px;
    }
    .impact { color: var(--accent); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.04em; }
    .answer { white-space: pre-wrap; }
    .stack { display: grid; gap: 16px; }
  </style>
</head>
<body>
  <main>
    <header class="hero">
      <p class="meta">${escapeHtml(labels.title)}</p>
      <h1>${escapeHtml(result.input.brand)}</h1>
      <p class="muted">${escapeHtml(result.input.url)}</p>
      <p class="score">${result.score}</p>
      <p>${escapeHtml(labels.scoreLabel)}</p>
      <p>${escapeHtml(result.verdict)}</p>
      <p class="muted">${escapeHtml(result.createdAt)}</p>
    </header>

    <section class="stack">
      <h2>${escapeHtml(labels.dimensionsTitle)}</h2>
      <ul class="dimensions">
        ${dimensionsHtml}
      </ul>
    </section>

    <section class="stack">
      <h2>${escapeHtml(labels.gapsTitle)}</h2>
      ${findingsHtml || '<p class="muted">No gaps recorded.</p>'}
    </section>

    <section class="stack">
      <h2>${escapeHtml(labels.strengthsTitle)}</h2>
      ${strengthsHtml || '<p class="muted">No passing checks recorded.</p>'}
    </section>

    ${evidenceHtml}
  </main>
</body>
</html>`;
}
