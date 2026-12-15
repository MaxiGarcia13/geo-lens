import type { Finding } from './finding.js';

const MEASUREMENT_FINDING_IDS = new Set([
  'ai-probe-empty',
]);

export function isSiteGapFinding(finding: Finding): boolean {
  return !MEASUREMENT_FINDING_IDS.has(finding.id);
}
