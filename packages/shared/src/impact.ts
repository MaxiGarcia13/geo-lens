export const IMPACT_LEVELS = ['high', 'medium', 'low'] as const;

export type Impact = (typeof IMPACT_LEVELS)[number];
