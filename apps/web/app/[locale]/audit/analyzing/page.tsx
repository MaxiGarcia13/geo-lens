import { notFound } from 'next/navigation';
import { AuditShell } from '#/components/audit-shell.js';
import { isWebLocale } from '#/i18n/locales.js';
import { getWebMessages } from '#/i18n/messages.js';
import { AuditAnalyzingScreen } from '#/screens/audit-analyzing-screen.js';

export default async function AuditAnalyzingPage({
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
      <AuditAnalyzingScreen locale={locale} messages={messages.audit} />
    </AuditShell>
  );
}
