import type { AiEvidence } from '@geo-lens/shared';
import { Card, CardContent, CardHeader, cn } from '@geo-lens/ui';

export interface AiEvidenceCardLabels {
  promptLabel: string;
  answerLabel: string;
  brandMentioned: string;
  brandNotMentioned: string;
  domainCited: string;
  domainNotCited: string;
}

export interface AiEvidenceCardProps {
  evidence: AiEvidence;
  labels: AiEvidenceCardLabels;
  className?: string;
}

export function AiEvidenceCard({
  evidence,
  labels,
  className,
}: AiEvidenceCardProps) {
  return (
    <Card className={cn('shadow-none', className)}>
      <CardHeader className="gap-2 p-4">
        <p className="text-sm font-medium text-foreground">{evidence.providerLabel}</p>
        <p className="font-mono text-xs text-muted-foreground">
          {evidence.brandMentioned ? labels.brandMentioned : labels.brandNotMentioned}
          {' · '}
          {evidence.domainCited ? labels.domainCited : labels.domainNotCited}
        </p>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 p-4 pt-0">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-medium text-muted-foreground">{labels.promptLabel}</p>
          <p className="text-sm text-foreground">{evidence.prompt}</p>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-xs font-medium text-muted-foreground">{labels.answerLabel}</p>
          <p className="text-sm text-muted-foreground">{evidence.answerSnippet}</p>
        </div>
      </CardContent>
    </Card>
  );
}
