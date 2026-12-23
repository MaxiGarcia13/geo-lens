import type { WebLocale } from '#/i18n/locales.js';
import type { LandingMessages } from '#/i18n/types.js';
import { Card } from '@geo-lens/ui';
import { CircleAlert, CircleCheck } from 'lucide-react';
import { auditHomePath } from '#/utils/audit-paths.js';

const SAMPLE_SCORE = 84;

export interface LandingSnapshotCardProps {
  locale: WebLocale;
  messages: LandingMessages;
}

export function LandingSnapshotCard({ locale, messages }: LandingSnapshotCardProps) {
  const preview = messages.preview;

  return (
    <Card className="flex flex-col gap-6 p-6">
      <header className="flex items-start justify-between gap-4 border-b border-border pb-4">
        <div className="flex flex-col gap-1">
          <p className="font-display text-base font-semibold text-foreground">
            {preview.brand}
          </p>
          <p className="font-mono text-xs text-muted-foreground">{preview.url}</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-success-container px-3 py-1 text-xs font-medium text-success-container-foreground">
          <CircleCheck className="size-4" aria-hidden="true" />
          {preview.status}
        </span>
      </header>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-baseline sm:justify-between">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-medium tracking-wide text-muted-foreground">
            {preview.scoreLabel}
          </p>
          <p className="font-display text-5xl font-extrabold tracking-tight tabular-nums text-primary">
            {SAMPLE_SCORE}
            <span className="ml-2 font-display text-xl font-bold text-muted-foreground">
              {preview.maxLabel}
            </span>
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <p className="text-xs font-medium tracking-wide text-muted-foreground">
            {preview.briefLabel}
          </p>
          <p className="text-sm font-semibold text-foreground sm:max-w-40 sm:text-right">
            {preview.briefValue}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold text-foreground">{preview.gapsTitle}</p>
        <div className="flex items-start gap-2 rounded-md border border-border bg-muted p-4">
          <CircleCheck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
          <p className="text-sm text-foreground">{preview.gapReady}</p>
        </div>
        <div className="flex items-start gap-2 rounded-md border border-border bg-muted p-4">
          <CircleAlert className="mt-0.5 size-4 shrink-0 text-secondary" aria-hidden="true" />
          <p className="text-sm text-foreground">{preview.gapMissing}</p>
        </div>
      </div>

      <footer className="flex flex-col gap-2 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <p className="text-xs text-muted-foreground">{preview.topAction}</p>
        <a
          href={auditHomePath(locale)}
          className="shrink-0 text-xs font-semibold text-primary hover:underline"
        >
          {preview.cta}
        </a>
      </footer>
    </Card>
  );
}
