import type { ScoreBand } from '@geo-lens/shared';
import type { ReactNode } from 'react';
import { scoreBandFromScore } from '@geo-lens/shared';
import { ScoreBandBadge } from '#/components/score-band-badge/index.js';
import { scoreBandTextClass } from '#/components/score-band-badge/score-band-variants.js';
import { cn } from '#/utils/cn.js';

export interface ScoreHeroProps {
  score: number;
  verdict: string;
  bandLabel: string;
  maxLabel?: string;
  band?: ScoreBand;
  children?: ReactNode;
  className?: string;
}

export function ScoreHero({
  score,
  verdict,
  bandLabel,
  maxLabel = '/ 100',
  band = scoreBandFromScore(score),
  children,
  className,
}: ScoreHeroProps) {
  return (
    <section className={cn('flex flex-col gap-4', className)}>
      <div className="flex flex-wrap items-end gap-4">
        <p
          className={cn(
            'font-display text-4xl font-extrabold tracking-tight tabular-nums sm:text-5xl',
            scoreBandTextClass(band),
          )}
        >
          <span>{score}</span>
          <span className="ml-2 font-mono text-base font-medium text-muted-foreground">
            {maxLabel}
          </span>
        </p>
        <ScoreBandBadge band={band} label={bandLabel} className="mb-2" />
      </div>
      <p className="max-w-xl text-base text-muted-foreground">{verdict}</p>
      {children}
    </section>
  );
}
