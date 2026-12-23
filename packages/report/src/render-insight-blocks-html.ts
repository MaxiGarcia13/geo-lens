import type { ReportInsightBlock } from './build-insight-blocks.js';
import { escapeHtml } from './escape-html.js';

export function renderInsightBlocksHtml(blocks: ReportInsightBlock[]): string {
  return blocks.map((block) => `
    <section class="stack insight">
      <h2>${escapeHtml(block.title)}</h2>
      ${block.lines.map((line) => `<p>${escapeHtml(line)}</p>`).join('\n')}
      ${block.groups.map((group) => `
        ${group.title
          ? `<h3>${escapeHtml(group.title)}</h3>`
          : ''}
        <ul>
          ${group.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('\n')}
        </ul>
      `).join('\n')}
    </section>
  `).join('\n');
}
