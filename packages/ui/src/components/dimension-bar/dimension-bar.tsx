import { scoreBandFromScore } from '@geo-lens/shared';
import { scoreBandFillClass } from '#/components/score-band-badge/score-band-variants.js';
import { cn } from '#/utils/cn.js';

export interface DimensionBarProps {
  label: string;
  score: number;
  className?: string;
}

export function DimensionBar({ label, score, className }: DimensionBarProps) {
  const clamped = Math.min(100, Math.max(0, score));
  const band = scoreBandFromScore(clamped);

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-sm font-medium text-foreground">{label}</span>
        <span className="font-mono text-sm text-muted-foreground tabular-nums">
          {clamped}
        </span>
      </div>
      <div
        className="h-2 overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <div
          className={cn(
            'h-full rounded-full transition-[width] duration-200 ease-out',
            scoreBandFillClass(band),
          )}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
