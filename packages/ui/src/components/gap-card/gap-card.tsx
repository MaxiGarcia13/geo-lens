import type { Impact } from '@geo-lens/shared';
import { Card, CardContent, CardHeader } from '#/components/card/index.js';
import { cn } from '#/utils/cn.js';
import { ImpactBadge } from './impact-badge.js';

export interface GapCardProps {
  impact: Impact;
  impactLabel: string;
  problem: string;
  whatToDo: string;
  className?: string;
}

export function GapCard({
  impact,
  impactLabel,
  problem,
  whatToDo,
  className,
}: GapCardProps) {
  return (
    <Card className={cn('shadow-none', className)}>
      <CardHeader className="gap-4 p-4">
        <ImpactBadge impact={impact} label={impactLabel} className="w-fit" />
        <p className="text-base font-medium text-foreground">{problem}</p>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <p className="text-sm text-muted-foreground">{whatToDo}</p>
      </CardContent>
    </Card>
  );
}
