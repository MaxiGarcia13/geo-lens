import { Button } from '@geo-lens/ui';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { copyText } from '#/utils/copy-text.js';
import { resolveGeoLensMcpConfig } from '#/utils/resolve-mcp-config.js';

export function GuideMcpPanel() {
  const { t } = useTranslation();
  const [mcpCopyStatus, setMcpCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const mcpProviders = t('guide.mcp.providers', { returnObjects: true }) as Array<{
    name: string;
    body: string;
  }>;

  async function handleCopyMcpConfig() {
    try {
      const copied = await copyText(await resolveGeoLensMcpConfig());
      setMcpCopyStatus(copied ? 'copied' : 'error');
    } catch {
      setMcpCopyStatus('error');
    }
  }

  return (
    <section className="flex flex-col gap-4">
      <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
        {t('guide.mcp.title')}
      </h1>
      <p className="text-sm text-muted-foreground">{t('guide.mcp.intro')}</p>

      <div className="flex flex-col gap-4">
        {mcpProviders.map((provider) => (
          <article key={provider.name} className="flex flex-col gap-2">
            <h2 className="text-sm font-semibold text-foreground">{provider.name}</h2>
            <p className="whitespace-pre-line text-sm text-muted-foreground">{provider.body}</p>
          </article>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button
          type="button"
          variant="outline"
          className="w-fit"
          onClick={() => {
            void handleCopyMcpConfig();
          }}
        >
          {t('guide.mcp.copyLabel')}
        </Button>
        {mcpCopyStatus === 'copied'
          ? (
              <p className="text-sm text-muted-foreground">{t('guide.mcp.copiedLabel')}</p>
            )
          : null}
        {mcpCopyStatus === 'error'
          ? (
              <p className="text-sm text-destructive" role="alert">
                {t('guide.mcp.copyErrorLabel')}
              </p>
            )
          : null}
      </div>
    </section>
  );
}
