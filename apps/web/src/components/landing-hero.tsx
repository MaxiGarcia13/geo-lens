import type { WebLocale } from '#/i18n/locales.js';
import type { LandingMessages } from '#/i18n/types.js';
import type { DesktopDownloads } from '#/utils/desktop-downloads.js';
import { DesktopDownloadLinks } from '#/components/desktop-download-links.js';
import { DownloadCta } from '#/components/download-cta.js';
import { LandingSnapshotCard } from '#/components/landing-snapshot-card.js';
import { WebCta } from '#/components/web-cta.js';
import { auditHomePath } from '#/utils/audit-paths.js';

export interface LandingHeroProps {
  locale: WebLocale;
  messages: LandingMessages;
  downloads: DesktopDownloads;
}

export function LandingHero({ locale, messages, downloads }: LandingHeroProps) {
  return (
    <section className="mx-auto grid w-full max-w-280 grid-cols-1 items-center gap-8 px-6 pt-16 pb-12 lg:grid-cols-12 lg:px-8">
      <div className="flex flex-col gap-6 lg:col-span-7">
        <p className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-primary">
          <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
          {messages.hero.tag}
        </p>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-balance text-foreground md:text-5xl">
          {messages.hero.title}
        </h1>
        <p className="max-w-prose text-base text-muted-foreground md:text-lg">
          {messages.hero.description}
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <WebCta
            href={auditHomePath(locale)}
            label={messages.hero.primaryCta}
            size="lg"
            icon
          />
          <DownloadCta
            downloads={downloads}
            label={messages.hero.secondaryCta}
            size="lg"
            variant="outline"
            icon
          />
        </div>
        <DesktopDownloadLinks downloads={downloads} messages={messages} />
        <p className="text-xs font-medium text-muted-foreground">{messages.hero.meta}</p>
      </div>
      <div className="lg:col-span-5">
        <LandingSnapshotCard locale={locale} messages={messages} />
      </div>
    </section>
  );
}
