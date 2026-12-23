import { brandFromUrl } from '@geo-lens/shared';
import { cn } from '@geo-lens/ui';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { useAuditorMessages } from '#/hooks/use-auditor-messages.js';
import { useAuditStore } from '#/stores/audit-store.js';
import {
  auditAnalyzingPath,
  auditHomePath,
  auditResultPath,
} from '#/utils/audit-paths.js';
import { localizeAuditError } from '#/utils/localize-audit-error.js';
import { HomeAuditForm } from './home-audit-form.js';
import { HomeRecentAudits } from './home-recent-audits.js';

export interface HomeScreenProps {
  className?: string;
}

export function HomeScreen({ className }: HomeScreenProps) {
  const { t } = useTranslation();
  const messages = useAuditorMessages();
  const navigate = useNavigate();
  const url = useAuditStore((state) => state.url);
  const brand = useAuditStore((state) => state.brand);
  const includeAiVisibility = useAuditStore((state) => state.includeAiVisibility);
  const selectedProviderIds = useAuditStore((state) => state.selectedProviderIds);
  const isRunning = useAuditStore((state) => state.isRunning);
  const auditError = useAuditStore((state) => state.auditError);
  const historyItems = useAuditStore((state) => state.historyItems);
  const historyLoaded = useAuditStore((state) => state.historyLoaded);
  const setUrl = useAuditStore((state) => state.setUrl);
  const setBrand = useAuditStore((state) => state.setBrand);
  const setIncludeAiVisibility = useAuditStore((state) => state.setIncludeAiVisibility);
  const setSelectedProviderIds = useAuditStore((state) => state.setSelectedProviderIds);
  const clearAuditError = useAuditStore((state) => state.clearAuditError);
  const runAudit = useAuditStore((state) => state.runAudit);
  const loadHistory = useAuditStore((state) => state.loadHistory);
  const openHistoryAudit = useAuditStore((state) => state.openHistoryAudit);

  useEffect(() => {
    void loadHistory();
  }, [loadHistory]);

  async function handleSubmit() {
    clearAuditError();
    if (brand.trim() === '' && url.trim() !== '') {
      setBrand(brandFromUrl(url.trim()));
    }
    void navigate(auditAnalyzingPath());
    const auditId = await runAudit();
    void navigate(auditId
      ? auditResultPath(auditId)
      : auditHomePath());
  }

  async function handleOpenRecent(id: string) {
    const opened = await openHistoryAudit(id);
    if (opened) {
      void navigate(auditResultPath(id));
    }
  }

  return (
    <div className={cn('flex w-full max-w-3xl flex-col gap-8', className)}>
      <div className="flex flex-col gap-2 text-center">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground">
          {t('shell.brand')}
        </h1>
        <p className="text-base text-muted-foreground">{messages.home.description}</p>
      </div>

      <HomeAuditForm
        url={url}
        brand={brand}
        includeAiVisibility={includeAiVisibility}
        selectedProviderIds={selectedProviderIds}
        disabled={isRunning}
        onUrlChange={setUrl}
        onBrandChange={setBrand}
        onIncludeAiVisibilityChange={setIncludeAiVisibility}
        onSelectedProviderIdsChange={setSelectedProviderIds}
        onSubmit={() => {
          void handleSubmit();
        }}
      />

      {auditError
        ? (
            <p className="text-sm text-destructive" role="alert">
              {localizeAuditError(auditError, messages, t('auditErrors.saveFailed'))}
            </p>
          )
        : null}

      <HomeRecentAudits
        items={historyItems}
        loaded={historyLoaded}
        onOpen={(id) => {
          void handleOpenRecent(id);
        }}
      />
    </div>
  );
}
