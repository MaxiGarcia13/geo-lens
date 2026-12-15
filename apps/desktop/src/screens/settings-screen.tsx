import { Button, cn, Input, Label } from '@geo-lens/ui';
import { useTranslation } from 'react-i18next';
import { LocaleSwitcher } from '#/components/app-shell/locale-switcher.js';
import { useSettingsStore } from '#/stores/settings-store.js';

export interface SettingsScreenProps {
  className?: string;
}

export function SettingsScreen({ className }: SettingsScreenProps) {
  const { t } = useTranslation();
  const openaiApiKey = useSettingsStore((state) => state.openaiApiKey);
  const anthropicApiKey = useSettingsStore((state) => state.anthropicApiKey);
  const model = useSettingsStore((state) => state.model);
  const saveStatus = useSettingsStore((state) => state.saveStatus);
  const setOpenaiApiKey = useSettingsStore((state) => state.setOpenaiApiKey);
  const setAnthropicApiKey = useSettingsStore((state) => state.setAnthropicApiKey);
  const setModel = useSettingsStore((state) => state.setModel);
  const save = useSettingsStore((state) => state.save);

  return (
    <div className={cn('flex w-full max-w-xl flex-col gap-8', className)}>
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
          {t('settings.title')}
        </h1>
        <p className="text-base text-muted-foreground">{t('settings.description')}</p>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <Label>{t('settings.languageLabel')}</Label>
          <LocaleSwitcher />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="settings-openai-key">{t('settings.openaiKeyLabel')}</Label>
          <Input
            id="settings-openai-key"
            type="password"
            autoComplete="off"
            value={openaiApiKey}
            placeholder={t('settings.openaiKeyPlaceholder')}
            onChange={(event) => setOpenaiApiKey(event.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="settings-anthropic-key">{t('settings.anthropicKeyLabel')}</Label>
          <Input
            id="settings-anthropic-key"
            type="password"
            autoComplete="off"
            value={anthropicApiKey}
            placeholder={t('settings.anthropicKeyPlaceholder')}
            onChange={(event) => setAnthropicApiKey(event.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="settings-model">{t('settings.modelLabel')}</Label>
          <Input
            id="settings-model"
            value={model}
            placeholder={t('settings.modelPlaceholder')}
            onChange={(event) => setModel(event.target.value)}
          />
        </div>

        <div className="flex items-center gap-4">
          <Button
            type="button"
            className="w-fit"
            disabled={saveStatus === 'saving'}
            onClick={() => {
              void save();
            }}
          >
            {t('settings.saveLabel')}
          </Button>
          {saveStatus === 'saved'
            ? (
                <p className="text-sm text-muted-foreground">{t('settings.savedLabel')}</p>
              )
            : null}
          {saveStatus === 'error'
            ? (
                <p className="text-sm text-destructive" role="alert">
                  {t('settings.saveErrorLabel')}
                </p>
              )
            : null}
        </div>
      </div>
    </div>
  );
}
