import { Button } from '@geo-lens/ui';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { aiAppLinks } from '#/utils/ai-app-links.js';
import { copyText } from '#/utils/copy-text.js';
import { openExternalUrl } from '#/utils/open-external-url.js';

const COPIED_RESET_MS = 2000;

export interface ShareablePromptRowProps {
  prompt: string;
}

export function ShareablePromptRow({ prompt }: ShareablePromptRowProps) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const success = await copyText(prompt);
    setCopied(success);
    if (success) {
      setTimeout(setCopied, COPIED_RESET_MS, false);
    }
  }

  return (
    <li className="flex flex-col gap-2 rounded-md border border-border p-4">
      <p className="text-sm text-foreground">{prompt}</p>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => {
            void handleCopy();
          }}
        >
          {copied
            ? <Check aria-hidden="true" />
            : <Copy aria-hidden="true" />}
          {copied
            ? t('result.tryYourself.copiedLabel')
            : t('result.tryYourself.copyLabel')}
        </Button>
        {aiAppLinks(prompt).map((link) => (
          <Button
            key={link.id}
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              void openExternalUrl(link.url);
            }}
          >
            <ExternalLink aria-hidden="true" />
            {t('result.tryYourself.openIn', { app: link.label })}
          </Button>
        ))}
      </div>
    </li>
  );
}
