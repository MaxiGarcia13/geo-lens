import { brandFromUrl } from '@geo-lens/shared';
import { cn } from '@geo-lens/ui';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { useAuditStore } from '#/stores/audit-store.js';
import {
  auditAnalyzingPath,
  auditHomePath,
  auditResultPath,
} from '#/utils/audit-paths.js';
import { HomeAiOptionsForm } from './home-ai-options-form.js';
import { HomeRecentAudits } from './home-recent-audits.js';
import { HomeUrlForm } from './home-url-form.js';

type HomeStep = 'url' | 'options';

export interface HomeScreenProps {
  className?: string;
}

export function HomeScreen({ className }: HomeScreenProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [step, setStep] = useState<HomeStep>('url');
  const url = useAuditStore((state) => state.url);
  const brand = useAuditStore((state) => state.brand);
  const region = useAuditStore((state) => state.region);
  const includeAiVisibility = useAuditStore((state) => state.includeAiVisibility);
  const isRunning = useAuditStore((state) => state.isRunning);
  const auditError = useAuditStore((state) => state.auditError);
  const historyItems = useAuditStore((state) => state.historyItems);
  const historyLoaded = useAuditStore((state) => state.historyLoaded);
  const setUrl = useAuditStore((state) => state.setUrl);
  const setBrand = useAuditStore((state) => state.setBrand);
  const setRegion = useAuditStore((state) => state.setRegion);
  const setIncludeAiVisibility = useAuditStore((state) => state.setIncludeAiVisibility);
  const clearAuditError = useAuditStore((state) => state.clearAuditError);
  const runAudit = useAuditStore((state) => state.runAudit);
  const loadHistory = useAuditStore((state) => state.loadHistory);
  const openHistoryAudit = useAuditStore((state) => state.openHistoryAudit);

  useEffect(() => {
    void loadHistory();
  }, [loadHistory]);

  async function handleSubmit() {
    clearAuditError();
    void navigate(auditAnalyzingPath());
    const auditId = await runAudit();
    void navigate(auditId
      ? auditResultPath(auditId)
      : auditHomePath());
    setStep('url');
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
        <p className="text-base text-muted-foreground">{t('home.description')}</p>
      </div>

      {step === 'url'
        ? (
            <HomeUrlForm
              url={url}
              disabled={isRunning}
              onUrlChange={setUrl}
              onContinue={() => {
                clearAuditError();
                if (brand.trim() === '') {
                  setBrand(brandFromUrl(url.trim()));
                }
                setStep('options');
              }}
            />
          )
        : (
            <HomeAiOptionsForm
              url={url}
              brand={brand}
              region={region}
              includeAiVisibility={includeAiVisibility}
              disabled={isRunning}
              onBrandChange={setBrand}
              onRegionChange={setRegion}
              onIncludeAiVisibilityChange={(include) => {
                setIncludeAiVisibility(include);
                if (include && brand.trim() === '') {
                  setBrand(brandFromUrl(url.trim()));
                }
              }}
              onBack={() => setStep('url')}
              onSubmit={() => {
                void handleSubmit();
              }}
            />
          )}

      {auditError
        ? (
            <p className="text-sm text-destructive" role="alert">
              {t('auditError')}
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
