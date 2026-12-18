import type { FindingKind } from './finding.js';

export function findingKind(finding: { kind?: FindingKind }): FindingKind {
  // Older SQLite audits omit kind; treat as gap.
  return finding.kind ?? 'gap';
}
