import { Card, CardContent, CardHeader } from '#/components/card/index.js';
import { cn } from '#/utils/cn.js';

export interface PassCardProps {
  summary: string;
  detail: string;
  className?: string;
}

export function PassCard({
  summary,
  detail,
  className,
}: PassCardProps) {
  return (
    <Card className={cn('shadow-none', className)}>
      <CardHeader className="gap-2 p-4">
        <p className="text-base font-medium text-foreground">{summary}</p>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <p className="text-sm text-muted-foreground">{detail}</p>
      </CardContent>
    </Card>
  );
}
