import type { AuditResult } from '@geo-lens/shared';
import { useTranslation } from 'react-i18next';
import { ResultSection } from './result-section.js';
import { ShareablePromptRow } from './shareable-prompt-row.js';

export interface TryItYourselfSectionProps {
  result: AuditResult;
  className?: string;
}

export function TryItYourselfSection({ result, className }: TryItYourselfSectionProps) {
  const { t } = useTranslation();
  const prompts = result.shareablePrompts ?? [];
  const hasPrompts = prompts.length > 0;

  return (
    <ResultSection title={t('result.tryYourself.title')} className={className}>
      {hasPrompts
        ? (
            <>
              <p className="text-sm text-muted-foreground">{t('result.tryYourself.description')}</p>
              <ul className="flex flex-col gap-4">
                {prompts.map((prompt) => (
                  <ShareablePromptRow key={prompt} prompt={prompt} />
                ))}
              </ul>
            </>
          )
        : (
            <p className="text-sm text-muted-foreground" role="status">
              {t('result.tryYourself.missingCategory')}
            </p>
          )}
    </ResultSection>
  );
}
