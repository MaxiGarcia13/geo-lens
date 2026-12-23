import type { ReactNode } from 'react';
import { cn } from '@geo-lens/ui';

export interface ResultSectionProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export function ResultSection({
  title,
  children,
  className,
}: ResultSectionProps) {
  return (
    <section className={cn('flex flex-col gap-4', className)}>
      <h2 className="font-display text-lg font-semibold text-foreground">
        {title}
      </h2>
      <div className="flex flex-col gap-4">
        {children}
      </div>
    </section>
  );
}
