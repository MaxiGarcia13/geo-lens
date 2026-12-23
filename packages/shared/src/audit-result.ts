import type { AiEvidence } from './ai-evidence.js';
import type { AuditInput } from './audit-input.js';
import type { DimensionScore } from './dimension-score.js';
import type { Finding } from './finding.js';
import type { PageBrief } from './page-brief.js';

export interface AuditResult {
  id?: string;
  input: AuditInput;
  score: number;
  verdict: string;
  dimensions: DimensionScore[];
  findings: Finding[];
  aiEvidence?: AiEvidence[];
  pageBrief?: PageBrief;
  shareablePrompts?: string[];
  createdAt: string;
}
