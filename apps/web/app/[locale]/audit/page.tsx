import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { AuditShell } from '#/components/audit-shell.js';
import { isWebLocale } from '#/i18n/locales.js';
import { getWebMessages } from '#/i18n/messages.js';
import { AuditHomeScreen } from '#/screens/audit-home-screen.js';

export default async function AuditHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isWebLocale(locale)) {
    notFound();
  }

  const messages = getWebMessages(locale);

  return (
    <AuditShell locale={locale} landing={messages} audit={messages.audit}>
      <Suspense>
        <AuditHomeScreen locale={locale} messages={messages.audit} />
      </Suspense>
    </AuditShell>
  );
}
