import type { DimensionId } from './dimension-id.js';

export interface DimensionScore {
  id: DimensionId;
  score: number | null;
}
