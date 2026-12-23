import type { ReactNode } from 'react';
import type { AuditorMessages } from '#/copy/types.js';
import { cn } from '@geo-lens/ui';
import { AnalyzingStepBadge } from '#/components/analyzing-step-badge.js';

export type AnalyzingStepId = 'crawl' | 'score' | 'brief';

export interface AnalyzingViewProps {
  messages: AuditorMessages;
  stepIds: readonly AnalyzingStepId[];
  activeStepId: AnalyzingStepId;
  backButton?: ReactNode;
  className?: string;
}

export function AnalyzingView({
  messages,
  stepIds,
  activeStepId,
  backButton,
  className,
}: AnalyzingViewProps) {
  const activeIndex = stepIds.indexOf(activeStepId);

  return (
    <div className={cn('mx-auto flex w-full max-w-xl flex-col gap-4', className)}>
      {backButton}
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
            {messages.analyzing.title}
          </h1>
          <p className="text-base text-muted-foreground">{messages.analyzing.description}</p>
        </div>

        <ol className="flex flex-col gap-4">
          {stepIds.map((stepId, index) => {
            const done = activeIndex > index;
            const active = stepId === activeStepId;

            return (
              <li
                key={stepId}
                className={cn(
                  'flex items-center gap-4 text-sm',
                  active && 'font-medium text-foreground',
                  done && 'text-muted-foreground',
                  !active && !done && 'text-muted-foreground/70',
                )}
              >
                <AnalyzingStepBadge
                  index={index}
                  active={active}
                  done={done}
                />
                <span>{messages.analyzing.steps[stepId]}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
