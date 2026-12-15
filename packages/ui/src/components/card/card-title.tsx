import type { HTMLAttributes } from 'react';
import { cn } from '#/utils/cn.js';

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn('font-display text-lg leading-none font-semibold', className)}
      {...props}
    />
  );
}
