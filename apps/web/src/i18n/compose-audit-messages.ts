import type { AuditorMessages } from '@geo-lens/auditor';
import type { AuditMessages } from './types.js';

export interface WebAuditExtras {
  landing: string;
  navLabel: string;
  recentTitle: string;
  overallBody: string;
  actionPlanCta: string;
  newAuditCta: string;
  missing: string;
  backToResult: string;
  historyDescription: string;
  invalidUrl: string;
  unreachable: string;
  timeout: string;
  http: string;
  notHtml: string;
  blockedUrl: string;
}

export function composeAuditMessages(
  auditor: AuditorMessages,
  extras: WebAuditExtras,
): AuditMessages {
  return {
    ...auditor,
    shell: {
      ...auditor.shell,
      landing: extras.landing,
      navLabel: extras.navLabel,
    },
    home: {
      ...auditor.home,
      recentTitle: extras.recentTitle,
    },
    guide: {
      ...auditor.guide,
      overallBody: extras.overallBody,
    },
    result: {
      ...auditor.result,
      actionPlanCta: extras.actionPlanCta,
      newAuditCta: extras.newAuditCta,
      missing: extras.missing,
    },
    actionPlan: {
      ...auditor.actionPlan,
      backToResult: extras.backToResult,
    },
    history: {
      ...auditor.history,
      description: extras.historyDescription,
    },
    errors: {
      ...auditor.errors,
      invalidUrl: extras.invalidUrl,
      unreachable: extras.unreachable,
      timeout: extras.timeout,
      http: extras.http,
      notHtml: extras.notHtml,
      blockedUrl: extras.blockedUrl,
    },
  };
}
