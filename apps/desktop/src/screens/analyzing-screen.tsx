import { cn } from '@geo-lens/ui';

export interface AnalyzingStep {
  id: string;
  label: string;
}

export interface AnalyzingScreenLabels {
  title: string;
  description: string;
}

export interface AnalyzingScreenProps {
  steps: AnalyzingStep[];
  activeStepId: string;
  labels: AnalyzingScreenLabels;
  className?: string;
}

export function AnalyzingScreen({
  steps,
  activeStepId,
  labels,
  className,
}: AnalyzingScreenProps) {
  const activeIndex = steps.findIndex((step) => step.id === activeStepId);

  return (
    <div className={cn('flex w-full max-w-xl flex-col gap-8', className)}>
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
          {labels.title}
        </h1>
        <p className="text-base text-muted-foreground">{labels.description}</p>
      </div>

      <ol className="flex flex-col gap-4">
        {steps.map((step, index) => {
          const done = activeIndex > index;
          const active = step.id === activeStepId;

          return (
            <li
              key={step.id}
              className={cn(
                'flex items-center gap-4 text-sm',
                active && 'font-medium text-foreground',
                done && 'text-muted-foreground',
                !active && !done && 'text-muted-foreground/70',
              )}
            >
              <span
                className={cn(
                  'flex size-8 shrink-0 items-center justify-center rounded-full border font-mono text-xs tabular-nums',
                  active && 'border-primary bg-primary text-primary-foreground',
                  done && 'border-success bg-success-container text-success-container-foreground',
                  !active && !done && 'border-border bg-muted',
                )}
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <span>{step.label}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
