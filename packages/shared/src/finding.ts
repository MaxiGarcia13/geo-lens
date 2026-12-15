import type { DimensionId } from './dimension-id.js';
import type { Impact } from './impact.js';

export const FINDING_STATUSES = ['pending', 'done'] as const;

export type FindingStatus = (typeof FINDING_STATUSES)[number];

export interface Finding {
  id: string;
  dimensionId: DimensionId;
  impact: Impact;
  problem: string;
  whatToDo: string;
  status: FindingStatus;
}
