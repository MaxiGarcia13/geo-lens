import type { HTMLAttributes } from 'react';
import { cn } from '#/utils/cn.js';

export function CardDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-sm text-muted-foreground', className)} {...props} />;
}
