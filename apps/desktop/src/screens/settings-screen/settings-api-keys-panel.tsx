import { Button, Input, Label } from '@geo-lens/ui';
import { useTranslation } from 'react-i18next';
import { useSettingsStore } from '#/stores/settings-store.js';

const API_KEY_FIELDS = [
  {
    id: 'openai',
    valueKey: 'openaiApiKey',
    setKey: 'setOpenaiApiKey',
    labelKey: 'settings.openaiKeyLabel',
    placeholderKey: 'settings.openaiKeyPlaceholder',
  },
  {
    id: 'anthropic',
    valueKey: 'anthropicApiKey',
    setKey: 'setAnthropicApiKey',
    labelKey: 'settings.anthropicKeyLabel',
    placeholderKey: 'settings.anthropicKeyPlaceholder',
  },
  {
    id: 'gemini',
    valueKey: 'geminiApiKey',
    setKey: 'setGeminiApiKey',
    labelKey: 'settings.geminiKeyLabel',
    placeholderKey: 'settings.geminiKeyPlaceholder',
  },
  {
    id: 'grok',
    valueKey: 'grokApiKey',
    setKey: 'setGrokApiKey',
    labelKey: 'settings.grokKeyLabel',
    placeholderKey: 'settings.grokKeyPlaceholder',
  },
  {
    id: 'groq',
    valueKey: 'groqApiKey',
    setKey: 'setGroqApiKey',
    labelKey: 'settings.groqKeyLabel',
    placeholderKey: 'settings.groqKeyPlaceholder',
  },
  {
    id: 'openrouter',
    valueKey: 'openRouterApiKey',
    setKey: 'setOpenRouterApiKey',
    labelKey: 'settings.openRouterKeyLabel',
    placeholderKey: 'settings.openRouterKeyPlaceholder',
  },
] as const;

export function SettingsApiKeysPanel() {
  const { t } = useTranslation();
  const saveStatus = useSettingsStore((state) => state.saveStatus);
  const save = useSettingsStore((state) => state.save);

  return (
    <section className="flex max-w-xl flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
          {t('settings.sections.apiKeys')}
        </h1>
        <p className="text-sm text-muted-foreground">{t('settings.description')}</p>
      </div>

      {API_KEY_FIELDS.map((field) => (
        <ApiKeyField
          key={field.id}
          id={field.id}
          labelKey={field.labelKey}
          placeholderKey={field.placeholderKey}
          valueKey={field.valueKey}
          setKey={field.setKey}
        />
      ))}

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
    </section>
  );
}

interface ApiKeyFieldProps {
  id: string;
  labelKey: (typeof API_KEY_FIELDS)[number]['labelKey'];
  placeholderKey: (typeof API_KEY_FIELDS)[number]['placeholderKey'];
  valueKey: (typeof API_KEY_FIELDS)[number]['valueKey'];
  setKey: (typeof API_KEY_FIELDS)[number]['setKey'];
}

function ApiKeyField({
  id,
  labelKey,
  placeholderKey,
  valueKey,
  setKey,
}: ApiKeyFieldProps) {
  const { t } = useTranslation();
  const value = useSettingsStore((state) => state[valueKey]);
  const setValue = useSettingsStore((state) => state[setKey]);
  const inputId = `settings-${id}-key`;

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={inputId}>{t(labelKey)}</Label>
      <Input
        id={inputId}
        type="password"
        autoComplete="off"
        value={value}
        placeholder={t(placeholderKey)}
        onChange={(event) => setValue(event.target.value)}
      />
    </div>
  );
}
