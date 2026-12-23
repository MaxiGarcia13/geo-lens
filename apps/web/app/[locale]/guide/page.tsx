import { notFound } from 'next/navigation';
import { AuditShell } from '#/components/audit-shell.js';
import { isWebLocale } from '#/i18n/locales.js';
import { getWebMessages } from '#/i18n/messages.js';
import { AuditGuideScreen } from '#/screens/audit-guide-screen.js';

export default async function AuditGuidePage({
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
      <AuditGuideScreen messages={messages.audit} />
    </AuditShell>
  );
}
