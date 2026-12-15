import type { HTMLAttributes } from 'react';
import { cn } from '#/utils/cn.js';

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-lg border border-border bg-card text-card-foreground shadow-md',
        className,
      )}
      {...props}
    />
  );
}
