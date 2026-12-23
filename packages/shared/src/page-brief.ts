export const POSITIONING_MATCHES = ['match', 'partial', 'mismatch'] as const;

export type PositioningMatch = (typeof POSITIONING_MATCHES)[number];

export interface PageBrief {
  providerLabel: string;
  category: string;
  whatItIs: string;
  audience: string;
  offerings: string[];
  location: string | null;
  keyClaims: string[];
  answerableQuestions: string[];
  missingInfo: string[];
  positioningMatch: PositioningMatch | null;
  positioningGap: string | null;
}
