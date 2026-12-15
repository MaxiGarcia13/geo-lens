export function compositeScore(siteScore: number, aiScore: number | null): number {
  // AI visibility is omitted from the composite when no keys/probes ran.
  if (aiScore == null) {
    return siteScore;
  }
  return Math.round(siteScore * 0.7 + aiScore * 0.3);
}
