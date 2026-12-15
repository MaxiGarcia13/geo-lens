import type { AppLocale } from '#/components/app-shell/types.js';
import { Button, cn, Input, Label } from '@geo-lens/ui';
import { LocaleSwitcher } from '#/components/app-shell/locale-switcher.js';

export interface SettingsScreenLabels {
  title: string;
  description: string;
  languageLabel: string;
  languageGroupLabel: string;
  openaiKeyLabel: string;
  anthropicKeyLabel: string;
  openaiKeyPlaceholder: string;
  anthropicKeyPlaceholder: string;
  modelLabel: string;
  modelPlaceholder: string;
  saveLabel: string;
}

export interface SettingsScreenProps {
  locale: AppLocale;
  openaiApiKey: string;
  anthropicApiKey: string;
  model: string;
  labels: SettingsScreenLabels;
  saving?: boolean;
  onLocaleChange: (locale: AppLocale) => void;
  onOpenaiApiKeyChange: (value: string) => void;
  onAnthropicApiKeyChange: (value: string) => void;
  onModelChange: (value: string) => void;
  onSave: () => void;
  className?: string;
}

export function SettingsScreen({
  locale,
  openaiApiKey,
  anthropicApiKey,
  model,
  labels,
  saving = false,
  onLocaleChange,
  onOpenaiApiKeyChange,
  onAnthropicApiKeyChange,
  onModelChange,
  onSave,
  className,
}: SettingsScreenProps) {
  return (
    <div className={cn('flex w-full max-w-xl flex-col gap-8', className)}>
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
          {labels.title}
        </h1>
        <p className="text-base text-muted-foreground">{labels.description}</p>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <Label>{labels.languageLabel}</Label>
          <LocaleSwitcher
            locale={locale}
            onLocaleChange={onLocaleChange}
            groupLabel={labels.languageGroupLabel}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="settings-openai-key">{labels.openaiKeyLabel}</Label>
          <Input
            id="settings-openai-key"
            type="password"
            autoComplete="off"
            value={openaiApiKey}
            placeholder={labels.openaiKeyPlaceholder}
            onChange={(event) => onOpenaiApiKeyChange(event.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="settings-anthropic-key">{labels.anthropicKeyLabel}</Label>
          <Input
            id="settings-anthropic-key"
            type="password"
            autoComplete="off"
            value={anthropicApiKey}
            placeholder={labels.anthropicKeyPlaceholder}
            onChange={(event) => onAnthropicApiKeyChange(event.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="settings-model">{labels.modelLabel}</Label>
          <Input
            id="settings-model"
            value={model}
            placeholder={labels.modelPlaceholder}
            onChange={(event) => onModelChange(event.target.value)}
          />
        </div>

        <Button type="button" disabled={saving} onClick={onSave} className="w-fit">
          {labels.saveLabel}
        </Button>
      </div>
    </div>
  );
}
