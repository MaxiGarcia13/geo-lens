import type { LlmProviderId } from '@geo-lens/analysis';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  cn,
  Input,
  Label,
  StatusChip,
} from '@geo-lens/ui';
import { useEffect, useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { useSettingsStore } from '#/stores/settings-store.js';
import {
  listConfiguredLlmProviders,
  providerLabel,
} from '#/utils/configured-llm-providers.js';

export interface HomeAuditFormProps {
  url: string;
  brand: string;
  includeAiVisibility: boolean;
  selectedProviderIds: LlmProviderId[];
  disabled: boolean;
  onUrlChange: (url: string) => void;
  onBrandChange: (brand: string) => void;
  onIncludeAiVisibilityChange: (include: boolean) => void;
  onSelectedProviderIdsChange: (providerIds: LlmProviderId[]) => void;
  onSubmit: () => void;
}

export function HomeAuditForm({
  url,
  brand,
  includeAiVisibility,
  selectedProviderIds,
  disabled,
  onUrlChange,
  onBrandChange,
  onIncludeAiVisibilityChange,
  onSelectedProviderIdsChange,
  onSubmit,
}: HomeAuditFormProps) {
  const { t } = useTranslation();
  const hydrated = useSettingsStore((state) => state.hydrated);
  const openaiApiKey = useSettingsStore((state) => state.openaiApiKey);
  const anthropicApiKey = useSettingsStore((state) => state.anthropicApiKey);
  const geminiApiKey = useSettingsStore((state) => state.geminiApiKey);
  const grokApiKey = useSettingsStore((state) => state.grokApiKey);
  const groqApiKey = useSettingsStore((state) => state.groqApiKey);
  const openRouterApiKey = useSettingsStore((state) => state.openRouterApiKey);
  const [configuredProviderIds, setConfiguredProviderIds] = useState<LlmProviderId[]>(
    [],
  );

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    const nextConfigured = listConfiguredLlmProviders();
    setConfiguredProviderIds(nextConfigured);

    if (includeAiVisibility && nextConfigured.length === 0) {
      onIncludeAiVisibilityChange(false);
    }

    const kept = selectedProviderIds.filter((id) => nextConfigured.includes(id));
    // When AI is on and selection was cleared by a removed key, reselect all configured.
    // When AI is off, only prune — do not re-fill after the user unchecks the last provider.
    const nextSelected = includeAiVisibility
      ? (kept.length > 0
          ? kept
          : nextConfigured)
      : kept;
    if (!idsEqual(nextSelected, selectedProviderIds)) {
      onSelectedProviderIdsChange(nextSelected);
    }
  }, [
    hydrated,
    openaiApiKey,
    anthropicApiKey,
    geminiApiKey,
    grokApiKey,
    groqApiKey,
    openRouterApiKey,
    includeAiVisibility,
    selectedProviderIds,
    onIncludeAiVisibilityChange,
    onSelectedProviderIdsChange,
  ]);

  const hasConfiguredProviders = configuredProviderIds.length > 0;
  const aiCheckboxDisabled = disabled || !hydrated || !hasConfiguredProviders;
  const providersRequiredMissing = includeAiVisibility
    && selectedProviderIds.length === 0;
  const canSubmit = url.trim() !== ''
    && !providersRequiredMissing;

  function handleIncludeAiChange(checked: boolean) {
    if (checked && !hasConfiguredProviders) {
      return;
    }

    onIncludeAiVisibilityChange(checked);
    if (checked) {
      onSelectedProviderIdsChange(configuredProviderIds);
    }
  }

  function handleProviderToggle(providerId: LlmProviderId, checked: boolean) {
    const next = checked
      ? [
          ...new Set([...selectedProviderIds, providerId]),
        ]
      : selectedProviderIds.filter((id) => id !== providerId);

    onSelectedProviderIdsChange(next);
    if (next.length === 0) {
      onIncludeAiVisibilityChange(false);
    }
  }

  return (
    <Card>
      <CardHeader className="gap-2 p-6">
        <CardTitle>{t('home.title')}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-6 p-6 pt-0">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="home-brand">{t('home.brandLabel')}</Label>
            <Input
              id="home-brand"
              value={brand}
              placeholder={t('home.brandPlaceholder')}
              autoComplete="organization"
              onChange={(event) => onBrandChange(event.target.value)}
            />
            <p className="text-sm text-muted-foreground">{t('home.brandHint')}</p>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="home-url">{t('home.urlLabel')}</Label>
            <Input
              id="home-url"
              type="url"
              value={url}
              placeholder={t('home.urlPlaceholder')}
              autoComplete="url"
              onChange={(event) => onUrlChange(event.target.value)}
            />
            <p className="text-sm text-muted-foreground">{t('home.urlHint')}</p>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-md border border-border bg-muted/40 p-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <label
              htmlFor="home-include-ai"
              className={cn(
                'flex min-w-0 flex-1 items-start gap-2 text-sm text-foreground',
                aiCheckboxDisabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
              )}
            >
              <input
                id="home-include-ai"
                type="checkbox"
                checked={includeAiVisibility}
                disabled={aiCheckboxDisabled}
                onChange={(event) => handleIncludeAiChange(event.target.checked)}
                className="mt-0.5 size-4 shrink-0 rounded-sm border border-input accent-primary disabled:cursor-not-allowed"
              />
              <span className="flex min-w-0 flex-col gap-2">
                <span className="font-medium">{t('home.includeAiTitle')}</span>
                <span className="text-muted-foreground">{t('home.includeAiDescription')}</span>
              </span>
            </label>

            {hydrated && hasConfiguredProviders
              ? (
                  <StatusChip
                    label={t(
                      configuredProviderIds.length === 1
                        ? 'home.keysReadyOne'
                        : 'home.keysReadyOther',
                      { count: configuredProviderIds.length },
                    )}
                    ready
                  />
                )
              : null}
          </div>

          {!hydrated
            ? null
            : hasConfiguredProviders
              ? (
                  includeAiVisibility
                    ? (
                        <div className="flex flex-col gap-4 border-t border-border pt-4">
                          <p className="text-sm text-muted-foreground">{t('home.aiInsightsHint')}</p>
                          <div className="flex flex-wrap items-center justify-between gap-4">
                            <div className="flex flex-wrap gap-4">
                              {configuredProviderIds.map((providerId) => {
                                const inputId = `home-provider-${providerId}`;
                                return (
                                  <label
                                    key={providerId}
                                    htmlFor={inputId}
                                    className="flex items-center gap-2 text-sm text-foreground"
                                  >
                                    <input
                                      id={inputId}
                                      type="checkbox"
                                      checked={selectedProviderIds.includes(providerId)}
                                      disabled={disabled}
                                      onChange={(event) => {
                                        handleProviderToggle(
                                          providerId,
                                          event.target.checked,
                                        );
                                      }}
                                      className="size-4 shrink-0 rounded-sm border border-input accent-primary"
                                    />
                                    <span>{providerLabel(providerId)}</span>
                                  </label>
                                );
                              })}
                            </div>
                            <Link
                              to="/settings/api-keys"
                              className="text-sm font-medium text-primary underline underline-offset-2 transition-colors duration-100 ease-out hover:text-primary/80"
                            >
                              {t('home.manageKeysLink')}
                            </Link>
                          </div>
                        </div>
                      )
                    : (
                        <p className="text-sm text-muted-foreground">
                          <Trans
                            i18nKey="home.manageKeysHint"
                            components={{
                              keysLink: (
                                <Link
                                  to="/settings/api-keys"
                                  className="font-medium text-primary underline underline-offset-2 transition-colors duration-100 ease-out hover:text-primary/80"
                                />
                              ),
                            }}
                          />
                        </p>
                      )
                )
              : (
                  <p className="text-sm text-muted-foreground">
                    <Trans
                      i18nKey="home.setupKeysHint"
                      components={{
                        keysLink: (
                          <Link
                            to="/settings/api-keys"
                            className="font-medium text-primary underline underline-offset-2 transition-colors duration-100 ease-out hover:text-primary/80"
                          />
                        ),
                      }}
                    />
                  </p>
                )}
        </div>

        <Button
          type="button"
          size="lg"
          className="w-full sm:w-auto sm:self-end"
          disabled={disabled || !canSubmit}
          onClick={onSubmit}
        >
          {t('home.submitLabel')}
        </Button>
      </CardContent>
    </Card>
  );
}

function idsEqual(left: LlmProviderId[], right: LlmProviderId[]): boolean {
  if (left.length !== right.length) {
    return false;
  }

  const rightSet = new Set(right);
  return left.every((id) => rightSet.has(id));
}
