import { notFound } from 'next/navigation';
import { AuditShell } from '#/components/audit-shell.js';
import { isWebLocale } from '#/i18n/locales.js';
import { getWebMessages } from '#/i18n/messages.js';
import { AuditHistoryScreen } from '#/screens/audit-history-screen.js';

export default async function AuditHistoryPage({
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
      <AuditHistoryScreen locale={locale} messages={messages.audit} />
    </AuditShell>
  );
}
