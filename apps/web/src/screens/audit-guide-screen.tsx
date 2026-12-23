import type { AuditMessages } from '#/i18n/types.js';
import { GuideScoresView } from '@geo-lens/auditor';

export interface AuditGuideScreenProps {
  messages: AuditMessages;
}

export function AuditGuideScreen({ messages }: AuditGuideScreenProps) {
  return (
    <GuideScoresView
      messages={messages}
      overallBody={messages.guide.overallBody}
    />
  );
}
