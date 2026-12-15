import type { ScoreBand } from '@geo-lens/shared';
import { cn } from '#/utils/cn.js';
import { scoreBandContainerClass, scoreBandFillClass } from './score-band-variants.js';

export interface ScoreBandBadgeProps {
  band: ScoreBand;
  label: string;
  className?: string;
}

export function ScoreBandBadge({ band, label, className }: ScoreBandBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-2 py-1 text-xs font-medium',
        scoreBandContainerClass(band),
        className,
      )}
    >
      <span
        className={cn('size-2 rounded-full', scoreBandFillClass(band))}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}
