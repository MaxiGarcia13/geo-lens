import type { AiEvidence } from './ai-evidence.js';
import type { AuditInput } from './audit-input.js';
import type { DimensionScore } from './dimension-score.js';
import type { Finding } from './finding.js';

export interface AuditResult {
  id?: string;
  input: AuditInput;
  score: number;
  verdict: string;
  dimensions: DimensionScore[];
  findings: Finding[];
  aiEvidence?: AiEvidence[];
  createdAt: string;
}
