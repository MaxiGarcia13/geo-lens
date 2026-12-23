import type { AuditMessages } from '#/i18n/types.js';

export interface AuditGuideScreenProps {
  messages: AuditMessages;
}

export function AuditGuideScreen({ messages }: AuditGuideScreenProps) {
  const guide = messages.guide;

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-8">
      <div className="flex flex-col gap-4">
        <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
          {guide.title}
        </h1>
        <p className="text-sm text-muted-foreground">{guide.intro}</p>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="font-display text-lg font-semibold text-foreground">
          {guide.siteReadinessTitle}
        </h2>
        <p className="text-sm text-muted-foreground">{guide.siteReadinessBody}</p>
        <ul className="flex list-disc flex-col gap-2 pl-6 text-sm text-foreground">
          {guide.siteChecks.map((check) => (
            <li key={check}>{check}</li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="font-display text-lg font-semibold text-foreground">
          {guide.overallTitle}
        </h2>
        <p className="text-sm text-muted-foreground">{guide.overallBody}</p>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="font-display text-lg font-semibold text-foreground">
          {guide.gapsTitle}
        </h2>
        <p className="text-sm text-muted-foreground">{guide.gapsBody}</p>
      </div>
    </section>
  );
}
