import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { LocaleDocument } from '#/components/locale-document.js';
import { isWebLocale, WEB_LOCALES } from '#/i18n/locales.js';
import { getLandingMessages } from '#/i18n/messages.js';

export function generateStaticParams() {
  return WEB_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isWebLocale(locale)) {
    return {};
  }

  const messages = getLandingMessages(locale);
  return {
    title: messages.meta.title,
    description: messages.meta.description,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isWebLocale(locale)) {
    notFound();
  }

  return <LocaleDocument locale={locale}>{children}</LocaleDocument>;
}
