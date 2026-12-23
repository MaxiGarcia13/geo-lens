import type { LandingMessages } from '#/i18n/types.js';
import type { DesktopDownloads } from '#/utils/desktop-downloads.js';
import { Card } from '@geo-lens/ui';
import { ClipboardCheck, Database, FileText } from 'lucide-react';
import { DesktopDownloadLinks } from '#/components/desktop-download-links.js';

export interface LandingBentoProps {
  messages: LandingMessages;
  downloads: DesktopDownloads;
}

export function LandingBento({ messages, downloads }: LandingBentoProps) {
  const bento = messages.bento;

  return (
    <section
      id="how-it-works"
      className="mx-auto flex w-full max-w-280 scroll-mt-20 flex-col gap-6 px-6 py-12 lg:px-8"
    >
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <Card className="flex flex-col justify-between gap-6 p-6 shadow-none lg:col-span-7">
          <div className="flex flex-col gap-2">
            <h2 className="font-display text-xl font-bold tracking-tight text-foreground">
              {bento.clarityTitle}
            </h2>
            <p className="max-w-prose text-sm text-muted-foreground">{bento.clarityBody}</p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2 rounded-md border border-border bg-muted p-4">
              <ClipboardCheck className="size-5 text-primary" aria-hidden="true" />
              <h3 className="font-display text-base font-semibold text-foreground">
                {bento.readinessTitle}
              </h3>
              <p className="text-sm text-muted-foreground">{bento.readinessBody}</p>
            </div>
            <div className="flex flex-col gap-2 rounded-md border border-border bg-muted p-4">
              <FileText className="size-5 text-primary" aria-hidden="true" />
              <h3 className="font-display text-base font-semibold text-foreground">
                {bento.briefTitle}
              </h3>
              <p className="text-sm text-muted-foreground">{bento.briefBody}</p>
            </div>
          </div>
        </Card>

        <Card
          id="desktop-mcp"
          className="flex scroll-mt-20 flex-col justify-between gap-6 p-6 shadow-none lg:col-span-5"
        >
          <div className="flex flex-col gap-2">
            <h2 className="font-display text-xl font-bold tracking-tight text-foreground">
              {bento.desktopTitle}
            </h2>
            <p className="text-sm text-muted-foreground">{bento.desktopBody}</p>
          </div>
          <div className="flex items-center justify-between gap-4 rounded-md border border-border bg-muted p-4">
            <div className="flex items-center gap-2">
              <Database className="size-5 text-primary" aria-hidden="true" />
              <div className="flex flex-col">
                <p className="text-sm font-semibold text-foreground">{bento.sqliteTitle}</p>
                <p className="text-xs text-muted-foreground">{bento.sqliteBody}</p>
              </div>
            </div>
            <span className="size-2 shrink-0 rounded-full bg-success" aria-hidden="true" />
          </div>
          <DesktopDownloadLinks downloads={downloads} messages={messages} />
        </Card>
      </div>
    </section>
  );
}
