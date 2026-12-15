import type { HTMLAttributes } from 'react';
import { cn } from '#/utils/cn.js';

export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex items-center gap-2 p-6 pt-0', className)} {...props} />;
}
