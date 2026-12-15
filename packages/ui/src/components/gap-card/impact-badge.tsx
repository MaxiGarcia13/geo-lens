import type { Impact } from '@geo-lens/shared';
import { cn } from '#/utils/cn.js';
import { impactContainerClass } from './impact-variants.js';

export interface ImpactBadgeProps {
  impact: Impact;
  label: string;
  className?: string;
}

export function ImpactBadge({ impact, label, className }: ImpactBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-1 text-xs font-medium',
        impactContainerClass(impact),
        className,
      )}
    >
      {label}
    </span>
  );
}
