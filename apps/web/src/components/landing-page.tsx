import type { WebLocale } from '#/i18n/locales.js';
import type { LandingMessages } from '#/i18n/types.js';
import { LandingBanner } from '#/components/landing-banner.js';
import { LandingBento } from '#/components/landing-bento.js';
import { LandingFooter } from '#/components/landing-footer.js';
import { LandingHeader } from '#/components/landing-header.js';
import { LandingHero } from '#/components/landing-hero.js';

export interface LandingPageProps {
  locale: WebLocale;
  messages: LandingMessages;
}

export function LandingPage({ locale, messages }: LandingPageProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      <LandingHeader locale={locale} messages={messages} />
      <main className="flex flex-1 flex-col">
        <LandingHero locale={locale} messages={messages} />
        <LandingBento messages={messages} />
        <LandingBanner locale={locale} messages={messages} />
      </main>
      <LandingFooter locale={locale} messages={messages} />
    </div>
  );
}
