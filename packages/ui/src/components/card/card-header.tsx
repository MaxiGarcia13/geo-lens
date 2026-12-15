import type { HTMLAttributes } from 'react';
import { cn } from '#/utils/cn.js';

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col gap-2 p-6', className)} {...props} />;
}
