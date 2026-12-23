import { notFound } from 'next/navigation';
import { LandingPage } from '#/components/landing-page.js';
import { isWebLocale } from '#/i18n/locales.js';
import { getLandingMessages } from '#/i18n/messages.js';
import { loadDesktopDownloads } from '#/utils/load-desktop-downloads.js';

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isWebLocale(locale)) {
    notFound();
  }

  return (
    <LandingPage
      locale={locale}
      messages={getLandingMessages(locale)}
      downloads={await loadDesktopDownloads()}
    />
  );
}
