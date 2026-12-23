import type { WebLocale } from '#/i18n/locales.js';
import type { LandingMessages } from '#/i18n/types.js';
import { WebCta } from '#/components/web-cta.js';
import { auditHomePath } from '#/utils/audit-paths.js';

export interface LandingBannerProps {
  locale: WebLocale;
  messages: LandingMessages;
}

export function LandingBanner({ locale, messages }: LandingBannerProps) {
  return (
    <section
      id="web-app"
      className="mx-auto w-full max-w-280 scroll-mt-20 px-6 pb-12 lg:px-8"
    >
      <div className="flex flex-col items-start justify-between gap-6 rounded-lg border border-border bg-muted p-6 md:flex-row md:items-center">
        <div className="flex max-w-prose flex-col gap-2">
          <h2 className="font-display text-xl font-bold tracking-tight text-foreground">
            {messages.banner.title}
          </h2>
          <p className="text-sm text-muted-foreground">{messages.banner.description}</p>
        </div>
        <WebCta
          href={auditHomePath(locale)}
          label={messages.banner.cta}
          size="lg"
          icon
        />
      </div>
    </section>
  );
}
