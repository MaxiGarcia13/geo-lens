import type { HTMLAttributes } from 'react';
import { cn } from '#/utils/cn.js';

export interface SegmentedControlProps extends HTMLAttributes<HTMLDivElement> {
  groupLabel: string;
}

export function SegmentedControl({
  groupLabel,
  className,
  children,
  ...props
}: SegmentedControlProps) {
  return (
    <div
      role="group"
      aria-label={groupLabel}
      className={cn(
        'inline-flex items-center rounded-md border border-border bg-muted p-0.5',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
