import type { Finding } from './finding.js';
import { findingKind } from './finding-kind.js';

const MEASUREMENT_FINDING_IDS = new Set([
  'ai-probe-empty',
  'ai-category-missing',
]);

export function isSiteGapFinding(finding: Finding): boolean {
  if (findingKind(finding) === 'pass') {
    return false;
  }
  // Older audits stored visibility findings from model-memory probes.
  if (finding.dimensionId === 'ai-visibility') {
    return false;
  }
  return !MEASUREMENT_FINDING_IDS.has(finding.id);
}
