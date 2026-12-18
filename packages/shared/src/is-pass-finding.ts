import type { Finding } from './finding.js';
import { findingKind } from './finding-kind.js';

export function isPassFinding(finding: Finding): boolean {
  return findingKind(finding) === 'pass';
}
