export const DIMENSION_IDS = ['site-readiness', 'ai-visibility'] as const;

export type DimensionId = (typeof DIMENSION_IDS)[number];

export const MVP_ALWAYS_ON_DIMENSION_IDS = ['site-readiness'] as const satisfies readonly DimensionId[];

export const MVP_OPTIONAL_DIMENSION_IDS = ['ai-visibility'] as const satisfies readonly DimensionId[];
