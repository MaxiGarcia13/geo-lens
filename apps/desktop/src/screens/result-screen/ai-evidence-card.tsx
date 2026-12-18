import type { AiEvidence } from '@geo-lens/shared';
import { Card, CardContent, CardHeader, cn } from '@geo-lens/ui';
import { useTranslation } from 'react-i18next';

export interface AiEvidenceCardProps {
  evidence: AiEvidence;
  className?: string;
}

export function AiEvidenceCard({ evidence, className }: AiEvidenceCardProps) {
  const { t } = useTranslation();

  return (
    <Card className={cn('shadow-none', className)}>
      <CardHeader className="gap-2 p-4">
        <p className="text-sm font-medium text-foreground">{evidence.providerLabel}</p>
        <p className="font-mono text-xs text-muted-foreground">
          {evidence.brandMentioned
            ? t('result.evidence.brandMentioned')
            : t('result.evidence.brandNotMentioned')}
          {' · '}
          {evidence.domainCited
            ? t('result.evidence.domainCited')
            : t('result.evidence.domainNotCited')}
        </p>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 p-4 pt-0">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-medium text-muted-foreground">
            {t('result.evidence.promptLabel')}
          </p>
          <p className="text-sm text-foreground">{evidence.prompt}</p>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-xs font-medium text-muted-foreground">
            {t('result.evidence.answerLabel')}
          </p>
          <p className="whitespace-pre-wrap text-sm text-muted-foreground">
            {evidence.answerSnippet}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
