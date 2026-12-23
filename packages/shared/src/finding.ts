import type { DimensionId } from './dimension-id.js';
import type { Impact } from './impact.js';

export const FINDING_KINDS = ['gap', 'pass'] as const;

export type FindingKind = (typeof FINDING_KINDS)[number];

export const FINDING_STATUSES = ['pending', 'done'] as const;

export type FindingStatus = (typeof FINDING_STATUSES)[number];

export interface Finding {
  id: string;
  dimensionId: DimensionId;
  impact: Impact;
  problem: string;
  whatToDo: string;
  status: FindingStatus;
  kind: FindingKind;
  // Model-generated or variable text interpolated into localized copy.
  detail?: string;
}
