import { notFound } from 'next/navigation';
import { AuditShell } from '#/components/audit-shell.js';
import { isWebLocale } from '#/i18n/locales.js';
import { getWebMessages } from '#/i18n/messages.js';
import { AuditResultScreen } from '#/screens/audit-result-screen.js';

export default async function AuditResultPage({
  params,
}: {
  params: Promise<{ locale: string; auditId: string }>;
}) {
  const { locale, auditId } = await params;
  if (!isWebLocale(locale)) {
    notFound();
  }

  const messages = getWebMessages(locale);

  return (
    <AuditShell locale={locale} landing={messages} audit={messages.audit}>
      <AuditResultScreen
        locale={locale}
        auditId={auditId}
        messages={messages.audit}
      />
    </AuditShell>
  );
}
