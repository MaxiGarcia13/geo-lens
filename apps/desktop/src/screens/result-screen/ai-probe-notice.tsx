import { cn } from '@geo-lens/ui';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

export type AiMeasurementFindingId = 'ai-probe-empty' | 'ai-category-missing';

export interface AiProbeNoticeProps {
  findingId: AiMeasurementFindingId;
  className?: string;
}

export function AiProbeNotice({ findingId: copyKey, className }: AiProbeNoticeProps) {
  const { t } = useTranslation();

  return (
    <aside
      role="status"
      className={cn(
        'flex w-full flex-col gap-2 rounded-md border border-border bg-muted/60 p-4',
        className,
      )}
    >
      <p className="text-sm font-medium text-foreground">
        {t(`findings.${copyKey}.problem`)}
      </p>
      <p className="text-sm text-muted-foreground">
        {t(`findings.${copyKey}.whatToDo`)}
      </p>
      {copyKey === 'ai-probe-empty'
        ? (
            <Link
              to="/settings/api-keys"
              className="w-fit text-sm font-medium text-primary underline underline-offset-2 transition-colors duration-100 ease-out hover:text-primary/80"
            >
              {t('result.aiProbeKeysLink')}
            </Link>
          )
        : null}
    </aside>
  );
}
