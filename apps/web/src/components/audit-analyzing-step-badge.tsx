import { cn } from '@geo-lens/ui';

export interface AuditAnalyzingStepBadgeProps {
  index: number;
  active: boolean;
  done: boolean;
}

export function AuditAnalyzingStepBadge({
  index,
  active,
  done,
}: AuditAnalyzingStepBadgeProps) {
  return (
    <span className="relative flex size-8 shrink-0 items-center justify-center">
      {active
        ? (
            <>
              <span
                className="absolute inset-0 rounded-full border-2 border-primary/20"
                aria-hidden="true"
              />
              <span
                className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary motion-safe:animate-spin motion-reduce:border-primary"
                aria-hidden="true"
              />
            </>
          )
        : null}
      <span
        className={cn(
          'relative flex size-8 items-center justify-center rounded-full border font-mono text-xs tabular-nums',
          active && 'border-transparent text-primary',
          done && 'border-success bg-success-container text-success-container-foreground',
          !active && !done && 'border-border bg-muted',
        )}
        aria-hidden="true"
      >
        {index + 1}
      </span>
    </span>
  );
}
