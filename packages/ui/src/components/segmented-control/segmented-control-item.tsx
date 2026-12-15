import type { ButtonHTMLAttributes } from 'react';
import { cn } from '#/utils/cn.js';

export interface SegmentedControlItemProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  pressed: boolean;
}

export function SegmentedControlItem({
  pressed,
  className,
  type = 'button',
  children,
  ...props
}: SegmentedControlItemProps) {
  return (
    <button
      type={type}
      aria-pressed={pressed}
      className={cn(
        'rounded-sm px-2 py-1 text-xs font-medium transition-colors duration-100 ease-out',
        pressed
          ? 'bg-card text-primary shadow-sm'
          : 'text-muted-foreground hover:text-foreground',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
